/* Home page (index.html). Draws, from js/content.js:
   - the hero's Week 3 code lab: a CodeMirror 6 editor (vendor/codemirror/cm.js) and real Python
     (Skulpt, js/pyrun.js); Run or Ctrl + Enter
   - the logged-in welcome in the hero (who is logged in on this laptop)
   - the six weeks as a vertical feature switcher: what students do, learn and build (no code here,
     the hero already shows real code)
   - who runs it, and four FAQ answers
   Tabs, indents and [data-icon] are wired by js/sw.js on DOMContentLoaded, which fires after this
   file runs. Needs js/content.js, js/ui.js, js/auth.js, js/pyrun.js, vendor/codemirror/cm.js. */
(() => {
  const S = window.SPARK;
  const { esc, fill } = UI;
  const html = document.documentElement;
  const me = typeof Auth !== "undefined" && Auth.current();

  /* ---- Hero: someone is logged in on this laptop ---- */
  const act = document.getElementById("hero-actions");
  if (me && act) {
    act.innerHTML = `<a class="sw-btn sw-btn--primary sw-btn--lg home-cta" href="app.html">${me.role === "leader" ? "Open the run sheets" : "Go to my page"} <span class="sw-btn-arrow" data-icon="arrow" aria-hidden="true"></span></a>
      <button type="button" class="home-quiet" id="home-out">Log out ${esc(me.name)}</button>`;
    document.getElementById("home-out").addEventListener("click", () => { Auth.signOut().then(() => location.reload()); });
  }

  /* ---- Hero: the Week 3 code lab ----
     Real software, nothing imitated: the editor is CodeMirror 6 (vendor/codemirror/cm.js exposes
     window.SWEditor: line numbers, Python highlighting, bracket matching, undo, Tab indents,
     Ctrl + Enter runs) and the code runs in real Python, the site's Skulpt runner (js/pyrun.js,
     a sandboxed py/runner.html frame). "Meet at noon" with key 3 prints "Secret: PHHW DW QRRQ".
     The frame around them is a port of shadcn/ui's Playground example (see the comment in index.html).
     The result of a run is a shadcn/ui Alert (Basecoat .alert, the same words and layout as the app's
     editor, js/pyrun.js): a plain one when the secret is printed or the program was stopped, the
     destructive one only for a real Python error, with what Python said. Icons: ours (js/sw-icons.js).
     Without JavaScript the page shows a plain copy of caesar.py and the output Python prints for it.
     With ?still=1 or reduced motion the code is run once as the page opens, so the lab reads finished;
     otherwise the output waits for Run. */
  const lab = document.getElementById("lab");
  if (lab) {
    const $ = (id) => document.getElementById(id);
    const box = $("lab-code"), src = $("lab-src"), out = $("lab-out"), idle = $("lab-idle"),
      note = $("lab-note"), run = $("lab-run"), reset = $("lab-reset"), outBox = out.parentElement;
    const still = html.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const starter = src ? src.textContent : "";
    const WAIT = "Press Run to see what Python prints.";
    let ed = null, busy = false;
    const say = (text) => { idle.textContent = text; idle.hidden = !text; };
    const clear = () => { out.textContent = ""; note.innerHTML = ""; if (ed && ed.clearMark) ed.clearMark(); };
    // shadcn/ui Alert as Basecoat markup: icon, title, then the description in a <section>.
    const alertBox = (icon, title, body, bad) => `<div class="alert scroll-mb-24 text-base"${bad ? ' data-variant="destructive"' : ""}>${UI.icon(icon, 20, "size-5")}<h3 class="font-semibold">${esc(title)}</h3><section class="text-base">${body}</section></div>`;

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
        // input() needs someone to answer it. This lab has no answer field (the workshop's code lab does).
        note.innerHTML = alertBox("info", "This lab can't ask questions", `<p><code>input()</code> works in the workshop's code lab. Here, set the value on a line instead, like <code>name = "Sam"</code>.</p>`);
        if (!out.textContent) say("Nothing was printed.");
      } else if (r.error) {
        const ex = PyRun.explain(r.error);
        // A real Python error: what Python said (code type), then what it means. A stopped program: a plain alert.
        note.innerHTML = ex.raw
          ? alertBox("warn", "Something to fix", `<strong class="font-medium">What Python said:</strong><pre class="m-0 whitespace-pre-wrap break-words font-mono text-base leading-snug">${esc(ex.raw)}</pre><strong class="mt-2 font-medium">What it means:</strong><p>${esc(ex.hint)}</p>`, true)
          : alertBox("info", "Your program was stopped", `<p>${esc(ex.hint)}</p>`);
        if (ed && ed.markLine && r.error.line) ed.markLine(r.error.line);
        if (!out.textContent) say("Nothing was printed.");
      } else if (!r.out) {
        say("Your code ran, but it didn't print anything. Use print() to show something.");
      } else if (/Secret:/.test(r.out)) {
        note.innerHTML = alertBox("circle-check", "You wrote a secret message.", "<p>Now put the secret on line 11 and set the key on line 12 to 23. It turns back into the message.</p>");
      }
      // After a press of Run (not the run that opens a still page), bring the result into view if it is off screen
      // (scroll-mb-24 keeps it clear of the Ask Sparky button in the corner).
      if (e !== "open") {
        const last = note.firstElementChild || out.parentElement;
        const at = last.getBoundingClientRect();
        if (at.bottom > innerHeight || at.top < 0) last.scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" });
      }
    };

    /* CodeMirror writes its stylesheet with style-mod. Mounted in the page itself, style-mod adds a <style>
       element, which the Content-Security-Policy blocks (style-src 'self'), so the editor would show unstyled.
       Inside a shadow root it uses adoptedStyleSheets (CSSOM) instead, which the policy allows. */
    if (window.SWEditor && box && box.attachShadow && typeof CSSStyleSheet !== "undefined" && "adoptedStyleSheets" in Document.prototype) {
      box.textContent = "";
      const shadow = box.attachShadow({ mode: "open" });
      const frame = new CSSStyleSheet();
      frame.replaceSync(":host { display: flex; flex-direction: column; min-width: 0; }"
        + " .home-cm { flex: 1; display: flex; min-width: 0; min-height: 0; }"
        + " .home-cm > .cm-editor { flex: 1; min-width: 0; border-radius: 0; }"
        + " .home-cm > .cm-editor.cm-focused { outline-offset: -3px; }");
      shadow.adoptedStyleSheets = [frame];
      const mount = document.createElement("div");
      mount.className = "home-cm";
      shadow.append(mount);
      // The editor keeps the height of the starter code when the code gets shorter, and scrolls past 20 lines.
      ed = window.SWEditor.create(mount, { doc: starter, label: "caesar.py, Python code", onRun: go, minLines: starter.split("\n").length, maxLines: 20 });
    }
    run.addEventListener("click", go);
    // Start over: the starter code again, and an empty output.
    reset.addEventListener("click", () => {
      if (busy) return;
      if (ed) ed.set(starter);
      clear(); say(WAIT);
      if (ed) ed.focus();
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
    else { out.textContent = ""; say(WAIT); }
  }

  /* ---- The six weeks ----
     Words only: what students do, what they learn, the "I can" skills and the project. The hero
     already shows real code, so these panels don't repeat a code window. */
  const weeksBox = document.getElementById("home-weeks");
  if (weeksBox && S.weeks) {
    const tabs = S.weeks.map((w, i) => `<button type="button" class="sw-tab" role="tab" id="wk-tab-${w.n}" aria-controls="wk-${w.n}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}>Week ${w.n}: ${esc(w.title)}</button>`).join("");
    const panels = S.weeks.map((w) => {
      const skills = (w.skills || []).map((k) => S.skills && S.skills[k]).filter(Boolean);
      return `<div class="sw-tabs-panel home-wk-panel" role="tabpanel" id="wk-${w.n}" aria-labelledby="wk-tab-${w.n}" tabindex="0">
        <h3 class="home-wk-title">Week ${w.n}: ${esc(w.title)}</h3>
        <p class="home-wk-do">${esc(w.do || "")}</p>
        <div class="home-wk-grid">
          ${w.learn ? `<div><h4 class="home-wk-sub">What they learn</h4><p>${esc(w.learn)}</p></div>` : ""}
          ${skills.length ? `<div><h4 class="home-wk-sub">By the end of the week</h4><ul class="item-group" role="list">${skills.map((k) => `<li class="item" data-size="xs"><figure class="item-mark"><span data-icon="check" aria-hidden="true"></span></figure><section><span>${esc(k.can)}</span></section></li>`).join("")}</ul></div>` : ""}
        </div>
        ${w.task && w.task.title ? `<p class="home-wk-project"><strong>Project:</strong> ${esc(w.task.title)}</p>` : ""}
      </div>`;
    }).join("");
    weeksBox.innerHTML = `<div class="sw-tabs sw-tabs--vertical sw-tabs--stack home-wk" data-tabs>
      <div class="sw-tabs-list" role="tablist" aria-label="What students build" aria-orientation="vertical">${tabs}</div>
      <div class="sw-tabs-panels">${panels}</div>
    </div>`;
  }

  /* ---- Who runs it ---- */
  const team = document.getElementById("home-team");
  // shadcn/ui Item (Basecoat .item, size xs), ItemTitle only: one row per name. The card's own first line already says
  // who they are (Bridgeland High School students), so no icon and no second line repeated three times.
  if (team) team.innerHTML = (S.team || []).map((p) => `<li class="item" data-size="xs"><section><h3>${esc(p.name)}</h3></section></li>`).join("");
  // The card's footer button writes to the address in js/content.js.
  const teamMail = document.getElementById("home-team-mail");
  if (teamMail && S.email && !UI.isPh(S.email)) teamMail.href = "mailto:" + S.email;

  /* ---- Four questions, answers from js/content.js ---- */
  const ASK = ["Does it cost anything?", "Do students need any coding experience?", "Do they need a laptop?", "What if my student misses a week?"];
  const faq = document.getElementById("home-faq");
  if (faq) faq.innerHTML = ASK.map((q) => (S.faq || []).find((f) => f.q === q)).filter(Boolean).map((f) => `<details class="sw-faq-item">
      <summary><span class="sw-faq-q">${esc(f.q)}</span><span class="sw-faq-icon" aria-hidden="true"></span></summary>
      <div class="sw-faq-a"><p>${esc(fill(f.a))}</p></div>
    </details>`).join("");
})();
