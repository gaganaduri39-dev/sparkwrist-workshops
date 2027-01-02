/* What we teach (learn.html).
   Draws the week list (left, sticky) and one box per week (right): what students do, the "I can" skills, a real
   code sample from that week's lesson, then the project beside what the finished program prints. All read from
   js/content.js, except RUNS below. Then marks the week you are reading as you scroll.
   Needs js/content.js, js/ui.js and vendor/codemirror/cm.js. js/sw.js wires the Copy buttons
   and the [data-icon] icons on DOMContentLoaded, which runs after this file.

   The list and its scroll marking are from Airtable's "Workflow capabilities scroll scene"
   (www.airtable.com/04-section).
   The code sample is the same window as "What it prints": the file name and Copy in the bar, over the real
   CodeMirror 6 editor, read-only (SW.editor in js/sw.js). Nothing here is a drawing of an editor. */
(() => {
  const S = window.SPARK;
  const { esc, ph } = UI;
  const toc = document.querySelector("#learn-toc");
  const box = document.querySelector("#learn-weeks");
  if (!S || !toc || !box || !S.weeks) return;

  /* Which walkthrough step's code to show for each week: its title in js/content.js, the file name on the tab, and a
     shorter title where the lesson's own has a colon in it. If a title is renamed in content.js, the week falls back
     to its first step with code, as main.py, so a file name never sits over the wrong program. */
  const SAMPLE = {
    1: ["How long would it last?", "guesses.py"],
    2: ["while: brute force a PIN", "pin.py", "Brute force a PIN"],
    3: ["Why Caesar is weak", "crack.py"],
    4: ["Functions that answer True or False", "digits.py"],
    5: ["split() takes an address apart", "link.py"],
    6: ["One menu, many functions", "menu.py"]
  };
  const sample = (w) => {
    const steps = (w.walkthrough || []).filter((s) => s.code);
    const [title, file, short] = SAMPLE[w.n] || [];
    const hit = steps.find((s) => s.title === title), step = hit || steps[0];
    return step ? { code: step.code.replace(/\s+$/, ""), title: hit && short || step.title, file: hit ? file : "main.py" } : null;
  };

  /* What each finished project prints. The programs were written by following the project's own steps in js/content.js
     and run in Python; these are lines from those runs. [[ ]] marks what the student typed. */
  const RUNS = {
    1: ["codename.py", "A made-up word: [[silver]]\nAnother word: [[comet]]\nA number from 1 to 999: [[32]]\nCodename: Silver Comet\nAgent number: 24\nIn capitals: SILVER COMET\nCharacters: 12"],
    2: ["vault.py", "Vault size (the largest code it can pick): [[100]]\nGuess: [[50]]\nToo low. Tries left: 6\nGuess: [[75]]\nToo low. Tries left: 5\nGuess: [[88]]\nVault cracked in 3 tries."],
    3: ["cipher.py", "Message: [[Meet at noon]]\nKey (whole number, negative to decrypt): [[3]]\nResult: Phhw dw qrrq\nUndo key: 23"],
    4: ["checker.py", "Type a made-up password: [[maple7]]\nGuesses: 2,176,782,336\nRating: Weak"],
    5: ["phish.py", "GameHub Security: confirm your password in 10 minutes or lose your account.\nLink: https://gamehub.example.login-check.example/confirm\nphish or real? [[phish]]\nCorrect\nA deadline, a threat, and the link really goes to login-check.example."],
    6: ["toolkit.py", "--- SECURITY TOOLKIT ---\n1. Caesar cipher\n2. Password guess counter\n3. Phishing quiz\nq. Quit\nPick one: [[2]]\nA made-up password: [[tiger]]\nGuesses to try them all: 11,881,376"]
  };
  const printed = (n) => {
    const [file, text] = RUNS[n] || [];
    return file ? `<div class="m-win"><p class="m-win-bar"><code>${file}</code><span>What it prints</span></p><pre>${esc(text).replace(/\[\[(.+?)\]\]/g, '<span class="in">$1</span>')}</pre></div>` : "";
  };

  // "print()", ".isalpha()", "**" and "% 26" in a skill sentence are real code, so they get the inline code style. So do
  // Python's own words where they would read like a slip ("with and, or and not").
  const WORDS = /\bif, elif and else\b|\bif \/ elif \/ else\b|\band, or and not\b|\bwhile loop\b|\bwith break\b|\bdef, parameters and return\b|\bprint, variables\b/g;
  const can = (t) => esc(t).replace(WORDS, (m) => m.replace(/^and\b|\b(?:if|elif|else|or|not|while|break|def|return|print)\b/g, "<code>$&</code>")).replace(/(\.?\b[a-z_]+\(\))/g, "<code>$1</code>").replace(/(^|\s)(\*\*|\/\/|% 26|%)(?=[\s,.]|$)/g, "$1<code>$2</code>").replace(/ and <code>/g, " and&nbsp;<code>").replace(/\bf-strings?\b/g, '<span class="nowrap">$&</span>');

  /* The <pre> is the plain copy of the code: what shows if the editor cannot load, and what Copy reads.
     mountCode() below puts the real editor over it. */
  const codeWindow = (w, s) => `
      <h3 class="learn-sub" id="wk-${w.n}-src">From the lesson: ${esc(s.title).replace(/\w+-\w+/g, '<span class="nowrap">$&</span>')}</h3>
      <div class="m-win">
        <div class="m-win-bar"><code id="wk-${w.n}-file">${esc(s.file)}</code><button type="button" class="m-win-copy" data-copy="#wk-${w.n}-code" aria-label="Copy the Week ${w.n} code"><span data-icon="copy" data-icon-size="16" aria-hidden="true"></span><span data-copy-label>Copy</span></button></div>
        <div id="wk-${w.n}-code" data-code-file="${esc(s.file)}"><pre aria-labelledby="wk-${w.n}-file"><code>${esc(s.code)}</code></pre></div>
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
            <h2 id="week-${w.n}-title">Week ${w.n}: <span class="learn-name">${esc(w.title)}</span></h2>
            <p>${ph(w.do || "")}</p>
            ${/^How /.test(w.learn || "") ? `<p>Students learn h${can(w.learn.slice(1))}</p>` : ""}
          </div>
          ${skills.length ? `<div class="learn-week-can">
            <h3 class="learn-sub">By the end of the week</h3>
            <ul class="item-group" role="list">${skills.map((k) => `<li class="item" data-size="xs"><figure class="item-mark">${SW.icon("check", 20)}</figure><section><span>${can(k.can)}</span></section></li>`).join("")}</ul>
          </div>` : ""}
        </div>
        ${s ? `<div class="learn-week-code">${codeWindow(w, s)}</div>` : ""}
        ${w.task ? `<div class="learn-project">
          <div><h3>Project: ${esc(w.task.title)}</h3><p>${ph(w.task.prompt)}</p></div>
          ${printed(w.n)}
        </div>` : ""}
      </section>`;
  }).join("");

  // The real editor (CodeMirror 6), read-only, over each plain copy. Long lines scroll sideways, as in any editor.
  // It keeps its styles in its own shadow root, so the window's colour and "no line is being typed on" go in there.
  const ui = ".sw-cm > .cm-editor.cm-editor, .sw-cm .cm-editor .cm-gutters { background: var(--code-bg); }"
    + " .sw-cm .cm-editor .cm-gutters { border-right-color: transparent; }"
    + " .sw-cm .cm-editor .cm-content { padding-block: 14px; }"
    + " .sw-cm .cm-editor .cm-activeLine, .sw-cm .cm-editor .cm-activeLineGutter { background: none; color: inherit; }"
    + " .sw-cm > .cm-editor.cm-focused { outline: none; }"   // the blue frame goes on top, so the line numbers do not cover its left side
    + " .sw-cm > .cm-editor.cm-focused::after { content: ''; position: absolute; inset: 0; z-index: 300; border: 3px solid #2F6FEB; pointer-events: none; }";
  box.querySelectorAll("[data-code-file]").forEach((el) => {
    const code = el.textContent;
    if (!SW.editor(el, { doc: code, readOnly: true, label: `${el.dataset.codeFile}, Python code, read only` })) return;
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(ui);
    el.shadowRoot.adoptedStyleSheets = [...el.shadowRoot.adoptedStyleSheets, sheet];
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

  // On phones the row sticks under the header. .is-stuck says when, so the gap above it can be filled (css/pages/learn.css).
  const aside = toc.closest(".learn-aside");
  if (aside && "IntersectionObserver" in window) {
    const line = parseInt(getComputedStyle(aside).top, 10) || 0;
    new IntersectionObserver(([e]) => aside.classList.toggle("is-stuck", e.intersectionRatio < 1 && e.boundingClientRect.top <= line + 1), { rootMargin: `-${line + 1}px 0px 0px 0px`, threshold: [1] }).observe(aside);
  }
})();
