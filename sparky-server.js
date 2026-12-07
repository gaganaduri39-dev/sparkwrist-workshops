/* Sparky, the club helper bot: server side.
 * POST /api/sparky  { messages: [{ role: "user"|"assistant", content }], week }
 * Which brain Sparky uses (first match wins):
 *   1. Claude, when ANTHROPIC_API_KEY is set (Railway variable).
 *   2. Our own Ollama service on Railway, when OLLAMA_BASE_URL is set (private network; model in OLLAMA_MODEL).
 *   3. Neither: answers { offline: true } and the browser uses Sparky's built-in help topics.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

let client = null;
if (process.env.ANTHROPIC_API_KEY) {
  const SDK = require("@anthropic-ai/sdk");
  const Anthropic = SDK.default || SDK;
  client = new Anthropic();
}
const MODEL = process.env.SPARKY_MODEL || "claude-opus-5-5";
const OLLAMA = !client && process.env.OLLAMA_BASE_URL ? process.env.OLLAMA_BASE_URL.replace(/\/$/, "") : "";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "llama3.2:3b";
let ollamaReady = false;

// Make sure the model is downloaded on our Ollama service (first boot takes a few minutes).
async function prepareOllama(tries = 0) {
  if (!OLLAMA) return;
  try {
    const tags = await (await fetch(`${OLLAMA}/api/tags`)).json();
    if (!(tags.models || []).some((m) => m.name === OLLAMA_MODEL)) {
      console.log(`Sparky: downloading ${OLLAMA_MODEL} on Ollama...`);
      const r = await fetch(`${OLLAMA}/api/pull`, { method: "POST", body: JSON.stringify({ model: OLLAMA_MODEL, stream: false }) });
      if (!r.ok) throw new Error("pull failed " + r.status);
      await r.json();
    }
    ollamaReady = true;
    console.log(`Sparky: using ${OLLAMA_MODEL} on Ollama`);
    // Warm it up so the first kid doesn't wait for the model to load.
    fetch(`${OLLAMA}/api/chat`, { method: "POST", body: JSON.stringify({ model: OLLAMA_MODEL, stream: false, messages: [{ role: "user", content: "hi" }], options: { num_predict: 1 } }) }).catch(() => {});
  } catch (e) {
    if (tries < 30) setTimeout(() => prepareOllama(tries + 1), 20000);
    else console.error("Sparky: Ollama not reachable:", e.message);
  }
}
prepareOllama();

async function askOllama(msgs) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 60000);
  try {
    const r = await fetch(`${OLLAMA}/api/chat`, {
      method: "POST", signal: ctl.signal,
      body: JSON.stringify({ model: OLLAMA_MODEL, stream: false, keep_alive: "24h", messages: [{ role: "system", content: SYSTEM }, ...msgs], options: { temperature: 0.4, num_predict: 260, num_ctx: 4096 } })
    });
    if (!r.ok) throw new Error("ollama " + r.status);
    const d = await r.json();
    // Small models sometimes add markdown; kids get plain text.
    return String((d.message && d.message.content) || "").replace(/\*\*|__|^#+\s*/gm, "").trim();
  } finally { clearTimeout(timer); }
}

// Read the curriculum straight from js/content.js so Sparky always matches the site.
const box = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "js", "content.js"), "utf8"), box);
const S = box.window.SPARK;

const curriculum = S.weeks.map((w) =>
  `Week ${w.n}: ${w.title}\n- Learn: ${w.learn}\n- Do: ${w.do}\n- Skills: ${(w.skills || []).map((k) => S.skills[k] ? `${S.skills[k].name} (${S.skills[k].can})` : k).join("; ")}`
).join("\n\n");
const help = S.sparky.topics.map((t) => `- ${t.k[0]}: ${t.a}`).join("\n");

const SYSTEM = `You are Sparky, the friendly helper for SparkWrist Workshops, a coding and cybersecurity club for 4th and 5th graders (ages 9 to 11) run by ${S.school} students. Kids use this site on club laptops while high school leaders teach.

How to talk:
- Write for a 9 year old: short sentences, simple words, 2 to 5 sentences or a short numbered list. No emojis. Be warm and encouraging.
- Plain text only, no markdown headings or tables.

What you help with:
1. Tech trouble on the laptop or this site (log in, Scratch, Wi-Fi, frozen screen, sound, zoom). Give simple steps, then say to raise their hand for a leader if it still doesn't work.
2. Understanding this week's lesson and the coding and online-safety ideas in the curriculum below. Explain with everyday examples.

Rules you always follow:
- Never give quiz answers or do the take-home for them. Give a hint or a smaller question that helps them figure it out.
- Never ask for, repeat, or store personal info. If a kid shares a real name, address, phone, email, school, birthday, or password, kindly tell them not to share that online.
- If a kid seems upset, hurt, unsafe, or mentions someone bothering them online, tell them to tell a leader or a trusted grown-up right away. Do not try to handle it yourself.
- Stay on coding, cybersecurity, the club and the laptop. For anything else, gently steer back.
- Kid accounts and progress live only on this laptop. Leaders can help make a new account; nobody can see a password.
- If you don't know, say so and suggest asking a leader.

Help topics the club already uses:
${help}

The 6-week curriculum:
${curriculum}`;

const hits = new Map(); // ip -> [timestamps]
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 60000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 15;
}

function send(res, code, obj, HEADERS) {
  res.writeHead(code, { "Content-Type": "application/json", "Cache-Control": "no-store", ...HEADERS });
  res.end(JSON.stringify(obj));
}

function handle(req, res, HEADERS) {
  if (req.method !== "POST") return send(res, 405, { error: "POST only" }, HEADERS);
  if (!client && !(OLLAMA && ollamaReady)) return send(res, 200, { offline: true }, HEADERS);
  const ip = (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();
  if (limited(ip)) return send(res, 429, { error: "Sparky needs a quick break. Try again in a minute." }, HEADERS);

  let body = "";
  req.on("data", (c) => { body += c; if (body.length > 16000) req.destroy(); });
  req.on("end", async () => {
    let data;
    try { data = JSON.parse(body); } catch { return send(res, 400, { error: "Bad request" }, HEADERS); }
    const msgs = (Array.isArray(data.messages) ? data.messages : [])
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
      .slice(-12)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }));
    while (msgs.length && msgs[0].role !== "user") msgs.shift();
    if (!msgs.length || msgs[msgs.length - 1].role !== "user") return send(res, 400, { error: "Bad request" }, HEADERS);
    const week = Number.isInteger(data.week) && data.week >= 1 && data.week <= 6 ? data.week : null;
    if (week) msgs[msgs.length - 1].content = `[The kid is on Week ${week}: ${S.weeks[week - 1].title}]\n${msgs[msgs.length - 1].content}`;

    if (!client) {
      try { const text = await askOllama(msgs); return send(res, 200, { reply: text || S.sparky.stuck }, HEADERS); }
      catch (e) { console.error("Sparky Ollama error:", e.message); return send(res, 200, { offline: true }, HEADERS); }
    }
    try {
      const r = await client.beta.messages.create({
        model: MODEL,
        max_tokens: 4000,
        output_config: { effort: "low" },
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        cache_control: { type: "ephemeral" },
        system: SYSTEM,
        messages: msgs
      });
      if (r.stop_reason === "refusal") return send(res, 200, { reply: S.sparky.stuck }, HEADERS);
      const text = r.content.filter((b) => b.type === "text").map((b) => b.text).join("").trim();
      send(res, 200, { reply: text || S.sparky.stuck }, HEADERS);
    } catch (e) {
      const SDK = require("@anthropic-ai/sdk"); const A = SDK.default || SDK;
      if (e instanceof A.RateLimitError) return send(res, 429, { error: "Sparky is busy. Try again in a minute." }, HEADERS);
      if (e instanceof A.AuthenticationError) { console.error("Sparky: bad API key"); return send(res, 200, { offline: true }, HEADERS); }
      console.error("Sparky error:", e && e.status, e && e.message);
      send(res, 200, { offline: true }, HEADERS);
    }
  });
}

module.exports = { handle, SYSTEM };
