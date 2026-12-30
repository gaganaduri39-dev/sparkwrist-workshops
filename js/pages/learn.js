/* What we teach (learn.html).
   Draws the list of weeks (left, it follows you down the page) and one panel per week: what students do, the "I can"
   skills, the project and a real code sample from that week's lesson, all read from js/content.js. Then marks the week
   you are reading as you scroll. Styles: css/pages/learn.css.
   Needs js/content.js, js/ui.js and vendor/codemirror/cm.js. js/sw.js wires the Copy buttons and the [data-icon] icons
   on DOMContentLoaded, which runs after this file.

   The list: UptimeRobot (uptimerobot.com/05-section). The scroll marking: Airtable (www.airtable.com/04-section).
   The panels: the home page's ring card (UptimeRobot, uptimerobot.com/03-section), opened up.
   The code sample is the real CodeMirror 6 editor, read-only (SW.editor in js/sw.js). */
(() => {
  const S = window.SPARK;
  const { esc, ph } = UI;
  const toc = document.querySelector("#learn-toc");
  const box = document.querySelector("#learn-weeks");
  if (!S || !toc || !box || !S.weeks) return;

  /* Which walkthrough step's code to show for each week, by its title, and the file name on the tab.
     If a title is renamed in content.js, the week falls back to its first step with code. */
  const SAMPLE = {
    1: ["How many guesses?", "pins.py"],
    2: ["while: brute force a PIN", "vault.py"],
    3: ["Why Caesar is weak", "crack.py"],
    4: ["Functions that answer True or False", "checker.py"],
    5: ["split() takes an address apart", "links.py"],
    6: ["One menu, many functions", "toolkit.py"]
  };
  const sample = (w) => {
    const steps = (w.walkthrough || []).filter((s) => s.code);
    const [title, file] = SAMPLE[w.n] || [];
    const step = steps.find((s) => s.title === title) || steps[0];
    return step ? { code: step.code.replace(/\s+$/, ""), title: step.title, file: file || "main.py" } : null;
  };

  // "print()" and "input()" in a skill sentence are real code, so they get the inline code style
  const can = (t) => esc(t).replace(/\.?\b[a-z_]+\(\)/g, "<code>$&</code>");

  /* The <pre> is the plain copy of the code: what shows if the editor cannot load, and what Copy reads.
     mountCode() below puts the real editor over it. */
  const codeWindow = (w, s) => `
      <h3 id="wk-${w.n}-src">From the lesson: ${esc(s.title)}</h3>
      <span class="week-name" id="wk-${w.n}-file">${esc(s.file)}</span>
      <div class="week-file" id="wk-${w.n}-code" data-code-file="${esc(s.file)}"><pre aria-labelledby="wk-${w.n}-file"><code>${esc(s.code)}</code></pre></div>
      <button type="button" class="sw-btn sw-btn--secondary sw-btn--sm" data-copy="#wk-${w.n}-code" aria-label="Copy the Week ${w.n} code"><span data-icon="copy" data-icon-size="16" aria-hidden="true"></span><span data-copy-label>Copy</span></button>`;

  // Which picture and which ground each week gets: the same as its card on the home page (js/pages/home.js)
  const LOOK = { 1: ["passport", ""], 2: ["key", "is-soft"], 3: ["arrows", "is-sun"], 4: ["shield", "is-sun"], 5: ["phish", ""], 6: ["wrench", "is-soft"] };

  // The list of weeks: links, not buttons, so every week has a real anchor.
  toc.innerHTML = S.weeks.map((w) => `
    <li><a class="learn-toc-link" href="#week-${w.n}" data-week="${w.n}"><span class="learn-toc-n"><span class="sr-only">Week </span>${w.n}<span class="sr-only">:</span></span> ${esc(w.title)}</a></li>`).join("");

  box.innerHTML = S.weeks.map((w) => {
    const s = sample(w), [art, ground] = LOOK[w.n] || ["code", ""];
    const skills = (w.skills || []).map((k) => S.skills && S.skills[k]).filter(Boolean);
    return `
      <section class="week" id="week-${w.n}" aria-labelledby="week-${w.n}-title">
        <div class="week-top ${ground}">
          <div><h2 id="week-${w.n}-title"><span>Week ${w.n}:</span> ${esc(w.title)}</h2><p>${ph(w.do || w.learn || "")}</p></div>
          <img src="assets/art/${art}.svg?v=63" width="320" height="320" alt="">
        </div>
        <div class="week-in">
          ${skills.length ? `<div><h3>By the end of the week</h3><ul class="ticks" role="list">${skills.map((k) => `<li><span>${can(k.can)}</span></li>`).join("")}</ul></div>` : ""}
          ${w.task ? `<div class="week-task"><h3>Project: ${esc(w.task.title)}</h3><p>${ph(w.task.prompt)}</p></div>` : ""}
          ${s ? `<div class="week-code">${codeWindow(w, s)}</div>` : ""}
        </div>
      </section>`;
  }).join("");

  // The real editor (CodeMirror 6), read-only, over each plain copy. Long lines scroll sideways, as in any editor.
  box.querySelectorAll("[data-code-file]").forEach((el) => {
    const code = el.textContent;
    SW.editor(el, { doc: code, readOnly: true, label: `${el.dataset.codeFile}, Python code, read only` });
  });

  /* Mark the week you are reading.
     Airtable's rule: the item whose card is at least 60% on screen wins; otherwise the last card
     whose top has passed the middle of the screen. A click marks its week at once and holds it
     for 1 second while the page scrolls there. */
  const links = [...toc.querySelectorAll("a[data-week]")];
  const secs = links.map((a) => document.getElementById("week-" + a.dataset.week));
  let current = -1;
  let lockUntil = 0;

  const place = (i) => {
    if (i === current || i < 0) return;
    current = i;
    links.forEach((a, j) => { if (j === i) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current"); });
  };

  const spy = () => {
    if (performance.now() < lockUntil) return;
    const h = window.innerHeight;
    let best = -1, amount = 0;
    secs.forEach((s, i) => {
      if (!s) return;
      const r = s.getBoundingClientRect();
      const seen = (Math.min(r.bottom, h) - Math.max(r.top, 0)) / r.height;
      if (seen > amount && seen >= 0.6) { best = i; amount = seen; }
    });
    if (best < 0) {
      for (let i = secs.length - 1; i >= 0; i--) {
        if (secs[i] && secs[i].getBoundingClientRect().top < h / 2) { best = i; break; }
      }
    }
    place(best < 0 ? 0 : best);
  };

  let ticking = false;
  const onScroll = () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; spy(); }); };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  toc.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-week]");
    if (!a) return;
    lockUntil = performance.now() + 1000;
    current = -1;
    place(links.indexOf(a));
    setTimeout(spy, 1050);
  });
  window.addEventListener("load", spy);
  spy();
})();
