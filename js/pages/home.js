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
    act.innerHTML = `<a class="sw-btn sw-btn--primary sw-btn--lg home-cta" href="app.html">${me.role === "leader" ? "Open the leader hub" : "Go to my map"} <span class="sw-btn-arrow" data-icon="arrow" aria-hidden="true"></span></a>
      <button type="button" class="home-quiet" id="home-out">Log out ${esc(me.name)}</button>`;
    document.getElementById("home-out").addEventListener("click", () => { Auth.signOut().then(() => location.reload()); });
  }

  /* ---- Hero: the Week 3 code lab ----
     Real software, nothing imitated: the editor is CodeMirror 6 (vendor/codemirror/cm.js exposes
     window.SWEditor: line numbers, Python highlighting, bracket matching, undo, Tab indents,
     Ctrl + Enter runs) and the code runs in real Python, the site's Skulpt runner (js/pyrun.js,
     a sandboxed py/runner.html frame). "Meet at noon" with key 3 prints "Secret: PHHW DW QRRQ".
     Without JavaScript the page shows a plain copy of caesar.py and the output Python prints for it.
     With ?still=1 or reduced motion the code is run once as the page opens, so the lab reads finished;
     otherwise the output waits for Run. */
  const lab = document.getElementById("lab");
  if (lab) {
    const $ = (id) => document.getElementById(id);
    const box = $("lab-code"), src = $("lab-src"), out = $("lab-out"), idle = $("lab-idle"), idleT = $("lab-idle-t"),
      errBox = $("lab-err"), got = $("lab-got"), tryIt = $("lab-try"), run = $("lab-run");
    const still = html.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const starter = src ? src.textContent : "";
    let ed = null, busy = false;
    const fresh = (el) => { el.classList.remove("is-fresh"); void el.offsetWidth; el.classList.add("is-fresh"); };

    const go = async () => {
      if (busy || typeof PyRun === "undefined") return;
      busy = true;
      run.setAttribute("aria-disabled", "true");
      out.textContent = ""; errBox.hidden = true; got.hidden = true; tryIt.hidden = true;
      idle.hidden = false; idleT.textContent = "Running";
      let r;
      try {
        if (ed && ed.clearMark) ed.clearMark();
        const code = ed ? ed.get() : starter;
        r = await PyRun.run(code, { inputs: [], limitMs: 5000, onOut: (t) => { idle.hidden = true; out.textContent += t; } }).done;
      } catch (e) {
        r = { ok: false, out: "", error: { kind: "error", type: "Error", msg: String((e && e.message) || e) } };
      } finally {
        busy = false;
        run.removeAttribute("aria-disabled");
        idle.hidden = true; idleT.textContent = "";
      }
      fresh(out);
      if (r.error) {
        const ex = PyRun.explain(r.error);
        errBox.innerHTML = `<p>${esc(ex.hint)}</p>${ex.raw ? `<p class="home-err-raw">${esc(ex.raw)}</p>` : ""}`;
        errBox.hidden = false;
        fresh(errBox);
        if (ed && ed.markLine && r.error.line) ed.markLine(r.error.line);
        return;
      }
      if (!r.out) { out.textContent = "(Nothing printed. Use print() to show something.)"; return; }
      const ok = /Secret:/.test(r.out);
      got.hidden = !ok; tryIt.hidden = !ok;
      if (ok) { fresh(got); fresh(tryIt); }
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
      ed = window.SWEditor.create(mount, { doc: starter, label: "caesar.py, Python code", onRun: go });
      box.classList.add("is-editor");
    }
    run.addEventListener("click", go);
    // Ctrl + Enter from anywhere in the lab (inside the editor CodeMirror's own keymap runs it).
    lab.addEventListener("keydown", (e) => {
      if (e.defaultPrevented || e.key !== "Enter" || !(e.ctrlKey || e.metaKey)) return;
      e.preventDefault(); go();
    });
    // Start the Python runner the first time someone reaches the lab, so Run answers quickly.
    const warm = () => { if (typeof PyRun !== "undefined") PyRun.boot(); lab.removeEventListener("pointerenter", warm); lab.removeEventListener("focusin", warm); };
    lab.addEventListener("pointerenter", warm);
    lab.addEventListener("focusin", warm);

    if (still) go();
    else { out.textContent = ""; idle.hidden = false; idleT.textContent = ""; }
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
          ${skills.length ? `<div><h4 class="home-wk-sub">By the end of the week</h4><ul class="item-group" role="list">${skills.map((k) => `<li class="item" data-size="xs"><figure class="item-mark"><span data-icon="check" aria-hidden="true"></span></figure><section><span>${esc(k.can)}</span></section></li>`).join("")}</ul></div>` : ""}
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
  // shadcn/ui Item (Basecoat .item): ItemMedia icon, ItemTitle, ItemDescription. Icon from our set (js/sw-icons.js).
  if (team) team.innerHTML = (S.team || []).map((p) => `<li class="item" data-size="sm"><figure class="item-icon"><span data-icon="graduation" aria-hidden="true"></span></figure><section><h3>${esc(p.name)}</h3><p>${esc(p.role || "Workshop leader")}, Bridgeland High School</p></section></li>`).join("");

  /* ---- Four questions, answers from js/content.js ---- */
  const ASK = ["Does it cost anything?", "Do students need any coding experience?", "Do they need a laptop?", "What if my student misses a week?"];
  const faq = document.getElementById("home-faq");
  if (faq) faq.innerHTML = ASK.map((q) => (S.faq || []).find((f) => f.q === q)).filter(Boolean).map((f) => `<details class="sw-faq-item">
      <summary><span class="sw-faq-q">${esc(f.q)}</span><span class="sw-faq-icon" aria-hidden="true"></span></summary>
      <div class="sw-faq-a"><p>${esc(fill(f.a))}</p></div>
    </details>`).join("");
})();
