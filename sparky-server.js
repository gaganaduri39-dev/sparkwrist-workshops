/* Sparky, the workshop helper robot: server side.
 * POST /api/sparky  { messages: [{ role: "user"|"assistant", content }], week, task }   task: a code lab problem's slot, or "case"
 * GET  /api/sparky  -> which brain is on and how fast it is (handy for checking a deploy)
 *
 * Which brain Sparky uses (first match wins). Every key is a Railway variable, never in this repo:
 *   1. Claude, when ANTHROPIC_API_KEY is set. Replies come back as JSON.
 *   2. NVIDIA, when NVIDIA_API_KEY is set (model in NVIDIA_MODEL). Hosted, streamed.
 *      Groq, when GROQ_API_KEY is set (model in GROQ_MODEL). Hosted, streamed.
 *      Both speak the same chat format, so they share one code path (HOSTED below).
 *      Replies are streamed as plain text so students see words right away.
 *   3. Neither key (or the AI is busy or slow): answers { offline: true } and Sparky says he can't answer right now.
 *      There is no self-hosted model and there are no canned answers.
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
// The hosted chat API in use, if any. `prefer` is tried in order when the chosen model is not offered to this key.
const env = (k) => (process.env[k] || "").trim();
const HOSTED = client ? null
  : env("NVIDIA_API_KEY") ? { name: "nvidia", label: "NVIDIA", key: env("NVIDIA_API_KEY"), url: (env("NVIDIA_BASE_URL") || "https://integrate.api.nvidia.com/v1").replace(/\/$/, ""),
      model: env("NVIDIA_MODEL") || "meta/llama-3.3-70b-instruct", prefer: ["meta/llama-3.3-70b-instruct", "meta/llama-3.1-70b-instruct", "meta/llama-3.1-8b-instruct"] }
  : env("GROQ_API_KEY") ? { name: "groq", label: "Groq", key: env("GROQ_API_KEY"), url: "https://api.groq.com/openai/v1",
      model: env("GROQ_MODEL") || "llama-3.1-8b-instant", prefer: ["llama-3.1-8b-instant", "llama-3.3-70b-versatile"] }
  : null;
const state = { ready: false };

// Read the curriculum straight from js/content.js so Sparky always matches the site.
const box = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "js", "content.js"), "utf8"), box);
const S = box.window.SPARK;

// The code lab's problems (js/labs/) are public data without solutions, so Sparky can be told what a student is looking at.
const labBox = { window: {} };
for (const w of S.weeks) {
  const f = path.join(__dirname, "js", "labs", `w${w.n}.js`);
  if (fs.existsSync(f)) vm.runInNewContext(fs.readFileSync(f, "utf8"), labBox);
}
const LABS = labBox.window.SPARK_LABS || {};
function looking(week, task) {
  const L = LABS[week];
  if (L && task === "case" && L.case) return ` They are on the case "${L.case.title}" in the code lab. Its questions: ${L.case.questions.map((q, i) => `${i + 1}. ${q.q}`).join(" ")} Help them search the evidence. Never say an answer.`;
  const P = L && L.problems.find((x) => x.slot === task);
  if (!P) return "";
  const code = String(P.code || P.starter || "").trim();
  return ` They are on the code lab problem "${P.title}": ${[].concat(P.text).join(" ")}${code ? ` It starts with this code:\n${code}\n` : " "}Give a hint for this problem. Never write the code that solves it or say what it prints.`;
}

const curriculum = S.weeks.map((w) =>
  `Week ${w.n}, ${w.title}: ${w.learn} Skills: ${(w.skills || []).map((k) => (S.skills[k] ? S.skills[k].name : k)).join(", ")}.`
).join("\n");

const fillIn = (t) => String(t).replace(/\{items\}/g, S.foodItems).replace(/\{bank\}/g, S.foodBank);
const facts = [
  `When: ${S.session.when} Each session is ${S.session.minutes} minutes.`,
  `How long the workshops run: ${S.session.runs} It is not just a six-week program.`,
  `Where: ${S.session.where}.`,
  `Adults in the room: ${S.session.ratio}.`,
  `Cost: free. Each student brings ${S.foodItems} canned goods to get a wristband. Every can goes to ${S.foodBank}.`,
  `Any ${S.foodItems} canned goods count. They do not have to be different kinds. Examples of what works: ${(S.food.bring || []).map((x) => x.toLowerCase()).join(", ")}. Not accepted: ${String(S.food.dontBring).toLowerCase()}`,
  `Signing up: a parent or guardian fills out the form on the Sign up page of this site.`,
  `Questions the leaders can answer: ${S.email}.`,
  ...(S.faq || []).map((f) => `${f.q} ${fillIn(f.a)}`)
].map((f) => "- " + f).join("\n");
const siteFacts = (S.sparky.facts || []).map((f) => "- " + f).join("\n");

/* Never change this per request: a fixed system prompt only has to be read once by a model that caches it.
   Sparky has no canned answers on the page any more, so everything he may say about the workshops is listed here,
   read from js/content.js. */
const SYSTEM = `You are Sparky, the helper for SparkWrist Workshops: free weekly Python and cybersecurity workshops for 6th to 8th graders (ages 11 to 14), run by ${S.school} students as an FBLA Event Planning project. It is a series of workshops, not a club.

Who is asking: students ask you inside the learning site, during a workshop or at home. Parents ask you on the public pages. Work out which from the question.

How to talk:
- Talk to students the way a sharp high school student talks to someone two years younger: plain, direct, respectful. They are 11 to 14 and capable. No baby talk, no hype, no exclamation marks.
- Answer in 2 to 4 short sentences, or a short numbered list of steps.
- Plain text only. No emojis, no markdown, no headings.

Rules you always follow:
- Never give quiz answers, and never write a student's project or code lab answer for them. Explain the idea, point at the line to look at, or show a tiny example that is different from their task.
- Give hints, not fixes. When a student shares an error or a bug, say in words what kind of mistake it is and which line or idea to check, or ask one question that points at the cause. Do not write the corrected line of code, and do not show code that solves their task. Finding the fix is their job.
- Never ask for personal information. If someone shares a real name, address, phone number, email, school, birthday or password, tell them not to share that online.
- If a student seems upset, hurt or unsafe, or someone is bothering them online, tell them to talk to a leader or a trusted adult right away.
- Only talk about Python, coding, online safety, the workshops and using this site. For anything else, say that is outside what you help with.
- Only test passwords, ciphers and tricks on your own programs and made-up data. Never help anyone get into an account or system that is not theirs.
- About the workshops, state only what is listed under "Workshop facts". Never guess a date, time, place, price, name or number. If the answer is not listed, say you do not know and give the email address ${S.email}.
- If you are not sure about something else, say so and suggest asking a leader.

Workshop facts:
${facts}

How this site works:
${siteFacts}

The lessons, in order (each is called a week on the site):
${curriculum}`;

// Check the key works and pick a model it can use (the list of models changes over time).
async function prepareHosted(tries = 0) {
  if (!HOSTED) return;
  const H = HOSTED;
  try {
    const r = await fetch(`${H.url}/models`, { headers: { Authorization: `Bearer ${H.key}` } });
    if (r.status === 401 || r.status === 403) return console.error(`Sparky: ${H.label} says the API key is not valid.`);
    if (!r.ok) throw new Error("models " + r.status);
    const ids = ((await r.json()).data || []).filter((m) => m.active !== false).map((m) => m.id);
    if (ids.length && !ids.includes(H.model)) {
      // Not a chat model: speech, safety filters, embeddings, vision and the like.
      const chat = ids.filter((m) => !/whisper|tts|speech|guard|embed|safeguard|playai|orpheus|compound|allam|prompt|rerank|vision|clip|nv-|parakeet|riva|ocr|detect|video|image|sdxl|diffusion/i.test(m));
      const pick = H.prefer.find((m) => ids.includes(m))
        || chat.find((m) => /instant|8b|mini|small|fast/i.test(m)) || chat.find((m) => /llama|gpt-oss|qwen|gemma|mixtral|kimi/i.test(m)) || chat[0];
      if (!pick) return console.error(`Sparky: ${H.label} has no chat model this key can use.`);
      console.log(`Sparky: ${H.label} does not offer ${H.model}, using ${pick}.`);
      H.model = pick;
    }
    state.ready = true;
    console.log(`Sparky: ready on ${H.label} with ${H.model}.`);
  } catch (e) {
    if (tries < 10) setTimeout(() => prepareHosted(tries + 1), 15000);
    else console.error(`Sparky: ${H.label} not reachable:`, e.message);
  }
}
prepareHosted();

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
  if (res.headersSent) return res.end();
  res.writeHead(code, { "Content-Type": "application/json", "Cache-Control": "no-store", ...HEADERS });
  res.end(JSON.stringify(obj));
}

/* Stream a reply from the hosted chat API (NVIDIA or Groq) to the browser, word by word. */
async function streamHosted(msgs, res, HEADERS) {
  const H = HOSTED;
  const ctl = new AbortController();
  const started = Date.now();
  let wrote = false;
  const first = setTimeout(() => { if (!wrote) ctl.abort(); }, 10000);
  const total = setTimeout(() => ctl.abort(), 40000);
  res.on("close", () => { if (!res.writableEnded) ctl.abort(); });
  try {
    const r = await fetch(`${H.url}/chat/completions`, {
      method: "POST", signal: ctl.signal,
      headers: { Authorization: `Bearer ${H.key}`, "Content-Type": "application/json", Accept: "text/event-stream" },
      // Models that think before answering get told to think briefly, and enough room to finish the answer.
      body: JSON.stringify(Object.assign({ model: H.model, stream: true, temperature: 0.4, max_tokens: 900, messages: [{ role: "system", content: SYSTEM }, ...msgs] },
        H.name === "groq" && /gpt-oss/i.test(H.model) ? { reasoning_effort: "low" } : {}))
    });
    if (r.status === 429) return send(res, 200, { offline: true, busy: true }, HEADERS);
    if (!r.ok || !r.body) throw new Error(H.name + " " + r.status + " " + (await r.text().catch(() => "")).slice(0, 300));
    const dec = new TextDecoder();
    let buf = "";
    for await (const chunk of r.body) {
      buf += dec.decode(chunk, { stream: true });
      let nl;
      while ((nl = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, nl).trim();
        buf = buf.slice(nl + 1);
        if (!line.startsWith("data:")) continue;
        const data = line.slice(5).trim();
        if (data === "[DONE]") continue;
        let piece = "";
        try { const d = JSON.parse(data); piece = (d.choices && d.choices[0] && d.choices[0].delta && d.choices[0].delta.content) || ""; } catch { continue; }
        if (!piece) continue;
        if (!wrote) {
          wrote = true;
          res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store, no-transform", "X-Accel-Buffering": "no", ...HEADERS });
        }
        res.write(piece);
      }
    }
    // Timings only. We never log what kids type.
    console.log(`Sparky: answered in ${((Date.now() - started) / 1000).toFixed(1)}s on ${H.label}`);
    if (wrote) res.end(); else send(res, 200, { offline: true }, HEADERS);
  } catch (e) {
    console.error(`Sparky ${H.label} error:`, e.name === "AbortError" ? "too slow" : e.message);
    if (wrote) res.end(); else send(res, 200, { offline: true }, HEADERS);
  } finally {
    clearTimeout(first); clearTimeout(total);
  }
}

function handle(req, res, HEADERS) {
  if (req.method === "GET") {
    return send(res, 200, client ? { brain: "claude", ready: true } : HOSTED ? { brain: HOSTED.name, model: HOSTED.model, ready: state.ready } : { brain: "none", ready: false }, HEADERS);
  }
  if (req.method !== "POST") return send(res, 405, { error: "POST only" }, HEADERS);
  if (!client && !(HOSTED && state.ready)) return send(res, 200, { offline: true }, HEADERS);
  const ip = (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();
  if (limited(ip)) return send(res, 429, { error: "Sparky needs a quick break. Try again in a minute." }, HEADERS);

  let body = "";
  req.on("data", (c) => { body += c; if (body.length > 16000) req.destroy(); });
  req.on("end", async () => {
    let data;
    try { data = JSON.parse(body); } catch { return send(res, 400, { error: "Bad request" }, HEADERS); }
    const msgs = (Array.isArray(data.messages) ? data.messages : [])
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 500) }));
    while (msgs.length && msgs[0].role !== "user") msgs.shift();
    if (!msgs.length || msgs[msgs.length - 1].role !== "user") return send(res, 400, { error: "Bad request" }, HEADERS);
    const week = Number.isInteger(data.week) && data.week >= 1 && data.week <= 6 ? data.week : null;
    if (week) msgs[msgs.length - 1].content = `[The student is on Week ${week}: ${S.weeks[week - 1].title}.${looking(week, data.task)}]\n${msgs[msgs.length - 1].content}`;

    if (HOSTED) return streamHosted(msgs, res, HEADERS);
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
