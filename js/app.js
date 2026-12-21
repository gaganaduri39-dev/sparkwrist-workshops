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
  /* A short message that goes away by itself: Shoelace's toast (an <sl-alert> moved into Shoelace's toast
     stack by alert.toast()). The alert is put in the page first so the autoloader defines it. */
  function toast(text, big, variant) {
    const al = document.createElement("sl-alert");
    al.className = "app-toast";
    al.variant = variant || (big ? "success" : "primary");
    al.setAttribute("variant", al.variant);
    al.closable = true; al.setAttribute("closable", "");
    al.duration = big ? 5000 : 3000; al.setAttribute("duration", String(al.duration));
    al.innerHTML = `<sl-icon slot="icon" name="${variant === "warning" ? "warn" : big ? "star" : "plus"}"></sl-icon>${esc(text)}`;
    document.body.append(al);
    customElements.whenDefined("sl-alert").then(() => al.updateComplete).then(() => al.toast()).catch(() => al.remove());
  }
  // Run a change, then cheer if it earned XP or a new level.
  function gain(fn) {
    const me = Auth.current();
    if (!me || me.role !== "kid") return fn();
    const before = level(me);
    fn();
    const after = level(Auth.current());
    if (after.xp <= before.xp) return;
    toast(after.n > before.n ? `New level: you're ${an(after.name)} now.` : `+${after.xp - before.xp} XP`, after.n > before.n);
  }
  // Go to a screen. If we are already on that address (log in from "#/"), redraw it.
  const go = (h) => { if ((location.hash || "#/") === h) route(); else location.hash = h; };
  const initials = (n) => n.trim().split(/\s+/).map((x) => x[0]).join("").slice(0, 2).toUpperCase();
  const title = (t) => { document.title = `${t} - SparkWrist Workshops`; };

  /* The app bar (app.html). Element from: TryHackMe's logged-in app bar: icon over label for the main links,
     the active one in white, and the account menu behind the round initial on the right (design/APP-NOTES.md).
     The account menu is Shoelace: <sl-dropdown> with an <sl-button> trigger holding an <sl-avatar>, and an <sl-menu>.
     Shoelace handles opening, arrow keys, Escape and focus. Log out stays [data-out] (the document click handler below).
     Kids: Home, My skills, Playground, Certificate. Leaders: Run sheets, Grade, Class, The 6 weeks, Playground. */
  let userMenuBound = false;
  function menu(u) {
    const nav = document.getElementById("app-nav");
    const box = document.getElementById("app-user");
    if (!nav) return;
    if (!u) {
      nav.innerHTML = "";
      nav.hidden = true;
      if (box) box.innerHTML = `<a class="app-bar-link" href="index.html">${icon("back", 16)}<span>Workshop site</span></a>`;
      return;
    }
    nav.hidden = false;
    const h = location.hash || "#/";
    const leader = u.role === "leader";
    const links = leader
      ? [["#/hub", "Run sheets", "clipboard", /^#\/?$|^#\/hub\/?$|^#\/hub\/week|^#\/teach/], ["#/hub/grade", "Grade", "circle-check", /^#\/hub\/grade/], ["#/hub/class", "Class", "people", /^#\/hub\/(class|kid|signups)/], ["#/path", "The 6 weeks", "calendar", /^#\/(path|week)/], ["#/play", "Playground", "terminal", /^#\/play/]]
      : [["#/", "Home", "home", /^#\/?$|^#\/(path|week)/], ["#/skills", "My skills", "star", /^#\/skills/], ["#/play", "Playground", "terminal", /^#\/play/], ["#/certificate", "Certificate", "certificate", /^#\/certificate/]];
    nav.innerHTML = `<ul class="app-nav-list">${links.map(([href, label, ic, re]) => `<li><a class="app-nav-link" href="${href}"${re.test(h) ? ' aria-current="page"' : ""}>${icon(ic, 20)}<span>${label}</span></a></li>`).join("")}</ul>`;
    if (!box) return;
    const onAccount = /^#\/account/.test(h);
    box.innerHTML = `
      <sl-dropdown class="app-user-dd" placement="bottom-end" distance="8">
        <sl-button slot="trigger" class="app-user-btn" variant="text" caret${onAccount ? ' data-current="true"' : ""}>
          <sl-avatar slot="prefix" initials="${esc(initials(u.name))}" aria-hidden="true"></sl-avatar>
          <span class="app-user-name">${esc(u.name)}</span><span class="sr">, account menu</span>
        </sl-button>
        <sl-menu class="app-user-menu" id="app-user-menu">
          <sl-menu-label class="app-user-who"><strong>${esc(u.name)}</strong><span>${leader ? "Leader account" : "Student account"}</span></sl-menu-label>
          <sl-divider></sl-divider>
          <sl-menu-item value="account" data-href="#/account"${onAccount ? ' class="is-current"' : ""}><sl-icon slot="prefix" name="key"></sl-icon>My account</sl-menu-item>
          <sl-menu-item value="site" data-href="index.html"><sl-icon slot="prefix" name="external"></sl-icon>Workshop site</sl-menu-item>
          <sl-menu-item value="out" class="nav-out" data-out><sl-icon slot="prefix" name="logout"></sl-icon>Log out</sl-menu-item>
        </sl-menu>
      </sl-dropdown>`;
    if (userMenuBound) return;
    userMenuBound = true;
    // One listener for the life of the page (the dropdown is redrawn on every route). Log out is handled by the
    // document click handler on [data-out]; the other two items are links.
    box.addEventListener("sl-select", (e) => {
      const item = e.detail && e.detail.item;
      if (item && item.dataset.href) location.href = item.dataset.href;
    });
  }

  function render(html, t) {
    view.innerHTML = html;
    title(t);
    setTimeout(() => view.querySelectorAll("[data-w]").forEach((el) => { el.style.width = el.dataset.w + "%"; }), 30);
    window.scrollTo(0, 0);
    // sw.css components with a data- hook (tabs, copy buttons, [data-icon]) work on every screen.
    // Shoelace elements (<sl-*>) need nothing here: js/sl-setup.js's autoloader defines each one when it appears.
    if (window.SW && window.SW.init) window.SW.init(view);
    const h = view.querySelector("h1");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }

  /* ---------- Log in / sign up ----------
     One centred card. Element from: TryHackMe's log in page (tryhackme.com/login, measured: 492px card,
     32px padding, title then a one-line subtitle, label above each field, a Show button inside the password
     field, the forgot line under it, one full-width button, the sign-up line under the form) and Exercism's
     plain footer links. Every control is Shoelace: <sl-input> (label, help text, password-toggle),
     <sl-radio-group> of <sl-radio-button> for the grade and the student/leader switch, <sl-alert> for a
     message that is not about one field, <sl-button type="submit">.
     Fields keep their names (name, password, grade, band, code) and ids (f-name ...).
     Shoelace fields are not in form.elements, so values are read with field(name).value: the same strings
     reach the same Auth calls. Errors sit under their field, inside its help text. */
  const field = (f, name) => f.querySelector(`[name="${name}"]`);
  const val = (f, name) => { const el = field(f, name); return el ? String(el.value ?? "") : ""; };
  function authForm(f) {
    const general = f.querySelector(".auth-error");
    const generalText = general.querySelector(".auth-error-text");
    const errFor = (name) => f.querySelector(`#f-${name}-err`);
    const hideGeneral = () => { general.open = false; general.hidden = true; generalText.textContent = ""; };
    const showGeneral = (msg) => { generalText.textContent = msg; general.hidden = false; general.open = true; };
    const clearOne = (name) => {
      const input = field(f, name), err = errFor(name);
      if (err) { err.hidden = true; err.querySelector("span").textContent = ""; }
      if (input) { input.removeAttribute("aria-invalid"); if (input.setCustomValidity) input.setCustomValidity(""); }
    };
    const show = (name, msg) => {
      const input = field(f, name), err = errFor(name);
      if (!input || !err) { showGeneral(msg); return null; }
      err.querySelector("span").textContent = msg; err.hidden = false;
      input.setAttribute("aria-invalid", "true");
      // Shoelace passes this to the real <input> inside, so screen readers hear "invalid" with the message.
      if (input.setCustomValidity) input.setCustomValidity(msg);
      return input;
    };
    const clear = () => { [...f.querySelectorAll(".auth-err[id]")].forEach((e) => clearOne(e.id.replace(/^f-|-err$/g, ""))); hideGeneral(); };
    // A server message goes under the field it is about; anything else goes above the button.
    const place = (msg) => {
      const m = String(msg || "");
      const name = /name or password/i.test(m) ? "" : /class code|leader code/i.test(m) ? "code" : /password/i.test(m) ? "password" : /grade/i.test(m) ? "grade"
        : /nickname|characters|letters|name is already|taken/i.test(m) ? "name" : "";
      const input = name ? show(name, m) : null;
      if (!input) showGeneral(m);
      (input || f.querySelector("sl-button[type=submit]")).focus();
    };
    const onEdit = (e) => { const n = e.target && e.target.getAttribute && e.target.getAttribute("name"); if (n) clearOne(n); if (general.open) hideGeneral(); };
    ["input", "sl-input", "sl-change"].forEach((t) => f.addEventListener(t, onEdit));
    return { show, clear, place };
  }
  // The error line that sits under a field, inside its help text.
  const errLine = (name) => `<span class="auth-err" id="f-${name}-err" hidden><sl-icon name="warn"></sl-icon><span></span></span>`;
  const generalError = `<sl-alert class="auth-error" variant="danger" hidden><sl-icon slot="icon" name="warn"></sl-icon><span class="auth-error-text"></span></sl-alert>`;
  // Busy state for the one button: Shoelace's own loading spinner, and the words say what is happening.
  const busy = (btn, on, words) => { btn.loading = on; btn.disabled = on; btn.textContent = words; };

  function login() {
    render(`
      <section class="auth" aria-labelledby="auth-title">
        <sl-card class="auth-card">
          <header class="auth-head">
            <h1 class="auth-title" id="auth-title">Welcome back</h1>
            <p class="auth-sub">Students and leaders both log in here.</p>
          </header>
          <form id="f" class="auth-form" novalidate>
            <sl-input id="f-name" name="name" label="Nickname" autocomplete="username" maxlength="20" required autocapitalize="none" spellcheck="false">
              <div slot="help-text"><span>Use a made-up nickname, not your real name.</span>${errLine("name")}</div>
            </sl-input>
            <sl-input id="f-password" name="password" type="password" label="Password" password-toggle autocomplete="current-password" required>
              <div slot="help-text">${errLine("password")}<span class="auth-forgot">Forgot your password? Ask a leader. They can reset it for you.</span></div>
            </sl-input>
            ${generalError}
            <sl-button class="auth-submit" type="submit" variant="primary">Log in</sl-button>
          </form>
          <div class="auth-alt">
            <p>New here? <a href="#/signup">Make your account</a></p>
            <p>Workshop leader? <a href="#/signup/leader">Leader sign up</a></p>
          </div>
        </sl-card>
      </section>`, "Log in");
    const f = view.querySelector("#f"), form = authForm(f);
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      form.clear();
      const missing = [];
      if (!val(f, "name").trim()) missing.push(form.show("name", "Type your nickname."));
      if (!val(f, "password")) missing.push(form.show("password", "Type your password."));
      if (missing.length) { missing[0].focus(); return; }
      const btn = f.querySelector("sl-button[type=submit]");
      busy(btn, true, "Logging in…");
      try { await Auth.signIn(val(f, "name"), val(f, "password")); go("#/"); }
      catch (ex) { busy(btn, false, "Log in"); form.place(ex.message); }
    });
  }

  function signup(role) {
    const kid = role === "kid";
    render(`
      <section class="auth" aria-labelledby="auth-title">
        <sl-card class="auth-card">
          <header class="auth-head">
            <h1 class="auth-title" id="auth-title">${kid ? "Make your account" : "Leader sign up"}</h1>
            <p class="auth-sub">${kid ? "It takes a minute. You need the class code from the board." : "For the high school students who run the workshops. You need the leader code."}</p>
          </header>
          <sl-radio-group class="auth-switch" label="Account type" value="${kid ? "#/signup" : "#/signup/leader"}">
            <sl-radio-button value="#/signup">I'm a student</sl-radio-button>
            <sl-radio-button value="#/signup/leader">I'm a leader</sl-radio-button>
          </sl-radio-group>
          <form id="f" class="auth-form" novalidate>
            <sl-input id="f-name" name="name" label="${kid ? "Nickname" : "Your first name"}" autocomplete="username" maxlength="20" required autocapitalize="none" spellcheck="false">
              <div slot="help-text"><span>${kid ? "Use a made-up nickname, not your real name. Like CodeFox or PixelTaco." : "Students will see this name."}</span>${errLine("name")}</div>
            </sl-input>
            ${kid ? `
            <sl-radio-group id="f-grade" name="grade" label="Grade" required class="auth-grade">
              <sl-radio-button value="6th grade">6th grade</sl-radio-button>
              <sl-radio-button value="7th grade">7th grade</sl-radio-button>
              <sl-radio-button value="8th grade">8th grade</sl-radio-button>
              <div slot="help-text">${errLine("grade")}</div>
            </sl-radio-group>
            <sl-input id="f-band" name="band" maxlength="12" inputmode="numeric" autocomplete="off" help-text="It's printed on your band."><span slot="label">Wristband number <span class="optional">(optional)</span></span></sl-input>
            <sl-input id="f-code" name="code" label="Class code" autocomplete="off" autocapitalize="characters" required spellcheck="false">
              <div slot="help-text"><span>It's written on the board in the workshop room.</span>${errLine("code")}</div>
            </sl-input>` : `
            <sl-input id="f-code" name="code" label="Leader code" autocomplete="off" required spellcheck="false">
              <div slot="help-text"><span>Gagan, Krishay or Woody can give you this.</span>${errLine("code")}</div>
            </sl-input>`}
            <sl-input id="f-password" name="password" type="password" label="Password" password-toggle autocomplete="new-password" required>
              <div slot="help-text"><span>${kid ? "At least 8 characters. Three random words stuck together work great. Don't reuse one from another site." : "At least 10 characters."}</span>${errLine("password")}</div>
            </sl-input>
            ${generalError}
            <sl-button class="auth-submit" type="submit" variant="primary">Make my account</sl-button>
          </form>
          <div class="auth-alt">
            <p>Already have an account? <a href="#/login">Log in</a></p>
            <p>Forgot your password? Ask a leader.</p>
          </div>
        </sl-card>
      </section>`, kid ? "Sign up" : "Leader sign up");
    // The student/leader switch moves to the other sign-up screen.
    view.querySelector(".auth-switch").addEventListener("sl-change", (e) => { const to = e.target.value; if (to && to !== location.hash) location.hash = to; });
    const f = view.querySelector("#f"), form = authForm(f);
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      form.clear();
      const missing = [];
      if (!val(f, "name").trim()) missing.push(form.show("name", kid ? "Pick a nickname." : "Type your first name."));
      if (kid && !val(f, "grade")) missing.push(form.show("grade", "Pick your grade."));
      if (!val(f, "code").trim()) missing.push(form.show("code", kid ? "Type the class code. It's on the board." : "Type the leader code."));
      if (!val(f, "password")) missing.push(form.show("password", "Make up a password."));
      if (missing.length) { missing[0].focus(); return; }
      const btn = f.querySelector("sl-button[type=submit]");
      busy(btn, true, "Making your account…");
      try {
        await Auth.signUp({ role, name: val(f, "name"), grade: kid ? val(f, "grade") : "", band: kid ? val(f, "band") : "", code: val(f, "code"), password: val(f, "password") });
        go(kid ? "#/" : "#/hub");
      } catch (ex) { busy(btn, false, "Make my account"); form.place(ex.message); }
    });
  }

  /* ---------- Kid dashboard ---------- */

  const doneCount = (u, n) => STEPS.filter(([k]) => stepDone(prog(u, n), k)).length;
  const pct = (u, n) => Math.round(doneCount(u, n) / STEPS.length * 100);
  const minutes = (W) => ((W.plan && W.plan.steps) || []).reduce((t, r) => t + (+r.min || 0), 0) || S.session.minutes;
  const nextTask = (u, n) => STEPS.find(([k]) => !stepDone(prog(u, n), k)) || STEPS[0];

  /* The six weeks as a path. Element from: TryHackMe's learning-path checklist (a status circle per room, joined
     by a dashed line, the current room on pale blue with a blue edge; tryhackme.com home, "tailored next steps")
     with HTB Academy's enrolled-path rows (title, progress in words, chevron; help.hackthebox.com "Modules & Paths").
     Each row: the week's status as a Shoelace <sl-progress-ring> that fills as tasks get done (an <sl-icon>
     check when the week is finished), the week number over the title, tasks done and the project on their own
     lines, a chevron. "You are here" is an <sl-tag>. Leaders get the same rows without the status, with the
     tasks and the minutes on two lines. detail = true adds the week's "what you learn" line (the #/path page). */
  function projWord(u, n) {
    const st = subState(u, n), sub = (u.subs || {})[n];
    const [k, ic, words] = st.k === "graded" ? ["done", "circle-check", `Project graded ${sub.score} of ${sub.max}`]
      : st.k === "fix" ? ["fix", "warn", "Project sent back to fix"]
      : st.k === "wait" ? ["wait", "clock", "Project turned in"]
      : ["none", "", "Project not turned in"];
    return `<span class="home-st home-st--${k}">${ic ? `<sl-icon name="${ic}"></sl-icon>` : ""}<span>${words}</span></span>`;
  }
  function map(u, detail, fresh = []) {
    const kid = u.role === "kid";
    const next = kid ? S.weeks.find((w) => !punched(u, w.n)) : null;
    return `<ol class="home-path${kid ? "" : " home-path--plain"}">${S.weeks.map((w) => {
      const done = kid && punched(u, w.n), here = !!(next && next.n === w.n), c = kid ? doneCount(u, w.n) : 0;
      const state = done ? "done" : here || c ? "half" : "empty";
      const word = done ? "Finished." : here ? "" : c ? "In progress." : "Not started.";
      const mark = !kid ? ""
        : done ? '<span class="home-mark home-mark--done"><sl-icon name="circle-check"></sl-icon></span>'
        : `<span class="home-mark"><sl-progress-ring value="${Math.round((c / STEPS.length) * 100)}" aria-hidden="true"></sl-progress-ring></span>`;
      const side = kid
        ? `<span class="home-path-tasks">${c} of ${STEPS.length} tasks done</span>${done || here || c || (u.subs || {})[w.n] ? projWord(u, w.n) : ""}`
        : `<span class="home-path-tasks">${STEPS.length} tasks</span><span class="home-path-tasks">About ${minutes(w)} minutes</span>`;
      return `<li class="home-path-item is-${state}${here ? " is-current" : ""}${fresh[w.n - 1] ? " is-new fade-up" : ""}">
        ${mark}
        <a class="home-path-row" href="#/week/${w.n}"${here ? ' aria-current="step"' : ""}>
          <span class="home-path-main">
            <span class="home-path-wk">Week ${w.n}${here ? '<sl-tag class="home-here" size="small">You are here</sl-tag>' : ""}</span>
            <span class="home-path-t">${esc(w.title)}</span>
            ${detail ? `<span class="home-path-learn">${esc(w.learn)}</span>` : ""}
          </span>
          <span class="home-path-side">${word ? `<span class="sr">${word} </span>` : ""}${side}</span>
          <sl-icon class="home-path-go" name="angle-right"></sl-icon>
        </a>
      </li>`;
    }).join("")}</ol>`;
  }

  /* The exact next task inside a week, in words: "Step 3 of 9", "Challenge 2 of 3"... */
  function taskDetail(u, W, k) {
    const p = prog(u, W.n);
    if (k === "lesson") { const M = W.walkthrough.length; return p.wstep ? `Step ${Math.min(M, p.wstep + 1)} of ${M}. You stopped here last time.` : `${M} short steps with your leader.`; }
    if (k === "activity") {
      const C = (W.activity.challenges || []).length, ok = ((p.actData || {}).ok || []).filter(Boolean).length;
      return C ? `${W.activity.title}. Challenge ${Math.min(C, ok + 1)} of ${C}.` : W.activity.title + ".";
    }
    if (k === "drill") return `Get ${window.Drills ? Drills.GOAL : 8} answers right. Misses come back later.`;
    if (k === "quiz") return `${W.quiz.length} questions. Get 2 right to pass.`;
    const sub = (u.subs || {})[W.n];
    return sub && sub.status === "returned" ? `${W.task.title}. Your leader sent it back: read the note, fix it and turn it in again.` : `Build ${W.task.title} and turn it in.`;
  }

  /* Student home. Element from: TryHackMe's logged-in dashboard (owner screenshots 32-34: greeting strip, "My Learning"
     panel with the current module row and the path, a narrow right column of Weekly Mission rows, Feed and stats),
     HTB Academy's dashboard (one "Continue Learning" action on the enrolled path panel) and Codio's student dashboard
     ("you were last working on" first). Every control is Shoelace: <sl-card> panels, <sl-button> for Continue,
     <sl-progress-bar> and <sl-progress-ring> for progress, <sl-alert> for a new skill, <sl-relative-time> for
     feedback dates, <sl-icon> for status. Layout notes are in css/app-home.css. */
  const an = (w) => (/^[aeiou]/i.test(w) ? "an " : "a ") + w;
  const isoOf = (t) => { try { return new Date(t).toISOString(); } catch { return ""; } };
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
    const started = n || tasks || (next && Object.keys(prog(u, next.n)).length > 0);
    const W = next || S.weeks[S.weeks.length - 1];
    const p = prog(u, W.n), dc = doneCount(u, W.n);

    // Continue row: the one main action on the page.
    const cont = next ? `
      <div class="home-continue">
        <div class="home-continue-text">
          <p class="home-continue-wk">Week ${next.n}: ${esc(next.title)}</p>
          <h3 class="home-continue-t">${esc(tabName(next, nt[0]))}</h3>
          <p class="home-continue-d">${esc(taskDetail(u, next, nt[0]))}</p>
          <div class="home-continue-prog">
            <sl-progress-bar class="home-continue-bar" value="${pct(u, next.n)}" aria-hidden="true"></sl-progress-bar>
            <p>${dc} of ${STEPS.length} tasks done</p>
          </div>
        </div>
        <sl-button class="home-continue-btn" variant="primary" size="large" href="#/week/${next.n}/${nt[0]}">${started ? "Continue" : "Start"}<span class="sr"> Week ${next.n}: ${esc(tabName(next, nt[0]))}</span><sl-icon slot="suffix" name="arrow"></sl-icon></sl-button>
      </div>` : `
      <div class="home-continue">
        <div class="home-continue-text">
          <p class="home-continue-wk">All 6 weeks</p>
          <h3 class="home-continue-t">You finished every week</h3>
          <p class="home-continue-d">Your certificate is ready to print. Bring it to Showcase Day.</p>
        </div>
        <sl-button class="home-continue-btn" variant="primary" size="large" href="#/certificate">Open my certificate<sl-icon slot="suffix" name="arrow"></sl-icon></sl-button>
      </div>`;

    // This week: goal rows with a count and a thin bar (TryHackMe "Weekly Mission").
    const wkSkills = W.skills.filter((k) => S.skills[k]);
    const sk = wkSkills.filter((k) => skill(u, k).status === "mastered").length;
    const subW = (u.subs || {})[W.n];
    const goal = (text, have, of, href) => {
      const met = have >= of;
      return `<li class="home-goal${met ? " is-met" : ""}">
        <div class="home-goal-row"><a href="${href}">${text}</a><span class="home-goal-n">${met ? '<sl-icon name="circle-check"></sl-icon>' : ""}${have} of ${of}${met ? '<span class="sr">, done</span>' : ""}</span></div>
        <sl-progress-bar value="${Math.round((Math.min(have, of) / of) * 100)}" aria-hidden="true"></sl-progress-bar>
      </li>`;
    };
    const goals = `<ul class="home-goals">
        ${goal("Finish the 5 tasks", dc, STEPS.length, `#/week/${W.n}`)}
        ${wkSkills.length ? goal(`Learn this week's ${wkSkills.length === 1 ? "skill" : `${wkSkills.length} skills`}`, sk, wkSkills.length, "#/skills") : ""}
        ${goal("Turn in the project", subW ? 1 : 0, 1, `#/week/${W.n}/takehome`)}
      </ul>`;
    const fresh1 = newStamps.length ? `<sl-alert class="home-new" variant="success" open>
        <sl-icon slot="icon" name="star"></sl-icon>
        <strong>New skill learned: ${newStamps.map((k) => esc(S.skills[k].name)).join(", ")}.</strong> It's on <a href="#/skills">your skills card</a> now.
      </sl-alert>` : "";

    // Feedback from a leader, newest first (TryHackMe "Feed", with its sunken empty state).
    const subs = Object.keys(u.subs || {}).map((k) => [+k, u.subs[k]]);
    const graded = subs.filter(([, s]) => s.status === "graded" || s.status === "returned").sort((a, b) => new Date(b[1].gradedAt || b[1].at || 0) - new Date(a[1].gradedAt || a[1].at || 0)).slice(0, 2);
    const waiting = subs.filter(([, s]) => s.status === "submitted").map(([k]) => k).sort((a, b) => a - b);
    const wkOf = (k) => S.weeks.find((w) => w.n === k);
    const feed = graded.length ? `<ul class="home-feed">${graded.map(([k, s]) => `<li class="home-feed-item">
        <h3 class="home-feed-t">Week ${k}: ${esc(wkOf(k).task.title)}</h3>
        ${projWord(u, k)}
        <p class="home-feed-from">From ${s.by ? esc(s.by) : "your leader"}</p>
        ${s.gradedAt && isoOf(s.gradedAt) ? `<p class="home-feed-from">${s.status === "returned" ? "Sent back" : "Graded"} <sl-relative-time date="${isoOf(s.gradedAt)}"></sl-relative-time></p>` : ""}
        ${s.comment ? `<p class="home-feed-note">${esc(s.comment)}</p>` : ""}
        <sl-button class="home-more" variant="text" href="#/week/${k}/takehome">${s.status === "returned" ? "Fix your" : "Open your"} Week ${k} project<sl-icon slot="suffix" name="angle-right"></sl-icon></sl-button>
      </li>`).join("")}</ul>` : `<p class="home-empty">No feedback yet. When a leader grades a project you turned in, their note shows up here.</p>`;
    const wait = waiting.length ? `<p class="home-wait">${waiting.length === 1 ? `Your Week ${waiting[0]} project is` : `Your Week ${waiting.join(" and ")} projects are`} turned in. A leader will grade ${waiting.length === 1 ? "it" : "them"} soon.</p>` : "";

    const where = !next ? "You finished all 6 weeks. Nice work." : !started ? `Start with Week 1: ${esc(S.weeks[0].title)}. Your leader will walk you through it.` : `You're on Week ${next.n} of 6: ${esc(next.title)}.`;
    const xp = `<strong>You're ${an(`Level ${L.n} ${esc(L.name)}`)}</strong> with ${L.xp} XP. ${L.next ? `${L.next - L.xp} more XP makes you ${an(esc(L.nextName))}.` : "That's the top level."}`;
    render(`
      <div class="home">
        <header class="home-head">
          <div class="home-hello">
            <h1 class="page-title">${started ? "Welcome back" : "Welcome"}, ${esc(u.name)}</h1>
            <p class="page-sub">${where}</p>
          </div>
          <p class="home-xp"><sl-icon name="star"></sl-icon><span>${xp}</span></p>
        </header>
        ${fresh1}
        <div class="home-grid">
          <section class="home-sec home-learn" aria-labelledby="h-learn">
            <sl-card class="home-panel">
              <div class="home-panel-head">
                <h2 id="h-learn">My learning</h2>
                <p class="home-panel-meta">${n} of 6 weeks finished</p>
              </div>
              ${cont}
              <h3 class="home-sub-h">Your 6 weeks</h3>
              ${map(u, false, fresh)}
              <div class="home-panel-foot"><sl-button class="home-more" variant="text" href="#/path">See what each week teaches<sl-icon slot="suffix" name="angle-right"></sl-icon></sl-button></div>
            </sl-card>
          </section>
          <div class="home-side">
            <section class="home-sec" aria-labelledby="h-next">
              <sl-card class="home-panel">
                <h2 id="h-next" class="home-side-h">Next workshop</h2>
                <dl class="home-when">
                  <div><dt><sl-icon name="calendar"></sl-icon>Days</dt><dd>Every Monday and Tuesday</dd></div>
                  <div><dt><sl-icon name="clock"></sl-icon>Time</dt><dd>3:10 to 4:05 PM</dd></div>
                  <div><dt><sl-icon name="pin"></sl-icon>Where</dt><dd>${esc(S.session.where)}</dd></div>
                </dl>
                ${tw.started && !tw.over ? `<p class="home-side-note">This week's workshop is Week ${tw.index + 1}.</p>` : ""}
              </sl-card>
            </section>
            <section class="home-sec" aria-labelledby="h-week">
              <sl-card class="home-panel">
                <div class="home-panel-head"><h2 id="h-week" class="home-side-h">This week</h2><p class="home-panel-meta">Week ${W.n}</p></div>
                ${goals}
              </sl-card>
            </section>
            <section class="home-sec" aria-labelledby="h-feed">
              <sl-card class="home-panel">
                <h2 id="h-feed" class="home-side-h">Feedback from your leader</h2>
                ${feed}${wait}
              </sl-card>
            </section>
          </div>
        </div>
      </div>`, "Home");
    // Pick up new grades without logging out.
    const seen = JSON.stringify(u.subs || {});
    Auth.refresh().then((x) => { if (x && JSON.stringify(x.subs || {}) !== seen && /^#\/?$/.test(location.hash || "#/")) dashboard(x); });
  }

  /* Where a project stands: not started, turned in, graded or sent back. */
  function subState(u, n) {
    const sub = (u.subs || {})[n];
    if (!sub) return { k: "none", label: "Not turned in" };
    if (sub.status === "returned") return { k: "fix", label: "Sent back with notes: fix and turn in again" };
    if (sub.status === "graded") return { k: "graded", label: `Graded: ${sub.score} of ${sub.max}` };
    return { k: "wait", label: "Turned in, waiting for a grade" };
  }

  function path(u) {
    const leader = u.role === "leader";
    render(`
      <div class="app-head">
        <a class="app-crumb" href="${leader ? "#/hub" : "#/"}">${icon("back", 16)} ${leader ? "Run sheets" : "Home"}</a>
        <h1 class="page-title">The 6 weeks</h1>
        <p class="page-sub">Each week has five tasks: step by step, a code lab, a drill, a quiz and a project.</p>
      </div>
      ${map(u, true)}`, "The 6 weeks");
  }

  /* ---------- A week ----------
     Layout from TryHackMe's room page (tryhackme.com/room/howtousetryhackme, measured in design/harvest/student-room.md):
     a header band (where you are, title, one line, the room progress), then the tasks as an accordion (Task N, a status
     mark, the title, an editor glyph on code tasks) with the open task shown inline. Every control is Shoelace:
     sl-breadcrumb, sl-progress-bar, one sl-details per task with an sl-progress-ring as its status mark, sl-button.
     Each task keeps its own address (#/week/3/quiz): opening a closed task goes to that address.
     The lesson inside Task 1 follows the Raspberry Pi Foundation project step layout (projects.raspberrypi.org,
     design/research/raspberrypi-projects/raw/ProjectContainer.css): a list of steps beside the step, then Back / Next step. */
  const EDITOR_TASKS = ["activity", "takehome"];
  // What a task row says under its title: real progress only, in sentences (never facts joined by dots).
  function taskInfo(u, W, n, k) {
    const p = prog(u, n), dn = stepDone(p, k);
    if (k === "lesson") {
      const M = W.walkthrough.length, at = p.wstep || 0;
      return { started: !dn && at > 0, sub: dn ? `Done. All ${M} steps read.` : at > 0 ? `Started. You are on step ${at + 1} of ${M}.` : `${M} short steps.` };
    }
    if (k === "activity") {
      const c = (W.activity.challenges || []).length, what = c ? `${c} code challenge${c === 1 ? "" : "s"}.` : "";
      return { started: !dn && !!p.actData, sub: [dn ? "Done." : p.actData ? "Started." : c ? "" : "Not started yet.", what].filter(Boolean).join(" ") };
    }
    if (k === "drill") return { started: false, sub: dn ? `Done. You got ${Drills.GOAL} right.` : `Get ${Drills.GOAL} answers right to finish.` };
    if (k === "quiz") {
      const q = p.quiz || 0, N = W.quiz.length;
      return { started: !dn && q > 0, sub: dn ? `Passed with ${q} of ${N} right.` : q > 0 ? `${q} of ${N} right last time. You need 2 to pass.` : `${N} questions. Get 2 right to pass.` };
    }
    const sub = u.role === "kid" ? subState(u, n) : null;
    return { started: !dn && !!p.task, sub: sub ? `${sub.label}.` : W.task.title };
  }
  // Skills this week: a plain list, each with a Shoelace tag for where it stands.
  function wkSkills(u, W) {
    const kid = u.role === "kid";
    return W.skills.map((k) => {
      const d = S.skills[k], s = skill(u, k), right = [...s.h.slice(-4)].filter((c) => c === "1").length;
      const st = !kid ? "" : s.status === "mastered" ? '<sl-tag size="small" variant="success">Learned</sl-tag>'
        : s.status === "practicing" ? `<sl-tag size="small" variant="primary">Practicing: ${right} of the last ${Math.min(4, s.h.length)} right</sl-tag>`
        : '<sl-tag size="small" variant="neutral">Not started</sl-tag>';
      return `<li class="wk-skill"><div class="wk-skill-text"><p class="wk-skill-name">${esc(d.name)}</p><p class="wk-skill-can">${esc(d.can)}</p></div>${st}</li>`;
    }).join("");
  }
  // The task's status mark: an sl-progress-ring (empty, half, or full with a tick), with its state as the ring's label.
  const ring = (dn, started) => `<sl-progress-ring class="wk-ring${dn ? " is-done" : started ? " is-half" : ""}" value="${dn ? 100 : started ? 50 : 0}" label="${dn ? "Done" : started ? "Started" : "Not started"}">${dn ? '<sl-icon name="check"></sl-icon>' : ""}</sl-progress-ring>`;
  // The Next button turns from outlined to filled when this task is done.
  const nextOn = () => { const nx = view.querySelector("[data-next]"); if (nx) nx.variant = "primary"; };
  // The week's progress in words: "2 of 5 tasks done. Next: Quiz."
  function weekWords(u, W, n) {
    const p = prog(u, n), dc = doneCount(u, n), N = STEPS.length;
    const nx = STEPS.find(([k]) => !stepDone(p, k));
    return dc === N ? `All ${N} tasks done. Week ${n} is finished.`
      : `${dc} of ${N} tasks done.${punched(u, n) ? " This week counts as finished." : ""} Next: ${tabName(W, nx[0])}.`;
  }
  /* After a save on the week page: bring the task rows (ring and line), the progress words and bar, and the
     skills list up to date, so a finished task shows as done at once without reloading the page. */
  function refreshWeek(n) {
    const u = Auth.current();
    if (!u || u.role === "leader") return;
    const W = S.weeks.find((w) => w.n === n), p = prog(u, n);
    view.querySelectorAll("sl-details.wk-task").forEach((d) => {
      const k = d.dataset.k, dn = stepDone(p, k), info = taskInfo(u, W, n, k);
      const r = d.querySelector(".wk-ring");
      if (r) r.outerHTML = ring(dn, info.started);
      const sb = d.querySelector(".wk-sum-sub");
      if (sb) sb.textContent = info.sub;
      d.classList.toggle("is-done", dn);
    });
    const words = weekWords(u, W, n);
    const w = view.querySelector("#wk-progress-words"), bar = view.querySelector(".wk-progress-bar");
    if (w) w.textContent = words;
    if (bar) { bar.value = pct(u, n); bar.label = `Week ${n}: ${words}`; }
    const sk = view.querySelector(".week-skills");
    if (sk) sk.innerHTML = wkSkills(u, W);
  }
  function week(u, n, step, sub) {
    const W = S.weeks.find((w) => w.n === n);
    if (!W) return go("#/");
    const asked = STEPS.some(([k]) => k === step);
    const p = prog(u, n), leader = u.role === "leader";
    // No task in the address (#/week/3): open the first task that isn't done yet, as a room opens on your next task.
    if (!asked) step = (STEPS.find(([k]) => !stepDone(p, k)) || STEPS[0])[0];
    const idx = STEPS.findIndex(([k]) => k === step);
    const nextStep = STEPS[idx + 1];
    const arrow = '<sl-icon slot="suffix" name="arrow"></sl-icon>', back = '<sl-icon slot="prefix" name="back"></sl-icon>';
    // The end of every task but the lesson: back to the task before, and one "Next" (outlined until this task is done).
    const foot = (canNext = true) => `<div class="wk-foot">
      ${idx > 0 ? `<sl-button variant="text" class="wk-foot-back" href="#/week/${n}/${STEPS[idx - 1][0]}">${back}${esc(tabName(W, STEPS[idx - 1][0]))}</sl-button>` : `<sl-button variant="text" class="wk-foot-back" href="#/">${back}Home</sl-button>`}
      ${nextStep ? `<sl-button variant="${canNext ? "primary" : "default"}" class="wk-next" href="#/week/${n}/${nextStep[0]}" data-next>Next: ${esc(tabName(W, nextStep[0]))}${arrow}</sl-button>`
        : `<sl-button variant="${canNext ? "primary" : "default"}" class="wk-next" href="${n < 6 ? `#/week/${n + 1}` : "#/certificate"}" data-next>${n < 6 ? `On to Week ${n + 1}` : "My certificate"}${arrow}</sl-button>`}
    </div>`;

    let body = "";
    if (step === "lesson") {
      const WT = W.walkthrough, M = WT.length;
      let i = Number.isInteger(sub) ? sub - 1 : (p.wstep || 0);
      i = Math.max(0, Math.min(M - 1, i));
      const st = WT[i];
      // The list of steps sits beside the step on wide screens and folds away on phones (Raspberry Pi's toggle under 1000px).
      const wide = !!(window.matchMedia && window.matchMedia("(min-width: 1000px)").matches);
      body = `<div class="wk-lesson">
        <sl-details class="wk-rail" summary="All ${M} steps"${wide ? " open" : ""}>
          <ol class="wk-rail-list">${WT.map((x, j) => {
            const done = !!p.lesson || j < i;
            return `<li><a class="wk-rail-link${j === i ? " is-current" : ""}${done ? " is-done" : ""}" href="#/week/${n}/lesson/${j + 1}"${j === i ? ' aria-current="step"' : ""}>
              <span class="wk-rail-n">${j + 1}</span><span class="wk-rail-t">${esc(x.title)}</span>${done && j !== i ? '<sl-icon class="wk-rail-ic" name="check" label="Done"></sl-icon>' : ""}</a></li>`;
          }).join("")}</ol>
        </sl-details>
        <div class="wk-step">
          <p class="wk-step-count" id="wk-step-count">Step ${i + 1} of ${M}</p>
          <sl-progress-bar class="wk-step-bar" value="${Math.round(((i + 1) / M) * 100)}" label="Step ${i + 1} of ${M}"></sl-progress-bar>
          ${stepBody(W, n, st, 3)}
          <nav class="wk-step-nav" aria-label="Lesson steps">
            ${i > 0 ? `<sl-button variant="default" href="#/week/${n}/lesson/${i}">${back}Back</sl-button>` : "<span></span>"}
            ${i < M - 1 ? `<sl-button variant="primary" href="#/week/${n}/lesson/${i + 2}">Next step${arrow}</sl-button>`
              : `<sl-button variant="primary" href="#/week/${n}/activity">Done. Next: ${esc(tabName(W, "activity"))}${arrow}</sl-button>`}
          </nav>
        </div>
      </div>`;
      save(n, { wstep: i, ...(i === M - 1 ? { lesson: true } : {}) });
    } else if (step === "activity") {
      body = `<div class="wk-intro-block"><h3 class="wk-h3">${esc(W.activity.title)}</h3><p class="wk-intro">${ph(W.activity.intro)}</p></div><div id="act"></div>${foot(!!p.activity)}`;
    } else if (step === "drill") {
      body = `<div class="wk-intro-block"><h3 class="wk-h3">Drill: make it stick</h3>
        <p class="wk-intro">Get ${Drills.GOAL} right to finish. Miss one and it comes back a little later.${n > 1 ? " Some questions review earlier weeks so you don't forget them." : ""} Tip: press 1, 2 or 3 to answer.</p></div>
        <div id="drill"></div>${foot(!!p.drill)}`;
    } else if (step === "quiz") {
      const passed = (p.quiz || 0) >= 2, N = W.quiz.length;
      /* Quiz layout from two open-source quiz widgets (design/research/github/raw/):
         - Khan Academy Perseus radio widget: each question is a group with a "Choose 1 answer" instruction, the choices
           as full-width rows with a hairline between them, and after checking, the picked choice says right or wrong
           in words (not colour only) with a short reason under the question (its "rationale").
         - H5P Multiple Choice: one Check button under the questions, a "Show tip" button beside it, and the score said
           as "You got 2 out of 3" with a score bar.
         Built from Shoelace: sl-radio-group of sl-radio, sl-alert for each reason, sl-icon-button in an sl-tooltip for the
         hint, sl-button to check, sl-progress-bar for the score. */
      body = `<div class="wk-intro-block"><p class="wk-intro">${N} questions about this week. Get 2 right to pass. You can try again as many times as you like.</p>
        ${passed ? `<sl-alert variant="success" open class="wk-passed"><sl-icon slot="icon" name="circle-check"></sl-icon>You passed with ${p.quiz} of ${N} right. Take it again any time.</sl-alert>` : ""}</div>
        <form class="wk-quiz" id="quiz" novalidate>
        <h3 class="wk-qa-title">Answer the questions below</h3>
        <ol class="wk-qs">${W.quiz.map((q, qi) => `
          <li class="wk-q" data-qi="${qi}">
            <p class="wk-q-n">Question ${qi + 1} of ${N}</p>
            <sl-radio-group class="wk-q-group" name="q${qi}" id="q${qi}" label="${esc(q.q)}" help-text="Choose 1 answer.">
              ${q.options.map((o, oi) => `<sl-radio value="${oi}">${esc(o)}</sl-radio>`).join("")}
            </sl-radio-group>
            <div class="wk-why" aria-live="polite"></div>
          </li>`).join("")}
        </ol>
        <sl-alert variant="warning" class="wk-q-err"><sl-icon slot="icon" name="info"></sl-icon><span class="wk-q-err-text"></span></sl-alert>
        <div class="wk-q-btns">
          <sl-tooltip hoist content="Show a hint"><sl-icon-button class="wk-hint" name="lightbulb" label="Show a hint"></sl-icon-button></sl-tooltip>
          <sl-button type="submit" variant="${passed ? "default" : "primary"}" class="wk-q-submit">Check my answers</sl-button>
        </div>
        <sl-alert variant="primary" class="wk-hintbox" id="wk-hintbox" closable><sl-icon slot="icon" name="lightbulb"></sl-icon><strong>Stuck on a question?</strong> Every answer is in this week's <a href="#/week/${n}/lesson">Step by step</a> lesson. You can also <a href="#/week/${n}/quiz" data-ask-sparky>ask Sparky</a>, or put your hand up and a leader will come over.</sl-alert>
        <div class="wk-result" id="qres" role="status"></div>
      </form>${foot(passed)}`;
    } else {
      body = `<div class="wk-intro-block"><h3 class="wk-h3">Project: ${esc(W.task.title)}</h3><p class="wk-intro">${ph(W.task.prompt)}</p></div><div id="task"></div>${foot(leader || !!p.taskDone)}`;
    }

    const words = weekWords(u, W, n);
    const tasksHtml = STEPS.map(([k], i) => {
      const dn = stepDone(p, k), open = k === step, info = taskInfo(u, W, n, k);
      const tool = EDITOR_TASKS.includes(k) && (k !== "activity" || W.activity.type === "pylab");
      return `<sl-details class="wk-task${open ? " is-current" : ""}${dn ? " is-done" : ""}" data-k="${k}"${open ? " open" : ""}>
        <div slot="summary" class="wk-sum">
          <span class="wk-sum-num">Task ${i + 1}</span>
          ${leader ? "" : ring(dn, info.started)}
          <span class="wk-sum-text"><span class="wk-sum-title">${esc(tabName(W, k))}</span><span class="wk-sum-sub">${esc(info.sub)}</span></span>
          ${tool ? '<sl-icon class="wk-sum-tool" name="code" label="Uses the code editor"></sl-icon>' : ""}
        </div>
        ${open ? `<div class="wk-body wk-body--${k}">${body}</div>` : ""}
      </sl-details>`;
    }).join("");
    render(`
      <div class="wk">
      <header class="wk-head">
        <sl-breadcrumb class="wk-crumbs" label="Where you are">
          <sl-breadcrumb-item href="#/">${leader ? "Run sheets" : "Home"}</sl-breadcrumb-item>
          <sl-breadcrumb-item href="#/week/${n}">Week ${n}</sl-breadcrumb-item>
          <sl-breadcrumb-item>${esc(tabName(W, step))}</sl-breadcrumb-item>
        </sl-breadcrumb>
        <h1 class="page-title wk-title">Week ${n}: ${esc(W.title)}</h1>
        <p class="wk-promise">${esc(W.learn)}</p>
        <p class="wk-about">This week takes about ${minutes(W)} minutes. It ends with a project: ${esc(W.task.title)}.</p>
        ${leader ? "" : `<div class="wk-progress">
          <p class="wk-progress-words" id="wk-progress-words">${esc(words)}</p>
          <sl-progress-bar class="wk-progress-bar" value="${pct(u, n)}" label="Week ${n}: ${esc(words)}"></sl-progress-bar>
        </div>`}
      </header>
      <h2 class="sr-only">Tasks in Week ${n}</h2>
      <div class="wk-tasks">${tasksHtml}</div>
      <section class="wk-skills-sec" aria-labelledby="ws">
        <h2 id="ws" class="wk-h2">Skills this week</h2>
        ${leader ? "" : '<p class="wk-skills-help">A skill is learned when you get 3 of your last 4 drill answers right.</p>'}
        <ul class="wk-skills week-skills">${wkSkills(u, W)}</ul>
      </section>
      </div>`, `Week ${n}: ${W.title}`);

    // Opening a closed task goes to its own address, which draws the page with that task open.
    view.querySelectorAll("sl-details.wk-task").forEach((d) => d.addEventListener("sl-show", (e) => {
      if (e.target !== d || d.dataset.k === step) return;
      e.preventDefault();
      go(`#/week/${n}/${d.dataset.k}`);
    }));
    // Opened from a link to one task (or the next lesson step): focus that task and bring it into view if it starts low.
    if (asked) {
      const open = view.querySelector("sl-details.wk-task.is-current");
      if (open) customElements.whenDefined("sl-details").then(() => open.updateComplete).then(() => {
        const h = open.shadowRoot && open.shadowRoot.querySelector('[part~="header"]');
        if (h) h.focus({ preventScroll: true });
        if (open.getBoundingClientRect().top > window.innerHeight * 0.45) open.scrollIntoView({ block: "start" });
      });
    }
    if (step === "lesson") { mountCode(view); refreshWeek(n); }
    if (step === "activity") {
      Activities.run(W.activity.type, view.querySelector("#act"), (data) => {
        const was = punched(Auth.current(), n);
        save(n, { activity: true, actData: data });
        afterSave(n, was);
        nextOn();
      }, p.actData, W.activity, (data) => save(n, { actData: data }));
    }
    if (step === "drill") {
      Drills.run(view.querySelector("#drill"), W, recordAnswer, () => {
        const was = punched(Auth.current(), n);
        save(n, { drill: true });
        afterSave(n, was);
        nextOn();
      });
    }
    if (step === "quiz") quiz(W, n);
    if (step === "takehome") task(u, W, n);
  }

  /* One walkthrough step: what kids see on their screens. Each "do" line is its own instruction box on the week
     page (Raspberry Pi's c-project-task); teach mode shows the same markup in its own style. */
  function stepBody(W, n, st, h = 2) {
    const L = st.lesson != null ? W.lesson[st.lesson] : null;
    return `<h${h} class="wt-title">${esc(st.title)}</h${h}>
      ${L ? `<p class="wt-text">${ph(L.p)}</p>` : st.kids ? `<p class="wt-text">${ph(st.kids)}</p>` : ""}
      ${st.code ? `<div class="wt-code" data-code="${esc(st.code)}"></div>` : ""}
      ${st.do ? `<ol class="wt-do">${st.do.map((d) => `<li>${ph(d)}</li>`).join("")}</ol>` : ""}
      ${st.go ? `<p class="wt-go"><sl-button variant="default" href="#/week/${n}/${st.go}">Open the ${esc(tabName(W, st.go))} task<sl-icon slot="suffix" name="arrow"></sl-icon></sl-button></p>` : ""}`;
  }
  // Turn each example in a step into a small editor students (and the projector) can run and change.
  function mountCode(root) {
    root.querySelectorAll("[data-code]").forEach((el) => {
      const code = el.dataset.code;
      const ed = PyRun.editor(el, { code, starter: code, file: "example.py", minRows: 3, maxRows: 14, label: "Example code. You can change it and run it." });
      // Run and Start over as a Shoelace button group, errors in an sl-alert (js/activities.js tools()).
      if (typeof Activities !== "undefined" && Activities.tools) Activities.tools(el, ed, { starter: code, label: "Run the example" });
      el.insertAdjacentHTML("beforeend", '<p class="wt-code-note">Change anything and press Run. Start over brings the example back.</p>');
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
    /* Teach mode (css/app-leader.css .teach-*): a presenter view, every control from Shoelace.
       Top row: the exit button over where you are (TryHackMe room banner); "Step 3 of 8" with an
       sl-progress-bar and an sl-dropdown menu of all steps (Khan Academy's "Step 1/2"); the view switch is
       an sl-radio-group of sl-radio-buttons; Back and Next (sl-button) are pinned to the bottom of the screen. */
    const notes = `<h2 class="teach-notes-h">You say</h2>
            <p>${ph(st.say || "")}</p>
            ${st.tip ? `<h3 class="teach-notes-h">Tip</h3><p>${ph(st.tip)}</p>` : ""}`;
    render(`
      <div class="teach is-${mode}">
        <div class="teach-top">
          <div class="teach-where">
            <sl-button variant="text" size="small" class="teach-exit" href="#/hub/week/${n}"><sl-icon slot="prefix" name="back"></sl-icon>Exit teach mode</sl-button>
            <p class="teach-meta"><strong>Week ${n}: ${esc(W.title)}</strong></p>
            <p class="teach-meta">About ${mins} minutes.${mode === "notes" ? "" : " The arrow keys move between steps."}</p>
          </div>
          <sl-radio-group class="teach-view" id="teach-view" label="This screen shows" value="${mode}">
            <sl-radio-button value="screen">Projector<span class="sr"> (no script)</span></sl-radio-button>
            <sl-radio-button value="notes">My script</sl-radio-button>
            <sl-radio-button value="both">Both</sl-radio-button>
          </sl-radio-group>
        </div>
        ${mode === "both" ? `<sl-alert class="teach-hint" variant="primary" open><sl-icon slot="icon" name="info"></sl-icon>Teaching a class? Choose <strong>Projector</strong> on the laptop that's on the big screen, and open Teach mode on your phone with <strong>My script</strong>. Press Next on your phone and the projector follows.</sl-alert>` : ""}
        <div class="teach-steps">
          <div class="teach-steps-text">
            <p class="teach-now">Step ${i + 1} of ${M}</p>
            <sl-progress-bar value="${Math.round(((i + 1) / M) * 100)}" label="Step ${i + 1} of ${M}"></sl-progress-bar>
          </div>
          <sl-dropdown class="teach-jump" placement="bottom-end">
            <sl-button slot="trigger" variant="default" size="small" caret>All steps</sl-button>
            <sl-menu class="teach-menu">${WT.map((x, j) => `<sl-menu-item value="${j + 1}" type="checkbox" ${j === i ? "checked" : ""}>${j + 1}. ${esc(x.title)}</sl-menu-item>`).join("")}</sl-menu>
          </sl-dropdown>
        </div>
        ${mode === "notes" ? `
        <sl-card class="teach-notes teach-notes-big" aria-label="Leader notes">
          <h1 class="teach-notes-title">${esc(st.title)}</h1>
          ${notes}
          <h3 class="teach-notes-h">On the big screen</h3>
          <p>${ph(L ? L.p : st.kids || "")}</p>
          ${st.code ? `<p>There is example code to run${st.do ? ":" : "."}</p>` : ""}
          ${st.do ? `<ol class="teach-do">${st.do.map((d) => `<li>${ph(d)}</li>`).join("")}</ol>` : ""}
        </sl-card>` : `
        <div class="teach-grid">
          <section class="teach-screen" aria-label="What students see">
            <p class="teach-step"><sl-icon name="pin"></sl-icon><span>Students: go to <strong>step ${i + 1}</strong> of ${M}</span></p>
            ${stepBody(W, n, st, 1)}
          </section>
          ${mode === "both" ? `<sl-card class="teach-notes" aria-label="Leader notes"><p slot="header" class="teach-notes-kind">Only on your screen</p>${notes}</sl-card>` : ""}
        </div>`}
        <div class="teach-nav">
          ${i > 0 ? `<sl-button variant="default" size="large" href="#/teach/${n}/${i}" data-prev><sl-icon slot="prefix" name="back"></sl-icon>Back</sl-button>` : "<span></span>"}
          ${i < M - 1 ? `<sl-button variant="primary" size="large" class="teach-next" href="#/teach/${n}/${i + 2}" data-next-step>Next: ${esc(WT[i + 1].title)}<sl-icon slot="suffix" name="arrow"></sl-icon></sl-button>` : n < 6 ? `<sl-button variant="primary" size="large" href="#/hub/week/${n}">Finish Week ${n}</sl-button>` : `<sl-button variant="primary" size="large" href="#/hub">Finish the workshops</sl-button>`}
        </div>
      </div>`, `Teach Week ${n}`);
    mountCode(view);
    view.querySelector("#teach-view").addEventListener("sl-change", (e) => {
      const v = e.target.value;
      try { localStorage.setItem(TV, v); } catch { /* storage blocked */ }
      following = true; // same step, new layout: nothing to tell the other screens
      teach(u, n, i + 1);
      customElements.whenDefined("sl-radio-button").then(() => { const b = view.querySelector(`#teach-view sl-radio-button[value="${v}"]`); if (b) b.focus(); });
    });
    view.querySelector(".teach-jump").addEventListener("sl-select", (e) => { location.hash = `#/teach/${n}/${e.detail.item.value}`; });
    // Tell the leaders' other screens which step we're on (unless we got here by following one of them).
    if (following) following = false;
    else Auth.api("POST", "/api/class/teach", { week: n, step: i + 1 }).then((t) => { teachRev = Math.max(teachRev, t.rev); }).catch(() => {});
    if (!teachTimer) teachTimer = setInterval(teachPoll, 2000);
  }
  document.addEventListener("keydown", (e) => {
    // Arrow keys move between steps, except inside a field, the code editor or a Shoelace control that uses them itself.
    if (!location.hash.startsWith("#/teach/") || e.target.closest("input, textarea, select, sl-radio-group, sl-dropdown, sl-menu, sl-input, sl-textarea, sl-select")) return;
    const a = view.querySelector(e.key === "ArrowRight" ? "[data-next-step]" : e.key === "ArrowLeft" ? "[data-prev]" : null);
    if (a) { e.preventDefault(); location.hash = a.getAttribute("href"); }
  });

  // When a week becomes punched, say so.
  function afterSave(n, was) {
    const u = Auth.current();
    refreshWeek(n);
    if (!was && punched(u, n)) {
      const msg = document.createElement("sl-alert");
      msg.className = "wk-week-done";
      msg.variant = "success";
      msg.open = true;
      msg.innerHTML = `<sl-icon slot="icon" name="circle-check"></sl-icon><strong>Week ${n} is finished.</strong> It has a tick on your Home page now. <a href="#/">Go to Home</a>`;
      const body = view.querySelector(".wk-body");
      if (body) body.prepend(msg);
    }
  }

  function quiz(W, n) {
    const f = view.querySelector("#quiz");
    const N = W.quiz.length;
    const groups = W.quiz.map((_, i) => f.querySelector(`sl-radio-group[name="q${i}"]`));
    const err = f.querySelector(".wk-q-err"), errText = f.querySelector(".wk-q-err-text");
    // H5P's "Show tip": the lightbulb opens the hint in place under the buttons, and closes it again.
    const hb = f.querySelector(".wk-hint"), tip = hb && hb.closest("sl-tooltip"), hbox = f.querySelector("#wk-hintbox");
    const hintWords = (open) => { const w = open ? "Hide the hint" : "Show a hint"; hb.label = w; if (tip) tip.content = w; };
    if (hb && hbox) {
      hb.addEventListener("click", () => { hbox.open = !hbox.open; hintWords(hbox.open); });
      hbox.addEventListener("sl-after-hide", () => hintWords(false));
    }
    // Clear one question's marks and messages (after a new pick, so old feedback never sits next to a new answer).
    const clearQ = (i) => {
      const g = groups[i], li = g.closest(".wk-q");
      g.querySelectorAll("sl-radio").forEach((r) => { r.classList.remove("is-right", "is-wrong"); r.querySelectorAll(".wk-mark").forEach((m) => m.remove()); });
      g.removeAttribute("aria-invalid");
      g.helpText = "Choose 1 answer.";
      li.classList.remove("is-right", "is-wrong");
      li.querySelector(".wk-why").innerHTML = "";
    };
    groups.forEach((g, i) => g.addEventListener("sl-change", () => { clearQ(i); if (!groups.some((x) => x.getAttribute("aria-invalid"))) err.open = false; }));
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const picks = groups.map((g) => (g.value === "" || g.value == null ? null : String(g.value)));
      const miss = picks.findIndex((x) => x === null);
      if (miss >= 0) {
        groups.forEach((g, i) => { if (picks[i] === null) { g.setAttribute("aria-invalid", "true"); g.helpText = "Pick one answer for this question."; } });
        errText.textContent = `Pick an answer for question ${miss + 1} first. Every question needs one.`;
        err.open = true;
        groups[miss].focus();
        return;
      }
      err.open = false;
      let score = 0;
      W.quiz.forEach((q, i) => {
        clearQ(i);
        const g = groups[i], li = g.closest(".wk-q");
        const ok = +picks[i] === q.answer;
        if (ok) score++;
        // Perseus: the picked choice says "right" or "not this one" in words, with a mark, not colour alone.
        const picked = g.querySelector(`sl-radio[value="${picks[i]}"]`);
        if (picked) {
          picked.classList.add(ok ? "is-right" : "is-wrong");
          picked.insertAdjacentHTML("beforeend", `<span class="wk-mark"><sl-icon name="${ok ? "check" : "xmark"}"></sl-icon>${ok ? "Right" : "Not this one"}</span>`);
        }
        li.classList.toggle("is-right", ok);
        li.classList.toggle("is-wrong", !ok);
        // Perseus's rationale: one plain reason under the question, kind either way.
        li.querySelector(".wk-why").innerHTML = `<sl-alert open variant="${ok ? "success" : "primary"}"><sl-icon slot="icon" name="${ok ? "circle-check" : "lightbulb"}"></sl-icon><strong>${ok ? "Yes!" : "Not quite."}</strong> ${esc(q.why)}</sl-alert>`;
      });
      const res = f.querySelector("#qres");
      const was = punched(Auth.current(), n);
      const best = Math.max(score, prog(Auth.current(), n).quiz || 0);
      save(n, { quiz: best });
      // H5P's result line and score bar: "You got 2 out of 3".
      const bar = `<sl-progress-bar class="wk-score-bar" value="${Math.round((score / N) * 100)}" label="${score} of ${N} right"></sl-progress-bar>`;
      if (score >= 2) {
        res.innerHTML = `<sl-alert open variant="success"><sl-icon slot="icon" name="circle-check"></sl-icon><strong>${score} of ${N} right. You passed!</strong>${prog(Auth.current(), n).activity ? "" : " Finish the code lab too to finish this week."}${bar}</sl-alert>`;
        nextOn();
        const sb = f.querySelector(".wk-q-submit");
        if (sb) sb.variant = "default";
      } else {
        res.innerHTML = `<sl-alert open variant="primary"><sl-icon slot="icon" name="lightbulb"></sl-icon><strong>${score} of ${N} right this time.</strong> You need 2 to pass. Read the note under each question, change your picks, and check again. You can try as many times as you like.${bar}</sl-alert>`;
      }
      afterSave(n, was);
    });
  }

  /* ---------- Projects: write it, check it, turn it in, read the grade ----------
     The status comes first, like a pull request's review state on GitHub: where your project stands as an sl-alert,
     or once graded an sl-card with the score, the leader's note and the rubric with a mark per line. */
  const when = (iso) => { try { return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" }); } catch { return ""; } };
  function gradeBox(W, sub) {
    if (!sub) return `<sl-alert open variant="neutral" class="wk-status"><sl-icon slot="icon" name="info"></sl-icon><strong>Not turned in yet.</strong> Build it in the editor, press Check my code, then write a short note and press Turn in.</sl-alert>`;
    if (sub.status === "submitted") return `<sl-alert open variant="primary" class="wk-status"><sl-icon slot="icon" name="clock"></sl-icon><strong>Turned in${sub.at && when(sub.at) ? ` on ${esc(when(sub.at))}` : ""}.</strong> A leader will grade it soon. You can keep improving it and turn it in again.${sub.prev ? ` Your last grade was ${sub.prev.score} of ${sub.prev.max}.` : ""}</sl-alert>`;
    const back = sub.status === "returned";
    return `<sl-card class="wk-grade ${back ? "is-fix" : "is-graded"}">
        <div slot="header" class="wk-grade-head">
          <sl-icon name="${back ? "loop" : "circle-check"}"></sl-icon>
          <h4 class="wk-grade-title">${back ? "Sent back with notes" : "Graded"}</h4>
        </div>
        <p class="wk-score">Your score: <strong>${sub.score} out of ${sub.max}</strong></p>
        ${back ? `<sl-alert open variant="warning"><sl-icon slot="icon" name="loop"></sl-icon>Your leader wants you to change a few things. Read the note, fix your code, and turn it in again.</sl-alert>`
          : '<p class="wk-grade-say">Nice work. Here is what your leader checked.</p>'}
        ${sub.comment ? `<sl-alert open variant="neutral" class="wk-review"><sl-icon slot="icon" name="chat"></sl-icon><strong>${sub.by ? `${esc(sub.by)} wrote:` : "Your leader wrote:"}</strong> <span class="wk-review-text">${esc(sub.comment)}</span></sl-alert>` : ""}
        <h5 class="wk-h5">What your leader checked</h5>
        <ul class="wk-rubric">${W.task.rubric.map((r, i) => { const ok = sub.marks && sub.marks[i]; return `<li class="${ok ? "ok" : "no"}"><sl-icon name="${ok ? "check" : "minus"}"></sl-icon><span>${esc(r)}</span><span class="sr-only">${ok ? ": yes" : ": not yet"}</span></li>`; }).join("")}</ul>
      </sl-card>`;
  }
  function task(u, W, n) {
    const box = view.querySelector("#task");
    const T = W.task, p = prog(u, n), leader = u.role === "leader";
    const sub = (u.subs || {})[n];
    const draft = p.task && p.task.code;
    const HINT = "One or two sentences: what does your program do, and what was the hardest part?";
    box.innerHTML = `
      <div id="grade">${leader ? "" : gradeBox(W, sub)}</div>
      <h4 class="wk-h4">What to build</h4>
      <ol class="wk-build">${T.steps.map((x) => `<li>${ph(x)}</li>`).join("")}</ol>
      ${T.stretch ? `<sl-details class="wk-stretch" summary="Finished early? Stretch goals"><ul class="wk-stretch-list">${T.stretch.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></sl-details>` : ""}
      <h4 class="wk-h4">Your code</h4>
      <p class="wk-note-line">Your code saves by itself as you type. Check my code runs the checks on it. Nothing is sent to your leader until you turn it in.</p>
      <div id="proj-ed"></div>
      <ul class="wk-checks" aria-live="polite"></ul>
      <div class="wk-check-sum" aria-live="polite"></div>
      ${leader ? '<sl-alert open variant="neutral" class="wk-lead-note"><sl-icon slot="icon" name="info"></sl-icon>Leaders can try the project here. Only students turn projects in.</sl-alert>' : `
      <form id="turnin" class="wk-turnin" novalidate>
        <h4 class="wk-h4">Turn it in</h4>
        <sl-textarea name="note" id="f-note" label="Note to your leader" help-text="${HINT}" rows="3" maxlength="400" value="${esc(sub ? sub.note || "" : "")}"></sl-textarea>
        <sl-alert variant="danger" class="wk-turnin-err"><sl-icon slot="icon" name="warn"></sl-icon><span class="wk-turnin-err-text"></span></sl-alert>
        <sl-button type="submit" variant="${sub ? "default" : "primary"}" class="wk-turnin-btn">${sub ? "Turn in again" : "Turn in"}</sl-button>
        <sl-alert variant="success" class="wk-turnin-ok"><sl-icon slot="icon" name="circle-check"></sl-icon>Turned in! A leader will grade it and you'll see your score at the top of this task.</sl-alert>
      </form>`}`;
    let timer = null;
    const ed = PyRun.editor(box.querySelector("#proj-ed"), {
      code: draft != null ? draft : sub ? sub.code : undefined, starter: T.starter, maxRows: 30,
      onChange: (v) => { if (leader) return; clearTimeout(timer); timer = setTimeout(() => { if (Auth.current()) save(n, { task: { code: v } }); }, 2000); }
    });
    // Run and Start over as Shoelace buttons (js/activities.js tools()); Check my code goes at the end of that row.
    const projHost = box.querySelector("#proj-ed");
    const tb = typeof Activities !== "undefined" && Activities.tools ? Activities.tools(projHost, ed, { starter: T.starter, label: "Run your project" }) : null;
    const checkHtml = '<sl-button variant="default" data-check><sl-icon slot="prefix" name="check"></sl-icon>Check my code</sl-button>';
    if (tb) tb.end.innerHTML = checkHtml; else projHost.insertAdjacentHTML("afterend", `<div class="wk-check-row">${checkHtml}</div>`);
    const list = box.querySelector(".wk-checks"), sum = box.querySelector(".wk-check-sum");
    let last = null;
    async function runChecks() {
      list.innerHTML = `<li class="wait"><sl-spinner></sl-spinner><span>Checking your code...</span></li>`;
      sum.innerHTML = "";
      const res = await PyRun.check(ed.get(), T.checks);
      last = { pass: res.filter((r) => r.ok).length, total: res.length, code: ed.get() };
      list.innerHTML = res.map((r) => `<li class="${r.ok ? "ok" : "no"}"><sl-icon name="${r.ok ? "check" : "minus"}"></sl-icon><span>${esc(r.say)}</span><span class="wk-check-state">${r.ok ? "Passed" : "Not yet"}</span></li>`).join("");
      const all = last.pass === last.total;
      sum.innerHTML = `<sl-alert open variant="${all ? "success" : "primary"}"><sl-icon slot="icon" name="${all ? "circle-check" : "lightbulb"}"></sl-icon>${all ? "All checks passed. Nice work." : `${last.pass} of ${last.total} checks passed. You can still turn it in, but try to fix the rest first.`}</sl-alert>`;
      return last;
    }
    const checkBtn = box.querySelector("[data-check]");
    checkBtn.addEventListener("click", async () => { checkBtn.loading = true; checkBtn.disabled = true; await runChecks(); checkBtn.loading = false; checkBtn.disabled = false; });
    const f = box.querySelector("#turnin");
    if (!f) return;
    const noteEl = f.querySelector('[name="note"]');
    const err = f.querySelector(".wk-turnin-err"), errText = f.querySelector(".wk-turnin-err-text"), ok = f.querySelector(".wk-turnin-ok"), btn = f.querySelector(".wk-turnin-btn");
    const noteOk = () => { noteEl.removeAttribute("aria-invalid"); noteEl.helpText = HINT; if (noteEl.setCustomValidity) noteEl.setCustomValidity(""); };
    noteEl.addEventListener("sl-input", () => { if (noteEl.getAttribute("aria-invalid")) noteOk(); });
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      err.open = false; ok.open = false;
      const note = String(noteEl.value || "").trim();
      if (note.length < 10) {
        const msg = "Write a short note first: what does your program do, and what was hard?";
        noteEl.setAttribute("aria-invalid", "true"); noteEl.helpText = msg;
        if (noteEl.setCustomValidity) noteEl.setCustomValidity(msg);
        noteEl.focus();
        return;
      }
      noteOk();
      btn.loading = true; btn.disabled = true;
      try {
        clearTimeout(timer);
        const auto = last && last.code === ed.get() ? last : await runChecks();
        const s2 = await Auth.turnIn(n, ed.get(), note, { pass: auto.pass, total: auto.total });
        const was = punched(Auth.current(), n);
        save(n, { task: { code: ed.get() }, taskDone: true });
        afterSave(n, was);
        box.querySelector("#grade").innerHTML = gradeBox(W, s2);
        btn.textContent = "Turn in again";
        btn.variant = "default";   // the one main action is now Next, at the end of the task
        ok.open = true;
        nextOn();
      } catch (ex) { errText.textContent = ex.message; err.open = true; }
      btn.loading = false; btn.disabled = false;
    });
  }

  /* Certificate. The locked state follows TryHackMe's path page (progress in words and a bar, one way on), built
     from <sl-card>, <sl-progress-bar> and <sl-button>; the certificate is a plain printable document. */
  const listWords = (a) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);
  const printBtn = (words) => `<div class="home-print no-print"><sl-button variant="primary" size="large" data-print><sl-icon slot="prefix" name="print"></sl-icon>${words}</sl-button></div>`;
  function certificate(u) {
    const pun = punches(u);
    if (pun.some((x) => !x)) {
      const nx = S.weeks.find((w) => !pun[w.n - 1]), got = pun.filter(Boolean).length;
      render(`<div class="app-head">
          <a class="app-crumb" href="#/">${icon("back", 16)} Home</a>
          <h1 class="page-title">Your certificate</h1>
          <p class="page-sub">It's ready when all 6 weeks are finished: the code lab, the drill and the quiz of each week.</p>
        </div>
        <section class="home-sec home-lock" aria-labelledby="h-lock">
          <sl-card class="home-panel">
            <h2 id="h-lock" class="home-side-h">${got} of 6 weeks finished</h2>
            <sl-progress-bar value="${Math.round((got / 6) * 100)}" aria-hidden="true"></sl-progress-bar>
            <p class="home-lock-next">Next up is Week ${nx.n}: ${esc(nx.title)}.</p>
            <sl-button variant="primary" size="large" href="#/week/${nx.n}">Go to Week ${nx.n}<sl-icon slot="suffix" name="arrow"></sl-icon></sl-button>
          </sl-card>
        </section>`, "Certificate");
      return;
    }
    const d = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
    const learned = Object.keys(S.skills).filter((k) => skill(u, k).status === "mastered").map((k) => esc(S.skills[k].name));
    render(`<a class="app-crumb no-print" href="#/">${icon("back", 16)} Home</a>
      <div class="printable cert home-cert">
        <a class="logo" href="#/" tabindex="-1">${UI.logo()}</a>
        <h1 class="home-cert-title">Certificate of completion</h1>
        <p>This certifies that</p>
        <p class="cert-name home-cert-name">${esc(u.name)}</p>
        <p class="home-cert-what">finished all six weeks of SparkWrist Workshops: Python programming and cybersecurity, from a first line of code to a working security toolkit.</p>
        ${learned.length ? `<p class="home-cert-skills">Skills learned: ${listWords(learned)}.</p>` : ""}
        <div class="home-cert-foot"><p>Given on ${esc(d)}</p><p>${esc(S.school)}</p><p>${esc(S.slogan)}</p></div>
      </div>
      ${printBtn("Print my certificate")}`, "Certificate");
    view.querySelector("[data-print]").addEventListener("click", () => window.print());
  }

  /* ---------- Skills card: a mini certificate of everything learned so far ----------
     Also shown to leaders on a student's page (js/hub.js). An <sl-card> holding a list with a status word per
     row, like Exercism's test rows and TryHackMe's task list, and an <sl-progress-bar> for skills learned. */
  function skillsCard(u, who) {
    const keys = Object.keys(S.skills);
    const got = keys.filter((k) => skill(u, k).status === "mastered");
    const d = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
    const H = who === "You" ? "h1" : "h2";
    return `<sl-card class="printable skills-card home-card">
        <div class="home-card-top"><a class="logo" href="#/" tabindex="-1">${UI.logo()}</a><div class="home-card-meta"><p>${esc(S.school)}</p><p>${esc(d)}</p></div></div>
        <${H} class="page-title">${esc(u.name)}'s skills card</${H}>
        <p class="home-card-sum">${who} learned <strong>${got.length} of ${keys.length}</strong> skills and finished <strong>${punches(u).filter(Boolean).length} of 6</strong> weeks.</p>
        <sl-progress-bar class="home-card-bar" value="${Math.round((got.length / keys.length) * 100)}" aria-hidden="true"></sl-progress-bar>
        <ul class="home-skills">${keys.map((k) => {
          const st = skill(u, k), last = [...st.h.slice(-4)], right = last.filter((c) => c === "1").length;
          const word = st.status === "mastered" ? '<span class="home-st home-st--done"><sl-icon name="circle-check"></sl-icon><span>Learned</span></span>'
            : st.status === "practicing" ? `<span class="home-st home-st--wait"><sl-progress-ring value="${right * 25}" aria-hidden="true"></sl-progress-ring><span>Practicing${right ? `: ${right} of the last ${last.length} right` : ""}</span></span>`
            : '<span class="home-st home-st--none"><span>Coming up</span></span>';
          return `<li class="home-skill ${st.status}"><span class="home-skill-wk">Week ${S.skills[k].week}</span><span class="home-skill-t"><strong>${esc(S.skills[k].name)}</strong><span>${esc(S.skills[k].can)}</span></span>${word}</li>`;
        }).join("")}</ul>
      </sl-card>`;
  }
  function skillsPage(u) {
    render(`<a class="app-crumb no-print" href="#/">${icon("back", 16)} Home</a>
      ${skillsCard(u, "You")}
      <p class="home-card-how no-print">A skill is learned when you get 3 of your last 4 drill answers right. Drills are in each week's tasks.</p>
      ${printBtn("Print my skills card")}`, "Skills card");
    view.querySelector("[data-print]").addEventListener("click", () => window.print());
  }
  /* ---------- Playground: write any Python you like ---------- */
  function play(u) {
    render(`<div class="app-head">
        <a class="app-crumb" href="#/">${icon("back", 16)} Home</a>
        <h1 class="page-title">Playground</h1>
        <p class="page-sub">Write any Python you like and press Run. Nothing here is graded. It saves on this laptop.</p>
      </div>
      <div id="play" class="home-play"></div>
      <p class="home-help"><span>Stuck on an error?</span><sl-button size="small" variant="default" data-ask-sparky><sl-icon slot="prefix" name="sparkle"></sl-icon>Ask Sparky</sl-button></p>`, "Playground");
    const starter = '# Try anything. For example:\nname = input("Pick a codename: ")\nfor i in range(3):\n    print("Hello, agent " + name)\n';
    const host = view.querySelector("#play");
    const ed = PyRun.editor(host, { storeKey: "spk_play_" + u.name.toLowerCase(), starter, minRows: 12, maxRows: 34, file: "playground.py" });
    // Run and Start over as Shoelace buttons, errors in an sl-alert, input() in an sl-input (js/activities.js tools()).
    if (typeof Activities !== "undefined" && Activities.tools) Activities.tools(host, ed, { starter, label: "Run your code" });
  }

  /* ---------- Account ----------
     Settings rows from GitHub's and Exercism's account pages: a label and value per row with a hairline,
     then one short form under its own heading. Built from <sl-card>, <sl-input> (password-toggle), <sl-alert>
     and <sl-button>; deleting the account asks in an <sl-dialog> (GitHub's "danger zone" confirm: type to confirm).
     The fields keep their names (old, next); Shoelace fields are not in form.elements, so they are read with
     val(f, name) and the same strings reach Auth.changePassword and Auth.remove. */
  function account(u) {
    const kid = u.role === "kid";
    render(`<div class="home-acct">
      <div class="app-head">
        <a class="app-crumb" href="${kid ? "#/" : "#/hub"}">${icon("back", 16)} ${kid ? "Home" : "Run sheets"}</a>
        <h1 class="page-title">My account</h1>
      </div>
      <section class="home-sec" aria-labelledby="h-me">
        <sl-card class="home-panel">
          <h2 id="h-me" class="home-side-h">About you</h2>
          <dl class="home-facts">
            <div><dt>${kid ? "Nickname" : "Name"}</dt><dd>${esc(u.name)}</dd></div>
            ${kid ? `<div><dt>Grade</dt><dd>${esc(u.grade)}</dd></div><div><dt>Wristband number</dt><dd>${esc(u.band || "Not added")}</dd></div>` : `<div><dt>Account type</dt><dd>${u.admin ? "Workshop admin" : "Workshop leader"}</dd></div>`}
          </dl>
          <p class="home-acct-note">${kid ? "Your account, code and progress are saved on the workshop site, so you can log in from any laptop. Only the workshop leaders can see your work." : "Leader accounts can see every student's progress and code, so keep this password private and log out on shared laptops."}</p>
        </sl-card>
      </section>
      <section class="home-sec" aria-labelledby="h-pw">
        <sl-card class="home-panel">
          <h2 id="h-pw" class="home-side-h">Change my password</h2>
          <form id="pw" class="home-form" novalidate>
            <sl-input name="old" type="password" label="Current password" autocomplete="current-password" password-toggle required></sl-input>
            <sl-input name="next" type="password" label="New password" help-text="At least ${kid ? 8 : 10} characters. Three random words work great." autocomplete="new-password" password-toggle required></sl-input>
            <sl-alert class="home-pw-err" variant="danger"><sl-icon slot="icon" name="warn"></sl-icon><span></span></sl-alert>
            <sl-alert class="home-pw-ok" variant="success"><sl-icon slot="icon" name="circle-check"></sl-icon>Password changed. Use the new one next time you log in.</sl-alert>
            <div><sl-button type="submit" variant="primary">Change password</sl-button></div>
          </form>
        </sl-card>
      </section>
      <div class="home-acct-out">
        <sl-button variant="default" data-out><sl-icon slot="prefix" name="logout"></sl-icon>Log out</sl-button>
        ${u.admin ? "" : '<sl-button variant="text" class="home-del" id="del">Delete my account</sl-button>'}
      </div>
      ${u.admin ? "" : `<sl-dialog id="del-dlg" class="home-del-dlg" label="Delete your account?">
        <p>This deletes your account, your code and all your progress. It can't be undone.</p>
        <form id="del-f" class="home-form" novalidate>
          <sl-input name="password" type="password" label="Type your password to delete it" autocomplete="current-password" password-toggle required></sl-input>
          <sl-alert class="home-del-err" variant="danger"><sl-icon slot="icon" name="warn"></sl-icon><span></span></sl-alert>
        </form>
        <sl-button slot="footer" variant="default" data-keep>Keep my account</sl-button>
        <sl-button slot="footer" variant="danger" data-del-go>Delete my account</sl-button>
      </sl-dialog>`}
    </div>`, "My account");
    const say = (al, msg) => { if (msg != null) al.querySelector("span").textContent = msg; al.open = true; };
    const f = view.querySelector("#pw"), err = f.querySelector(".home-pw-err"), ok = f.querySelector(".home-pw-ok");
    const btn = f.querySelector('sl-button[type="submit"]');
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      err.open = false; ok.open = false;
      btn.loading = true; btn.disabled = true;
      try { await Auth.changePassword(val(f, "old"), val(f, "next")); f.querySelectorAll("sl-input").forEach((x) => { x.value = ""; }); say(ok); }
      catch (ex) { say(err, ex.message); }
      finally { btn.loading = false; btn.disabled = false; }
    });
    f.addEventListener("sl-input", () => { if (err.open) err.open = false; });
    const del = view.querySelector("#del"), dlg = view.querySelector("#del-dlg");
    if (!del || !dlg) return;
    const df = dlg.querySelector("#del-f"), derr = dlg.querySelector(".home-del-err"), go1 = dlg.querySelector("[data-del-go]");
    const pwIn = df.querySelector('[name="password"]');
    del.addEventListener("click", () => { pwIn.value = ""; derr.open = false; dlg.show(); });
    dlg.addEventListener("sl-initial-focus", (e) => { e.preventDefault(); pwIn.focus(); });
    dlg.querySelector("[data-keep]").addEventListener("click", () => dlg.hide());
    const doDelete = async () => {
      const pw = val(df, "password");
      if (!pw) { say(derr, "Type your password first. That's how we know it's really you."); pwIn.focus(); return; }
      go1.loading = true; go1.disabled = true;
      try { await Auth.remove(pw); dlg.hide(); go("#/login"); }
      catch (ex) { say(derr, ex.message); }
      finally { go1.loading = false; go1.disabled = false; }
    };
    go1.addEventListener("click", doDelete);
    df.addEventListener("submit", (e) => { e.preventDefault(); doDelete(); });
    df.addEventListener("sl-input", () => { if (derr.open) derr.open = false; });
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
    if (!e.detail.ok && Date.now() - warned > 20000) { warned = Date.now(); toast("Couldn't save. Check the Wi-Fi. We'll keep trying.", true, "warning"); }
  });
  window.addEventListener("hashchange", route);
  window.addEventListener("spk-auth", route);
  view.innerHTML = '<p class="muted loading">Loading...</p>';
  Auth.ready.then(route);
})();
