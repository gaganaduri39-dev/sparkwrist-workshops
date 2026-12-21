/* Home page (index.html). Draws, from js/content.js:
   - the hero's Week 3 code lab: caesar.py really runs (Run, Ctrl + Enter, or Enter in a field)
   - the logged-in welcome in the hero (who is logged in on this laptop)
   - the six weeks as a vertical feature switcher: what students do, learn and build (no code here,
     the hero already shows real code)
   - who runs it, and four FAQ answers
   Tabs, indents and [data-icon] are wired by js/sw.js on DOMContentLoaded, which fires after this
   file runs. Needs js/content.js, js/ui.js, js/auth.js. */
(() => {
  const S = window.SPARK;
  const { esc, fill } = UI;
  const html = document.documentElement;
  const me = typeof Auth !== "undefined" && Auth.current();

  /* ---- Hero: someone is logged in on this laptop ---- */
  const act = document.getElementById("hero-actions");
  if (me && act) {
    act.innerHTML = `<a class="sw-btn sw-btn--primary sw-btn--lg home-cta" href="app.html">${me.role === "leader" ? "Open the leader hub" : "Go to my map"} <span class="sw-btn-arrow" data-icon="arrow" aria-hidden="true"></span></a>
      <button type="button" class="home-quiet" id="home-out">Log out ${esc(me.name)}</button>`;
    document.getElementById("home-out").addEventListener("click", () => { Auth.signOut().then(() => location.reload()); });
  }

  /* ---- Hero: the Week 3 code lab ----
     caesar() below takes exactly the steps of the Python on screen, so the output matches what
     Python prints: text.upper(), str.isalpha() (any Unicode letter), ord/chr on code points, and
     Python's % that never goes negative. "Meet at noon" with key 3 prints "Secret: PHHW DW QRRQ".
     The page HTML already holds that finished output, so without JavaScript the lab still reads.
     With ?still=1 or reduced motion the run is simply done; otherwise the terminal waits for Run. */
  const lab = document.getElementById("lab");
  if (lab) {
    const $ = (id) => document.getElementById(id);
    const msg = $("lab-msg"), key = $("lab-key"), out = $("lab-out"), idle = $("lab-idle"), got = $("lab-got"), tryIt = $("lab-try"), run = $("lab-run");
    const still = html.classList.contains("still");

    const isAlpha = (ch) => /^[\p{L}]$/u.test(ch);   // Python isalpha: Lu, Ll, Lt, Lm, Lo
    const caesar = (text, k) => {
      let secret = "";
      for (const ch of text.toUpperCase()) {
        if (isAlpha(ch)) {
          const moved = (((ch.codePointAt(0) - 65 + k) % 26) + 26) % 26;
          secret += String.fromCodePoint(moved + 65);
        } else secret += ch;
      }
      return secret;
    };

    // The fields sit inside a Python line: a quote or backslash would end or bend the string.
    const fit = () => {
      msg.style.setProperty("width", `${Math.max(4, msg.value.length + 0.2)}ch`);
      key.style.setProperty("width", `${Math.max(1.2, key.value.length + 0.4)}ch`);
    };
    msg.addEventListener("input", () => { const v = msg.value.replace(/["\\]/g, ""); if (v !== msg.value) msg.value = v; fit(); });
    key.addEventListener("input", () => { const v = key.value.replace(/[^0-9-]/g, ""); if (v !== key.value) key.value = v; fit(); });
    fit();

    const fresh = (el) => { el.classList.remove("is-fresh"); void el.offsetWidth; el.classList.add("is-fresh"); };
    const show = (line, ok) => {
      out.innerHTML = line;
      idle.hidden = true;
      got.hidden = !ok;
      tryIt.hidden = !ok;
      fresh(out);
      if (ok) { fresh(got); fresh(tryIt); }
    };
    const go = () => {
      const raw = key.value.trim();
      // A Python whole number: digits, an optional minus, no leading zeros (03 is a SyntaxError).
      if (!/^-?(0+|[1-9][0-9]*)$/.test(raw)) {
        show('<span class="home-err">The key needs to be a whole number, like 3.</span>', false);
        return;
      }
      show(`Secret: <b>${esc(caesar(msg.value, parseInt(raw, 10)))}</b>`, true);
    };

    run.addEventListener("click", go);
    [msg, key].forEach((el) => el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.ctrlKey && !e.metaKey) { e.preventDefault(); go(); }
    }));
    lab.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); go(); }
    });

    if (still || matchMedia("(prefers-reduced-motion: reduce)").matches) go();
    else { out.textContent = ""; idle.hidden = false; }
  }

  /* ---- The six weeks ----
     Words only: what students do, what they learn, the "I can" skills and the project. The hero
     already shows real code, so these panels don't repeat a code window. */
  const weeksBox = document.getElementById("home-weeks");
  if (weeksBox && S.weeks) {
    const tabs = S.weeks.map((w, i) => `<button type="button" class="sw-tab" role="tab" id="wk-tab-${w.n}" aria-controls="wk-${w.n}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}><span class="home-wk-tab"><span class="home-wk-n">Week ${w.n}</span><span>${esc(w.title)}</span></span></button>`).join("");
    const panels = S.weeks.map((w) => {
      const skills = (w.skills || []).map((k) => S.skills && S.skills[k]).filter(Boolean);
      return `<div class="sw-tabs-panel home-wk-panel" role="tabpanel" id="wk-${w.n}" aria-labelledby="wk-tab-${w.n}" tabindex="0">
        <h3 class="home-wk-title">Week ${w.n}: ${esc(w.title)}</h3>
        <p class="home-wk-do">${esc(w.do || "")}</p>
        <div class="home-wk-grid">
          ${w.learn ? `<div><h4 class="home-wk-sub">What they learn</h4><p>${esc(w.learn)}</p></div>` : ""}
          ${skills.length ? `<div><h4 class="home-wk-sub">By the end of the week</h4><ul class="checklist">${skills.map((k) => `<li><span>${esc(k.can)}</span></li>`).join("")}</ul></div>` : ""}
        </div>
        ${w.task && w.task.title ? `<p class="home-wk-project"><strong>Project:</strong> ${esc(w.task.title)}</p>` : ""}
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
