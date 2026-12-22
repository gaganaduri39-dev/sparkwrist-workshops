/* Python in the browser.
 *
 * PyRun.run(code, opts)     run code; opts: { inputs, onOut, onAsk, limitMs } -> { done: Promise, stop(), answer(text) }
 * PyRun.test(code, inputs)  run with typed-in answers already filled in -> { out, error }
 * PyRun.check(code, checks) run a project's automatic checks -> [{ say, ok }]
 * PyRun.editor(root, opts)  the code editor (CodeMirror 6) with Run, Stop and a console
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

  /* The editor: CodeMirror 6 (vendor/codemirror/cm.js, window.SWEditor) with Run, Stop, Start over,
     an output panel, an answer field for input() and Python's errors in plain words.
     Layout: shadcn/ui's Playground example (MIT, design/research/github/raw/shadcn-playground/page.tsx,
     "edit" mode): the code with its label and the button row under it, the output in a bordered muted
     panel beside it when there is room (a container query, 48rem) and under it when there is not.
     Controls are Basecoat (btn, label, input, alert, alert-dialog, kbd); icons are our own set through UI.lucide.
     The API is the same as before: { get, set, run, stop, focus, note } plus { root, bar, end, main }
     so a screen can add its own button at the end of the row (end) or make Run a quiet button (main). */
  let edSeq = 0;
  function editor(root, opts = {}) {
    const starter = opts.starter || "";
    const n = ++edSeq, lu = UI.lucide;
    let saved = null;
    try { if (opts.storeKey) saved = localStorage.getItem(opts.storeKey); } catch { /* storage blocked */ }
    const first = opts.code != null ? opts.code : saved != null ? saved : starter;
    const canReset = !opts.readOnly && !!starter;
    root.innerHTML = `
      <div class="sw-ed @container" data-ed>
        <div class="grid gap-6 @3xl:grid-cols-2">
          <div class="flex min-w-0 flex-col gap-2">
            <div class="flex items-center justify-between gap-2">
              <p class="label" id="py-file-${n}">${esc(opts.file || "main.py")}</p>
              ${opts.readOnly ? '<p class="no-print text-sm text-muted-foreground">Read only</p>' : ""}
            </div>
            <div class="sw-cm" data-cm></div>
            <div class="flex flex-wrap items-center gap-2" data-ed-bar>
              <button type="button" class="btn" data-run aria-keyshortcuts="Control+Enter">${lu("play")}<span data-run-label>Run</span></button>
              ${canReset ? `<button type="button" class="btn" data-variant="secondary" data-reset>${lu("rotate-ccw")}Start over</button>` : ""}
              <span class="ms-auto flex flex-wrap items-center gap-2 empty:hidden" data-ed-end></span>
            </div>
            <p class="no-print text-sm text-muted-foreground">${opts.readOnly
              ? `<kbd class="kbd">Ctrl</kbd> + <kbd class="kbd">Enter</kbd> runs the code.`
              : `Tab adds 4 spaces. <kbd class="kbd">Ctrl</kbd> + <kbd class="kbd">Enter</kbd> runs your code. Press <kbd class="kbd">Esc</kbd>, then <kbd class="kbd">Tab</kbd>, to leave the editor.`}</p>
          </div>
          <div class="sw-ed-out flex min-w-0 flex-col gap-2">
            <p class="label" id="py-out-${n}">Output</p>
            <pre class="sw-ed-console min-h-24 max-h-[28rem] flex-1 overflow-auto whitespace-pre-wrap break-words rounded-md border bg-muted p-4 font-mono text-base leading-relaxed text-foreground" role="log" aria-live="polite" aria-labelledby="py-out-${n}" tabindex="0"></pre>
            <form class="sw-ed-ask grid gap-2" autocomplete="off" hidden>
              <label class="label" for="py-in-${n}">Your program is asking. Type your answer, then press Enter.</label>
              <div class="flex gap-2">
                <input class="input min-w-0 flex-1 font-mono text-base [font-variant-ligatures:none]" id="py-in-${n}" autocomplete="off" autocapitalize="off" spellcheck="false">
                <button type="submit" class="btn">Enter</button>
              </div>
            </form>
            <div class="sw-ed-err" hidden></div>
          </div>
        </div>
        ${canReset ? `
        <dialog class="alert-dialog" role="alertdialog" aria-labelledby="py-reset-h-${n}" aria-describedby="py-reset-p-${n}">
          <div>
            <header>
              <h2 id="py-reset-h-${n}">Start over with the starter code?</h2>
              <p id="py-reset-p-${n}">Your changes to this code will be erased.</p>
            </header>
            <footer>
              <button type="button" class="btn" data-variant="outline" data-keep>Keep my code</button>
              <button type="button" class="btn" data-erase>Start over</button>
            </footer>
          </div>
        </dialog>` : ""}
      </div>`;
    const box = root.querySelector(".sw-ed"), con = root.querySelector(".sw-ed-console");
    const ask = root.querySelector(".sw-ed-ask"), askIn = ask.querySelector("input"), errBox = root.querySelector(".sw-ed-err");
    const runBtn = root.querySelector("[data-run]"), runLabel = root.querySelector("[data-run-label]");
    const bar = root.querySelector("[data-ed-bar]"), end = root.querySelector("[data-ed-end]");
    let job = null, main = opts.main !== false;

    const store = (v) => { try { if (opts.storeKey) localStorage.setItem(opts.storeKey, v); } catch { /* storage blocked */ } };
    const cm = window.SWEditor.create(root.querySelector("[data-cm]"), {
      doc: first,
      readOnly: !!opts.readOnly,
      label: opts.label || "Python code",
      minLines: opts.minRows || 6,
      maxLines: opts.maxRows || 22,
      onRun: () => { if (!job) start(); },
      onChange: (v) => { store(v); if (opts.onChange) opts.onChange(v); }
    });

    const write = (text, cls) => {
      const span = document.createElement("span");
      if (cls === "py-dim") span.className = "sw-ed-dim text-muted-foreground";
      else if (cls === "py-typed") span.className = "sw-ed-typed font-semibold text-primary";
      else if (cls) span.className = cls;
      span.textContent = text;
      con.append(span);
      con.scrollTop = con.scrollHeight;
    };
    const look = () => {
      const running = !!job;
      runLabel.textContent = running ? "Stop" : "Run";
      runBtn.querySelector("svg").outerHTML = lu(running ? "square" : "play");
      if (running || !main) runBtn.setAttribute("data-variant", "outline"); else runBtn.removeAttribute("data-variant");
      runBtn.setAttribute("aria-keyshortcuts", running ? "" : "Control+Enter");
    };
    function busy(on) { box.classList.toggle("is-running", on); look(); }
    function clearErr() { errBox.hidden = true; errBox.innerHTML = ""; cm.clearMark(); }
    function showErr(error) {
      const ex = explain(error);
      if (!ex || error.kind === "stopped") { if (ex) write("\n[stopped]\n", "py-dim"); return; }
      errBox.hidden = false;
      // A real Python error: the destructive alert with what Python said (code type) and what it means.
      // A program that was stopped (too long, too much output, no more answers): a plain alert.
      errBox.innerHTML = ex.raw
        ? `<div class="alert" data-variant="destructive">${lu("circle-alert")}<h2>Something to fix</h2>
            <section class="grid gap-1"><p class="mb-0 font-medium">What Python said:</p><pre class="sw-ed-raw m-0 whitespace-pre-wrap break-words font-mono text-base leading-snug">${esc(ex.raw)}</pre>
            <p class="mt-2 mb-0 font-medium">What it means:</p><p class="sw-ed-hint">${esc(ex.hint)}</p></section></div>`
        : `<div class="alert">${lu("info")}<h2>Your program was stopped</h2><section><p class="sw-ed-hint">${esc(ex.hint)}</p></section></div>`;
      if (error.line) cm.markLine(error.line);
    }
    async function start() {
      con.textContent = ""; clearErr(); ask.hidden = true;
      const code = cm.get();
      if (!code.trim()) { write("Type some code first, then press Run.\n", "py-dim"); return null; }
      job = run(code, {
        onOut: (t) => write(t),
        onAsk: (prompt) => { write(prompt); ask.hidden = false; askIn.value = ""; askIn.focus(); }
      });
      busy(true);
      const mine = job;
      const r = await job.done;
      if (job === mine) { job = null; busy(false); ask.hidden = true; }
      if (r.error) showErr(r.error);
      else if (!r.out) write("(Your code ran, but it didn't print anything. Use print() to show something.)\n", "py-dim");
      if (opts.onRun) opts.onRun(r, code);
      return r;
    }
    ask.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!job) return;
      write(askIn.value + "\n", "py-typed");
      ask.hidden = true;
      job.answer(askIn.value);
      cm.focus();
    });
    runBtn.addEventListener("click", () => { if (job) job.stop(); else start(); });

    // Start over: straight away when nothing was changed, otherwise asked first in an alert dialog.
    const reset = root.querySelector("[data-reset]");
    if (reset) {
      const dlg = root.querySelector("dialog");
      const doReset = () => { cm.set(starter); con.textContent = ""; clearErr(); write("Press Run to see what your code prints.\n", "py-dim"); };
      reset.addEventListener("click", () => { if (cm.get() === starter) doReset(); else dlg.showModal(); });
      dlg.querySelector("[data-keep]").addEventListener("click", () => dlg.close());
      dlg.querySelector("[data-erase]").addEventListener("click", () => { dlg.close(); doReset(); cm.focus(); });
      dlg.addEventListener("close", () => { if (document.activeElement === document.body) reset.focus(); });
    }
    write("Press Run to see what your code prints.\n", "py-dim");
    look();
    return {
      get: () => cm.get(),
      set: (v) => cm.set(v),
      run: start,
      stop: () => { if (job) job.stop(); },
      focus: () => cm.focus(),
      note: (text, cls) => { con.textContent = ""; clearErr(); write(text, cls); },
      hasError: () => !errBox.hidden,
      main: (on) => { main = on !== false; look(); },
      root: box, bar, end, cm
    };
  }

  return { run, test, check, explain, editor, boot };
})();
