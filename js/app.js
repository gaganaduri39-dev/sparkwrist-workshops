/* The learning site for the workshops: log in, your map, the 6 weeks, projects and the playground.
   Leader screens (run sheets, grading, the class list) are in js/hub.js.
   Hash routes: #/login  #/signup  #/signup/leader  #/week/3/quiz  #/play  #/certificate  #/account  #/hub/... */
(() => {
  const S = window.SPARK;
  const { esc, ph, icon, sparky, art, island, thisWeek, weekDate } = UI;
  const view = document.getElementById("view");
  const STEPS = [["lesson", "Step by step"], ["activity", "Code lab"], ["drill", "Drill"], ["quiz", "Quiz"], ["takehome", "Project"]];
  // A week can rename a task in content.js with tabs: { activity: "Plan your talk" }.
  const tabName = (W, k) => (W && W.tabs && W.tabs[k]) || STEPS.find(([x]) => x === k)[1];

  const prog = (u, n) => (u.progress && u.progress[n]) || {};
  const stepDone = (p, k) => k === "lesson" ? !!p.lesson : k === "activity" ? !!p.activity : k === "drill" ? !!p.drill : k === "quiz" ? (p.quiz || 0) >= 2 : !!p.taskDone;
  const punched = (u, n) => { const p = prog(u, n); return !!(p.activity && p.drill && (p.quiz || 0) >= 2); };

  /* Skills tracker. A drilled skill is learned after 3 of the last 4 drill answers are right.
     "Show and tell" is earned by finishing the Week 6 talk plan. */
  function skill(u, key) {
    const def = S.skills[key];
    if (def.noDrill) { const ok = !!prog(u, def.week).activity; return { r: ok ? 1 : 0, t: ok ? 1 : 0, h: "", acc: ok ? 1 : 0, status: ok ? "mastered" : "new" }; }
    const st = (u.skills && u.skills[key]) || { r: 0, t: 0, h: "" };
    const acc = st.t ? st.r / st.t : 0;
    return { ...st, h: st.h || "", acc, status: st.m ? "mastered" : st.t ? "practicing" : "new" };
  }
  const masteredCount = (u) => Object.keys(S.skills).filter((k) => skill(u, k).status === "mastered").length;
  function stamp(u, key, isNew = false) {
    const def = S.skills[key], st = skill(u, key);
    // Dots = the last 4 tries (filled = right, red ring = missed). 3 of the last 4 right earns the stamp.
    const last = st.h.slice(-4).padStart(4, "-");
    const dots = def.noDrill ? "" : `<span class="stamp-dots" aria-hidden="true">${[...last].map((c) => `<i class="${st.status === "mastered" || c === "1" ? "on" : c === "0" ? "miss" : ""}"></i>`).join("")}</span>`;
    const label = st.status === "mastered" ? "learned" : st.status === "practicing" ? `practicing, ${[...st.h.slice(-4)].filter((c) => c === "1").length} of the last ${Math.min(4, st.h.length)} right` : "not started";
    return `<li class="stamp stamp-${st.status}${isNew ? " stamp-fresh" : ""}">
      <span class="stamp-week">Week ${def.week}</span>
      <span class="stamp-name">${esc(def.name)}</span>
      <span class="stamp-can">${esc(def.can)}</span>
      ${dots}
      ${st.status === "mastered" ? '<span class="stamp-mark" aria-hidden="true">LEARNED</span>' : ""}
      <span class="sr">Status: ${label}</span>
    </li>`;
  }
  function recordAnswer(key, ok) {
    gain(() => Auth.update((x) => { x.skills = x.skills || {}; const st = x.skills[key] || { r: 0, t: 0, h: "" };
      st.t++; if (ok) st.r++;
      st.h = ((st.h || "") + (ok ? "1" : "0")).slice(-8);
      // Stamp earned: 3 of the last 4 right (or 3 for 3). Once earned it stays.
      if ([...st.h.slice(-4)].filter((c) => c === "1").length >= 3) st.m = true;
      st.last = Date.now(); x.skills[key] = st; }));
  }
  const punches = (u) => S.weeks.map((w) => punched(u, w.n));
  const save = (n, patch) => gain(() => Auth.update((u) => { u.progress = u.progress || {}; u.progress[n] = Object.assign({}, u.progress[n], patch); }));

  /* XP and levels. Nothing extra is stored: XP is counted from finished tasks, learned skills and finished weeks. */
  function level(u) {
    const tasks = S.weeks.reduce((t, w) => t + STEPS.filter(([k]) => stepDone(prog(u, w.n), k)).length, 0);
    const xp = tasks * S.xp.task + masteredCount(u) * S.xp.skill + punches(u).filter(Boolean).length * S.xp.piece;
    let i = 0;
    S.levels.forEach((l, j) => { if (xp >= l.at) i = j; });
    const next = S.levels[i + 1];
    return { n: i + 1, name: S.levels[i].name, xp, next: next ? next.at : null, nextName: next ? next.name : "", pct: next ? Math.round(((xp - S.levels[i].at) / (next.at - S.levels[i].at)) * 100) : 100 };
  }
  let toastTimer;
  function toast(text, big) {
    let el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.innerHTML = `${icon(big ? "star" : "plus", 18)}<span>${esc(text)}</span>`;
    el.classList.toggle("toast-big", !!big);
    el.classList.remove("show"); void el.offsetWidth; el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), big ? 4200 : 2600);
  }
  // Run a change, then cheer if it earned XP or a new level.
  function gain(fn) {
    const me = Auth.current();
    if (!me || me.role !== "kid") return fn();
    const before = level(me);
    fn();
    const after = level(Auth.current());
    if (after.xp <= before.xp) return;
    toast(after.n > before.n ? `Level up! You're a ${after.name} now` : `+${after.xp - before.xp} XP`, after.n > before.n);
  }
  // Go to a screen. If we are already on that address (log in from "#/"), redraw it.
  const go = (h) => { if ((location.hash || "#/") === h) route(); else location.hash = h; };
  const initials = (n) => n.trim().split(/\s+/).map((x) => x[0]).join("").slice(0, 2).toUpperCase();
  const title = (t) => { document.title = `${t} · SparkWrist Workshops`; };

  /* The menu sits in the blue header (app.html). Kids: map, skills, certificate. Leaders: hub, teach, weeks. */
  function menu(u) {
    const nav = document.getElementById("app-nav");
    if (!nav) return;
    if (!u) { nav.innerHTML = `<a href="index.html">Workshops home</a>`; return; }
    const h = location.hash || "#/";
    const leader = u.role === "leader";
    const links = leader
      ? [["#/hub", "Run sheets", /^#\/?$|^#\/hub\/?$|^#\/hub\/week|^#\/teach/], ["#/hub/grade", "Grade", /^#\/hub\/grade/], ["#/hub/class", "Class", /^#\/hub\/(class|kid|signups)/], ["#/path", "The 6 weeks", /^#\/(path|week)/], ["#/play", "Playground", /^#\/play/]]
      : [["#/", "My map", /^#\/?$|^#\/(path|week)/], ["#/skills", "My skills", /^#\/skills/], ["#/play", "Playground", /^#\/play/], ["#/certificate", "Certificate", /^#\/certificate/]];
    nav.innerHTML = `<ul>${links.map(([href, label, re]) => `<li><a href="${href}"${re.test(h) ? ' aria-current="page"' : ""}>${label}</a></li>`).join("")}</ul>
      <a class="nav-user" href="#/account"${/^#\/account/.test(h) ? ' aria-current="page"' : ""}><span class="nav-dot" aria-hidden="true">${esc(initials(u.name))}</span><span>${esc(u.name)}</span></a>
      <button type="button" class="nav-out" data-out>Log out</button>`;
  }

  function render(html, t) {
    view.innerHTML = html;
    title(t);
    setTimeout(() => view.querySelectorAll("[data-w]").forEach((el) => { el.style.width = el.dataset.w + "%"; }), 30);
    window.scrollTo(0, 0);
    const h = view.querySelector("h1");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }

  /* ---------- Log in / sign up ---------- */
  function login() {
    render(`
      <div class="narrow">
        <div class="auth-bot"><p class="bubble">Welcome back! Type your nickname and password.</p>${sparky(118, { dark: true })}</div>
        <div class="panel">
          <h1 class="page-title">Workshop log in</h1>
          <p class="page-sub">Students and leaders both log in here.</p>
          <form id="f" class="stack" novalidate>
            <label class="field"><span>Nickname</span><input name="name" autocomplete="username" maxlength="20" required></label>
            <label class="field"><span>Password</span><input name="password" type="password" autocomplete="current-password" required></label>
            <p class="form-error" role="alert" hidden></p>
            <button class="btn btn-full" type="submit"><span>Log in</span></button>
          </form>
          <p class="login-alt">New here? <a href="#/signup">Make your account</a><br>Workshop leader? <a href="#/signup/leader">Leader sign up</a></p>
        </div>
        <p class="small muted">Forgot your password? Ask a leader. They can reset it for you.</p>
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
        <div class="auth-bot"><p class="bubble">${kid ? "Pick a made-up nickname, never your real name. The class code is on the board." : "Hi, leader! You need the leader code."}</p>${sparky(118, { dark: true })}</div>
        <div class="panel">
          <h1 class="page-title">${kid ? "Make your workshop account" : "Leader sign up"}</h1>
          <div class="role-switch" role="navigation" aria-label="Account type">
            <a href="#/signup" ${kid ? 'aria-current="page"' : ""}>I'm a student</a>
            <a href="#/signup/leader" ${kid ? "" : 'aria-current="page"'}>I'm a leader</a>
          </div>
          <form id="f" class="stack" novalidate>
            <label class="field"><span>${kid ? "Pick a nickname" : "Your first name"}</span>
              ${kid ? '<span class="hint">Make one up, like CodeFox or PixelTaco. Don\'t use your real name.</span>' : ""}
              <input name="name" autocomplete="username" maxlength="20" required></label>
            ${kid ? `
            <label class="field"><span>Grade</span>
              <select name="grade" required><option value="">Choose…</option><option>6th grade</option><option>7th grade</option><option>8th grade</option></select></label>
            <label class="field"><span>Wristband number <span class="hint">(optional, it's printed on your band)</span></span>
              <input name="band" maxlength="12" inputmode="numeric" autocomplete="off"></label>
            <label class="field"><span>Class code</span><span class="hint">It's written on the board in the workshop room.</span>
              <input name="code" autocomplete="off" autocapitalize="characters" required></label>` : `
            <label class="field"><span>Leader code</span><span class="hint">Gagan, Krishay or Woody can give you this.</span>
              <input name="code" autocomplete="off" required></label>`}
            <label class="field"><span>Password</span>
              <span class="hint">${kid ? "At least 8 characters. Three random words stuck together work great. Don't reuse one from another site." : "At least 10 characters."}</span>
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
        await Auth.signUp({ role, name: f.name.value, grade: kid ? f.grade.value : "", band: kid ? f.band.value : "", code: f.code.value, password: f.password.value });
        go(kid ? "#/" : "#/hub");
      } catch (ex) { err.textContent = ex.message; err.hidden = false; f.querySelector("button").disabled = false; }
    });
  }

  /* ---------- Kid dashboard ---------- */

  const doneCount = (u, n) => STEPS.filter(([k]) => stepDone(prog(u, n), k)).length;
  const pct = (u, n) => Math.round(doneCount(u, n) / STEPS.length * 100);
  const minutes = (W) => ((W.plan && W.plan.steps) || []).reduce((t, r) => t + (+r.min || 0), 0) || S.session.minutes;
  const nextTask = (u, n) => STEPS.find(([k]) => !stepDone(prog(u, n), k)) || STEPS[0];

  /* The map: one island per week. A finished week gets a flag; Sparky stands on the next one. */
  function map(u) {
    const kid = u.role === "kid";
    const next = kid ? S.weeks.find((w) => !punched(u, w.n)) : null;
    return `<ol class="map">${S.weeks.map((w) => {
      const done = kid && punched(u, w.n), here = next && next.n === w.n, c = doneCount(u, w.n);
      const note = done ? "Done" : here ? "You are here" : "";
      return `<li><a class="isle ${done ? "is-done" : ""}" href="#/week/${w.n}">
        ${island(w.n, done ? "done" : here ? "here" : "")}
        <span class="isle-label"><span class="isle-wk">Week ${w.n}${note ? " · " + note : ""}</span><strong>${esc(w.title)}</strong>${kid ? `<span class="isle-prog">${c} of ${STEPS.length} tasks</span>` : ""}</span>
      </a></li>`;
    }).join("")}</ol>`;
  }

  function dashboard(u) {
    const pun = punches(u), n = pun.filter(Boolean).length;
    const tw = thisWeek();
    const next = S.weeks.find((w) => !pun[w.n - 1]);
    // Animate finished weeks and stamps that are new since the kid last saw this page.
    const seenP = u.seenPunches || [], seenS = u.seenStamps || [];
    const fresh = pun.map((x, i) => x && !seenP[i]);
    const newStamps = Object.keys(S.skills).filter((k) => skill(u, k).status === "mastered" && !seenS.includes(k));
    Auth.update((x) => { x.seenPunches = pun; x.seenStamps = seenS.concat(newStamps); });
    const tasks = S.weeks.reduce((t, w) => t + doneCount(u, w.n), 0);
    const L = level(u);
    const nt = next ? nextTask(u, next.n) : null;
    const started = n || tasks;
    const tip = !next ? "You finished everything. I'm so proud of you!" : !started ? "Hi, I'm Sparky! Press Start, and ask me if you get stuck." : tw.started && !tw.over ? `This week's workshop is Week ${tw.index + 1}. Your next task: ${nt[1]} in Week ${next.n}.` : `Next up: ${nt[1]} in Week ${next.n}. You've got this!`;
    render(`
      <section class="welcome" aria-labelledby="wl">
        <div class="welcome-copy">
          <h1 id="wl" class="page-title">${started ? "Welcome back" : "Welcome"}, ${esc(u.name)}</h1>
          <p class="welcome-level"><strong>Level ${L.n} · ${esc(L.name)}</strong> · ${L.xp} XP</p>
          <div class="xpbar" aria-hidden="true"><span data-w="${L.pct}"></span></div>
          <p class="small">${L.next ? `${L.next - L.xp} more XP to reach ${esc(L.nextName)}. Tasks, skills and finished weeks all earn XP.` : "You reached the top level!"}</p>
          ${next ? `<a class="btn" href="#/week/${next.n}/${nt[0]}">${started ? "Keep going" : "Start"}: Week ${next.n} ${nt[1].toLowerCase()}</a>` : '<a class="btn" href="#/certificate">Open my certificate</a>'}
        </div>
        <div class="welcome-bot"><p class="bubble">${esc(tip)}</p>${sparky(150)}</div>
      </section>
      <div class="sec-head"><h2 id="mp">My map</h2><p>Finish a week's code lab, drill and quiz to plant your flag.</p></div>
      ${map(u)}
      <div class="dash-two">
        <section class="weeks-block" aria-labelledby="mb">
          <h2 id="mb">My six weeks</h2>
          <p class="mb-count"><strong>${n} of 6</strong> weeks finished</p>
          <div class="xpbar" aria-hidden="true"><span data-w="${Math.round((n / 6) * 100)}"></span></div>
          <ol class="wk-list">${S.weeks.map((w, i) => `<li class="${pun[i] ? "is-done" : next && next.n === w.n ? "is-next" : ""}${fresh[i] ? " is-new" : ""}"><a href="#/week/${w.n}">
            <span class="wk-tick" aria-hidden="true">${pun[i] ? icon("check", 18) : w.n}</span><span class="wk-t"><span class="wk-n">Week ${w.n}${pun[i] ? " · finished" : next && next.n === w.n ? " · up next" : ""}</span>${esc(w.title)}</span></a></li>`).join("")}</ol>
          <p class="small">${n === 6 ? "All six finished. Your certificate is ready." : "Finish all six to unlock your certificate."}</p>
        </section>
        <section class="tracker" aria-labelledby="tr">
          <div class="tracker-head">
            <div><h2 id="tr">What I've learned</h2>
            <p class="small">${masteredCount(u)} of ${Object.keys(S.skills).length} skills learned. Dots show your last 4 drill answers. Get 3 of 4 right to earn the stamp.</p></div>
            <a class="btn btn-ghost btn-sm" href="#/skills">My skills card</a>
          </div>
          <ul class="stamps">${Object.keys(S.skills).map((k) => stamp(u, k, newStamps.includes(k))).join("")}</ul>
        </section>
      </div>
      <section class="projects" aria-labelledby="pj">
        <div class="sec-head"><h2 id="pj">My projects</h2><p>Turn in each week's project. A leader grades it and writes feedback.</p></div>
        <ul class="proj-list">${S.weeks.map((w) => { const st = subState(u, w.n); return `<li><a href="#/week/${w.n}/takehome"><span class="proj-wk">Week ${w.n}</span><strong>${esc(w.task.title)}</strong><span class="chip chip-${st.k}">${esc(st.label)}</span></a></li>`; }).join("")}</ul>
      </section>
      <p class="help-line"><span>Stuck on something?</span><button type="button" class="btn btn-ghost btn-sm" data-ask-sparky>Ask Sparky</button></p>`, "My map");
    // Pick up new grades without logging out.
    const seen = JSON.stringify(u.subs || {});
    Auth.refresh().then((x) => { if (x && JSON.stringify(x.subs || {}) !== seen && /^#\/?$/.test(location.hash || "#/")) dashboard(x); });
  }

  /* Where a project stands: not started, turned in, graded or sent back. */
  function subState(u, n) {
    const sub = (u.subs || {})[n];
    if (!sub) return { k: "none", label: "Not turned in" };
    if (sub.status === "returned") return { k: "fix", label: "Sent back: fix and turn in again" };
    if (sub.status === "graded") return { k: "graded", label: `Graded: ${sub.score} of ${sub.max}` };
    return { k: "wait", label: "Turned in" };
  }

  function path(u) {
    render(`
      <h1 class="page-title">The 6 weeks</h1>
      <p class="page-sub">Each week is an island: a step-by-step lesson, a code lab, a drill, a quiz and a project.</p>
      <div class="sec-head"><span></span></div>
      ${map(u)}`, "The 6 weeks");
  }

  /* ---------- A week ---------- */
  function week(u, n, step, sub) {
    const W = S.weeks.find((w) => w.n === n);
    if (!W) return go("#/");
    if (!STEPS.some(([k]) => k === step)) step = "lesson";
    const p = prog(u, n);
    const nav = STEPS.map(([k, label]) => `<li><a href="#/week/${n}/${k}" class="${stepDone(p, k) ? "done" : ""}" ${k === step ? 'aria-current="step"' : ""}>${stepDone(p, k) ? icon("check", 18) : ""}${tabName(W, k)}</a></li>`).join("");
    const idx = STEPS.findIndex(([k]) => k === step);
    const nextStep = STEPS[idx + 1];
    const foot = (canNext = true) => `<div class="step-foot">
      ${idx > 0 ? `<a href="#/week/${n}/${STEPS[idx - 1][0]}">${icon("back", 18)} ${tabName(W, STEPS[idx - 1][0])}</a>` : `<a href="#/">${icon("back", 18)} My map</a>`}
      ${nextStep ? `<a class="btn ${canNext ? "" : "btn-ghost"}" href="#/week/${n}/${nextStep[0]}" data-next><span>Next: ${tabName(W, nextStep[0])}</span></a>` : n < 6 ? `<a class="btn" href="#/week/${n + 1}"><span>On to Week ${n + 1}</span></a>` : '<a class="btn" href="#/certificate"><span>My certificate</span></a>'}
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
          ${i < M - 1 ? `<a class="btn" href="#/week/${n}/lesson/${i + 2}"><span>Next step</span></a>` : `<a class="btn" href="#/week/${n}/activity"><span>Done! Go to: ${tabName(W, "activity")}</span></a>`}
        </div>
        <details class="wt-all"><summary>See all ${M} steps</summary><ol>${WT.map((x, j) => `<li><a href="#/week/${n}/lesson/${j + 1}" ${j === i ? 'aria-current="step"' : ""}>${esc(x.title)}</a></li>`).join("")}</ol></details>
      </div>`;
      setTimeout(() => { const b = view.querySelector(".wt-bar span"); if (b) b.style.width = ((i + 1) / M) * 100 + "%"; });
      save(n, { wstep: i, ...(i === M - 1 ? { lesson: true } : {}) });
    } else if (step === "activity") {
      body = `<h2 class="h-small">${esc(W.activity.title)}</h2><p class="act-intro">${ph(W.activity.intro)}</p><div id="act"></div>${foot(!!p.activity)}`;
    } else if (step === "drill") {
      body = `<h2 class="h-small">Drill: make it stick</h2>
        <p class="act-intro">Get ${Drills.GOAL} right to finish. Miss one and it comes back a little later.${n > 1 ? " Some questions review earlier weeks so you don't forget them." : ""} Tip: press 1, 2 or 3 to answer.</p>
        <div id="drill"></div>${foot(!!p.drill)}`;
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
      body = `<h2 class="h-small">Project: ${esc(W.task.title)}</h2><p class="act-intro">${ph(W.task.prompt)}</p><div id="task"></div>${foot()}`;
    }

    const pc = pct(u, n);
    const dc = doneCount(u, n);
    const tasksHtml = STEPS.map(([k, label], i) => {
      const dn = stepDone(p, k), open = k === step;
      return `<section class="task ${open ? "is-open" : ""} ${dn ? "is-done" : ""}">
        <a class="task-head" href="#/week/${n}/${k}" ${open ? 'aria-current="step"' : ""}>
          <span class="task-num" aria-hidden="true">${dn ? icon("check", 22) : i + 1}</span>
          <span class="task-label"><span class="sr">Task ${i + 1}: </span>${tabName(W, k)}</span>
          <span class="task-state">${dn ? "Done" : open ? "" : "To do"}</span>
        </a>
        ${open ? `<div class="task-body">${body}</div>` : ""}
      </section>`;
    }).join("");
    render(`
      <header class="week-top">
        <div>
          <p class="crumb"><a href="#/">${u.role === "leader" ? "Run sheets" : "My map"}</a> / Week ${n} of 6</p>
          <h1 class="page-title">${esc(W.title)}</h1>
          <p class="week-learn">${esc(W.learn)}</p>
          <div class="xpbar on-blue" aria-hidden="true"><span data-w="${pc}"></span></div>
          <p class="small">${dc} of ${STEPS.length} tasks done · about ${minutes(W)} minutes${punched(u, n) ? " · week finished" : ""}</p>
        </div>
        <div class="art-block">${art(n)}</div>
      </header>
      <div class="tasks">${tasksHtml}</div>
      <section class="week-skills-sec" aria-labelledby="ws">
        <h2 id="ws" class="h-small">Skills this week</h2>
        <ul class="stamps week-skills">${W.skills.map((k) => stamp(u, k)).join("")}</ul>
      </section>`, `Week ${n}: ${W.title}`);

    if (step === "lesson") mountCode(view);
    if (step === "activity") {
      Activities.run(W.activity.type, view.querySelector("#act"), (data) => {
        const was = punched(Auth.current(), n);
        save(n, { activity: true, actData: data });
        afterSave(n, was);
        const nx = view.querySelector("[data-next]");
        if (nx) nx.classList.remove("btn-ghost");
      }, p.actData, W.activity, (data) => save(n, { actData: data }));
    }
    if (step === "drill") {
      Drills.run(view.querySelector("#drill"), W, recordAnswer, () => {
        const was = punched(Auth.current(), n);
        save(n, { drill: true });
        afterSave(n, was);
        const nx = view.querySelector("[data-next]");
        if (nx) nx.classList.remove("btn-ghost");
        const sk = view.querySelector(".week-skills");
        if (sk) sk.innerHTML = W.skills.map((k) => stamp(Auth.current(), k)).join("");
      });
    }
    if (step === "quiz") quiz(W, n);
    if (step === "takehome") task(u, W, n);
  }

  /* One walkthrough step: what kids see on their screens. */
  function stepBody(W, n, st, h = 2) {
    const L = st.lesson != null ? W.lesson[st.lesson] : null;
    return `<h${h} class="wt-title">${esc(st.title)}</h${h}>
      ${L ? `<p class="wt-text">${ph(L.p)}</p>` : st.kids ? `<p class="wt-text">${ph(st.kids)}</p>` : ""}
      ${st.code ? `<div class="wt-code" data-code="${esc(st.code)}"></div>` : ""}
      ${st.do ? `<ol class="wt-do">${st.do.map((d) => `<li>${ph(d)}</li>`).join("")}</ol>` : ""}
      ${st.go ? `<p class="wt-go"><a href="#/week/${n}/${st.go}">${icon("arrow", 18)} Open the ${esc(tabName(W, st.go))} task</a></p>` : ""}`;
  }
  // Turn each example in a step into a small editor students (and the projector) can run and change.
  function mountCode(root) {
    root.querySelectorAll("[data-code]").forEach((el) => {
      const code = el.dataset.code;
      PyRun.editor(el, { code, starter: code, file: "example.py", minRows: 3, maxRows: 14 });
    });
  }

  /* Leader teach mode: put this on the projector and walk the class through each step. */
  /* What a teach screen shows is a choice saved on each device:
       both    student screen + your script (for practising at home)
       screen  student screen only. Put THIS on the projector, so the class never sees your script.
       notes   your script only, in big text. Open this on your phone.
     Every leader screen in teach mode follows the same step: press Next on your phone and the projector moves too. */
  const TV = "spk_teach_view";
  const teachView = () => { try { const v = localStorage.getItem(TV); return v === "screen" || v === "notes" ? v : "both"; } catch { return "both"; } };
  let teachRev = 0, teachTimer = null, following = false;
  async function teachPoll() {
    if (!location.hash.startsWith("#/teach/") || document.hidden) return;
    try {
      const t = await Auth.api("GET", "/api/class/teach");
      if (t.rev > teachRev) {
        teachRev = t.rev;
        const want = `#/teach/${t.week}/${t.step}`;
        if (t.week && location.hash.startsWith("#/teach/") && location.hash !== want) { following = true; location.hash = want; }
      }
    } catch { /* offline for a moment: keep going */ }
  }
  function teach(u, n, sub) {
    const W = S.weeks.find((w) => w.n === n);
    if (!W) return go("#/hub");
    const WT = W.walkthrough, M = WT.length;
    const i = Math.max(0, Math.min(M - 1, (sub || 1) - 1));
    const st = WT[i];
    const mins = W.plan.steps.reduce((a, x) => a + x.min, 0);
    const mode = teachView();
    const L = st.lesson != null ? W.lesson[st.lesson] : null;
    const notes = `<h2>You say</h2>
            <p>${ph(st.say || "")}</p>
            ${st.tip ? `<h3>Tip</h3><p>${ph(st.tip)}</p>` : ""}`;
    render(`
      <div class="teach is-${mode}">
        <div class="teach-top">
          <a class="back" href="#/hub/week/${n}">${icon("back", 18)} Exit teach mode</a>
          <p class="muted">Week ${n}: ${esc(W.title)} · about ${mins} min${mode === "notes" ? "" : " · use the arrow keys"}</p>
        </div>
        <div class="teach-view" role="group" aria-label="What this screen shows">
          <span class="teach-view-label">This screen shows:</span>
          ${[["screen", "Projector (no script)"], ["notes", "My script"], ["both", "Both"]].map(([k, l]) => `<button type="button" data-view="${k}" aria-pressed="${k === mode}">${l}</button>`).join("")}
        </div>
        ${mode === "both" ? `<p class="teach-hint">Teaching a class? Choose <strong>Projector</strong> on the laptop that's on the big screen, and open Teach mode on your phone with <strong>My script</strong>. Press Next on your phone and the projector follows.</p>` : ""}
        <ol class="teach-pills" aria-label="Steps">${WT.map((x, j) => `<li><a href="#/teach/${n}/${j + 1}" ${j === i ? 'aria-current="step"' : ""} title="${esc(x.title)}">${j + 1}</a></li>`).join("")}</ol>
        ${mode === "notes" ? `
        <section class="teach-notes teach-notes-big" aria-label="Leader notes">
          <p class="teach-now">Step ${i + 1} of ${M}</p>
          <h1 class="teach-notes-title">${esc(st.title)}</h1>
          ${notes}
          <h3>On the big screen</h3>
          <p>${ph(L ? L.p : st.kids || "")}</p>
          ${st.code ? `<p>There is example code to run${st.do ? ":" : "."}</p>` : ""}
          ${st.do ? `<ol class="teach-do">${st.do.map((d) => `<li>${ph(d)}</li>`).join("")}</ol>` : ""}
        </section>` : `
        <div class="teach-grid">
          <section class="teach-screen" aria-label="What students see">
            <p class="teach-step">Students: go to <strong>step ${i + 1}</strong> of ${M}</p>
            ${stepBody(W, n, st, 1)}
          </section>
          ${mode === "both" ? `<aside class="teach-notes" aria-label="Leader notes">${notes}</aside>` : ""}
        </div>`}
        <div class="wt-nav">
          ${i > 0 ? `<a class="btn btn-ghost" href="#/teach/${n}/${i}" data-prev><span>Back</span></a>` : "<span></span>"}
          ${i < M - 1 ? `<a class="btn" href="#/teach/${n}/${i + 2}" data-next-step><span>Next: ${esc(WT[i + 1].title)}</span></a>` : n < 6 ? `<a class="btn" href="#/hub/week/${n}"><span>Finish Week ${n}</span></a>` : `<a class="btn" href="#/hub"><span>Finish the workshops</span></a>`}
        </div>
      </div>`, `Teach Week ${n}`);
    mountCode(view);
    view.querySelectorAll("[data-view]").forEach((b) => b.addEventListener("click", () => {
      try { localStorage.setItem(TV, b.dataset.view); } catch { /* storage blocked */ }
      following = true; // same step, new layout: nothing to tell the other screens
      teach(u, n, i + 1);
    }));
    // Tell the leaders' other screens which step we're on (unless we got here by following one of them).
    if (following) following = false;
    else Auth.api("POST", "/api/class/teach", { week: n, step: i + 1 }).then((t) => { teachRev = Math.max(teachRev, t.rev); }).catch(() => {});
    if (!teachTimer) teachTimer = setInterval(teachPoll, 2000);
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
      const msg = document.createElement("div");
      msg.className = "form-ok";
      msg.setAttribute("role", "status");
      msg.innerHTML = `<strong>Week ${n} done!</strong> It's ticked off on your six weeks. <a href="#/">See it</a>`;
      const body = view.querySelector(".task-body");
      if (body) body.prepend(msg);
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
        res.textContent = `${score} of 3 right. You passed!` + (prog(Auth.current(), n).activity ? "" : " Finish the code lab too to finish this week.");
        const nx = view.querySelector("[data-next]");
        if (nx) nx.classList.remove("btn-ghost");
      } else {
        res.className = "act-note bad";
        res.textContent = `${score} of 3 right. You need 2 to pass. Read the hints and try again.`;
      }
      afterSave(n, was);
    });
  }

  /* ---------- Projects: write it, check it, turn it in, read the grade ---------- */
  const when = (iso) => { try { return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" }); } catch { return ""; } };
  function gradeBox(W, sub) {
    if (!sub) return `<div class="proj-status is-none"><strong>Not turned in yet.</strong> Finish the checklist, then press Turn in.</div>`;
    if (sub.status === "submitted") return `<div class="proj-status is-wait"><strong>Turned in ${esc(when(sub.at))}.</strong> A leader will grade it soon. You can keep improving it and turn it in again.${sub.prev ? ` Last grade: ${sub.prev.score} of ${sub.prev.max}.` : ""}</div>`;
    const back = sub.status === "returned";
    return `<div class="proj-status ${back ? "is-fix" : "is-graded"}">
        <p><strong>${back ? "Sent back to fix." : "Graded."}</strong> You scored <strong>${sub.score} out of ${sub.max}</strong>${sub.by ? `, graded by ${esc(sub.by)}` : ""}.${back ? " Read the feedback, fix your code, and turn it in again." : ""}</p>
        <ul class="check-list">${W.task.rubric.map((r, i) => `<li class="${sub.marks && sub.marks[i] ? "ok" : "no"}">${icon(sub.marks && sub.marks[i] ? "check" : "minus", 18)}<span>${esc(r)}</span></li>`).join("")}</ul>
        ${sub.comment ? `<p class="proj-feedback"><strong>Feedback:</strong> ${esc(sub.comment)}</p>` : ""}
      </div>`;
  }
  function task(u, W, n) {
    const box = view.querySelector("#task");
    const T = W.task, p = prog(u, n), leader = u.role === "leader";
    const sub = (u.subs || {})[n];
    const draft = p.task && p.task.code;
    box.innerHTML = `
      <div id="grade">${leader ? "" : gradeBox(W, sub)}</div>
      <h3 class="h-small">What to build</h3>
      <ol class="proj-steps">${T.steps.map((x) => `<li>${ph(x)}</li>`).join("")}</ol>
      ${T.stretch ? `<details class="proj-stretch"><summary>Finished early? Stretch goals</summary><ul>${T.stretch.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>` : ""}
      <div id="proj-ed"></div>
      <div class="act-row"><button type="button" class="btn btn-ghost" data-check><span>Check my code</span></button></div>
      <ul class="check-list" aria-live="polite"></ul>
      ${leader ? '<p class="small muted">Leaders can try the project here. Only students turn projects in.</p>' : `
      <form id="turnin" class="stack turnin">
        <label class="field"><span>Note to your leader</span><span class="hint">One or two sentences: what does your program do, and what was the hardest part?</span>
          <textarea name="note" rows="3" maxlength="400">${esc(sub ? sub.note || "" : "")}</textarea></label>
        <p class="form-error" role="alert" hidden></p>
        <button class="btn" type="submit"><span>${sub ? "Turn in again" : "Turn in"}</span></button>
        <p class="form-ok" role="status" hidden></p>
      </form>`}`;
    let timer = null;
    const ed = PyRun.editor(box.querySelector("#proj-ed"), {
      code: draft != null ? draft : sub ? sub.code : undefined, starter: T.starter, maxRows: 30,
      onChange: (v) => { if (leader) return; clearTimeout(timer); timer = setTimeout(() => { if (Auth.current()) save(n, { task: { code: v } }); }, 2000); }
    });
    const list = box.querySelector(".check-list");
    let last = null;
    async function runChecks() {
      list.innerHTML = `<li class="wait">Checking your code...</li>`;
      const res = await PyRun.check(ed.get(), T.checks);
      last = { pass: res.filter((r) => r.ok).length, total: res.length, code: ed.get() };
      list.innerHTML = res.map((r) => `<li class="${r.ok ? "ok" : "no"}">${icon(r.ok ? "check" : "minus", 18)}<span>${esc(r.say)}</span></li>`).join("")
        + `<li class="sum">${last.pass === last.total ? "All checks passed. Nice work." : `${last.pass} of ${last.total} checks passed. You can still turn it in, but try to fix the rest first.`}</li>`;
      return last;
    }
    const checkBtn = box.querySelector("[data-check]");
    checkBtn.addEventListener("click", async () => { checkBtn.disabled = true; await runChecks(); checkBtn.disabled = false; });
    const f = box.querySelector("#turnin");
    if (!f) return;
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const err = f.querySelector(".form-error"), ok = f.querySelector(".form-ok"), btn = f.querySelector("button");
      err.hidden = true; ok.hidden = true;
      if (f.note.value.trim().length < 10) { err.textContent = "Write a short note first: what does your program do, and what was hard?"; err.hidden = false; f.note.focus(); return; }
      btn.disabled = true;
      try {
        clearTimeout(timer);
        const auto = last && last.code === ed.get() ? last : await runChecks();
        const s2 = await Auth.turnIn(n, ed.get(), f.note.value.trim(), { pass: auto.pass, total: auto.total });
        save(n, { task: { code: ed.get() }, taskDone: true });
        box.querySelector("#grade").innerHTML = gradeBox(W, s2);
        btn.querySelector("span").textContent = "Turn in again";
        ok.textContent = "Turned in! A leader will grade it and you'll see your score here."; ok.hidden = false;
      } catch (ex) { err.textContent = ex.message; err.hidden = false; }
      btn.disabled = false;
    });
  }

  function certificate(u) {
    const pun = punches(u);
    if (pun.some((x) => !x)) {
      render(`<a class="back" href="#/">${icon("back", 18)} My map</a><div class="panel"><h1 class="page-title">Almost there</h1>
        <p class="page-sub">Finish all 6 weeks to unlock your certificate. You have ${pun.filter(Boolean).length} so far.</p>
        <div class="act-row"><a class="btn" href="#/"><span>Back to my map</span></a></div></div>`, "Certificate");
      return;
    }
    const d = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
    render(`<a class="back" href="#/">${icon("back", 18)} My map</a>
      <div class="printable cert">
        <a class="logo" href="#/" tabindex="-1">${UI.logo()}</a>
        <h1>Certificate of completion</h1>
        <p>This certifies that</p>
        <p class="cert-name">${esc(u.name)}</p>
        <p>finished all six weeks of SparkWrist Workshops: Python programming and cybersecurity, from a first line of code to a working security toolkit.</p>
        <p class="cert-skills">${Object.keys(S.skills).filter((k) => skill(u, k).status === "mastered").map((k) => esc(S.skills[k].name)).join(" · ")}</p>
        <p class="small muted">${esc(d)} · ${esc(S.school)}</p>
        <p class="small">${esc(S.slogan)}</p>
      </div>
      <div class="act-row no-print"><button type="button" class="btn" data-print><span>Print my certificate</span></button></div>`, "Certificate");
    view.querySelector("[data-print]").addEventListener("click", () => window.print());
  }

  /* ---------- Skills card: a mini certificate of everything learned so far ---------- */
  function skillsCard(u, who) {
    const keys = Object.keys(S.skills);
    const got = keys.filter((k) => skill(u, k).status === "mastered");
    const d = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
    return `<div class="printable skills-card">
        <div class="sc-head"><a class="logo" href="#/" tabindex="-1">${UI.logo()}</a><p class="muted small">${esc(S.school)} · ${esc(d)}</p></div>
        <h1 class="page-title">${esc(u.name)}'s skills card</h1>
        <p>${who} learned <strong>${got.length} of ${keys.length}</strong> skills and finished <strong>${punches(u).filter(Boolean).length} of 6</strong> weeks.</p>
        <ul class="sc-list">${keys.map((k) => { const st = skill(u, k); return `<li class="${st.status}"><span class="sc-box" aria-hidden="true">${st.status === "mastered" ? icon("check", 18) : ""}</span><span><strong>${esc(S.skills[k].name)}.</strong> ${esc(S.skills[k].can)}</span><span class="sc-state">${st.status === "mastered" ? "Learned" : st.status === "practicing" ? "Practicing" : "Coming up"}</span></li>`; }).join("")}</ul>
      </div>`;
  }
  function skillsPage(u) {
    render(`<a class="back" href="#/">${icon("back", 18)} My map</a>
      ${skillsCard(u, "You")}
      <div class="act-row no-print"><button type="button" class="btn" data-print><span>Print my skills card</span></button></div>`, "Skills card");
    view.querySelector("[data-print]").addEventListener("click", () => window.print());
  }
  /* ---------- Playground: write any Python you like ---------- */
  function play(u) {
    render(`<a class="back" href="#/">${icon("back", 18)} Back</a>
      <h1 class="page-title">Playground</h1>
      <p class="page-sub">Write any Python you like and press Run. Nothing here is graded. It saves on this laptop.</p>
      <div id="play"></div>
      <p class="help-line"><span>Stuck on an error?</span><button type="button" class="btn btn-ghost btn-sm" data-ask-sparky>Ask Sparky</button></p>`, "Playground");
    PyRun.editor(view.querySelector("#play"), { storeKey: "spk_play_" + u.name.toLowerCase(), starter: '# Try anything. For example:\nname = input("Pick a codename: ")\nfor i in range(3):\n    print("Hello, agent " + name)\n', minRows: 12, maxRows: 34, file: "playground.py" });
  }

  /* ---------- Account ---------- */
  function account(u) {
    const kid = u.role === "kid";
    render(`<a class="back" href="#/">${icon("back", 18)} Back</a>
      <div class="narrow"><div class="panel">
        <h1 class="page-title">My account</h1>
        <dl class="facts">
          <div><dt>${kid ? "Nickname" : "Name"}</dt><dd>${esc(u.name)}</dd></div>
          ${kid ? `<div><dt>Grade</dt><dd>${esc(u.grade)}</dd></div><div><dt>Wristband number</dt><dd>${esc(u.band || "Not added")}</dd></div>` : `<div><dt>Account type</dt><dd>${u.admin ? "Workshop admin" : "Workshop leader"}</dd></div>`}
        </dl>
        <p class="small muted">${kid ? "Your account, code and progress are saved on the workshop site, so you can log in from any laptop. Only the workshop leaders can see your work." : "Leader accounts can see every student's progress and code, so keep this password private and log out on shared laptops."}</p>
        <h2 class="h-small">Change my password</h2>
        <form id="pw" class="stack" novalidate>
          <label class="field"><span>Current password</span><input name="old" type="password" autocomplete="current-password" required></label>
          <label class="field"><span>New password</span><span class="hint">At least ${kid ? 8 : 10} characters. Three random words work great.</span><input name="next" type="password" autocomplete="new-password" required></label>
          <p class="form-error" role="alert" hidden></p>
          <button class="btn btn-sm" type="submit"><span>Change password</span></button>
          <p class="form-ok" role="status" hidden>Password changed.</p>
        </form>
        <div class="act-row"><button type="button" class="btn btn-ghost" data-out><span>Log out</span></button>${u.admin ? "" : '<button type="button" class="btn-text" id="del">Delete my account</button>'}</div>
      </div></div>`, "My account");
    const f = view.querySelector("#pw"), err = f.querySelector(".form-error"), ok = f.querySelector(".form-ok");
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      err.hidden = true; ok.hidden = true;
      try { await Auth.changePassword(f.old.value, f.next.value); f.reset(); ok.hidden = false; }
      catch (ex) { err.textContent = ex.message; err.hidden = false; }
    });
    const del = view.querySelector("#del");
    if (del) del.addEventListener("click", async () => {
      const pw = prompt("This deletes your account, your code and all your progress. It can't be undone.\n\nType your password to delete it:");
      if (!pw) return;
      try { await Auth.remove(pw); go("#/login"); } catch (ex) { alert(ex.message); }
    });
  }

  // Shared with js/hub.js (the leader screens).
  window.App = { S, STEPS, tabName, prog, stepDone, punched, punches, skill, masteredCount, level, render, go, skillsCard, subState, when, toast, minutes, view };

  /* ---------- Router ---------- */
  function route() {
    const u = Auth.current();
    document.querySelectorAll("[data-account-link]").forEach((x) => { x.textContent = u ? (u.role === "leader" ? "Leader hub" : "My map") : "Log in"; });
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    const [a, b, c, d] = parts;
    menu(u);
    document.getElementById("main").classList.toggle("sea", !u);
    if (a === "signup") return u ? go("#/") : signup(b === "leader" ? "leader" : "kid");
    if (!u) return login();
    if (a === "login") return go("#/");
    const leader = u.role === "leader";
    if (a === "week") return week(u, parseInt(b, 10), c, parseInt(d, 10));
    if (a === "teach") return leader ? teach(u, parseInt(b, 10), parseInt(c, 10)) : go("#/");
    if (a === "path") return path(u);
    if (a === "play") return play(u);
    if (a === "certificate") return certificate(u);
    if (a === "skills") return skillsPage(u);
    if (a === "account") return account(u);
    if (a === "hub") return leader ? Hub.route(u, parts.slice(1)) : go("#/");
    return leader ? Hub.route(u, []) : dashboard(u);
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-out]")) { Auth.signOut(); go("#/login"); }
  });
  let warned = 0;
  window.addEventListener("spk-sync", (e) => {
    if (!e.detail.ok && Date.now() - warned > 20000) { warned = Date.now(); toast("Couldn't save. Check the Wi-Fi. We'll keep trying.", true); }
  });
  window.addEventListener("hashchange", route);
  window.addEventListener("spk-auth", route);
  view.innerHTML = '<p class="muted loading">Loading...</p>';
  Auth.ready.then(route);
})();
