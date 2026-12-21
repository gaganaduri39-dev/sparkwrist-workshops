/* Home page (index.html). Draws, from js/content.js:
   - the hero editor's cipher.py lines, and its one-time run (types "Meet at noon", prints the secret)
   - the logged-in welcome in the hero (who is logged in on this laptop)
   - the six weeks as a vertical feature switcher, each with a real program from that week
   - who runs it, and four FAQ answers
   Tabs, copy buttons, code-window footers, indents and [data-icon] are wired by js/sw.js on
   DOMContentLoaded, which fires after this file runs. Needs js/content.js, js/ui.js, js/auth.js. */
(() => {
  const S = window.SPARK;
  const { esc, fill, py } = UI;
  const html = document.documentElement;
  const quiet = () => html.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const me = typeof Auth !== "undefined" && Auth.current();
  const tidy = (code) => String(code || "").replace(/\s+$/, "");
  const lines = (code) => tidy(code).split("\n").map((l) => `<li><code>${py(l) || " "}</code></li>`).join("");
  const count = (code) => tidy(code).split("\n").length;
  const program = (file) => ((S.home.tryIt.programs || []).find((p) => p.file === file) || {}).code;

  /* ---- Hero: someone is logged in on this laptop ---- */
  const act = document.getElementById("hero-actions");
  if (me && act) {
    act.innerHTML = `<a class="sw-btn sw-btn--primary sw-btn--lg" href="app.html">${me.role === "leader" ? "Open the leader hub" : "Go to my map"} <span class="sw-btn-arrow" data-icon="arrow" aria-hidden="true"></span></a>
      <button type="button" class="sw-btn sw-btn--secondary sw-btn--lg" id="home-out">Log out ${esc(me.name)}</button>`;
    document.getElementById("home-out").addEventListener("click", () => { Auth.signOut().then(() => location.reload()); });
  }

  /* ---- Hero: the Week 3 cipher, typed and run once ---- */
  const cipher = program("cipher.py");
  const heroCode = document.getElementById("hero-code");
  if (cipher && heroCode) {
    heroCode.innerHTML = lines(cipher);
    heroCode.setAttribute("aria-label", `Python code, ${count(cipher)} lines`);
  }
  const box = document.querySelector("[data-run]");
  if (box) {
    const typed = box.querySelector("[data-typed]"), result = box.querySelector("[data-result]"), again = box.querySelector("[data-run-again]");
    const text = typed.textContent;
    let busy = false;
    // Still or reduced motion: the finished run is simply there, and there is nothing to replay.
    if (quiet()) again.hidden = true;
    else { typed.textContent = ""; result.classList.add("is-waiting"); }
    const run = () => {
      if (quiet() || busy || typeof SW === "undefined") return;
      busy = true;
      result.classList.remove("fade-in");
      result.classList.add("is-waiting");     // the line keeps its place, so nothing below jumps
      SW.type(typed, text, { speed: 100 }).then(() => setTimeout(() => {
        result.classList.remove("is-waiting");
        void result.offsetWidth;
        result.classList.add("fade-in");
        busy = false;
      }, 300));
    };
    again.addEventListener("click", run);
    if (!quiet()) setTimeout(run, 600);       // after the hero copy has arrived
  }

  /* ---- The six weeks ----
     Each window shows a real program from that week in js/content.js, under the file name the
     learn page uses for it. Weeks 1 and 4 use the Try-it programs; the rest come from the lesson. */
  const fromLesson = (w, start) => ((w.walkthrough || []).find((s) => s.code && s.code.startsWith(start)) || {}).code;
  const CODE = {
    1: { file: "codename.py", code: () => program("codename.py") },
    2: { file: "vault.py", code: (w) => fromLesson(w, "secret = 7") },
    3: { file: "cipher.py", code: (w) => fromLesson(w, "alphabet = ") },
    4: { file: "passwords.py", code: () => program("passwords.py") },
    5: { file: "flags.py", code: (w) => fromLesson(w, "flags = [\"a rush\"") },
    6: { file: "toolkit.py", code: (w) => fromLesson(w, "def say_hi") }
  };
  const weeksBox = document.getElementById("home-weeks");
  if (weeksBox && S.weeks) {
    const tabs = S.weeks.map((w, i) => `<button type="button" class="sw-tab" role="tab" id="wk-tab-${w.n}" aria-controls="wk-${w.n}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}><span class="home-wk-tab"><span class="home-wk-n">Week ${w.n}</span><span>${esc(w.title)}</span></span></button>`).join("");
    const panels = S.weeks.map((w, i) => {
      const x = CODE[w.n] || {}, code = tidy(x.code && x.code(w));
      const win = code ? `<figure class="sw-code home-wk-code">
          <div class="sw-code-titlebar" aria-hidden="true"><span></span><span></span><span></span></div>
          <div class="sw-code-tabs"><span class="sw-code-tab">${esc(x.file)}</span><button type="button" class="sw-code-copy" data-copy aria-label="Copy the Week ${w.n} code">Copy</button></div>
          <ol class="sw-code-lines" aria-label="Python code from Week ${w.n}, ${count(code)} lines">${lines(code)}</ol>
          <p class="sw-code-foot" data-auto></p>
        </figure>` : "";
      return `<div class="sw-tabs-panel home-wk-panel" role="tabpanel" id="wk-${w.n}" aria-labelledby="wk-tab-${w.n}" tabindex="0">
        <h3 class="home-wk-title">Week ${w.n}: ${esc(w.title)}</h3>
        <p>${esc(w.do)} ${esc(w.learn ? "You learn " + w.learn.charAt(0).toLowerCase() + w.learn.slice(1) : "")}</p>
        <p class="home-wk-project"><strong>Project:</strong> ${esc((w.task && w.task.title) || "")}</p>
        ${win}
      </div>`;
    }).join("");
    weeksBox.innerHTML = `<div class="sw-tabs sw-tabs--vertical sw-tabs--stack home-wk" data-tabs>
      <div class="sw-tabs-list" role="tablist" aria-label="The six weeks" aria-orientation="vertical">${tabs}</div>
      <div class="sw-tabs-panels">${panels}</div>
    </div>`;
  }

  /* ---- Who runs it ---- */
  const team = document.getElementById("home-team");
  if (team) team.innerHTML = (S.team || []).map((p) => `<li>${esc(p.name)}</li>`).join("");

  /* ---- Four questions, answers from js/content.js ---- */
  const ASK = ["Does it cost anything?", "Do students need any coding experience?", "Do they need a laptop?", "What if my student misses a week?"];
  const faq = document.getElementById("home-faq");
  if (faq) faq.innerHTML = ASK.map((q) => (S.faq || []).find((f) => f.q === q)).filter(Boolean).map((f) => `<details class="sw-faq-item">
      <summary><span class="sw-faq-q">${esc(f.q)}</span><span class="sw-faq-icon" aria-hidden="true"></span></summary>
      <div class="sw-faq-a"><p>${esc(fill(f.a))}</p></div>
    </details>`).join("");
})();
