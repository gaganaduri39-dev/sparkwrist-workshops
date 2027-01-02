/* Runs student Python with Skulpt (py/skulpt.min.js), inside a sandboxed iframe.
 * The iframe has no access to the site's cookies, storage or pages: it only gets code in
 * and sends text out through postMessage. js/pyrun.js is the other end.
 *
 *  in:  { cmd: "run", id, code, inputs?, quiet?, files?, limitMs?, maxOut? }  { cmd: "input", id, text }  { cmd: "stop" }
 *       quiet  leave the questions of input() out of what comes back (the practice problems compare only what
 *              the program prints)
 *       files  { name: "python source" }: small modules the code can import, like  from case import log
 *  out: { ev: "ready" }  { ev: "out", id, text }  { ev: "ask", id, prompt }  { ev: "done", id, ok, error? }
 */
(() => {
  let runId = 0, stopped = false, waiting = null;

  /* Skulpt pauses on every step of a loop, so a loop that never ends can be stopped. Its own way of carrying on
     after a pause is a timer, and browsers slow timers down inside a frame like this one: each loop step took
     about 30ms, so a loop of 1,000 steps ran out of time. We carry on straight away instead, and hand control
     back to the browser every 30ms through a message channel (which is not slowed down), so the Stop button
     still gets through and the page stays responsive. */
  const chan = new MessageChannel();
  let wake = null, lastBreath = 0;
  chan.port1.onmessage = () => { const w = wake; wake = null; if (w) w(); };
  const breathe = () => new Promise((resolve) => { wake = resolve; chan.port2.postMessage(0); });
  const post = (m) => parent.postMessage(Object.assign({ spk: 1 }, m), "*");
  const read = (f) => {
    if (!Sk.builtinFiles || !Sk.builtinFiles.files[f]) throw "File not found: '" + f + "'";
    return Sk.builtinFiles.files[f];
  };

  function describe(err) {
    const m = err && err.message;
    if (typeof m === "string" && /^__\w+__$/.test(m)) return { kind: m.replace(/_/g, "") };
    let type = "Error", msg = "", line = 0;
    try {
      if (err && err.tp$name) {
        type = err.tp$name;
        const a = err.args ? Sk.ffi.remapToJs(err.args) : [];
        msg = a.length ? String(a[0]) : "";
        // Skulpt lists the innermost call first, and that is where the mistake is. Lines of a module the run brought
        // along (from case import ...) are left out, because students can't see those.
        const tb = err.traceback || [], own = tb.find((x) => !/src\/lib\//.test(x.filename || "")) || tb[0];
        if (own) line = own.lineno || 0;
      } else msg = String(err && err.toString ? err.toString() : err);
    } catch (e) { msg = String(err); }
    const inner = /__(stopped|timeout|toomuch|noinput)__/.exec(msg);
    if (inner) return { kind: inner[1] };
    return { kind: "python", type, msg, line };
  }

  const given = new Set();   // the modules the last run brought along, so the next run never sees them
  const LIB = (name) => "src/lib/" + name + ".py";
  function start(m) {
    runId = m.id; stopped = false; waiting = null;
    given.forEach((f) => { delete Sk.builtinFiles.files[f]; });
    given.clear();
    Object.keys(m.files || {}).forEach((name) => {
      if (!/^[a-z_]\w*$/.test(name) || Sk.builtinFiles.files[LIB(name)]) return;   // never over one of Python's own modules
      Sk.builtinFiles.files[LIB(name)] = String(m.files[name]);
      given.add(LIB(name));
    });
    const limit = m.limitMs || 15000, maxOut = m.maxOut || 20000;
    const scripted = Array.isArray(m.inputs) ? m.inputs.map(String) : null;
    let out = 0, mark = Date.now();
    const say = (t) => { out += t.length; if (out > maxOut) throw new Error("__toomuch__"); post({ ev: "out", id: m.id, text: t }); };
    Sk.configure({
      output: say,
      read,
      inputfunTakesPrompt: true,
      inputfun: (prompt) => {
        if (scripted) {
          if (!scripted.length) throw new Error("__noinput__");
          // Checks only show the question, so "what did the program print?" isn't fooled by the typed answer.
          if (!m.quiet) say(String(prompt || "") + "\n");
          return scripted.shift();
        }
        return new Promise((resolve, reject) => {
          waiting = { resolve: (v) => { mark = Date.now(); Sk.execStart = new Date(); resolve(v); }, reject };
          post({ ev: "ask", id: m.id, prompt: String(prompt || "") });
        });
      },
      __future__: Sk.python3,
      execLimit: limit,
      yieldLimit: 60,
      killableWhile: true,
      killableFor: true
    });
    Sk.execStart = new Date();
    Sk.misceval.asyncToPromise(() => Sk.importMainWithBody("<stdin>", false, m.code, true), {
      "*": (susp) => {
        if (stopped) throw new Error("__stopped__");
        if (!waiting && Date.now() - mark > limit) throw new Error("__timeout__");
        const kind = susp && susp.data && susp.data.type;
        if (kind === "Sk.delay" || kind === "Sk.yield") {
          const now = Date.now();
          if (now - lastBreath < 30) return Promise.resolve().then(() => susp.resume());
          lastBreath = now;
          return breathe().then(() => susp.resume());
        }
      }
    }).then(
      () => post({ ev: "done", id: m.id, ok: true }),
      (err) => {
        const d = describe(err);
        if (d.kind === "python" && d.type === "TimeLimitError") d.kind = "timeout";
        post({ ev: "done", id: m.id, ok: false, error: d });
      }
    );
  }

  addEventListener("message", (e) => {
    if (e.source !== parent) return;
    const m = e.data || {};
    if (m.cmd === "run") start(m);
    else if (m.cmd === "stop") {
      stopped = true;
      if (waiting) { const w = waiting; waiting = null; w.reject(new Error("__stopped__")); }
    } else if (m.cmd === "input" && waiting && m.id === runId) {
      const w = waiting; waiting = null; w.resolve(String(m.text));
    }
  });
  post({ ev: "ready" });
})();
