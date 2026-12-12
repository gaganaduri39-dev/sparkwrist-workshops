/* In-browser activities: the code lab (Python challenges), the Week 5 Real or Fake game,
   and the Week 6 talk planner. Each calls done() once its goal is met. */
const Activities = (() => {
  const $ = (s, r) => r.querySelector(s);
  const el = (tag, props = {}, kids = []) => { const e = Object.assign(document.createElement(tag), props); kids.forEach((k) => e.append(k)); return e; };
  const note = (root, html, kind = "good") => {
    let n = $(".act-note", root);
    if (!n) { n = el("p", { className: "act-note" }); n.setAttribute("role", "status"); root.append(n); }
    n.className = "act-note " + kind;
    n.innerHTML = html;
  };
  /* ---------- Week 5 warm-up game: real or fake ---------- */
  const MSGS = [
    { from: "Bridgeland Library", text: "Your book is due Friday. You can renew it at the front desk.", fake: false, why: "It doesn't ask for anything private and tells you to go in person. Real." },
    { from: "GameHub Rewards <prizes@gamehub-g1fts.biz>", text: "YOU WON 10,000 FREE COINS!!! Type your password in the next 5 minutes to claim them.", fake: true, why: "A prize, a rush, a strange address, and it asks for your password. Fake." },
    { from: "Mom", text: "Can you text me when practice is over?", fake: false, why: "A normal message from someone you know. Real." },
    { from: "Account Security", text: "Unusual sign-in detected! Confirm your password at the link below within 10 minutes or your account will be closed.", fake: true, why: "A threat, a rush and a login link. Go to the real site yourself. Fake." },
    { from: "Class website, from your teacher", text: "Don't forget the field trip form is due Monday.", fake: false, why: "It's on your class website and doesn't ask for private info. Real." },
    { from: "new_friend_22", text: "Hey, I sent my login code to your number by mistake. Can you send it to me? Don't tell anyone, it's embarrassing.", fake: true, why: "Nobody real needs your login code. Asking you to keep it secret is another red flag. Fake." }
  ];
  function realfake(root, done) {
    let right = 0;
    root.innerHTML = `<p class="act-level">Correct: <strong id="rc">0</strong> of ${MSGS.length}</p><div class="msgs"></div>`;
    const box = $(".msgs", root);
    MSGS.forEach((m) => {
      const card = el("article", { className: "msg" });
      card.innerHTML = `<p class="msg-from"></p><p class="msg-text"></p><div class="msg-btns"><button type="button" class="chip-btn" data-v="real">Real</button><button type="button" class="chip-btn" data-v="fake">Fake</button></div><p class="msg-why" aria-live="polite"></p>`;
      $(".msg-from", card).textContent = m.from;
      $(".msg-text", card).textContent = m.text;
      card.querySelectorAll("[data-v]").forEach((b) => b.addEventListener("click", () => {
        if (card.classList.contains("solved")) return;
        if ((b.dataset.v === "fake") === m.fake) {
          card.classList.add("solved");
          $(".msg-why", card).textContent = m.why;
          right++;
          $("#rc", root).textContent = right;
          if (right === MSGS.length) { note(root, "All 6 right. You can spot a phishing message."); done({}); }
        } else {
          card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
          $(".msg-why", card).textContent = "Look again. Check who it's from and what it wants you to do.";
        }
      }));
      box.append(card);
    });
  }

  /* ---------- Code lab: short Python challenges that check themselves ----------
     def.challenges comes from content.js. def.pre (optional) is a warm-up game shown first.
     Progress is kept as { game, codes: [...], ok: [...] }. */
  function pylab(root, done, saved, def, draft) {
    const C = def.challenges;
    const st = { game: !!(saved && saved.game), codes: (saved && saved.codes) || [], ok: (saved && saved.ok) || [] };
    let timer = null;
    const keep = () => { clearTimeout(timer); timer = setTimeout(() => { if (draft) draft(st); }, 1500); };
    const all = () => C.every((_, i) => st.ok[i]);

    function game() {
      root.innerHTML = `<div class="lab-pre"></div>`;
      RUN[def.pre]($(".lab-pre", root), () => {
        st.game = true;
        if (draft) draft(st);
        const row = el("div", { className: "act-row" });
        row.innerHTML = `<button type="button" class="btn"><span>On to the code lab</span></button>`;
        row.querySelector("button").addEventListener("click", () => lab(Math.max(0, C.findIndex((_, i) => !st.ok[i]))));
        root.append(row);
      });
    }

    function lab(i) {
      const c = C[i];
      root.innerHTML = `
        <ol class="lab-tabs" aria-label="Challenges">${C.map((x, j) => `<li><button type="button" data-j="${j}" class="${st.ok[j] ? "done" : ""}" ${j === i ? 'aria-current="step"' : ""}>${st.ok[j] ? UI.icon("check", 16) : ""}<span>${j + 1}. ${UI.esc(x.title)}</span></button></li>`).join("")}</ol>
        <div class="lab">
          <h3 class="lab-title">Challenge ${i + 1} of ${C.length}: ${UI.esc(c.title)}</h3>
          <p class="lab-prompt">${UI.esc(c.prompt)}</p>
          <div class="lab-editor"></div>
          <div class="act-row"><button type="button" class="btn" data-check><span>Check my code</span></button>${c.hint ? '<button type="button" class="btn-text" data-hint>Show a hint</button>' : ""}</div>
          <p class="lab-hint" hidden></p>
          <ul class="check-list" aria-live="polite"></ul>
          <div class="lab-next"></div>
        </div>`;
      const ed = PyRun.editor($(".lab-editor", root), { code: st.codes[i], starter: c.starter, onChange: (v) => { st.codes[i] = v; keep(); } });
      root.querySelectorAll("[data-j]").forEach((b) => b.addEventListener("click", () => lab(+b.dataset.j)));
      const hint = $("[data-hint]", root);
      if (hint) hint.addEventListener("click", () => { const h = $(".lab-hint", root); h.hidden = false; h.textContent = "Hint: " + c.hint; hint.hidden = true; });
      const list = $(".check-list", root), nextBox = $(".lab-next", root), btn = $("[data-check]", root);
      const showNext = () => {
        const nx = C.findIndex((_, j) => !st.ok[j]);
        nextBox.innerHTML = nx >= 0 ? `<button type="button" class="btn btn-ghost"><span>Next challenge</span></button>` : "";
        if (nx >= 0) nextBox.querySelector("button").addEventListener("click", () => lab(nx));
      };
      if (st.ok[i]) { list.innerHTML = c.checks.map((k) => `<li class="ok">${UI.icon("check", 18)}<span>${UI.esc(k.say)}</span></li>`).join(""); showNext(); }
      btn.addEventListener("click", async () => {
        btn.disabled = true;
        list.innerHTML = `<li class="wait">Checking your code...</li>`;
        const code = ed.get();
        st.codes[i] = code;
        const res = await PyRun.check(code, c.checks);
        btn.disabled = false;
        list.innerHTML = res.map((r) => `<li class="${r.ok ? "ok" : "no"}">${UI.icon(r.ok ? "check" : "minus", 18)}<span>${UI.esc(r.say)}</span></li>`).join("");
        if (res.every((r) => r.ok)) {
          const was = all();
          st.ok[i] = true;
          const tab = root.querySelector(`[data-j="${i}"]`);
          tab.classList.add("done");
          if (all()) { note(root, "Code lab complete. Every challenge passed.", "good"); if (!was) done(st); else if (draft) draft(st); }
          else { note(root, "Challenge passed. On to the next one.", "good"); if (draft) draft(st); }
          showNext();
        } else note(root, "Not yet. Press Run to see what your code does, fix it, then check again.", "bad");
      });
    }

    if (def.pre && !st.game) game();
    else lab(Math.max(0, C.findIndex((_, i) => !st.ok[i])));
  }

  /* ---------- Week 6: plan your talk ---------- */
  function showcase(root, done, saved) {
    const s = saved || {};
    const W = window.SPARK.weeks;
    root.innerHTML = `
      <form id="sc" class="stack">
        <label class="field"><span>Which project will you present?</span>
          <select name="pick">${W.map((w) => `<option value="${w.n}">Week ${w.n}: ${UI.esc(w.task.title)}</option>`).join("")}</select></label>
        <label class="field"><span>What does your program do?</span><textarea name="what" rows="2" maxlength="200"></textarea></label>
        <label class="field"><span>One part of the code you'll explain, and how it works</span><textarea name="part" rows="2" maxlength="200"></textarea></label>
        <label class="field"><span>One bug you fixed, and how you found it</span><textarea name="bug" rows="2" maxlength="200"></textarea></label>
        <button class="btn btn-run" type="submit"><span>Save my plan</span></button>
      </form>`;
    const f = $("#sc", root);
    f.pick.value = s.pick || 6;
    ["what", "part", "bug"].forEach((k) => { if (s[k]) f.elements[k].value = s[k]; });
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!f.what.value.trim() || !f.part.value.trim() || !f.bug.value.trim()) { note(root, "Fill in all three questions so you know what to say.", "bad"); return; }
      note(root, "Saved. You're ready for Showcase Day.");
      done({ pick: +f.pick.value, what: f.what.value.trim(), part: f.part.value.trim(), bug: f.bug.value.trim() });
    });
  }

  const RUN = { realfake, pylab, showcase };
  return { run: (type, root, done, saved, def, draft) => RUN[type](root, done, saved, def, draft) };
})();
