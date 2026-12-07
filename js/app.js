/* The club app: log in, your wristband, the 6 weeks, and the leader hub.
   Hash routes: #/login  #/signup  #/signup/leader  #/week/3/quiz  #/certificate  #/hub  #/hub/week/2  #/account */
(() => {
  const S = window.SPARK;
  const { esc, ph, icon, myBand, thisWeek, weekDate } = UI;
  const view = document.getElementById("view");
  const STEPS = [["lesson", "Step by step"], ["activity", "Activity"], ["quiz", "Quiz"], ["takehome", "Take home"]];
  const LOG = "spk_log_v1";

  const prog = (u, n) => (u.progress && u.progress[n]) || {};
  const stepDone = (p, k) => k === "lesson" ? !!p.lesson : k === "activity" ? !!p.activity : k === "quiz" ? (p.quiz || 0) >= 2 : !!p.taskDone;
  const punched = (u, n) => { const p = prog(u, n); return !!(p.activity && (p.quiz || 0) >= 2); };
  const punches = (u) => S.weeks.map((w) => punched(u, w.n));
  const save = (n, patch) => Auth.update((u) => { u.progress = u.progress || {}; u.progress[n] = Object.assign({}, u.progress[n], patch); });
  const go = (h) => { location.hash = h; };
  const initials = (n) => n.trim().split(/\s+/).map((x) => x[0]).join("").slice(0, 2).toUpperCase();
  const title = (t) => { document.title = `${t} · SparkWrist Workshops`; };

  function render(html, t) {
    view.innerHTML = html;
    title(t);
    window.scrollTo(0, 0);
    const h = view.querySelector("h1");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }

  /* ---------- Log in / sign up ---------- */
  function login() {
    render(`
      <div class="narrow">
        <div class="panel">
          <h1 class="page-title">Club log in</h1>
          <p class="page-sub">Kids and leaders both log in here.</p>
          <form id="f" class="stack" novalidate>
            <label class="field"><span>Nickname</span><input name="name" autocomplete="username" maxlength="20" required></label>
            <label class="field"><span>Password</span><input name="password" type="password" autocomplete="current-password" required></label>
            <p class="form-error" role="alert" hidden></p>
            <button class="btn btn-full" type="submit"><span>Log in</span></button>
          </form>
          <p class="login-alt">New to the club? <a href="#/signup">Make your account</a><br>Club leader? <a href="#/signup/leader">Leader sign up</a></p>
        </div>
        <p class="small muted">Forgot your password? Ask a leader to help you make a new account. Your account lives only on this laptop.</p>
      </div>`, "Log in");
    const f = view.querySelector("#f"), err = f.querySelector(".form-error");
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      err.hidden = true;
      if (!f.name.value.trim() || !f.password.value) { err.textContent = "Type your nickname and password."; err.hidden = false; return; }
      f.querySelector("button").disabled = true;
      try { await Auth.signIn(f.name.value, f.password.value); go("#/"); }
      catch (ex) { err.textContent = ex.message; err.hidden = false; f.querySelector("button").disabled = false; }
    });
  }

  function signup(role) {
    const kid = role === "kid";
    render(`
      <div class="narrow">
        <div class="panel">
          <h1 class="page-title">${kid ? "Make your club account" : "Leader sign up"}</h1>
          <div class="role-switch" role="navigation" aria-label="Account type">
            <a href="#/signup" ${kid ? 'aria-current="page"' : ""}>I'm a kid in the club</a>
            <a href="#/signup/leader" ${kid ? "" : 'aria-current="page"'}>I'm a leader</a>
          </div>
          <form id="f" class="stack" novalidate>
            <label class="field"><span>${kid ? "Pick a nickname" : "Your first name"}</span>
              ${kid ? '<span class="hint">Make one up, like CodeFox or PixelTaco. Don\'t use your real name.</span>' : ""}
              <input name="name" autocomplete="username" maxlength="20" required></label>
            ${kid ? `
            <label class="field"><span>Grade</span>
              <select name="grade" required><option value="">Choose…</option><option>4th grade</option><option>5th grade</option></select></label>
            <label class="field"><span>Wristband number <span class="hint">(optional, it's printed on your band)</span></span>
              <input name="band" maxlength="12" inputmode="numeric" autocomplete="off"></label>` : `
            <label class="field"><span>Leader code</span><span class="hint">Gagan, Krishay or Woody can give you this.</span>
              <input name="code" autocomplete="off" required></label>`}
            <label class="field"><span>Password</span>
              <span class="hint">${kid ? "At least 8 letters. Two or three words stuck together work great." : "At least 10 characters."}</span>
              <input name="password" type="password" autocomplete="new-password" required></label>
            <p class="form-error" role="alert" hidden></p>
            <button class="btn btn-full" type="submit"><span>Make my account</span></button>
          </form>
          <p class="login-alt">Already have one? <a href="#/login">Log in</a></p>
        </div>
      </div>`, kid ? "Sign up" : "Leader sign up");
    const f = view.querySelector("#f"), err = f.querySelector(".form-error");
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      err.hidden = true;
      if (kid && !f.grade.value) { err.textContent = "Pick your grade."; err.hidden = false; return; }
      f.querySelector("button").disabled = true;
      try {
        await Auth.signUp({ role, name: f.name.value, grade: kid ? f.grade.value : "", band: kid ? f.band.value : "", code: kid ? "" : f.code.value, password: f.password.value });
        go(kid ? "#/" : "#/hub");
      } catch (ex) { err.textContent = ex.message; err.hidden = false; f.querySelector("button").disabled = false; }
    });
  }

  /* ---------- Kid dashboard ---------- */
  const bar = (u) => `
    <div class="app-bar">
      <div class="who"><span class="who-dot" aria-hidden="true">${esc(initials(u.name))}</span><span>${esc(u.name)}${u.grade ? ` <span class="muted">· ${esc(u.grade)}</span>` : ""}</span></div>
      <div class="act-row"><a href="#/account">My account</a><button type="button" class="btn-text" data-out>Log out</button></div>
    </div>`;

  function dashboard(u) {
    const pun = punches(u), n = pun.filter(Boolean).length;
    const tw = thisWeek();
    const next = S.weeks.find((w) => !pun[w.n - 1]);
    const color = u.bandColor || "yellow";
    render(`
      ${bar(u)}
      <section class="my-band" aria-labelledby="mb">
        <h1 id="mb" class="page-title">${n === 6 ? "You finished the club!" : n ? `${n} of 6 weeks punched` : "Your wristband"}</h1>
        <p class="page-sub">${n === 6 ? "All six holes are punched. Your certificate is ready." : "Finish a week's activity and pass its quiz to punch a hole in your band."}</p>
        <div class="my-band-art">${myBand({ name: u.name, number: u.band, punched: pun, color })}</div>
        <div class="band-colors" role="group" aria-label="Band color"><span class="muted">Band color:</span>
          ${["yellow", "navy", "coral", "blue"].map((c) => `<button type="button" class="bc-${c}" data-color="${c}" aria-pressed="${c === color}" aria-label="${c}"></button>`).join("")}
        </div>
        <div class="act-row">
          ${n === 6 ? '<a class="btn" href="#/certificate"><span>Open my certificate</span></a>' : next ? `<a class="btn" href="#/week/${next.n}"><span>${n ? "Keep going" : "Start"}: Week ${next.n}</span></a>` : ""}
        </div>
      </section>
      <h2 class="h-small">All six weeks${tw.started && !tw.over ? ` <span class="muted small">· this week is Week ${tw.index + 1}</span>` : ""}</h2>
      <ol class="weeks-list">
        ${S.weeks.map((w) => {
          const p = prog(u, w.n), done = pun[w.n - 1];
          const pips = STEPS.map(([k]) => `<span class="${stepDone(p, k) ? "on" : ""}"></span>`).join("");
          const count = STEPS.filter(([k]) => stepDone(p, k)).length;
          return `<li><a class="wk ${done ? "wk-done" : ""}" href="#/week/${w.n}">
            <span class="wk-ic">${icon(done ? "check" : w.icon, 26)}</span>
            <span><span class="wk-n">Week ${w.n}${weekDate(w.n - 1) ? " · " + weekDate(w.n - 1) : ""}</span><br><span class="wk-title">${esc(w.title)}</span>
              <span class="pips" aria-label="${count} of 4 parts done">${pips}</span></span>
            <span class="wk-state">${done ? "Punched" : count ? "In progress" : "Not started"}</span>
          </a></li>`;
        }).join("")}
      </ol>`, "My wristband");
    view.querySelectorAll("[data-color]").forEach((b) => b.addEventListener("click", () => { Auth.update((x) => { x.bandColor = b.dataset.color; }); route(); }));
  }

  /* ---------- A week ---------- */
  function week(u, n, step, sub) {
    const W = S.weeks.find((w) => w.n === n);
    if (!W) return go("#/");
    if (!STEPS.some(([k]) => k === step)) step = "lesson";
    const p = prog(u, n);
    const nav = STEPS.map(([k, label]) => `<li><a href="#/week/${n}/${k}" class="${stepDone(p, k) ? "done" : ""}" ${k === step ? 'aria-current="step"' : ""}>${stepDone(p, k) ? icon("check", 18) : ""}${label}</a></li>`).join("");
    const idx = STEPS.findIndex(([k]) => k === step);
    const nextStep = STEPS[idx + 1];
    const foot = (canNext = true) => `<div class="step-foot">
      ${idx > 0 ? `<a href="#/week/${n}/${STEPS[idx - 1][0]}">${icon("back", 18)} ${STEPS[idx - 1][1]}</a>` : `<a href="#/">${icon("back", 18)} My wristband</a>`}
      ${nextStep ? `<a class="btn ${canNext ? "" : "btn-ghost"}" href="#/week/${n}/${nextStep[0]}" data-next><span>Next: ${nextStep[1]}</span></a>` : n < 6 ? `<a class="btn" href="#/week/${n + 1}"><span>On to Week ${n + 1}</span></a>` : '<a class="btn" href="#/certificate"><span>My certificate</span></a>'}
    </div>`;

    let body = "";
    if (step === "lesson") {
      const WT = W.walkthrough, M = WT.length;
      let i = Number.isInteger(sub) ? sub - 1 : (p.wstep || 0);
      i = Math.max(0, Math.min(M - 1, i));
      const st = WT[i];
      body = `<div class="wt">
        <p class="wt-count">Step ${i + 1} of ${M}</p>
        <div class="wt-bar" aria-hidden="true"><span></span></div>
        ${stepBody(W, n, st, 2)}
        <div class="wt-nav">
          ${i > 0 ? `<a class="btn btn-ghost" href="#/week/${n}/lesson/${i}"><span>Back</span></a>` : "<span></span>"}
          ${i < M - 1 ? `<a class="btn" href="#/week/${n}/lesson/${i + 2}"><span>Next step</span></a>` : `<a class="btn" href="#/week/${n}/activity"><span>Done! Go to the activity</span></a>`}
        </div>
        <details class="wt-all"><summary>See all ${M} steps</summary><ol>${WT.map((x, j) => `<li><a href="#/week/${n}/lesson/${j + 1}" ${j === i ? 'aria-current="step"' : ""}>${esc(x.title)}</a></li>`).join("")}</ol></details>
      </div>`;
      setTimeout(() => { const b = view.querySelector(".wt-bar span"); if (b) b.style.width = ((i + 1) / M) * 100 + "%"; });
      save(n, { wstep: i, ...(i === M - 1 ? { lesson: true } : {}) });
    } else if (step === "activity") {
      body = `<h2 class="h-small">${esc(W.activity.title)}</h2><p class="act-intro">${ph(W.activity.intro)}</p><div id="act"></div>${foot(!!p.activity)}`;
    } else if (step === "quiz") {
      body = `<form class="quiz" id="quiz">${W.quiz.map((q, qi) => `
        <div class="q"><fieldset><legend>${qi + 1}. ${esc(q.q)}</legend>
          ${q.options.map((o, oi) => `<label><input type="radio" name="q${qi}" value="${oi}"><span>${esc(o)}</span></label>`).join("")}
          <p class="q-why" hidden></p></fieldset></div>`).join("")}
        <p class="form-error" role="alert" hidden></p>
        <div class="act-row"><button class="btn" type="submit"><span>Check my answers</span></button></div>
        <p class="act-note" id="qres" role="status"></p>
      </form>${foot((p.quiz || 0) >= 2)}`;
    } else {
      body = `<h2 class="h-small">Take home: ${ph(W.takeHome)}</h2><p class="act-intro">${ph(W.task.prompt)}</p><div id="task"></div>${foot()}`;
    }

    render(`
      <a class="back" href="#/">${icon("back", 18)} My wristband</a>
      <div class="panel">
        <div class="week-head"><span class="wk-ic">${icon(W.icon, 28)}</span>
          <div><p class="wk-n">Week ${n} of 6${punched(u, n) ? " · punched" : ""}</p><h1 class="page-title">${esc(W.title)}</h1></div></div>
        <ol class="steps-nav" aria-label="Parts of this week">${nav}</ol>
        ${body}
      </div>`, `Week ${n}: ${W.title}`);

    if (step === "activity") {
      Activities.run(W.activity.type, view.querySelector("#act"), (data) => {
        const was = punched(Auth.current(), n);
        save(n, { activity: true, actData: data });
        afterSave(n, was);
        const nx = view.querySelector("[data-next]");
        if (nx) nx.classList.remove("btn-ghost");
      }, p.actData);
    }
    if (step === "quiz") quiz(W, n);
    if (step === "takehome") task(u, W, n);
  }

  /* One walkthrough step: what kids see on their screens. */
  const TAB = { activity: "Activity", quiz: "Quiz", takehome: "Take home" };
  function stepBody(W, n, st, h = 2) {
    const L = st.lesson != null ? W.lesson[st.lesson] : null;
    return `<h${h} class="wt-title">${esc(st.title)}</h${h}>
      ${L ? `<p class="wt-text">${ph(L.p)}</p>` : st.kids ? `<p class="wt-text">${ph(st.kids)}</p>` : ""}
      ${st.do ? `<ol class="wt-do">${st.do.map((d) => `<li>${ph(d)}</li>`).join("")}</ol>` : ""}
      ${st.go ? `<p class="wt-go"><a href="#/week/${n}/${st.go}">${icon("arrow", 18)} Open the ${TAB[st.go]} tab</a></p>` : ""}`;
  }

  /* Leader teach mode: put this on the projector and walk the class through each step. */
  function teach(u, n, sub) {
    const W = S.weeks.find((w) => w.n === n);
    if (!W) return go("#/hub");
    const WT = W.walkthrough, M = WT.length;
    const i = Math.max(0, Math.min(M - 1, (sub || 1) - 1));
    const st = WT[i];
    const mins = W.plan.steps.reduce((a, x) => a + x.min, 0);
    render(`
      <div class="teach">
        <div class="teach-top">
          <a class="back" href="#/hub/week/${n}">${icon("back", 18)} Exit teach mode</a>
          <p class="muted">Week ${n}: ${esc(W.title)} · about ${mins} min · use the arrow keys</p>
        </div>
        <ol class="teach-pills" aria-label="Steps">${WT.map((x, j) => `<li><a href="#/teach/${n}/${j + 1}" ${j === i ? 'aria-current="step"' : ""} title="${esc(x.title)}">${j + 1}</a></li>`).join("")}</ol>
        <div class="teach-grid">
          <section class="teach-screen" aria-label="What kids see">
            <p class="teach-step">Kids: go to <strong>step ${i + 1}</strong> of ${M}</p>
            ${stepBody(W, n, st, 1)}
          </section>
          <aside class="teach-notes" aria-label="Leader notes">
            <h2>You say</h2>
            <p>${ph(st.say || "")}</p>
            ${st.tip ? `<h3>Tip</h3><p>${ph(st.tip)}</p>` : ""}
          </aside>
        </div>
        <div class="wt-nav">
          ${i > 0 ? `<a class="btn btn-ghost" href="#/teach/${n}/${i}" data-prev><span>Back</span></a>` : "<span></span>"}
          ${i < M - 1 ? `<a class="btn" href="#/teach/${n}/${i + 2}" data-next-step><span>Next: ${esc(WT[i + 1].title)}</span></a>` : n < 6 ? `<a class="btn" href="#/hub/week/${n}"><span>Finish Week ${n}</span></a>` : `<a class="btn" href="#/hub"><span>Finish the club</span></a>`}
        </div>
      </div>`, `Teach Week ${n}`);
  }
  document.addEventListener("keydown", (e) => {
    if (!location.hash.startsWith("#/teach/") || e.target.closest("input, textarea, select")) return;
    const a = view.querySelector(e.key === "ArrowRight" ? "[data-next-step]" : e.key === "ArrowLeft" ? "[data-prev]" : null);
    if (a) { e.preventDefault(); location.hash = a.getAttribute("href"); }
  });

  // When a week becomes punched, say so.
  function afterSave(n, was) {
    const u = Auth.current();
    if (!was && punched(u, n)) {
      const box = view.querySelector(".panel");
      const msg = document.createElement("div");
      msg.className = "form-ok";
      msg.setAttribute("role", "status");
      msg.innerHTML = `<strong>Week ${n} punched!</strong> Your wristband has a new hole. <a href="#/">See it</a>`;
      box.querySelector(".steps-nav").after(msg);
    }
  }

  function quiz(W, n) {
    const f = view.querySelector("#quiz");
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const err = f.querySelector(".form-error");
      const picks = W.quiz.map((_, i) => f.querySelector(`input[name=q${i}]:checked`));
      if (picks.some((x) => !x)) { err.textContent = "Answer all 3 questions first."; err.hidden = false; return; }
      err.hidden = true;
      let score = 0;
      W.quiz.forEach((q, i) => {
        const fs = f.querySelectorAll(".q")[i];
        fs.querySelectorAll("label").forEach((l) => l.classList.remove("right", "wrong"));
        const ok = +picks[i].value === q.answer;
        if (ok) score++;
        picks[i].closest("label").classList.add(ok ? "right" : "wrong");
        const why = fs.querySelector(".q-why");
        why.hidden = false;
        why.textContent = (ok ? "Yes! " : "Not quite. ") + q.why;
      });
      const res = f.querySelector("#qres");
      const was = punched(Auth.current(), n);
      const best = Math.max(score, prog(Auth.current(), n).quiz || 0);
      save(n, { quiz: best });
      if (score >= 2) {
        res.className = "act-note good";
        res.textContent = `${score} of 3 right. You passed!` + (prog(Auth.current(), n).activity ? "" : " Do the activity too to punch your band.");
        const nx = view.querySelector("[data-next]");
        if (nx) nx.classList.remove("btn-ghost");
      } else {
        res.className = "act-note bad";
        res.textContent = `${score} of 3 right. You need 2 to pass. Read the hints and try again.`;
      }
      afterSave(n, was);
    });
  }

  /* ---------- Take-homes ---------- */
  function task(u, W, n) {
    const box = view.querySelector("#task");
    const p = prog(u, n), t = p.task || {};
    const type = W.task.type;
    const printBtn = '<button type="button" class="btn btn-ghost no-print" data-print><span>Print it</span></button>';

    if (type === "scratch") {
      box.innerHTML = `<form id="tf" class="stack">
          <label class="field"><span>Your Scratch project link</span><input name="link" inputmode="url" placeholder="https://scratch.mit.edu/projects/123456" value="${esc(t.link || "")}"></label>
          <p class="form-error" role="alert" hidden></p>
          <button class="btn" type="submit"><span>Save my project</span></button>
        </form>
        <p class="small muted">No Scratch account yet? Ask a parent to help you make one at scratch.mit.edu. You can also save your project to the computer.</p>
        <div id="saved">${t.link ? savedLink(t.link) : ""}</div>`;
      box.querySelector("#tf").addEventListener("submit", (e) => {
        e.preventDefault();
        const link = e.target.link.value.trim(), err = box.querySelector(".form-error");
        if (!/^https:\/\/scratch\.mit\.edu\/projects\/\d+\/?$/.test(link)) { err.textContent = "That doesn't look like a Scratch project link. It should look like https://scratch.mit.edu/projects/123456"; err.hidden = false; return; }
        err.hidden = true;
        save(n, { task: { link }, taskDone: true });
        box.querySelector("#saved").innerHTML = savedLink(link);
      });
    } else if (type === "codecard") {
      box.innerHTML = `<form id="tf" class="form-grid">
          <label class="field full"><span>Your secret message</span><input name="msg" maxlength="60" value="${esc(t.msg || "")}" placeholder="MEET ME AT THE PARK"></label>
          <label class="field"><span>Key (shift 1 to 25)</span><input name="key" type="number" min="1" max="25" value="${esc(t.key || 3)}"></label>
          <div class="field"><span>&nbsp;</span><button class="btn" type="submit"><span>Make my card</span></button></div>
        </form><div id="card"></div>`;
      const make = (msg, key) => {
        const abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        box.querySelector("#card").innerHTML = `<div class="printable">
          <h3>Secret code card from ${esc(u.name)}</h3>
          <p class="codecard-msg">${esc(Activities.shift(msg.toUpperCase(), key))}</p>
          <p>Crack it! Each letter was shifted forward. Use the strips to slide it back. (Hint: the key is between 1 and 25.)</p>
          <pre class="strips">real: ${abc.split("").join(" ")}</pre>
          <p class="small muted">Made at SparkWrist Workshops · ${esc(S.school)}</p>
        </div><div class="act-row">${printBtn}</div>`;
      };
      if (t.msg) make(t.msg, t.key);
      box.querySelector("#tf").addEventListener("submit", (e) => {
        e.preventDefault();
        const msg = e.target.msg.value.trim(), key = Math.min(25, Math.max(1, parseInt(e.target.key.value, 10) || 3));
        if (!/[a-z]/i.test(msg)) return;
        save(n, { task: { msg, key }, taskDone: true });
        make(msg, key);
      });
    } else if (type === "checklist") {
      const RULES = ["We use strong passwords made of 3 or 4 random words.", "We never share passwords, except with a parent.", "We don't click links in messages that rush us or promise free stuff.", "We keep our full name, address and school private online.", "If something online feels weird or scary, we tell a grown-up right away.", "We think before we post, because posts can stay online forever.", "We only chat with people we know in real life.", "We ask before downloading apps or games."];
      const picked = t.rules || [];
      box.innerHTML = `<ul class="checks no-print">${RULES.map((r, i) => `<li><label><input type="checkbox" value="${i}" ${picked.includes(i) ? "checked" : ""}><span>${esc(r)}</span></label></li>`).join("")}</ul>
        <div class="act-row no-print"><button type="button" class="btn" id="mk"><span>Make our checklist</span></button></div><div id="card"></div>`;
      const make = (ids) => {
        box.querySelector("#card").innerHTML = `<div class="printable"><h3>Our family online-safety rules</h3>
          <ul class="checks">${ids.map((i) => `<li><label><input type="checkbox" aria-label="Done"><span>${esc(RULES[i])}</span></label></li>`).join("")}</ul>
          <p class="small muted">Made by ${esc(u.name)} at SparkWrist Workshops · ${esc(S.school)}</p></div><div class="act-row">${printBtn}</div>`;
      };
      if (picked.length) make(picked);
      box.querySelector("#mk").addEventListener("click", () => {
        const ids = [...box.querySelectorAll(".checks.no-print input:checked")].map((x) => +x.value);
        if (ids.length < 3) { box.querySelector("#card").innerHTML = '<p class="form-error" role="alert">Pick at least 3 rules for your family.</p>'; return; }
        save(n, { task: { rules: ids }, taskDone: true });
        make(ids);
      });
    } else if (type === "certificate") {
      const pun = punches(u);
      const left = S.weeks.filter((w) => !pun[w.n - 1]);
      if (left.length) {
        box.innerHTML = `<p>Still to punch: ${left.map((w) => `<a href="#/week/${w.n}">Week ${w.n}</a>`).join(", ")}.</p>`;
      } else {
        box.innerHTML = '<a class="btn" href="#/certificate"><span>Open my certificate</span></a>';
        if (!p.taskDone) save(n, { taskDone: true });
      }
    }
    box.addEventListener("click", (e) => { if (e.target.closest("[data-print]")) window.print(); });
  }
  const savedLink = (link) => `<p class="form-ok">Saved: <a href="${esc(link)}" target="_blank" rel="noopener noreferrer">${esc(link)}</a></p>`;

  function certificate(u) {
    const pun = punches(u);
    if (pun.some((x) => !x)) {
      render(`<a class="back" href="#/">${icon("back", 18)} My wristband</a><div class="panel"><h1 class="page-title">Almost there</h1>
        <p class="page-sub">Punch all 6 weeks to unlock your certificate. You have ${pun.filter(Boolean).length} so far.</p>
        <div class="act-row"><a class="btn" href="#/"><span>Back to my wristband</span></a></div></div>`, "Certificate");
      return;
    }
    const d = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
    render(`<a class="back" href="#/">${icon("back", 18)} My wristband</a>
      <div class="printable cert">
        <a class="logo" href="#/" tabindex="-1">${UI.logo()}</a>
        <h1>Certificate of completion</h1>
        <p>This certifies that</p>
        <p class="cert-name">${esc(u.name)}</p>
        <p>finished all six weeks of SparkWrist Workshops: coding, loops, if/then games, secret codes, strong passwords and staying safe online.</p>
        <p class="small muted">${esc(d)} · ${esc(S.school)}</p>
        <p class="small">${esc(S.slogan)}</p>
      </div>
      <div class="act-row no-print"><button type="button" class="btn" data-print><span>Print my certificate</span></button></div>`, "Certificate");
    view.querySelector("[data-print]").addEventListener("click", () => window.print());
  }

  /* ---------- Account ---------- */
  function account(u) {
    render(`<a class="back" href="#/">${icon("back", 18)} Back</a>
      <div class="narrow"><div class="panel">
        <h1 class="page-title">My account</h1>
        <dl class="tl-details">
          <div><dt>${u.role === "leader" ? "Name" : "Nickname"}</dt><dd>${esc(u.name)}</dd></div>
          ${u.role === "kid" ? `<div><dt>Grade</dt><dd>${esc(u.grade)}</dd></div><div><dt>Wristband number</dt><dd>${esc(u.band || "Not added")}</dd></div>` : "<div><dt>Account type</dt><dd>Club leader</dd></div>"}
        </dl>
        <p class="small muted">Your account and progress are saved only in this browser on this laptop. Nothing is sent anywhere.</p>
        <div class="act-row"><button type="button" class="btn btn-ghost" data-out><span>Log out</span></button><button type="button" class="btn-text" id="del">Delete my account</button></div>
      </div></div>`, "My account");
    view.querySelector("#del").addEventListener("click", () => {
      if (confirm("Delete your account and all your progress on this laptop? This can't be undone.")) { Auth.remove(); go("#/login"); }
    });
  }

  /* ---------- Leader hub ---------- */
  const loadLog = () => { try { return JSON.parse(localStorage.getItem(LOG)) || {}; } catch { return {}; } };

  function hub(u, n) {
    const tw = thisWeek();
    n = n || tw.index + 1;
    const W = S.weeks.find((w) => w.n === n) || S.weeks[0];
    const kids = Auth.kidsOnDevice().sort((a, b) => a.name.localeCompare(b.name));
    const log = loadLog();
    const total = W.plan.steps.reduce((s, x) => s + x.min, 0);
    const bandsTotal = Object.values(log).reduce((s, x) => s + (+x.bands || 0), 0);
    render(`
      ${bar(u)}
      <h1 class="page-title">Leader hub</h1>
      <p class="page-sub">Run sheets for each session, plus progress for kids who use this laptop.</p>
      <nav class="week-pills" aria-label="Pick a week">${S.weeks.map((w) => `<a href="#/hub/week/${w.n}" ${w.n === W.n ? 'aria-current="page"' : ""}>Week ${w.n}</a>`).join("")}</nav>
      <div class="hub-grid">
        <section class="hub-main panel keep" aria-labelledby="rs">
          <p class="wk-n">Week ${W.n} run sheet${weekDate(W.n - 1) ? " · " + weekDate(W.n - 1) : ""} · about ${total} minutes</p>
          <h2 id="rs" class="h-small">${esc(W.title)}</h2>
          <p><strong>Goal:</strong> ${ph(W.learn)}</p>
          <h3 class="h-small">Bring</h3>
          <ul class="mats">${W.plan.materials.map((m) => `<li>${ph(m)}</li>`).join("")}</ul>
          <h3 class="h-small">Plan</h3>
          <ol class="run-steps">${W.plan.steps.map((s) => `<li><span class="min">${s.min} min</span><span>${ph(s.what)}</span></li>`).join("")}</ol>
          <h3 class="h-small">Step-by-step script</h3>
          <ol class="run-steps script">${W.walkthrough.map((x, j) => `<li><span class="min">Step ${j + 1}</span><span><strong>${esc(x.title)}.</strong> ${ph(x.say || "")}</span></li>`).join("")}</ol>
          <h3 class="h-small">Quiz answers</h3>
          <ol class="mats">${W.quiz.map((q) => `<li>${esc(q.q)} <strong>${esc(q.options[q.answer])}</strong></li>`).join("")}</ol>
          <div class="act-row no-print"><a class="btn" href="#/teach/${W.n}/1"><span>Start teaching Week ${W.n}</span></a><button type="button" class="btn btn-ghost" data-print><span>Print run sheet</span></button><a href="#/week/${W.n}">Preview what kids see</a></div>
        </section>
        <aside class="hub-side no-print">
          <div class="panel">
            <h2 class="h-small">Session log</h2>
            <p class="small muted">Saved on this laptop. Use it for the FBLA report.</p>
            <form id="log" class="stack">
              <label class="field"><span>Kids at Week ${W.n}</span><input name="kids" type="number" min="0" max="500" value="${esc((log[W.n] || {}).kids || "")}"></label>
              <label class="field"><span>Bands sold at Week ${W.n}</span><input name="bands" type="number" min="0" max="5000" value="${esc((log[W.n] || {}).bands || "")}"></label>
              <label class="field"><span>Notes</span><textarea name="notes" rows="3" maxlength="500">${esc((log[W.n] || {}).notes || "")}</textarea></label>
              <button class="btn btn-sm" type="submit"><span>Save log</span></button>
              <p class="form-ok" id="logok" role="status" hidden>Saved.</p>
            </form>
            <p class="small">All weeks: <strong>${bandsTotal}</strong> bands logged = <strong>$${(bandsTotal * 5).toLocaleString("en-US")}</strong> for MD Anderson. Put the real total in <code>money.raised</code> in js/content.js.</p>
          </div>
        </aside>
      </div>
      <section class="panel no-print" aria-labelledby="kd">
        <h2 id="kd" class="h-small">Kids on this laptop (${kids.length})</h2>
        ${kids.length ? `<div class="table-wrap"><table>
          <thead><tr><th>Nickname</th><th>Grade</th><th>Band</th>${S.weeks.map((w) => `<th class="c">W${w.n}</th>`).join("")}<th>Projects</th></tr></thead>
          <tbody>${kids.map((k) => `<tr><td>${esc(k.name)}</td><td>${esc(k.grade)}</td><td>${esc(k.band || "–")}</td>
            ${S.weeks.map((w) => `<td class="c"><span class="punch ${punched(k, w.n) ? "on" : ""}"></span><span class="sr">${punched(k, w.n) ? "punched" : "not yet"}</span></td>`).join("")}
            <td>${S.weeks.filter((w) => prog(k, w.n).task && prog(k, w.n).task.link).map((w) => `<a href="${esc(prog(k, w.n).task.link)}" target="_blank" rel="noopener noreferrer">W${w.n}</a>`).join(" ") || "–"}</td></tr>`).join("")}</tbody>
        </table></div>` : '<p class="muted">No kid accounts on this laptop yet. Kids make one at the start of Week 1.</p>'}
      </section>`, "Leader hub");
    view.querySelector("[data-print]").addEventListener("click", () => { document.body.classList.add("print-only-this"); window.print(); document.body.classList.remove("print-only-this"); });
    view.querySelector("#log").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = e.target, L = loadLog();
      L[W.n] = { kids: f.kids.value, bands: f.bands.value, notes: f.notes.value.slice(0, 500) };
      localStorage.setItem(LOG, JSON.stringify(L));
      hub(u, W.n);
      view.querySelector("#logok").hidden = false;
    });
  }

  /* ---------- Router ---------- */
  function route() {
    const me = Auth.current();
    document.querySelectorAll("[data-account-link]").forEach((x) => { x.textContent = me ? (me.role === "leader" ? "Leader hub" : "My wristband") : "Log in"; });
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    const u = Auth.current();
    const [a, b, c, d] = parts;
    if (a === "signup") return u ? go("#/") : signup(b === "leader" ? "leader" : "kid");
    if (!u) return login();
    if (a === "login") return go("#/");
    if (a === "week") return week(u, parseInt(b, 10), c, parseInt(d, 10));
    if (a === "teach") return u.role === "leader" ? teach(u, parseInt(b, 10), parseInt(c, 10)) : go("#/");
    if (a === "certificate") return certificate(u);
    if (a === "account") return account(u);
    if (a === "hub") return u.role === "leader" ? hub(u, b === "week" ? parseInt(c, 10) : 0) : go("#/");
    return u.role === "leader" ? hub(u) : dashboard(u);
  }
  view.addEventListener("click", (e) => {
    if (e.target.closest("[data-out]")) { Auth.signOut(); go("#/login"); }
  });
  window.addEventListener("hashchange", route);
  route();
})();
