/* The learning site for the workshops: log in, your shield, the 6 weeks, and the leader hub.
   Hash routes: #/login  #/signup  #/signup/leader  #/week/3/quiz  #/certificate  #/hub  #/hub/week/2  #/account */
(() => {
  const S = window.SPARK;
  const { esc, ph, icon, shield, sparky, art, island, thisWeek, weekDate } = UI;
  const view = document.getElementById("view");
  const STEPS = [["lesson", "Step by step"], ["activity", "Activity"], ["drill", "Drill"], ["quiz", "Quiz"], ["takehome", "Take home"]];
  const LOG = "spk_log_v1";

  const prog = (u, n) => (u.progress && u.progress[n]) || {};
  const stepDone = (p, k) => k === "lesson" ? !!p.lesson : k === "activity" ? !!p.activity : k === "drill" ? !!p.drill : k === "quiz" ? (p.quiz || 0) >= 2 : !!p.taskDone;
  const punched = (u, n) => { const p = prog(u, n); return !!(p.activity && p.drill && (p.quiz || 0) >= 2); };

  /* Skills tracker. Drilled skills: mastered at 3+ right and 70%+ accuracy.
     "Show and tell" is earned by finishing the Week 6 presentation plan. */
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

  /* XP and levels. Nothing extra is stored: XP is counted from finished tasks, learned skills and shield pieces. */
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
  const go = (h) => { location.hash = h; };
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
      ? [["#/hub", "Leader hub", /^#\/?$|^#\/hub/], ["#/teach/1", "Teach", /^#\/teach/], ["#/path", "The 6 weeks", /^#\/(path|week)/]]
      : [["#/", "My map", /^#\/?$|^#\/(path|week)/], ["#/skills", "My skills", /^#\/skills/], ["#/certificate", "Certificate", /^#\/certificate/]];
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
          <p class="page-sub">Kids and leaders both log in here.</p>
          <form id="f" class="stack" novalidate>
            <label class="field"><span>Nickname</span><input name="name" autocomplete="username" maxlength="20" required></label>
            <label class="field"><span>Password</span><input name="password" type="password" autocomplete="current-password" required></label>
            <p class="form-error" role="alert" hidden></p>
            <button class="btn btn-full" type="submit"><span>Log in</span></button>
          </form>
          <p class="login-alt">New here? <a href="#/signup">Make your account</a><br>Workshop leader? <a href="#/signup/leader">Leader sign up</a></p>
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
        <div class="auth-bot"><p class="bubble">${kid ? "Pick a fun made-up nickname. Never your real name!" : "Hi, leader! You need the leader code."}</p>${sparky(118, { dark: true })}</div>
        <div class="panel">
          <h1 class="page-title">${kid ? "Make your workshop account" : "Leader sign up"}</h1>
          <div class="role-switch" role="navigation" aria-label="Account type">
            <a href="#/signup" ${kid ? 'aria-current="page"' : ""}>I'm a kid in the workshops</a>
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
    // Animate shield pieces and stamps that are new since the kid last saw this page.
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
          <p class="small">${L.next ? `${L.next - L.xp} more XP to reach ${esc(L.nextName)}. Tasks, skills and shield pieces all earn XP.` : "You reached the top level!"}</p>
          ${next ? `<a class="btn" href="#/week/${next.n}/${nt[0]}">${started ? "Keep going" : "Start"}: Week ${next.n} ${nt[1].toLowerCase()}</a>` : '<a class="btn" href="#/certificate">Open my certificate</a>'}
        </div>
        <div class="welcome-bot"><p class="bubble">${esc(tip)}</p>${sparky(150)}</div>
      </section>
      <div class="sec-head"><h2 id="mp">My map</h2><p>Finish a week's activity, drill and quiz to plant your flag.</p></div>
      ${map(u)}
      <div class="dash-two">
        <section class="shield-block my-band" aria-labelledby="mb">
          <h2 id="mb">My shield</h2>
          <div class="mb-art">${shield({ done: pun, fresh, label: `Your shield: ${n} of 6 pieces lit up` })}</div>
          <p class="mb-count"><strong>${n} of 6</strong> pieces lit up</p>
          <p class="small">${n === 6 ? "The bolt is powered up. Amazing work!" : "Light up all six to power the bolt."}</p>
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
      <p class="help-line"><span>Stuck on something?</span><button type="button" class="btn btn-ghost btn-sm" data-ask-sparky>Ask Sparky</button></p>`, "My map");
  }

  function path(u) {
    render(`
      <h1 class="page-title">The 6 weeks</h1>
      <p class="page-sub">Each week is an island: a step-by-step lesson, an activity, a drill, a quiz and a take-home.</p>
      <div class="sec-head"><span></span></div>
      ${map(u)}`, "The 6 weeks");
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
      ${idx > 0 ? `<a href="#/week/${n}/${STEPS[idx - 1][0]}">${icon("back", 18)} ${STEPS[idx - 1][1]}</a>` : `<a href="#/">${icon("back", 18)} My map</a>`}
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
      body = `<h2 class="h-small">Take home: ${ph(W.takeHome)}</h2><p class="act-intro">${ph(W.task.prompt)}</p><div id="task"></div>${foot()}`;
    }

    const pc = pct(u, n);
    const dc = doneCount(u, n);
    const tasksHtml = STEPS.map(([k, label], i) => {
      const dn = stepDone(p, k), open = k === step;
      return `<section class="task ${open ? "is-open" : ""} ${dn ? "is-done" : ""}">
        <a class="task-head" href="#/week/${n}/${k}" ${open ? 'aria-current="step"' : ""}>
          <span class="task-num" aria-hidden="true">${dn ? icon("check", 22) : i + 1}</span>
          <span class="task-label"><span class="sr">Task ${i + 1}: </span>${label}</span>
          <span class="task-state">${dn ? "Done" : open ? "" : "To do"}</span>
        </a>
        ${open ? `<div class="task-body">${body}</div>` : ""}
      </section>`;
    }).join("");
    render(`
      <header class="week-top">
        <div>
          <p class="crumb"><a href="#/">${u.role === "leader" ? "Leader hub" : "My map"}</a> / Week ${n} of 6</p>
          <h1 class="page-title">${esc(W.title)}</h1>
          <p class="week-learn">${esc(W.learn)}</p>
          <div class="xpbar on-blue" aria-hidden="true"><span data-w="${pc}"></span></div>
          <p class="small">${dc} of ${STEPS.length} tasks done · about ${minutes(W)} minutes${punched(u, n) ? " · shield piece earned" : ""}</p>
        </div>
        <div class="art-block">${art(n)}</div>
      </header>
      <div class="tasks">${tasksHtml}</div>
      <section class="week-skills-sec" aria-labelledby="ws">
        <h2 id="ws" class="h-small">Skills this week</h2>
        <ul class="stamps week-skills">${W.skills.map((k) => stamp(u, k)).join("")}</ul>
      </section>`, `Week ${n}: ${W.title}`);

    if (step === "activity") {
      Activities.run(W.activity.type, view.querySelector("#act"), (data) => {
        const was = punched(Auth.current(), n);
        save(n, { activity: true, actData: data });
        afterSave(n, was);
        const nx = view.querySelector("[data-next]");
        if (nx) nx.classList.remove("btn-ghost");
      }, p.actData);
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
  const TAB = { activity: "Activity", drill: "Drill", quiz: "Quiz", takehome: "Take home" };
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
          ${i < M - 1 ? `<a class="btn" href="#/teach/${n}/${i + 2}" data-next-step><span>Next: ${esc(WT[i + 1].title)}</span></a>` : n < 6 ? `<a class="btn" href="#/hub/week/${n}"><span>Finish Week ${n}</span></a>` : `<a class="btn" href="#/hub"><span>Finish the workshops</span></a>`}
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
      const msg = document.createElement("div");
      msg.className = "form-ok";
      msg.setAttribute("role", "status");
      msg.innerHTML = `<strong>Week ${n} done!</strong> A new piece of your shield lit up. <a href="#/">See it</a>`;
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
        box.innerHTML = `<p>Still to finish: ${left.map((w) => `<a href="#/week/${w.n}">Week ${w.n}</a>`).join(", ")}.</p>`;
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
      render(`<a class="back" href="#/">${icon("back", 18)} My map</a><div class="panel"><h1 class="page-title">Almost there</h1>
        <p class="page-sub">Finish all 6 weeks to unlock your certificate. You have ${pun.filter(Boolean).length} so far.</p>
        <div class="act-row"><a class="btn" href="#/"><span>Back to my shield</span></a></div></div>`, "Certificate");
      return;
    }
    const d = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
    render(`<a class="back" href="#/">${icon("back", 18)} My map</a>
      <div class="printable cert">
        <a class="logo" href="#/" tabindex="-1">${UI.logo()}</a>
        <h1>Certificate of completion</h1>
        <p>This certifies that</p>
        <p class="cert-name">${esc(u.name)}</p>
        <p>finished all six weeks of SparkWrist Workshops: coding, loops, if/then games, secret codes, strong passwords and staying safe online.</p>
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
  function kidDetail(u, name) {
    const k = Auth.kidsOnDevice().find((x) => x.name.toLowerCase() === name.toLowerCase());
    if (!k) return go("#/hub");
    const weak = Object.keys(S.skills).filter((key) => { const st = skill(k, key); return !S.skills[key].noDrill && st.t >= 3 && st.acc < 0.6; });
    render(`<a class="back" href="#/hub">${icon("back", 18)} Leader hub</a>
      <h1 class="page-title">${esc(k.name)}</h1>
      <p class="page-sub">${esc(k.grade)}${k.band ? " · band #" + esc(k.band) : ""} · ${punches(k).filter(Boolean).length} of 6 weeks done · ${masteredCount(k)} of ${Object.keys(S.skills).length} skills learned · Level ${level(k).n} (${esc(level(k).name)}), ${level(k).xp} XP</p>
      ${weak.length ? `<p class="form-error">Needs help with: ${weak.map((key) => `${esc(S.skills[key].name)} (${Math.round(skill(k, key).acc * 100)}% right)`).join(", ")}. Try a quick one-on-one and redo that week's drill together.</p>` : ""}
      <div class="panel keep">
        <h2 class="h-small">Skills</h2>
        <div class="table-wrap"><table><thead><tr><th>Skill</th><th>Week</th><th class="c">Right</th><th class="c">Tries</th><th class="c">Accuracy</th><th>Status</th></tr></thead>
        <tbody>${Object.keys(S.skills).map((key) => { const st = skill(k, key); return `<tr><td>${esc(S.skills[key].name)}</td><td>${S.skills[key].week}</td><td class="c">${S.skills[key].noDrill ? "–" : st.r}</td><td class="c">${S.skills[key].noDrill ? "–" : st.t}</td><td class="c">${st.t && !S.skills[key].noDrill ? Math.round(st.acc * 100) + "%" : "–"}</td><td>${st.status === "mastered" ? "<strong>Learned</strong>" : st.status === "practicing" ? "Practicing" : "Not started"}</td></tr>`; }).join("")}</tbody></table></div>
      </div>
      <div class="panel keep">
        <h2 class="h-small">Weeks</h2>
        <div class="table-wrap"><table><thead><tr><th>Week</th>${STEPS.map(([, l]) => `<th class="c">${l}</th>`).join("")}<th>Take-home</th></tr></thead>
        <tbody>${S.weeks.map((w) => { const p = prog(k, w.n); return `<tr><td>${w.n}. ${esc(w.title)}</td>${STEPS.map(([key]) => `<td class="c"><span class="punch ${stepDone(p, key) ? "on" : ""}"></span><span class="sr">${stepDone(p, key) ? "done" : "not yet"}</span></td>`).join("")}<td>${p.task && p.task.link ? `<a href="${esc(p.task.link)}" target="_blank" rel="noopener noreferrer">Scratch project</a>` : p.taskDone ? "Done" : "–"}</td></tr>`; }).join("")}</tbody></table></div>
      </div>
      ${skillsCard(k, esc(k.name))}
      <div class="act-row no-print"><button type="button" class="btn btn-ghost" data-print><span>Print skills card</span></button></div>`, k.name);
    view.querySelector("[data-print]").addEventListener("click", () => window.print());
  }

  /* ---------- Account ---------- */
  function account(u) {
    render(`<a class="back" href="#/">${icon("back", 18)} Back</a>
      <div class="narrow"><div class="panel">
        <h1 class="page-title">My account</h1>
        <dl class="facts">
          <div><dt>${u.role === "leader" ? "Name" : "Nickname"}</dt><dd>${esc(u.name)}</dd></div>
          ${u.role === "kid" ? `<div><dt>Grade</dt><dd>${esc(u.grade)}</dd></div><div><dt>Wristband number</dt><dd>${esc(u.band || "Not added")}</dd></div>` : "<div><dt>Account type</dt><dd>Workshop leader</dd></div>"}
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
    const itemsTotal = Object.values(log).reduce((s, x) => s + (+x.items || 0), 0);
    render(`
      <h1 class="page-title">Leader hub</h1>
      <p class="page-sub">Run sheets for each session, plus progress for kids who use this laptop.</p>
      <nav class="week-pills" aria-label="Pick a week">${S.weeks.map((w) => `<a href="#/hub/week/${w.n}" ${w.n === W.n ? 'aria-current="page"' : ""}>Week ${w.n}</a>`).join("")}</nav>
      <div class="hub-grid">
        <section class="hub-main panel keep" aria-labelledby="rs">
          <p class="wk-n">Week ${W.n} run sheet${weekDate(W.n - 1) ? " · " + weekDate(W.n - 1) : ""} · about ${total} minutes</p>
          <h2 id="rs" class="h-small">${esc(W.title)}</h2>
          <p><strong>Goal:</strong> ${ph(W.learn)}</p>
          <p><strong>Kids will be able to say:</strong> ${W.skills.map((k) => esc(S.skills[k].can)).join(" ")}</p>
          <p class="small muted">Standards: ${W.standards.map(esc).join("; ")} (CSTA K-12 CS Standards)</p>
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
              <label class="field"><span>Food items collected at Week ${W.n}</span><input name="items" type="number" min="0" max="5000" value="${esc((log[W.n] || {}).items || "")}"></label>
              <label class="field"><span>Notes</span><textarea name="notes" rows="3" maxlength="500">${esc((log[W.n] || {}).notes || "")}</textarea></label>
              <button class="btn btn-sm" type="submit"><span>Save log</span></button>
              <p class="form-ok" id="logok" role="status" hidden>Saved.</p>
            </form>
            <p class="small">All weeks: <strong>${itemsTotal}</strong> food items logged for ${ph(S.foodBank)}. Put the real total in <code>food.collected</code> in js/content.js.</p>
          </div>
        </aside>
      </div>
      <details class="panel no-print sources"><summary><strong>Where our curriculum comes from</strong></summary><ul class="mats">${S.sources.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>
      <section class="panel no-print" aria-labelledby="kd">
        <h2 id="kd" class="h-small">Kids on this laptop (${kids.length})</h2>
        <p class="small muted">Click a nickname to see their skills, drill accuracy and who needs extra help.</p>
        ${kids.length ? `<div class="table-wrap"><table>
          <thead><tr><th>Nickname</th><th>Grade</th><th>Band</th>${S.weeks.map((w) => `<th class="c">W${w.n}</th>`).join("")}<th class="c">Skills</th><th class="c">Level</th><th>Projects</th></tr></thead>
          <tbody>${kids.map((k) => `<tr><td><a href="#/hub/kid/${encodeURIComponent(k.name)}">${esc(k.name)}</a></td><td>${esc(k.grade)}</td><td>${esc(k.band || "–")}</td>
            ${S.weeks.map((w) => `<td class="c"><span class="punch ${punched(k, w.n) ? "on" : ""}"></span><span class="sr">${punched(k, w.n) ? "done" : "not yet"}</span></td>`).join("")}
            <td class="c">${masteredCount(k)}/${Object.keys(S.skills).length}</td>
            <td class="c">${level(k).n}</td>
            <td>${S.weeks.filter((w) => prog(k, w.n).task && prog(k, w.n).task.link).map((w) => `<a href="${esc(prog(k, w.n).task.link)}" target="_blank" rel="noopener noreferrer">W${w.n}</a>`).join(" ") || "–"}</td></tr>`).join("")}</tbody>
        </table></div>` : '<p class="muted">No kid accounts on this laptop yet. Kids make one at the start of Week 1.</p>'}
      </section>`, "Leader hub");
    view.querySelector("[data-print]").addEventListener("click", () => { document.body.classList.add("print-only-this"); window.print(); document.body.classList.remove("print-only-this"); });
    view.querySelector("#log").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = e.target, L = loadLog();
      L[W.n] = { kids: f.kids.value, items: f.items.value, notes: f.notes.value.slice(0, 500) };
      localStorage.setItem(LOG, JSON.stringify(L));
      hub(u, W.n);
      view.querySelector("#logok").hidden = false;
    });
  }

  /* ---------- Router ---------- */
  function route() {
    const me = Auth.current();
    document.querySelectorAll("[data-account-link]").forEach((x) => { x.textContent = me ? (me.role === "leader" ? "Leader hub" : "My map") : "Log in"; });
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    const u = Auth.current();
    const [a, b, c, d] = parts;
    menu(u);
    document.getElementById("main").classList.toggle("sea", !u);
    if (a === "signup") return u ? go("#/") : signup(b === "leader" ? "leader" : "kid");
    if (!u) return login();
    if (a === "login") return go("#/");
    if (a === "week") return week(u, parseInt(b, 10), c, parseInt(d, 10));
    if (a === "teach") return u.role === "leader" ? teach(u, parseInt(b, 10), parseInt(c, 10)) : go("#/");
    if (a === "path") return path(u);
    if (a === "certificate") return certificate(u);
    if (a === "skills") return skillsPage(u);
    if (a === "account") return account(u);
    if (a === "hub" && b === "kid") return u.role === "leader" ? kidDetail(u, decodeURIComponent(c || "")) : go("#/");
    if (a === "hub") return u.role === "leader" ? hub(u, b === "week" ? parseInt(c, 10) : 0) : go("#/");
    return u.role === "leader" ? hub(u) : dashboard(u);
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-out]")) { Auth.signOut(); go("#/login"); }
  });
  window.addEventListener("hashchange", route);
  route();
})();
