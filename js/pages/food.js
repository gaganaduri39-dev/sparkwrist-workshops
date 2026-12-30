/* Food drive page (food.html).
   Draws: the "Good cans" and "Please don't bring" lists from js/content.js (S.food.bring, S.food.dontBring),
   and wires the head's code lab: the real editor (CodeMirror 6, vendor/codemirror/cm.js, mounted by SW.editor
   in js/sw.js) and real Python (Skulpt, js/pyrun.js). Everything else on the page is static HTML.
   Needs js/content.js, js/ui.js, vendor/codemirror/cm.js and js/pyrun.js. */
(() => {
  const S = window.SPARK;
  const { esc, ph, fill } = UI;
  const icon = (name, size) => SW.icon(name, size);   // our own icons (js/sw-icons.js)

  // shadcn/ui Item (Basecoat .item, size xs): ItemMedia with our check or cross icon, then the words.
  const row = (t, ic) => `<li class="item" data-size="xs"><figure class="item-mark${ic === "xmark" ? " item-mark--no" : ""}">${icon(ic, 20)}</figure><section><span>${ph(fill(t))}</span></section></li>`;
  const yes = document.getElementById("food-yes");
  if (yes) yes.innerHTML = S.food.bring.map((t) => row(t, "check")).join("");
  // dontBring is one sentence ("Glass jars, expired or opened food, homemade food."): one row per item.
  const no = document.getElementById("food-no");
  if (no) no.innerHTML = S.food.dontBring.replace(/\.$/, "").split(/,\s*/)
    .map((t) => row(t.charAt(0).toUpperCase() + t.slice(1), "xmark")).join("");

  /* ---- The code lab: wristband.py ----
     The same wiring as the home page's lab (js/pages/home.js): Run or Ctrl + Enter runs what is in the editor
     in real Python (5 second limit) and Output shows what Python printed, nothing else. Start over puts the
     five lines back. With ?still=1 or reduced motion the code runs once as the page opens; otherwise Output
     waits for Run. A real Python error shows as a shadcn/ui Alert (Basecoat .alert), the same words and
     layout as the home lab and the app's editor. */
  const lab = document.getElementById("food-lab");
  if (lab) {
    const $ = (id) => document.getElementById(id);
    const box = $("food-code"), src = $("food-src"), out = $("food-out"), idle = $("food-idle"),
      note = $("food-note"), run = $("food-run"), reset = $("food-reset"), outBox = $("food-out-box");
    const still = document.documentElement.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const starter = src ? src.textContent : "";
    const WAIT = "Press Run to see what Python prints.";
    let ed = null, busy = false;
    const say = (text) => { idle.textContent = text; idle.hidden = !text; };
    const clear = () => { out.textContent = ""; note.innerHTML = ""; if (ed && ed.clearMark) ed.clearMark(); };
    const alertBox = (ic, title, body, bad) => `<div class="alert scroll-mb-24 text-base"${bad ? ' data-variant="destructive"' : ""}>${UI.icon(ic, 20, "size-5")}<h3 class="font-semibold">${esc(title)}</h3><section class="text-base">${body}</section></div>`;

    const go = async (e) => {
      if (busy || typeof PyRun === "undefined") return;
      busy = true;
      clear(); say("Running");
      out.setAttribute("aria-busy", "true");
      let r;
      try {
        const code = ed ? ed.get() : starter;
        r = await PyRun.run(code, { inputs: [], limitMs: 5000, onOut: (t) => { say(""); out.textContent += t; outBox.scrollTop = outBox.scrollHeight; } }).done;
      } catch (err) {
        r = { ok: false, out: "", error: { kind: "error", type: "Error", msg: String((err && err.message) || err) } };
      } finally {
        busy = false;
        out.removeAttribute("aria-busy");
        say("");
      }
      if (r.error && r.error.kind === "noinput") {
        note.innerHTML = alertBox("info", "This lab can't ask questions", `<p><code>input()</code> works in the workshop's code lab. Here, set the value on a line instead, like <code>cans = 3</code>.</p>`);
        if (!out.textContent) say("Nothing was printed.");
      } else if (r.error) {
        const ex = PyRun.explain(r.error);
        note.innerHTML = ex.raw
          ? alertBox("warn", "Something to fix", `<strong class="font-medium">What Python said:</strong><pre class="m-0 whitespace-pre-wrap break-words font-mono text-base leading-snug">${esc(ex.raw)}</pre><strong class="mt-2 font-medium">What it means:</strong><p>${esc(ex.hint)}</p>`, true)
          : alertBox("info", "Your program was stopped", `<p>${esc(ex.hint)}</p>`);
        if (ed && ed.markLine && r.error.line) ed.markLine(r.error.line);
        if (!out.textContent) say("Nothing was printed.");
      } else if (!r.out) {
        say("Your code ran, but it didn't print anything. Use print() to show something.");
      }
      // After a press of Run, bring the result into view if it is off screen (clear of the Ask Sparky button).
      if (e !== "open") {
        const last = note.firstElementChild || outBox;
        const at = last.getBoundingClientRect();
        if (at.bottom > innerHeight || at.top < 0) last.scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" });
      }
    };

    ed = SW.editor(box, { doc: starter, label: "wristband.py, Python code. Press Escape, then Tab, to leave it.", onRun: go, minLines: starter.split("\n").length, maxLines: 20 });
    if (ed) {   // the blue frame goes on top, so the line numbers do not cover its left side
      const ring = new CSSStyleSheet();
      ring.replaceSync(".sw-cm > .cm-editor.cm-focused { outline: none; } .sw-cm > .cm-editor.cm-focused::after { content: ''; position: absolute; inset: 0; z-index: 300; border: 3px solid #2F6FEB; pointer-events: none; }");
      box.shadowRoot.adoptedStyleSheets = [...box.shadowRoot.adoptedStyleSheets, ring];
    }
    run.addEventListener("click", go);
    reset.addEventListener("click", () => {
      if (busy) return;
      if (ed) ed.set(starter);
      clear(); say(WAIT);
      if (ed && matchMedia("(hover: hover)").matches) ed.focus();   // on a phone that would open the keyboard
    });
    // Ctrl + Enter from anywhere in the lab (inside the editor CodeMirror's own keymap runs it).
    lab.addEventListener("keydown", (e) => {
      if (e.defaultPrevented || e.key !== "Enter" || !(e.ctrlKey || e.metaKey)) return;
      e.preventDefault(); go();
    });
    // Start the Python runner the first time someone reaches the lab, so Run answers quickly.
    const warm = () => { if (typeof PyRun !== "undefined") PyRun.boot(); lab.removeEventListener("pointerenter", warm); lab.removeEventListener("focusin", warm); };
    lab.addEventListener("pointerenter", warm);
    lab.addEventListener("focusin", warm);

    if (still) go("open");
    else say(WAIT);
  }
})();
