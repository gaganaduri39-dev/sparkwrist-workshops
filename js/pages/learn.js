/* What we teach (learn.html).
   Draws the week list (left) and one section per week (right): what students learn,
   the project, and a real code sample from that week's lesson, all read from js/content.js.
   Then marks the week you are reading in the list as you scroll.
   Needs js/content.js and js/ui.js. js/sw.js wires the code windows (Copy, footer, indents)
   on DOMContentLoaded, which runs after this file. */
(() => {
  const S = window.SPARK;
  const { esc, ph, py } = UI;
  const toc = document.querySelector("#learn-toc");
  const box = document.querySelector("#learn-weeks");
  if (!S || !toc || !box) return;

  document.querySelectorAll("[data-text='teach.note']").forEach((el) => { if (!el.textContent.trim()) el.remove(); });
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
  const sample = (w) => {
    const steps = (w.walkthrough || []).filter((s) => s.code);
    const [title, file] = SAMPLE[w.n] || [];
    const step = steps.find((s) => s.title === title) || steps[0];
    return step ? { code: step.code.replace(/\s+$/, ""), title: step.title, file: file || "main.py" } : null;
  };

  // "print()" and "input()" in a skill sentence are real code, so they get the inline code style
  const can = (t) => esc(t).replace(/\b([a-z_]+\(\))/g, "<code>$1</code>");

  const codeWindow = (w, s) => {
    const lines = s.code.split("\n");
    return `
      <figure class="cw learn-cw" aria-labelledby="wk-${w.n}-src">
        <div class="cw-titlebar" aria-hidden="true"><span></span><span></span><span></span></div>
        <div class="cw-tabs"><span class="cw-tab">${esc(s.file)}</span><button type="button" class="cw-copy" data-copy aria-label="Copy the Week ${w.n} code">Copy</button></div>
        <ol class="cw-code" aria-label="Code, ${lines.length} lines">${lines.map((l) => `<li><code>${py(l) || " "}</code></li>`).join("")}</ol>
        <p class="cw-foot" data-auto></p>
      </figure>
      <p class="learn-src" id="wk-${w.n}-src">From the Week ${w.n} lesson: ${esc(s.title)}</p>`;
  };

  toc.innerHTML = S.weeks.map((w) => `
    <li><a href="#week-${w.n}" data-week="${w.n}"><span class="learn-toc-n">Week ${w.n}</span><span class="learn-toc-t">${esc(w.title)}</span></a></li>`).join("");

  /* Structure from: https://21st.dev/community/sites?site=code.visualstudio.com&section=09-section
     (copy column: heading, intro, then short paragraphs that each start with a bold phrase; the editor beside it) */
  box.innerHTML = S.weeks.map((w) => {
    const s = sample(w);
    const skills = (w.skills || []).map((k) => S.skills[k]).filter(Boolean);
    const intro = w.n === 6 ? w.learn : w.do;
    return `
      <section class="learn-week" id="week-${w.n}" aria-labelledby="week-${w.n}-title">
        <div class="learn-week-text">
          <h2 id="week-${w.n}-title">Week ${w.n}: ${esc(w.title)}</h2>
          <p class="learn-intro">${ph(intro)}</p>
          ${skills.length ? `<h3 class="learn-sub">By the end of the week</h3>
          <ul class="checklist learn-can">${skills.map((k) => `<li><span>${can(k.can)}</span></li>`).join("")}</ul>` : ""}
          ${w.task ? `<p class="learn-project"><strong>Project: ${esc(w.task.title)}.</strong> ${ph(w.task.prompt)}</p>` : ""}
        </div>
        ${s ? `<div class="learn-week-code">${codeWindow(w, s)}</div>` : ""}
      </section>`;
  }).join("");

  /* The week list marks the week you are reading.
     Structure from: https://21st.dev/@vamsiy78/components/table-of-contents
     (title above a list on a hairline rail; one marker slides along the rail to the current item,
     which gets aria-current="location"; a section counts as reached once it passes under the sticky header) */
  const links = [...toc.querySelectorAll("a")];
  const secs = links.map((a) => document.getElementById("week-" + a.dataset.week));
  const mark = document.createElement("span");
  mark.className = "learn-toc-mark";
  mark.setAttribute("aria-hidden", "true");
  toc.appendChild(mark);

  let current = -1;
  const place = (i) => {
    if (i === current) return;
    current = i;
    links.forEach((a, j) => { if (j === i) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current"); });
    const a = links[i];
    if (!a) { mark.classList.remove("is-on"); return; }
    mark.style.setProperty("--y", a.offsetTop + "px");
    mark.style.setProperty("--h", a.offsetHeight);
    mark.classList.add("is-on");
    // Turn the slide on only after the first placement, so the marker does not fly in on load
    if (!mark.classList.contains("is-ready")) requestAnimationFrame(() => requestAnimationFrame(() => mark.classList.add("is-ready")));
  };
  const line = () => (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar-h")) || 64) + window.innerHeight * 0.25;
  const spy = () => {
    const y = line();
    let i = 0;
    secs.forEach((s, j) => { if (s && s.getBoundingClientRect().top <= y) i = j; });
    // At the very bottom of the page the last week is the current one, even if it is short
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      const last = secs[secs.length - 1];
      if (last && last.getBoundingClientRect().top < window.innerHeight) i = secs.length - 1;
    }
    place(i);
  };
  let ticking = false;
  const onScroll = () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; spy(); }); };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => { const i = current; current = -1; place(i); onScroll(); });
  // A click marks its week at once, before the jump settles
  toc.addEventListener("click", (e) => { const a = e.target.closest("a[data-week]"); if (a) place(links.indexOf(a)); });
  window.addEventListener("load", spy);
  spy();
})();
