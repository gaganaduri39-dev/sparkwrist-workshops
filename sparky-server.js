/* Sparky, the workshop helper robot: server side.
 * POST /api/sparky  { messages: [{ role: "user"|"assistant", content }], week }
 * GET  /api/sparky  -> which brain is on and how fast it is (handy for checking a deploy)
 *
 * Which brain Sparky uses (first match wins):
 *   1. Claude, when ANTHROPIC_API_KEY is set (Railway variable). Replies come back as JSON.
 *   2. Groq, when GROQ_API_KEY is set (Railway variable; model in GROQ_MODEL). Fast, hosted, streamed.
 *   3. Our own Ollama service on Railway, when OLLAMA_BASE_URL is set (private network; model in OLLAMA_MODEL).
 *      Replies are streamed as plain text so kids see words right away.
 *   4. None of these (or the AI is busy or slow): answers { offline: true } and the browser uses Sparky's built-in help topics.
 */
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");

let client = null;
if (process.env.ANTHROPIC_API_KEY) {
  const SDK = require("@anthropic-ai/sdk");
  const Anthropic = SDK.default || SDK;
  client = new Anthropic();
}
const MODEL = process.env.SPARKY_MODEL || "claude-opus-5-5";
const GROQ_KEY = !client && process.env.GROQ_API_KEY ? process.env.GROQ_API_KEY.trim() : "";
const GROQ_URL = "https://api.groq.com/openai/v1";
let groqModel = process.env.GROQ_MODEL || "llama-3.1-8b-instant";
const OLLAMA = !client && !GROQ_KEY && process.env.OLLAMA_BASE_URL ? process.env.OLLAMA_BASE_URL.replace(/\/$/, "") : "";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "llama3.2:3b";

/* How many CPU threads the model may use. Ollama sees every core on the host machine (96!), but a
   Railway service only gets a slice of them. Asking for more threads than we have makes it crawl,
   so we read the real limit from the container and tell Ollama to use that. */
function cpuLimit() {
  if (+process.env.OLLAMA_THREADS > 0) return Math.floor(+process.env.OLLAMA_THREADS);
  try {
    const [quota, period] = fs.readFileSync("/sys/fs/cgroup/cpu.max", "utf8").trim().split(/\s+/);
    if (quota !== "max" && +period > 0) return Math.max(1, Math.min(16, Math.floor(+quota / +period)));
  } catch { /* not Linux, or cgroup v1 */ }
  return Math.max(1, Math.min(8, os.availableParallelism ? os.availableParallelism() : 4));
}
const THREADS = cpuLimit();
const OPTIONS = { temperature: 0.4, num_predict: 220, num_ctx: 2048, num_thread: THREADS };
const MAX_WAITING = 3;          // more kids than this asking at once? The rest get instant built-in answers.
const FIRST_WORD_MS = 20000;    // no first word by now? Fall back to a built-in answer.
const state = { ready: false, speed: null, waiting: 0 };

// Read the curriculum straight from js/content.js so Sparky always matches the site.
const box = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "js", "content.js"), "utf8"), box);
const S = box.window.SPARK;

const curriculum = S.weeks.map((w) =>
  `Week ${w.n}, ${w.title}: ${w.learn} Skills: ${(w.skills || []).map((k) => (S.skills[k] ? S.skills[k].name : k)).join(", ")}.`
).join("\n");

const fillIn = (t) => String(t).replace(/\{items\}/g, S.foodItems).replace(/\{bank\}/g, S.foodBank);
const facts = [
  `When: ${S.session.when} Each session is ${S.session.minutes} minutes.`,
  `Where: ${S.session.where}.`,
  `Adults in the room: ${S.session.ratio}.`,
  `Cost: free. Each student brings ${S.foodItems} canned goods to get a wristband. Every can goes to ${S.foodBank}.`,
  `Canned goods to bring: ${(S.food.bring || []).join(", ")}. Not accepted: ${S.food.dontBring}`,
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
- When a student shares an error, say what that kind of error means and where to look. Let them make the fix.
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

The 6 weeks:
${curriculum}`;

const secs = (ns) => (ns / 1e9).toFixed(1) + "s";
const rate = (count, ns) => (ns > 0 ? (count / (ns / 1e9)).toFixed(1) : "?");

// Make sure the model is downloaded and loaded on our Ollama service (first boot takes a few minutes).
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
    // Warm up with the real system prompt: loads the model and caches the prompt, so the first kid doesn't wait.
    console.log(`Sparky: warming up ${OLLAMA_MODEL} on ${THREADS} threads...`);
    const r = await fetch(`${OLLAMA}/api/chat`, {
      method: "POST",
      body: JSON.stringify({ model: OLLAMA_MODEL, stream: false, keep_alive: "24h", messages: [{ role: "system", content: SYSTEM }, { role: "user", content: "What is a loop?" }], options: { ...OPTIONS, num_predict: 40 } })
    });
    if (!r.ok) throw new Error("warm-up failed " + r.status);
    const d = await r.json();
    state.speed = +rate(d.eval_count, d.eval_duration) || null;
    state.ready = true;
    console.log(`Sparky: ready. ${OLLAMA_MODEL}, ${THREADS} threads. Load ${secs(d.load_duration || 0)}, read ${d.prompt_eval_count} tokens at ${rate(d.prompt_eval_count, d.prompt_eval_duration)}/s, wrote ${d.eval_count} tokens at ${rate(d.eval_count, d.eval_duration)}/s`);
  } catch (e) {
    if (tries < 30) setTimeout(() => prepareOllama(tries + 1), 20000);
    else console.error("Sparky: Ollama not reachable:", e.message);
  }
}
prepareOllama();

// Check the Groq key works and pick a model it can use (the list of models changes over time).
async function prepareGroq(tries = 0) {
  if (!GROQ_KEY) return;
  try {
    const r = await fetch(`${GROQ_URL}/models`, { headers: { Authorization: `Bearer ${GROQ_KEY}` } });
    if (r.status === 401) return console.error("Sparky: Groq says the API key is not valid.");
    if (!r.ok) throw new Error("models " + r.status);
    const ids = ((await r.json()).data || []).filter((m) => m.active !== false).map((m) => m.id);
    if (!ids.includes(groqModel)) {
      // Not a chat model: speech, safety filters, embeddings and the like.
      const chat = ids.filter((m) => !/whisper|tts|speech|guard|embed|safeguard|playai|orpheus|compound|allam|prompt/i.test(m));
      console.log("Sparky: Groq models for this key:", ids.join(", ") || "(none)");
      const pick = ["llama-3.1-8b-instant", "llama-3.3-70b-versatile"].find((m) => ids.includes(m))
        || chat.find((m) => /instant|8b|mini|small|fast/i.test(m)) || chat.find((m) => /llama|gpt-oss|qwen|gemma|mixtral|kimi/i.test(m)) || chat[0];
      if (!pick) return console.error("Sparky: Groq has no chat model this key can use.");
      console.log(`Sparky: Groq does not offer ${groqModel}, using ${pick}.`);
      groqModel = pick;
    }
    state.ready = true;
    console.log(`Sparky: ready on Groq with ${groqModel}.`);
  } catch (e) {
    if (tries < 10) setTimeout(() => prepareGroq(tries + 1), 15000);
    else console.error("Sparky: Groq not reachable:", e.message);
  }
}
prepareGroq();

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

/* Stream a reply from Ollama to the browser, word by word. */
async function streamOllama(msgs, res, HEADERS) {
  if (state.waiting >= MAX_WAITING) return send(res, 200, { offline: true, busy: true }, HEADERS);
  state.waiting++;
  const ctl = new AbortController();
  const started = Date.now();
  let wrote = false;
  const first = setTimeout(() => { if (!wrote) ctl.abort(); }, FIRST_WORD_MS);
  const total = setTimeout(() => ctl.abort(), 75000);
  res.on("close", () => { if (!res.writableEnded) ctl.abort(); }); // kid closed the chat: stop thinking
  try {
    const r = await fetch(`${OLLAMA}/api/chat`, {
      method: "POST", signal: ctl.signal,
      body: JSON.stringify({ model: OLLAMA_MODEL, stream: true, keep_alive: "24h", messages: [{ role: "system", content: SYSTEM }, ...msgs], options: OPTIONS })
    });
    if (!r.ok || !r.body) throw new Error("ollama " + r.status);
    const dec = new TextDecoder();
    let buf = "", firstAt = 0;
    for await (const chunk of r.body) {
      buf += dec.decode(chunk, { stream: true });
      let nl;
      while ((nl = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, nl).trim();
        buf = buf.slice(nl + 1);
        if (!line) continue;
        const d = JSON.parse(line);
        const piece = d.message && d.message.content;
        if (piece) {
          if (!wrote) {
            wrote = true; firstAt = Date.now() - started;
            res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store, no-transform", "X-Accel-Buffering": "no", ...HEADERS });
          }
          res.write(piece);
        }
        // Timings only. We never log what kids type.
        if (d.done) console.log(`Sparky: answered in ${((Date.now() - started) / 1000).toFixed(1)}s (first word ${(firstAt / 1000).toFixed(1)}s, read ${d.prompt_eval_count} tokens, wrote ${d.eval_count} at ${rate(d.eval_count, d.eval_duration)}/s)`);
      }
    }
    if (wrote) res.end(); else send(res, 200, { offline: true }, HEADERS);
  } catch (e) {
    console.error("Sparky Ollama error:", e.name === "AbortError" ? "too slow, used a built-in answer" : e.message);
    if (wrote) res.end(); else send(res, 200, { offline: true }, HEADERS);
  } finally {
    clearTimeout(first); clearTimeout(total);
    state.waiting--;
  }
}

/* Stream a reply from Groq to the browser, word by word. */
async function streamGroq(msgs, res, HEADERS) {
  const ctl = new AbortController();
  const started = Date.now();
  let wrote = false;
  const first = setTimeout(() => { if (!wrote) ctl.abort(); }, 10000);
  const total = setTimeout(() => ctl.abort(), 40000);
  res.on("close", () => { if (!res.writableEnded) ctl.abort(); });
  try {
    const r = await fetch(`${GROQ_URL}/chat/completions`, {
      method: "POST", signal: ctl.signal,
      headers: { Authorization: `Bearer ${GROQ_KEY}`, "Content-Type": "application/json" },
      // Models that think before answering get told to think briefly, and enough room to finish the answer.
      body: JSON.stringify(Object.assign({ model: groqModel, stream: true, temperature: 0.4, max_tokens: 900, messages: [{ role: "system", content: SYSTEM }, ...msgs] },
        /gpt-oss/i.test(groqModel) ? { reasoning_effort: "low" } : {}))
    });
    if (r.status === 429) return send(res, 200, { offline: true, busy: true }, HEADERS);
    if (!r.ok || !r.body) throw new Error("groq " + r.status + " " + (await r.text().catch(() => "")).slice(0, 300));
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
    console.log(`Sparky: answered in ${((Date.now() - started) / 1000).toFixed(1)}s on Groq`);
    if (wrote) res.end(); else send(res, 200, { offline: true }, HEADERS);
  } catch (e) {
    console.error("Sparky Groq error:", e.name === "AbortError" ? "too slow, used a built-in answer" : e.message);
    if (wrote) res.end(); else send(res, 200, { offline: true }, HEADERS);
  } finally {
    clearTimeout(first); clearTimeout(total);
  }
}

function handle(req, res, HEADERS) {
  if (req.method === "GET") {
    return send(res, 200, client ? { brain: "claude", ready: true } : GROQ_KEY ? { brain: "groq", model: groqModel, ready: state.ready } : OLLAMA ? { brain: "ollama", model: OLLAMA_MODEL, threads: THREADS, ready: state.ready, tokensPerSecond: state.speed } : { brain: "built-in answers", ready: true }, HEADERS);
  }
  if (req.method !== "POST") return send(res, 405, { error: "POST only" }, HEADERS);
  if (!client && !((OLLAMA || GROQ_KEY) && state.ready)) return send(res, 200, { offline: true }, HEADERS);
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
    if (week) msgs[msgs.length - 1].content = `[The student is on Week ${week}: ${S.weeks[week - 1].title}]\n${msgs[msgs.length - 1].content}`;

    if (GROQ_KEY) return streamGroq(msgs, res, HEADERS);
    if (!client) return streamOllama(msgs, res, HEADERS);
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
