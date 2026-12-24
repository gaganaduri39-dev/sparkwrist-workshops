/* What we teach (learn.html).
   Draws the week list (left, sticky) and one section per week (right): what students do,
   the "I can" skills, a real code sample from that week's lesson and the project,
   all read from js/content.js. Then marks the week you are reading as you scroll.
   Needs js/content.js, js/ui.js and vendor/codemirror/cm.js. js/sw.js wires the Copy buttons
   and the [data-icon] icons on DOMContentLoaded, which runs after this file.

   Layout and scroll marking from: Airtable "Workflow capabilities scroll scene"
   (www.airtable.com/04-section). Each week's top row from the same section's last card
   (intro on the left, a checked list on the right).
   The code sample is the piece the home page's code lab uses, a port of the main column of
   shadcn/ui's Playground example (shadcn@2.1.0, MIT; design/research/github/raw/shadcn-examples/
   playground/page.tsx): "flex flex-col space-y-4" > "flex flex-1 flex-col space-y-2" (a Label over
   the text area) and the action row "flex items-center space-x-2" under it. Ours: a Basecoat .label
   with the file name over the real CodeMirror 6 editor, read-only (SW.editor in js/sw.js), and the
   site's small outline pill, Copy. Nothing here is a drawing of an editor. */
(() => {
  const S = window.SPARK;
  const { esc, ph } = UI;
  const toc = document.querySelector("#learn-toc");
  const box = document.querySelector("#learn-weeks");
  if (!S || !toc || !box || !S.weeks) return;

  const fin = document.querySelector("#learn-finish");
  if (fin && S.teach && S.teach.finish) fin.innerHTML = ph(S.teach.finish.text);

  /* Which walkthrough step's code to show for each week, by its title, and the file name on the tab.
     If a title is renamed in content.js, the week falls back to its first step with code. */
  const SAMPLE = {
    1: ["Text and numbers are different types", "pins.py"],
    2: ["elif adds more choices", "vault.py"],
    3: ["Why Caesar is weak", "crack.py"],
    4: ["Checking text", "checker.py"],
    5: ["Lists hold many things", "flags.py"],
    6: ["A menu ties it together", "toolkit.py"]
  };
  const TONES = ["yellow", "navy", "blue", "sky", "yellow", "navy"];   // the project tiles (js/demos.js)
  const sample = (w) => {
    const steps = (w.walkthrough || []).filter((s) => s.code);
    const [title, file] = SAMPLE[w.n] || [];
    const step = steps.find((s) => s.title === title) || steps[0];
    return step ? { code: step.code.replace(/\s+$/, ""), title: step.title, file: file || "main.py" } : null;
  };

  // "print()" and "input()" in a skill sentence are real code, so they get the inline code style
  const can = (t) => esc(t).replace(/\b([a-z_]+\(\))/g, "<code>$1</code>");

  /* The <pre> is the plain copy of the code: what shows if the editor cannot load, and what Copy reads.
     mountCode() below puts the real editor over it. */
  const codeWindow = (w, s) => `
      <h3 class="learn-sub" id="wk-${w.n}-src">From the lesson: ${esc(s.title)}</h3>
      <div class="learn-code flex flex-col space-y-4">
        <div class="flex flex-1 flex-col space-y-2">
          <span class="label text-base font-semibold" id="wk-${w.n}-file">${esc(s.file)}</span>
          <div class="flex-1 overflow-hidden rounded-md border bg-brand-navy" id="wk-${w.n}-code" data-code-file="${esc(s.file)}"><pre class="m-0 overflow-x-auto p-4 font-mono text-base leading-relaxed text-white" aria-labelledby="wk-${w.n}-file"><code>${esc(s.code)}</code></pre></div>
        </div>
        <div class="flex items-center space-x-2">
          <button type="button" class="sw-btn sw-btn--secondary sw-btn--sm" data-copy="#wk-${w.n}-code" aria-label="Copy the Week ${w.n} code"><span data-icon="copy" data-icon-size="16" aria-hidden="true"></span><span data-copy-label>Copy</span></button>
        </div>
      </div>`;

  /* The week list. Airtable: one row per item, hairlines between, an 8px square that
     shows beside the current one. Links (not buttons) so every week has a real anchor. */
  toc.innerHTML = S.weeks.map((w) => `
    <li><a class="learn-toc-link" href="#week-${w.n}" data-week="${w.n}"><span class="learn-toc-mark" aria-hidden="true"></span><span class="learn-toc-n" aria-hidden="true">${w.n}</span><span class="sr-only">Week ${w.n}: </span><span class="learn-toc-t">${esc(w.title)}</span></a></li>`).join("");

  box.innerHTML = S.weeks.map((w) => {
    const s = sample(w);
    const skills = (w.skills || []).map((k) => S.skills && S.skills[k]).filter(Boolean);
    return `
      <section class="learn-week" id="week-${w.n}" aria-labelledby="week-${w.n}-title">
        <div class="learn-week-top">
          <div class="learn-week-intro">
            <h2 id="week-${w.n}-title">Week ${w.n}: ${esc(w.title)}</h2>
            <p>${ph(w.do || w.learn || "")}</p>
          </div>
          ${skills.length ? `<div class="learn-week-can">
            <h3 class="learn-sub">By the end of the week</h3>
            <ul class="item-group" role="list">${skills.map((k) => `<li class="item" data-size="xs"><figure class="item-mark">${SW.icon("check", 20)}</figure><section><span>${can(k.can)}</span></section></li>`).join("")}</ul>
          </div>` : ""}
        </div>
        <div class="learn-week-build">
          ${s ? `<div class="learn-week-code">${codeWindow(w, s)}</div>` : ""}
          ${w.task ? `<div class="learn-project">${SWDemos.tile(w, { tone: TONES[w.n - 1], wide: true, title: "Project: " + w.task.title, text: w.task.prompt })}</div>` : ""}
        </div>
      </section>`;
  }).join("");

  SWDemos.mount(box);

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
  const still = () => document.documentElement.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = -1;
  let lockUntil = 0;

  const place = (i) => {
    if (i === current || i < 0) return;
    current = i;
    links.forEach((a, j) => { if (j === i) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current"); });
    // In the phone row (it scrolls sideways) keep the current week in view, without moving the page
    if (toc.scrollWidth > toc.clientWidth + 1) {
      const a = links[i];
      const left = a.offsetLeft - (toc.clientWidth - a.offsetWidth) / 2;
      toc.scrollTo({ left: Math.max(0, left), behavior: still() ? "auto" : "smooth" });
    }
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
