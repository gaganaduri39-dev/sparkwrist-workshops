/* Runs student Python with Skulpt (py/skulpt.min.js), inside a sandboxed iframe.
 * The iframe has no access to the site's cookies, storage or pages: it only gets code in
 * and sends text out through postMessage. js/pyrun.js is the other end.
 *
 *  in:  { cmd: "run", id, code, inputs?, limitMs?, maxOut? }  { cmd: "input", id, text }  { cmd: "stop" }
 *  out: { ev: "ready" }  { ev: "out", id, text }  { ev: "ask", id, prompt }  { ev: "done", id, ok, error? }
 */
(() => {
  let runId = 0, stopped = false, waiting = null;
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
        const tb = err.traceback || [];
        if (tb.length) line = tb[tb.length - 1].lineno || 0;
      } else msg = String(err && err.toString ? err.toString() : err);
    } catch (e) { msg = String(err); }
    const inner = /__(stopped|timeout|toomuch|noinput)__/.exec(msg);
    if (inner) return { kind: inner[1] };
    return { kind: "python", type, msg, line };
  }

  function start(m) {
    runId = m.id; stopped = false; waiting = null;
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
          say(String(prompt || "") + "\n");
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
      "*": () => {
        if (stopped) throw new Error("__stopped__");
        if (!waiting && Date.now() - mark > limit) throw new Error("__timeout__");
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
