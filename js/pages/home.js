/* Home page (index.html). Draws, from js/content.js:
   - the hero editor's cipher.py lines, and its one-time run (types "Meet at noon", prints the secret)
   - the logged-in welcome in the hero (who is logged in on this laptop)
   - the six week tabs, each with that week's real lesson code
   - who runs it, and four FAQ answers
   Components (tabs, copy buttons, code-window footers, indents) are wired by js/sw.js on DOMContentLoaded,
   which fires after this file runs. Needs js/content.js, js/ui.js, js/auth.js. */
(() => {
  const S = window.SPARK;
  const { esc, fill, py } = UI;
  const html = document.documentElement;
  const quiet = () => html.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const me = typeof Auth !== "undefined" && Auth.current();
  const lines = (code) => code.replace(/\s+$/, "").split("\n").map((l) => `<li><code>${py(l) || " "}</code></li>`).join("");
  const count = (code) => code.replace(/\s+$/, "").split("\n").length;

  /* ---- Hero: someone is logged in on this laptop ---- */
  const login = document.getElementById("hero-actions");
  if (me && login) {
    login.innerHTML = `<a class="btn btn-primary btn-lg" href="app.html">${me.role === "leader" ? "Open the leader hub" : "Go to my map"}</a>
      <p class="home-hero-login">Logged in as ${esc(me.name)}. <button type="button" class="btn btn-link home-out-btn" id="home-out">Log out</button></p>`;
    document.getElementById("home-out").addEventListener("click", () => { Auth.signOut().then(() => location.reload()); });
  }

  /* ---- Hero: the Week 3 cipher, in the editor students use ---- */
  const prog = (S.home.tryIt.programs || []).find((p) => p.file === "cipher.py");
  const heroCode = document.getElementById("hero-code");
  if (prog && heroCode) {
    heroCode.innerHTML = lines(prog.code);
    heroCode.setAttribute("aria-label", `Python code, ${count(prog.code)} lines`);
  }
  const box = document.querySelector("[data-run]");
  if (box) {
    const typed = box.querySelector("[data-typed]"), result = box.querySelector("[data-result]"), again = box.querySelector("[data-run-again]");
    const text = typed.textContent;
    let timer;
    // Still or reduced motion: the finished run is simply there, and there is nothing to replay.
    if (quiet()) again.hidden = true;
    else {
      typed.textContent = "";                 // start empty, so the finished output never flashes first
      result.classList.add("is-waiting");
    }
    const run = () => {
      if (quiet()) return;
      let i = 0;
      clearTimeout(timer);
      typed.textContent = "";
      result.classList.remove("fade-in");
      result.classList.add("is-waiting");     // the line keeps its place, so nothing below jumps
      box.classList.add("is-running");        // a still caret after the typed letters
      (function type() {
        typed.textContent = text.slice(0, ++i);
        if (i < text.length) { timer = setTimeout(type, 100); return; }
        timer = setTimeout(() => {
          box.classList.remove("is-running");
          result.classList.remove("is-waiting");
          void result.offsetWidth;
          result.classList.add("fade-in");
        }, 300);
      })();
    };
    again.addEventListener("click", run);
    if (!quiet()) timer = setTimeout(run, 600);   // after the hero copy has arrived
  }

  /* ---- The six weeks ----
     The code in each window is a real program from that week's lesson in js/content.js.
     "python" and "safe" are the week's two topics, in the words of S.teach.tracks. */
  const fromLesson = (w, start) => ((w.walkthrough || []).find((s) => s.code && s.code.startsWith(start)) || {}).code;
  const WEEKS = [
    { file: "codename.py", code: () => ((S.home.tryIt.programs || []).find((p) => p.file === "codename.py") || {}).code, python: "Print, input and variables", safe: "Private info: why you use a codename online" },
    { file: "guess.py", code: (w) => fromLesson(w, "secret = 7"), python: "If, elif, else and while loops", safe: "Brute force: why a 4-digit PIN is a weak lock" },
    { file: "shift.py", code: (w) => fromLesson(w, "alphabet = "), python: "Strings and for loops", safe: "Encryption: scrambling a message with a key" },
    { file: "double.py", code: (w) => fromLesson(w, "def double"), python: "Functions", safe: "Strong passwords: why length beats symbols" },
    { file: "red_flags.py", code: (w) => fromLesson(w, "flags = [\"a rush\""), python: "Lists", safe: "Phishing: the red flags, and how to read a web address" },
    { file: "menu.py", code: (w) => fromLesson(w, "def say_hi"), python: "Debugging, and explaining your code", safe: "Input validation: check what the user typed before you use it" }
  ];
  const weeksBox = document.getElementById("home-weeks");
  if (weeksBox && S.weeks) {
    const tabs = S.weeks.map((w, i) => `<button type="button" class="tabs-tab" role="tab" id="wk-tab-${w.n}" aria-controls="wk-${w.n}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}>Week ${w.n}</button>`).join("");
    const panels = S.weeks.map((w, i) => {
      const x = WEEKS[i] || {}, code = (x.code && x.code(w)) || "";
      const win = code ? `<figure class="cw home-wk-code">
          <div class="cw-titlebar" aria-hidden="true"><span></span><span></span><span></span></div>
          <div class="cw-tabs"><span class="cw-tab">${esc(x.file)}</span><button type="button" class="cw-copy" data-copy aria-label="Copy the Week ${w.n} code">Copy</button></div>
          <ol class="cw-code" aria-label="Python code from Week ${w.n}, ${count(code)} lines">${lines(code)}</ol>
          <p class="cw-foot" data-auto></p>
        </figure>` : "";
      return `<div class="tabs-panel home-wk-panel" role="tabpanel" id="wk-${w.n}" aria-labelledby="wk-tab-${w.n}" tabindex="0">
        <div class="home-wk-text">
          <h3><span class="home-wk-n">Week ${w.n}: </span>${esc(w.title)}</h3>
          <p class="home-wk-do">${esc(w.do)}</p>
          <dl class="home-wk-facts">
            <div><dt>Python</dt><dd>${esc(x.python || "")}</dd></div>
            <div><dt>Staying safe online</dt><dd>${esc(x.safe || "")}</dd></div>
            <div><dt>Project</dt><dd class="home-wk-project">${esc((w.task && w.task.title) || "")}</dd></div>
          </dl>
        </div>
        ${win}
      </div>`;
    }).join("");
    weeksBox.innerHTML = `<div class="tabs tabs--fill tabs--even tabs--stack home-wk" data-tabs>
      <div class="tabs-list" role="tablist" aria-label="The 6 weeks">${tabs}</div>
      <div class="tabs-panels">${panels}</div>
    </div>`;
  }

  /* ---- Who runs it ---- */
  const team = document.getElementById("home-team");
  if (team) team.innerHTML = (S.team || []).map((p) => `<li>${esc(p.name)}</li>`).join("");

  /* ---- Four questions, answers from js/content.js ---- */
  const ASK = ["Does it cost anything?", "Do students need any coding experience?", "Do they need a laptop?", "What if my student misses a week?"];
  const faq = document.getElementById("home-faq");
  if (faq) faq.innerHTML = ASK.map((q) => (S.faq || []).find((f) => f.q === q)).filter(Boolean).map((f) => `<details class="faq-item">
      <summary><span class="faq-icon" aria-hidden="true"></span><span class="faq-q">${esc(f.q)}</span></summary>
      <div class="faq-a"><p>${esc(fill(f.a))}</p></div>
    </details>`).join("");
})();
