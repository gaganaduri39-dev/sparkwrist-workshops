/* Python in the browser.
 *
 * PyRun.run(code, opts)     run code; opts: { inputs, onOut, onAsk, limitMs } -> { done: Promise, stop(), answer(text) }
 * PyRun.test(code, inputs)  run with typed-in answers already filled in -> { out, error }
 * PyRun.check(code, checks) run a project's automatic checks -> [{ say, ok }]
 * PyRun.editor(root, opts)  the code editor with Run, Stop and a console
 *
 * The Python itself runs inside a hidden, sandboxed iframe (py/runner.html), so student code
 * can never touch the page, the account or anyone's data.
 */
const PyRun = (() => {
  const esc = UI.esc;
  let frame = null, ready = null, seq = 0, cur = null;

  function boot() {
    if (ready) return ready;
    ready = new Promise((resolve) => {
      frame = document.createElement("iframe");
      frame.setAttribute("sandbox", "allow-scripts");
      frame.setAttribute("title", "Python runner");
      frame.setAttribute("aria-hidden", "true");
      frame.tabIndex = -1;
      frame.className = "py-frame";
      frame._ready = resolve;
      frame.src = "py/runner.html";
      document.body.appendChild(frame);
    });
    return ready;
  }
  function kill() { if (frame) frame.remove(); frame = null; ready = null; }

  window.addEventListener("message", (e) => {
    if (!frame || e.source !== frame.contentWindow) return;
    const m = e.data || {};
    if (!m.spk) return;
    if (m.ev === "ready") return frame._ready();
    if (!cur || m.id !== cur.id) return;
    if (m.ev === "out") { cur.out += m.text; if (cur.onOut) cur.onOut(m.text); }
    else if (m.ev === "ask") { if (cur.onAsk) cur.onAsk(m.prompt); }
    else if (m.ev === "done") { const c = cur; cur = null; c.finish({ ok: m.ok, error: m.error || null, out: c.out }); }
  });

  function run(code, opts = {}) {
    if (cur) cur.cancel();
    const job = { id: ++seq, out: "", onOut: opts.onOut, onAsk: opts.onAsk };
    job.done = new Promise((resolve) => { job.finish = resolve; });
    job.cancel = () => { if (cur === job) cur = null; job.finish({ ok: false, error: { kind: "stopped" }, out: job.out }); };
    cur = job;
    boot().then(() => { if (cur === job) frame.contentWindow.postMessage({ cmd: "run", id: job.id, code, inputs: opts.inputs || null, limitMs: opts.limitMs || 15000 }, "*"); });
    return {
      done: job.done,
      answer: (text) => { if (cur === job && frame) frame.contentWindow.postMessage({ cmd: "input", id: job.id, text }, "*"); },
      stop: () => {
        if (cur !== job) return;
        if (frame) frame.contentWindow.postMessage({ cmd: "stop" }, "*");
        // If the runner doesn't answer, throw it away and start a fresh one.
        setTimeout(() => { if (cur === job) { kill(); job.cancel(); } }, 1200);
      }
    };
  }

  const test = (code, inputs, limitMs = 4000) => run(code, { inputs: inputs || [], limitMs }).done;

  const strip = (code) => code.split("\n").map((l) => l.replace(/(^|\s)#.*$/, "$1")).join("\n");
  /* A check can look at the code ("src" / "not" patterns) and at what it prints when run with
     the given "inputs" ("out" / "notOut" patterns). "ends" means it must finish without errors. */
  async function check(code, checks) {
    const src = strip(code), runs = new Map(), res = [];
    for (const c of checks) {
      let ok = true;
      if (c.src && !new RegExp(c.src, c.flags || "").test(src)) ok = false;
      if (c.not && new RegExp(c.not, c.flags || "").test(src)) ok = false;
      if (ok && (c.inputs || c.out || c.notOut || c.ends)) {
        const key = JSON.stringify(c.inputs || []);
        if (!runs.has(key)) runs.set(key, await test(code, c.inputs || []));
        const r = runs.get(key);
        if (r.error && !(c.partial && r.error.kind === "noinput")) ok = false;
        if (c.out && !new RegExp(c.out, c.flags == null ? "i" : c.flags).test(r.out)) ok = false;
        if (c.notOut && new RegExp(c.notOut, "i").test(r.out)) ok = false;
      }
      res.push({ say: c.say, ok });
    }
    return res;
  }

  /* Turn a Python error into a hint a beginner can act on. The real error is shown too,
     because learning to read real error messages is part of learning to code. */
  function explain(err) {
    if (!err) return null;
    if (err.kind === "stopped") return { hint: "Stopped.", raw: "" };
    if (err.kind === "timeout") return { hint: "Your program ran for a long time, so we stopped it. Is there a loop that never ends? Check that something inside the loop changes.", raw: "" };
    if (err.kind === "toomuch") return { hint: "Your program printed a LOT, so we stopped it. Is a print inside a loop that never ends?", raw: "" };
    if (err.kind === "noinput") return { hint: "Your program asked for more answers than the check gave it.", raw: "" };
    const on = err.line ? ` on line ${err.line}` : "", t = err.type || "Error", m = err.msg || "";
    let hint = "Read the error below, then look at that line.";
    const name = (/name '([^']+)'/.exec(m) || [])[1];
    if (/Indentation|unindent|indent/i.test(t + m)) hint = `The spaces at the start of a line${on} don't line up. Lines inside an if, a loop or a function need 4 spaces, and they must all match.`;
    else if (/SyntaxError|ParseError|TokenError/.test(t)) hint = `Python couldn't read your code${on}. Check that line and the one above it for a missing colon :, a missing quote " or a missing bracket ).`;
    else if (t === "NameError") hint = `Python doesn't know ${name ? `"${name}"` : "that name"}${on}. Check the spelling and capital letters. If it's a word to print, it needs quotes. If it's a variable, make it before you use it.`;
    else if (t === "TypeError" && /concatenate|unsupported operand|must be str|can only|cannot/i.test(m)) hint = `You're mixing text and numbers${on}. Use int() to turn text into a number, or str() to turn a number into text.`;
    else if (t === "TypeError") hint = `Something${on} is the wrong kind of value. Check what's inside each variable with print().`;
    else if (t === "ValueError" && /int\(\)|literal/.test(m)) hint = `int() only works on digits like "42". ${on ? "Line " + err.line : "That line"} got something that isn't a whole number.`;
    else if (t === "IndexError") hint = `You asked for an item that isn't there${on}. Counting starts at 0, so the last item is at len(...) - 1.`;
    else if (t === "ZeroDivisionError") hint = `You divided by zero${on}. Check the number on the bottom.`;
    else if (t === "AttributeError") hint = `That value can't do that${on}. Check the spelling after the dot.`;
    else if (t === "KeyError") hint = `That key isn't in the dictionary${on}. Check the spelling.`;
    return { hint, raw: `${t}: ${m}${on}` };
  }

  /* The editor: a text box with line numbers, Tab that types 4 spaces, Run, Stop and a console. */
  function editor(root, opts = {}) {
    const starter = opts.starter || "";
    let saved = null;
    try { if (opts.storeKey) saved = localStorage.getItem(opts.storeKey); } catch { /* storage blocked */ }
    const first = opts.code != null ? opts.code : saved != null ? saved : starter;
    root.innerHTML = `
      <div class="py">
        <div class="py-bar">
          <span class="py-file">${esc(opts.file || "main.py")}</span>
          <button type="button" class="py-btn py-run" data-run>${UI.icon("arrow", 16)}<span>Run</span></button>
          <button type="button" class="py-btn py-stop" data-stop hidden><span>Stop</span></button>
          ${opts.readOnly || !starter ? "" : '<button type="button" class="py-btn py-quiet" data-reset><span>Start over</span></button>'}
        </div>
        <div class="py-edit">
          <pre class="py-lines" aria-hidden="true">1</pre>
          <textarea class="py-code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="${esc(opts.label || "Python code")}" ${opts.readOnly ? "readonly" : ""}></textarea>
        </div>
        <div class="py-out">
          <p class="py-out-head">Output</p>
          <pre class="py-console" role="log" aria-live="polite" aria-label="Program output" tabindex="0"></pre>
          <form class="py-ask" hidden><label class="sr" for="py-in-${seq + 1}">Type your answer</label><input id="py-in-${seq + 1}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type here, then press Enter"><button type="submit" class="py-btn">Enter</button></form>
          <div class="py-err" role="status" hidden></div>
        </div>
        ${opts.readOnly ? "" : '<p class="py-tip">Tab types 4 spaces. Ctrl + Enter runs your code. Press Esc, then Tab, to leave the editor.</p>'}
      </div>`;
    const ta = root.querySelector(".py-code"), lines = root.querySelector(".py-lines"), con = root.querySelector(".py-console");
    const ask = root.querySelector(".py-ask"), askIn = ask.querySelector("input"), errBox = root.querySelector(".py-err");
    const runBtn = root.querySelector("[data-run]"), stopBtn = root.querySelector("[data-stop]");
    let job = null, escaped = false;

    function sync() {
      const n = ta.value.split("\n").length;
      lines.textContent = Array.from({ length: n }, (_, i) => i + 1).join("\n");
      ta.rows = Math.max(opts.minRows || 6, Math.min(opts.maxRows || 22, n + 1));
      lines.scrollTop = ta.scrollTop;
    }
    function changed() {
      sync();
      try { if (opts.storeKey) localStorage.setItem(opts.storeKey, ta.value); } catch { /* storage blocked */ }
      if (opts.onChange) opts.onChange(ta.value);
    }
    const put = (text) => { ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, "end"); changed(); };
    ta.value = first;
    sync();
    ta.addEventListener("input", changed);
    ta.addEventListener("scroll", () => { lines.scrollTop = ta.scrollTop; });
    ta.addEventListener("keydown", (e) => {
      if (opts.readOnly) return;
      if (e.key === "Escape") { escaped = true; return; }
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); start(); return; }
      const s = ta.selectionStart, v = ta.value;
      const ls = v.lastIndexOf("\n", s - 1) + 1, before = v.slice(ls, s);
      if (e.key === "Tab" && !escaped) {
        e.preventDefault();
        if (e.shiftKey) { const cut = Math.min(4, /^ */.exec(v.slice(ls))[0].length); if (cut) { ta.setRangeText("", ls, ls + cut, "end"); ta.selectionStart = ta.selectionEnd = Math.max(ls, s - cut); changed(); } }
        else put(" ".repeat(4 - (before.length % 4)));
      } else if (e.key === "Enter" && s === ta.selectionEnd) {
        e.preventDefault();
        const ind = /^ */.exec(before)[0];
        put("\n" + ind + (/:\s*$/.test(before) ? "    " : ""));
      } else if (e.key === "Backspace" && s === ta.selectionEnd && before.length && /^ +$/.test(before)) {
        e.preventDefault();
        const cut = ((before.length - 1) % 4) + 1;
        ta.setRangeText("", s - cut, s, "end"); changed();
      }
      escaped = false;
    });

    const write = (text, cls) => {
      const span = document.createElement("span");
      if (cls) span.className = cls;
      span.textContent = text;
      con.append(span);
      con.scrollTop = con.scrollHeight;
    };
    function busy(on) {
      runBtn.hidden = on; stopBtn.hidden = !on;
      root.querySelector(".py").classList.toggle("is-running", on);
    }
    function showErr(error) {
      const ex = explain(error);
      if (!ex || error.kind === "stopped") { if (ex) write("\n[stopped]\n", "py-dim"); return; }
      errBox.hidden = false;
      errBox.innerHTML = `<p><strong>Something to fix.</strong> ${esc(ex.hint)}</p>${ex.raw ? `<p class="py-raw">${esc(ex.raw)}</p>` : ""}`;
      if (error.line) { const ls = ta.value.split("\n"); let a = 0; for (let i = 0; i < error.line - 1 && i < ls.length; i++) a += ls[i].length + 1; if (!opts.readOnly && error.line <= ls.length) ta.setSelectionRange(a, a + ls[error.line - 1].length); }
    }
    async function start() {
      con.textContent = ""; errBox.hidden = true; ask.hidden = true;
      if (!ta.value.trim()) { write("Type some code first, then press Run.\n", "py-dim"); return null; }
      busy(true);
      job = run(ta.value, {
        onOut: (t) => write(t),
        onAsk: (prompt) => { write(prompt); ask.hidden = false; askIn.value = ""; askIn.focus(); }
      });
      const mine = job;
      const r = await job.done;
      if (job === mine) { job = null; busy(false); ask.hidden = true; }
      if (r.error) showErr(r.error);
      else if (!r.out) write("(Your code ran, but it didn't print anything. Use print() to show something.)\n", "py-dim");
      if (opts.onRun) opts.onRun(r, ta.value);
      return r;
    }
    ask.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!job) return;
      write(askIn.value + "\n", "py-typed");
      ask.hidden = true;
      job.answer(askIn.value);
    });
    runBtn.addEventListener("click", start);
    stopBtn.addEventListener("click", () => { if (job) job.stop(); });
    const reset = root.querySelector("[data-reset]");
    if (reset) reset.addEventListener("click", () => {
      if (ta.value !== starter && !confirm("Start over with the starter code? Your changes here will be erased.")) return;
      ta.value = starter; changed(); con.textContent = ""; errBox.hidden = true;
    });
    return {
      get: () => ta.value,
      set: (v) => { ta.value = v; changed(); },
      run: start,
      stop: () => { if (job) job.stop(); },
      focus: () => ta.focus(),
      note: (text, cls) => { con.textContent = ""; errBox.hidden = true; write(text, cls); }
    };
  }

  return { run, test, check, explain, editor, boot };
})();
