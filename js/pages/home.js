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
    const words = me.role === "leader" ? "Open the run sheets" : "Go to my page";
    act.innerHTML = `<a class="sw-afb" href="app.html" data-afb><span class="sw-afb-label">${words}</span><span class="sw-afb-fill" aria-hidden="true"></span><span class="sw-afb-over" aria-hidden="true"><span>${words}</span></span><span class="sw-afb-icon" aria-hidden="true"><span data-icon="arrow" data-icon-size="22"></span><span data-icon="arrow" data-icon-size="22"></span></span></a>
      <button type="button" class="sw-btn sw-btn--secondary hero-second" id="home-out">Log out ${esc(me.name)}</button>`;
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

  /* ---- What they learn, moving ----
     Element from: Bundui "Marquee Effect" (21st.dev/@bundui/components/marquee-effect): two bands of colour, one
     going left and one going right, each with its words four times so the loop never shows a gap. The movement is a
     CSS animation (css/site.css 5), so it stops for people who asked for less motion. Only the first copy is read out. */
  const strips = document.getElementById("home-strips"), words = (S.home && S.home.strip) || [];
  if (strips && words.length) {
    const ART = [["code", "shield", "laptop", "arrows", "window", "wrench", "cursor", "phone"], ["passport", "key", "window", "phish", "mail", "pen", "qr", "backpack"]];   // the first set reads on yellow, the second on blue
    const half = Math.ceil(words.length / 2);
    const run = (list, art, hide) => `<ul class="strip-run"${hide ? ' aria-hidden="true"' : ""}>${list.map(([, w], i) => `<li>${esc(w)}<img src="assets/art/${art[i % art.length]}.svg?v=63" width="320" height="320" alt=""></li>`).join("")}</ul>`;
    const band = (list, art) => `<div class="strip">${run(list, art)}${run(list, art, true).repeat(3)}</div>`;
    strips.innerHTML = band(words.slice(0, half), ART[0]) + band(words.slice(half), ART[1])
      + `<button type="button" class="strips-stop" aria-label="Stop the moving words"><span data-icon="pause" data-icon-size="18"></span></button>`;
    const stop = strips.querySelector(".strips-stop");
    stop.addEventListener("click", () => {
      const off = strips.classList.toggle("is-stopped");
      stop.setAttribute("aria-label", off ? "Start the moving words" : "Stop the moving words");
      stop.firstElementChild.innerHTML = SW.icon(off ? "play" : "pause", 18);
    });
  }

  /* ---- The six projects ----
     Element from: UptimeRobot's ring cards (uptimerobot.com/03-section; css/site.css 7). Titles and words from
     js/content.js; here only which picture and which ground each one gets. The whole card opens that week. */
  const weeksBox = document.getElementById("home-weeks");
  if (weeksBox && S.weeks) {
    const LOOK = { 1: ["passport", ""], 2: ["key", "is-soft"], 3: ["arrows", "is-sun"], 4: ["shield", "is-sun"], 5: ["phish", ""], 6: ["wrench", "is-soft"] };
    const SHORT = {
      1: "Asks for two made-up words and a number, then prints an agent file.",
      2: "A vault game that locks after 7 wrong guesses.",
      3: "Turns any message into a secret, and back again.",
      4: "Works out how many guesses a password would take.",
      5: "Shows a message and asks: phish or real?",
      6: "Every tool behind one menu, presented on Showcase Day."
    };
    weeksBox.innerHTML = S.weeks.map((w) => {
      const [art, ground] = LOOK[w.n] || ["code", ""];
      return `<li><a class="ring" href="learn.html#week-${w.n}">
        <span class="ring-art ${ground}"><img src="assets/art/${art}.svg?v=63" width="320" height="320" alt=""></span>
        <span class="ring-words"><h3>${esc(w.task && w.task.title || w.title)}</h3><p>${esc(SHORT[w.n] || w.do || "")}</p><span class="round" aria-hidden="true">${SW.icon("arrow", 20)}</span></span>
      </a></li>`;
    }).join("");
  }

  /* ---- Who runs it: the names, large ---- */
  const team = document.getElementById("home-team");
  const adults = [["Mr. Thomas Mosley", "FBLA adviser"], ["Mr. Rayvan Watson", "Computer science teacher"]];
  if (team) team.innerHTML = [...(S.team || []).map((p) => [p.name, p.role]), ...adults].map(([name, role]) => `<li><h3>${esc(name)}</h3><p>${esc(role)}</p></li>`).join("");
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
