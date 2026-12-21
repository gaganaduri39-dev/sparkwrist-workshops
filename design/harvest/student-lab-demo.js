/* Demo only: fills icons, sets the state named in ?state=, and shows how
   hints appear one at a time. In the site this is js/activities.js's job;
   none of the grading or saving logic is imitated here. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const quiet = () => document.documentElement.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;

  $$("[data-swi]").forEach((el) => { el.outerHTML = window.swIcon(el.dataset.swi, Number(el.dataset.swiSize) || 20); });

  const STARTER = 'word = "MISSISSIPPI"\ncount = 0\nfor letter in word:\n    if letter == S:\n        count = count + 1\nprint(count)';
  const FIXED = STARTER.replace("== S:", '== "S":');
  const state = (new URLSearchParams(location.search).get("state")) || "blank";
  $$("[data-state-link]").forEach((a) => { if (a.dataset.stateLink === state) a.setAttribute("aria-current", "page"); });

  const code = $("[data-code]"), out = $("[data-console]"), err = $("[data-err]");
  const list = $("[data-checks]"), count = $("[data-checks-count]");
  const fail = $("[data-result-fail]"), pass = $("[data-result-pass]");
  const next = $("[data-next]"), reason = $("[data-next-reason]");
  const LOWER = STARTER.replace("== S:", '== "s":');   // runs, but counts lowercase s: prints 0
  code.value = state === "correct" ? FIXED : state === "fail" ? LOWER : STARTER;

  const row = (cls, say, word) => `<li class="${cls}"><span class="sw-lab-check-say">${say}</span><span class="sw-lab-check-state">${word}</span></li>`;
  if (state === "error") {
    err.hidden = false;
    const ls = code.value.split("\n"); let a = 0; for (let i = 0; i < 3; i++) a += ls[i].length + 1;
    code.focus(); code.setSelectionRange(a, a + ls[3].length);
  }
  if (state === "fail") {
    out.textContent = "0\n";
    fail.hidden = false;
    count.textContent = "1 of 2 passed";
    list.innerHTML = row("no", "Prints <code>4</code>", "Not yet") + row("ok", "Uses a <code>for</code> loop", "Passed");
  }
  if (state === "correct") {
    out.textContent = "4\n";
    pass.hidden = false;
    count.textContent = "2 of 2 passed";
    list.innerHTML = row("ok", "Prints <code>4</code>", "Passed") + row("ok", "Uses a <code>for</code> loop", "Passed");
    const cur = $("[data-step-current]"); cur.classList.add("is-done"); $("[data-step-done-label]").hidden = false;
    $("[data-lab]").classList.add("is-passed");
    next.outerHTML = '<a class="sw-btn sw-btn--secondary" href="?state=blank">Next: Shift one letter</a>';
    reason.hidden = true;
    setTimeout(() => { if (!/still=1/.test(location.search)) $("[data-next-focus]").focus({ preventScroll: true }); }, 50);
  }

  /* Hints, one at a time (futurecoder): the newest hint takes focus. */
  const src = [...$("[data-hint-src]").content.children], hl = $("[data-hint-list]");
  const btn = $("[data-hint-next]"), done = $("[data-hint-done]"), hc = $("[data-hint-count]");
  let shown = 0;
  function show(focus) {
    const li = src[shown].cloneNode(true);
    li.className = "sw-lab-hint" + (quiet() ? "" : " is-new"); li.tabIndex = -1;
    hl.append(li); shown++;
    hc.textContent = `${shown} of ${src.length} shown`;
    if (shown < src.length) btn.textContent = `Show hint ${shown + 1} of ${src.length}`;
    else { btn.hidden = true; done.hidden = false; }
    if (focus) li.focus();
  }
  btn.addEventListener("click", () => show(true));
  if (state === "error" || state === "fail") show(false);
})();
