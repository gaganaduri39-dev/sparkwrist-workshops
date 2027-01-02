/* The learning site for the workshops: log in, Home, the 6 weeks, projects and the playground.
   Leader screens (run sheets, grading, the class list) are in js/hub.js.
   Hash routes: #/login  #/signup  #/week/3/quiz  #/play  #/certificate  #/account  #/hub/... */
(() => {
  const S = window.SPARK;
  const { esc, ph, icon, sparky, thisWeek, weekDate } = UI;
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
  /* A short message that goes away by itself: Basecoat's toaster (shadcn's Sonner look; the <ol id="toaster"> is in
     app.html, basecoatui.com/components/toast). XP and a new level are "success", a problem is "warning".
     Basecoat's toast takes its icon as an option and draws its own close X: both are swapped for our icon set. */
  const TOAST_ICON = { success: "circle-check", info: "info", warning: "triangle-alert" };
  function toast(text, big, variant) {
    const t = document.getElementById("toaster");
    if (!t || typeof t.toast !== "function") return;
    const category = variant === "warning" ? "warning" : big ? "success" : "info";
    const el = t.toast({ category, title: String(text), duration: big ? 5000 : 3000, icon: UI.lucide(TOAST_ICON[category]) });
    const x = el && el.querySelector('footer > .btn[aria-label="Close toast"] > svg');
    if (x) x.outerHTML = UI.lucide("x");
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
  // Tab titles read "Page | SparkWrist", the way most sites write theirs (Khan Academy, Stripe, UptimeRobot).
  const title = (t) => { document.title = `${t} | SparkWrist`; };

  /* The app shell (app.html). Port of shadcn/ui's Dashboard example (shadcn@2.1.0, MIT,
     app/(app)/examples/dashboard): the bordered top bar with main-nav.tsx on the left and user-nav.tsx on the right.
     main-nav: text links "text-sm font-medium transition-colors hover:text-primary", every link but the current one
     also "text-muted-foreground"; the current one has aria-current="page".
     user-nav: an avatar-only round ghost button (the theme's 44px icon circle around the h-8 w-8 avatar) opening a dropdown menu (w-56, aligned to the end) with the
     nickname and account type as its label, a separator, the account's pages, a separator and Log out.
     Built from Basecoat's dropdown-menu and avatar markup (basecoatui.com/components/dropdown-menu, "avatar" example);
     Basecoat's script opens it, moves with the arrow keys, closes on Escape or a click outside and puts focus back.
     Log out stays [data-out] (the document click handler below). Logged out, the bar is hidden: the log in and
     sign-up screens are the shadcn Authentication page, which has its own top-right link.
     Students: Home, My skills, Playground, Certificate. Leaders: Run sheets, Grade, Class, The weeks, Playground. */
  function menu(u) {
    const bar = document.querySelector(".app-bar");
    const nav = document.getElementById("app-nav");
    const box = document.getElementById("app-user");
    if (!nav) return;
    if (!u) {
      if (bar) bar.hidden = true;
      nav.innerHTML = "";
      if (box) box.innerHTML = "";
      return;
    }
    if (bar) bar.hidden = false;
    const h = location.hash || "#/";
    const leader = u.role === "leader";
    const links = leader
      ? [["#/hub", "Run sheets", /^#\/?$|^#\/hub\/?$|^#\/hub\/week|^#\/teach/], ["#/hub/grade", "Grade", /^#\/hub\/grade/], ["#/hub/class", "Class", /^#\/hub\/(class|kid|signups)/], ["#/path", "The weeks", /^#\/(path|week)/], ["#/play", "Playground", /^#\/play/]]
      : [["#/", "Home", /^#\/?$|^#\/(path|week)/], ["#/skills", "My skills", /^#\/skills/], ["#/play", "Playground", /^#\/play/], ["#/certificate", "Certificate", /^#\/certificate/]];
    nav.innerHTML = links.map(([href, label, re]) => re.test(h)
      ? `<a href="${href}" class="inline-flex min-h-10 shrink-0 items-center rounded-sm text-sm font-medium transition-colors hover:text-primary" aria-current="page">${label}</a>`
      : `<a href="${href}" class="inline-flex min-h-10 shrink-0 items-center rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-primary">${label}</a>`).join("");
    if (!box) return;
    const items = leader ? [["#/hub", "Run sheets"], ["#/account", "Account"]] : [["#/", "Home"], ["#/skills", "My skills"], ["#/account", "Account"]];
    box.innerHTML = `
      <div id="user-nav" class="dropdown-menu">
        <button type="button" id="user-nav-trigger" class="btn app-user-btn relative" data-variant="ghost" data-size="icon" aria-haspopup="menu" aria-controls="user-nav-menu" aria-expanded="false" aria-label="Account menu for ${esc(u.name)}">
          <span class="avatar size-8"><span aria-hidden="true">${esc(initials(u.name))}</span></span>
        </button>
        <div id="user-nav-popover" class="w-56" data-popover data-align="end" aria-hidden="true">
          <div role="menu" id="user-nav-menu" aria-labelledby="user-nav-trigger">
            <div class="px-2 py-1.5 text-sm font-normal">
              <div class="flex flex-col space-y-1">
                <p class="truncate text-sm font-medium leading-none">${esc(u.name)}</p>
                <p class="text-xs leading-none text-muted-foreground">${leader ? "Leader account" : "Student account"}</p>
              </div>
            </div>
            <hr role="separator">
            <div role="group">
              ${items.map(([href, label]) => `<a role="menuitem" href="${href}">${label}</a>`).join("")}
            </div>
            <hr role="separator">
            <div role="menuitem" class="nav-out" data-out>Log out</div>
          </div>
        </div>
      </div>`;
  }

  function render(html, t) {
    view.innerHTML = html;
    title(t);
    setTimeout(() => view.querySelectorAll("[data-w]").forEach((el) => { el.style.width = el.dataset.w + "%"; }), 30);
    window.scrollTo(0, 0);
    // sw.css components with a data- hook (tabs, copy buttons, [data-icon]) work on every screen.
    // Basecoat components (.dropdown-menu, .tabs, .select, .popover, dialog) need nothing here: its script watches
    // the page and starts each one when it appears.
    if (window.SW && window.SW.init) window.SW.init(view);
    if (window.SWBg) window.SWBg.init(view); // the animated background on the log in and sign up screens (js/bg.js)
    const h = view.querySelector("h1");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }

  /* ---------- Log in / sign up ----------
     Port of shadcn/ui's Authentication example (shadcn@2.1.0, MIT, app/(app)/examples/authentication):
     page.tsx: a two-column page (lg:grid-cols-2); on the left a dark panel ("bg-zinc-900", ours navy) with the
     brand at the top and a short text at the bottom; on the right the form column ("sm:w-[350px]", "space-y-6"),
     a centred heading ("text-2xl font-semibold tracking-tight") with one muted line, the form, and a muted footer
     line with underlined links; a ghost button at the top right switches between log in and sign up.
     user-auth-form.tsx: "grid gap-6" > form > "grid gap-2" of Label + Input and one full-width Button that shows
     a spinning loader-circle while it works. Fields are Basecoat .label / .input / .input-group / radio .input;
     helper and error lines use shadcn form.tsx's FormDescription (muted) and FormMessage (font-medium
     text-destructive) looks. Left out: the email field, the "Or continue with" divider and the GitHub button.
     Fields keep their names (name, password, grade, band, code) and ids (f-name ...); the same strings reach
     Auth.signIn and Auth.signUp. Errors sit under their field; anything else goes in a destructive alert. */
  // Native fields (and a radio group's checked value) come from form.elements; a Shoelace field still on another
  // screen (account()) is not in form.elements, so it is found by its name.
  const val = (f, name) => { const el = f.elements.namedItem(name) || f.querySelector(`[name="${name}"]`); return el ? String(el.value ?? "") : ""; };
  function authForm(f) {
    const general = f.querySelector(".auth-error");
    const generalText = general.querySelector(".auth-error-text");
    const errFor = (name) => f.querySelector(`#f-${name}-err`);
    const control = (name) => f.querySelector(`#f-${name}`);   // the input, or the radio group for the grade
    const labelOf = (name) => f.querySelector(`[data-label="${name}"]`);
    const focusable = (name) => { const c = control(name); return c && c.getAttribute("role") === "radiogroup" ? c.querySelector("input") : c; };
    const hideGeneral = () => { general.hidden = true; generalText.textContent = ""; };
    const showGeneral = (msg) => { generalText.textContent = msg; general.hidden = false; };
    const clearOne = (name) => {
      const c = control(name), err = errFor(name), l = labelOf(name);
      if (err) { err.hidden = true; err.textContent = ""; }
      if (c) c.removeAttribute("aria-invalid");
      if (l) l.classList.remove("text-destructive");
    };
    const show = (name, msg) => {
      const c = control(name), err = errFor(name), l = labelOf(name);
      if (!c || !err) { showGeneral(msg); return null; }
      err.textContent = msg; err.hidden = false;
      c.setAttribute("aria-invalid", "true");
      if (l) l.classList.add("text-destructive");
      return focusable(name);
    };
    const clear = () => { [...f.querySelectorAll(".auth-err[id]")].forEach((e) => clearOne(e.id.replace(/^f-|-err$/g, ""))); hideGeneral(); };
    // A server message goes under the field it is about; anything else goes above the button.
    const place = (msg) => {
      const m = String(msg || "");
      const name = /name or password/i.test(m) ? "" : /class code/i.test(m) ? "code" : /password/i.test(m) ? "password" : /grade/i.test(m) ? "grade"
        : /nickname|characters|letters|name is already|taken/i.test(m) ? "name" : "";
      const input = name ? show(name, m) : null;
      if (!input) showGeneral(m);
      (input || f.querySelector("button[type=submit]")).focus();
    };
    const onEdit = (e) => { const n = e.target && e.target.name; if (n) clearOne(n); if (!general.hidden) hideGeneral(); };
    ["input", "change"].forEach((t) => f.addEventListener(t, onEdit));
    // Password fields: the Show / Hide button inside the input group (Basecoat input-group, end-aligned ghost button).
    f.querySelectorAll("[data-show-pw]").forEach((b) => b.addEventListener("click", () => {
      const input = f.querySelector(`#${b.getAttribute("aria-controls")}`);
      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      b.textContent = showing ? "Show" : "Hide";
      b.setAttribute("aria-label", showing ? "Show password" : "Hide password");
      b.setAttribute("aria-pressed", String(!showing));
    }));
    return { show, clear, place };
  }
  // Pieces of the auth form (shadcn user-auth-form + form.tsx looks, Basecoat classes).
  const helpLine = (name, text) => `<p id="f-${name}-help" class="text-sm text-muted-foreground">${text}</p>`;
  const errLine = (name) => `<p id="f-${name}-err" class="auth-err text-sm font-medium text-destructive" hidden></p>`;
  const textField = ({ name, label, help = "", attrs = "" }) => `
            <div class="grid gap-2">
              <label class="label" for="f-${name}" data-label="${name}">${label}</label>
              <input class="input" id="f-${name}" name="${name}" type="text" ${attrs} aria-describedby="${help ? `f-${name}-help ` : ""}f-${name}-err">
              ${help ? helpLine(name, help) : ""}${errLine(name)}
            </div>`;
  const passwordField = ({ help, autocomplete }) => `
            <div class="grid gap-2">
              <label class="label" for="f-password" data-label="password">Password</label>
              <div class="input-group">
                <input id="f-password" name="password" type="password" autocomplete="${autocomplete}" required aria-describedby="f-password-help f-password-err">
                <button type="button" class="btn" data-variant="ghost" data-size="xs" data-align="end" data-show-pw aria-controls="f-password" aria-pressed="false" aria-label="Show password">Show</button>
              </div>
              ${helpLine("password", help)}${errLine("password")}
            </div>`;
  const generalError = `<div class="alert auth-error" data-variant="destructive" role="alert" hidden>${UI.lucide("circle-alert")}<h2 class="auth-error-text"></h2></div>`;
  // The page around the form: authentication/page.tsx.
  function authPage({ heading, sub, form, footer, switchHref, switchLabel }) {
    const about = String((S.home && S.home.about) || "").replace(/^[^.]*\.\s*/, "");
    return `
      <div class="auth relative mx-auto grid min-h-[800px] w-full max-w-[1400px] flex-col items-center justify-center px-8 lg:max-w-none lg:grid-cols-2 lg:px-0">
        <a href="${switchHref}" class="btn absolute right-4 top-4 md:right-8 md:top-8" data-variant="ghost">${switchLabel}</a>
        <div class="auth-side relative hidden h-full flex-col bg-muted p-10 text-white lg:flex">
          <div class="absolute inset-0 bg-brand-navy"></div>
          <div class="sw-bg sw-bg--auth" data-bg="auth" aria-hidden="true"></div>
          <div class="relative z-20 flex items-center text-lg font-medium">
            <a class="logo on-dark-logo text-white hover:text-white" href="index.html" aria-label="SparkWrist Workshops, workshop site">${UI.logo()}</a>
          </div>
          <div class="relative z-20 mt-auto">
            <div class="space-y-2">
              <p class="text-lg">${esc(about)}</p>
              <p class="text-sm">An FBLA Event Planning project at ${esc(S.school)}</p>
            </div>
          </div>
        </div>
        <div class="py-16 lg:p-8">
          <div class="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
            <div class="flex flex-col space-y-2 text-center">
              <h1 class="text-2xl font-semibold tracking-tight" id="auth-title">${heading}</h1>
              <p class="text-sm text-muted-foreground">${sub}</p>
            </div>
            <div class="grid gap-6">
              ${form}
            </div>
            <p class="px-8 text-center text-sm text-muted-foreground">${footer}</p>
          </div>
        </div>
      </div>`;
  }
  const footLink = (href, text) => `<a href="${href}" class="underline underline-offset-4 hover:text-primary">${text}</a>`;
  // Busy state for the one button: shadcn's spinning loader before the words, and the button is disabled.
  const busy = (btn, on, words) => { btn.disabled = on; btn.innerHTML = (on ? UI.lucide("loader-circle", "animate-spin") : "") + esc(words); };

  function login() {
    render(authPage({
      heading: "Log in to SparkWrist", sub: "Students and leaders both log in here.",
      switchHref: "#/signup", switchLabel: "Sign up",
      form: `
          <form id="f" novalidate aria-labelledby="auth-title">
            <div class="grid gap-4">
              ${textField({ name: "name", label: "Nickname", help: "Use a made-up nickname, not your real name.", attrs: 'autocomplete="username" maxlength="20" required autocapitalize="none" spellcheck="false"' })}
              ${passwordField({ help: "Forgot your password? Ask a leader. They can reset it for you.", autocomplete: "current-password" })}
              ${generalError}
              <button class="btn auth-submit w-full" type="submit">Log in</button>
            </div>
          </form>`,
      footer: `New here? ${footLink("#/signup", "Make your account")}`,
    }), "Log in");
    const f = view.querySelector("#f"), form = authForm(f);
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      form.clear();
      const missing = [];
      if (!val(f, "name").trim()) missing.push(form.show("name", "Type your nickname."));
      if (!val(f, "password")) missing.push(form.show("password", "Type your password."));
      if (missing.length) { missing[0].focus(); return; }
      const btn = f.querySelector("button[type=submit]");
      busy(btn, true, "Logging in…");
      try { await Auth.signIn(val(f, "name"), val(f, "password")); go("#/"); }
      catch (ex) { busy(btn, false, "Log in"); form.place(ex.message); }
    });
  }

  // Students only. Leader accounts are not made here: the site owner sets them up on the server (ADMIN_ACCOUNTS).
  function signup() {
    // Grade: Basecoat's choice-card radios (basecoatui.com/components/radio-group, "choice card": a label around a
    // horizontal field with the words and the radio), so the whole row is the tap target. Same name, values and ids.
    const grade = `
            <div class="grid gap-2">
              <span class="label" id="f-grade-label" data-label="grade">Grade</span>
              <div role="radiogroup" id="f-grade" class="grid gap-2" aria-labelledby="f-grade-label" aria-describedby="f-grade-err" aria-required="true">
                ${["6th grade", "7th grade", "8th grade"].map((g, i) => `<label for="f-grade-${i + 6}">
                  <span class="field" data-orientation="horizontal">
                    <span class="flex-1 text-sm font-medium" id="f-grade-${i + 6}-t">${g}</span>
                    <input type="radio" class="input" id="f-grade-${i + 6}" name="grade" value="${g}" required aria-labelledby="f-grade-${i + 6}-t">
                  </span>
                </label>`).join("")}
              </div>
              ${errLine("grade")}
            </div>`;
    const band = `
            <div class="grid gap-2">
              <label class="label" for="f-band" data-label="band">Wristband number <span class="font-normal text-muted-foreground">(optional)</span></label>
              <input class="input" id="f-band" name="band" type="text" maxlength="12" inputmode="numeric" autocomplete="off" aria-describedby="f-band-help">
              ${helpLine("band", "It's printed on your band.")}
            </div>`;
    render(authPage({
      heading: "Make your account",
      sub: "It takes a minute. You need the class code from the board.",
      switchHref: "#/login", switchLabel: "Log in",
      form: `
          <form id="f" novalidate aria-labelledby="auth-title">
            <div class="grid gap-4">
              ${textField({ name: "name", label: "Nickname", help: "Use a made-up nickname, not your real name. Like CodeFox or PixelTaco.", attrs: 'autocomplete="username" maxlength="20" required autocapitalize="none" spellcheck="false"' })}
              ${grade + band + textField({ name: "code", label: "Class code", help: "It's written on the board in the workshop room.", attrs: 'autocomplete="off" autocapitalize="characters" required spellcheck="false"' })}
              ${passwordField({ help: "At least 8 characters. Three random words stuck together work great. Don't reuse one from another site.", autocomplete: "new-password" })}
              ${generalError}
              <button class="btn auth-submit w-full" type="submit">Make my account</button>
            </div>
          </form>`,
      footer: `Already have an account? ${footLink("#/login", "Log in")}<br>Forgot your password? Ask a leader.`,
    }), "Sign up");
    const f = view.querySelector("#f"), form = authForm(f);
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      form.clear();
      const missing = [];
      if (!val(f, "name").trim()) missing.push(form.show("name", "Pick a nickname."));
      if (!val(f, "grade")) missing.push(form.show("grade", "Pick your grade."));
      if (!val(f, "code").trim()) missing.push(form.show("code", "Type the class code. It's on the board."));
      if (!val(f, "password")) missing.push(form.show("password", "Make up a password."));
      // The server's own rules and words (nickname: 3 to 20 letters, numbers, spaces, - or _; password: 8 or more),
      // checked here first so a typo is not sent and does not count against the sign-up limit.
      const nm = val(f, "name").trim(), pw = val(f, "password");
      if (nm && (nm.length < 3 || nm.length > 20)) missing.push(form.show("name", "Your nickname needs 3 to 20 letters or numbers."));
      else if (nm && !/^[A-Za-z0-9 _-]+$/.test(nm)) missing.push(form.show("name", "Use only letters, numbers, spaces, - or _."));
      if (pw && pw.length < 8) missing.push(form.show("password", "Make your password at least 8 characters. Three random words stuck together work great."));
      if (missing.length) { missing[0].focus(); return; }
      const btn = f.querySelector("button[type=submit]");
      busy(btn, true, "Making your account…");
      try {
        await Auth.signUp({ role: "kid", name: val(f, "name"), grade: val(f, "grade"), band: val(f, "band"), code: val(f, "code"), password: val(f, "password") });
        go("#/");
      } catch (ex) { busy(btn, false, "Make my account"); form.place(ex.message); }
    });
  }

  /* ---------- Kid dashboard ---------- */

  const doneCount = (u, n) => STEPS.filter(([k]) => stepDone(prog(u, n), k)).length;
  const pct = (u, n) => Math.round(doneCount(u, n) / STEPS.length * 100);
  const minutes = (W) => ((W.plan && W.plan.steps) || []).reduce((t, r) => t + (+r.min || 0), 0) || S.session.minutes;
  const nextTask = (u, n) => STEPS.find(([k]) => !stepDone(prog(u, n), k)) || STEPS[0];

  /* ---------- Student home and its side pages: ports of shadcn/ui's example apps ----------
     Source: shadcn/ui examples at shadcn@2.1.0 (MIT), design/research/github/raw/shadcn-examples/, rebuilt with
     Basecoat 1.3.0 markup (.card > header/section/footer, .tabs, .badge, .avatar, .progress, .alert, .btn,
     .table, dialog.dialog) and Tailwind classes copied from the JSX. Nothing here is a layout of our own:
     - Home (dashboard()): dashboard/page.tsx: the heading row, Tabs, then "grid gap-4 md:grid-cols-2 lg:grid-cols-7"
       of Cards (col-span-4 + col-span-3). The six weeks and the next-workshop rows are Basecoat Items
       (basecoatui.com/components/item: figure with one icon from our set, title, description, a chevron on the
       link rows). This week's goals are Basecoat field + Progress rows. The feedback is recent-sales.tsx rows
       (Avatar h-9 w-9 with the leader's initials, "ml-4 space-y-1" with a "text-sm font-medium leading-none" line
       and a muted line, "ml-auto font-medium" at the end). The Projects tab is a ui/table.tsx table.
     - The 6 weeks (path()): the same rows in one Card.
     - My skills (skillsCard()): cards/team-members.tsx (a Card whose rows are "flex items-center justify-between
       space-x-4" with a status at the end).
     - Certificate: a Card with header, content and footer.
     - Account: forms/layout.tsx + sidebar-nav.tsx + account/page.tsx + account-form.tsx; delete is a Dialog.
     Badges only for live status (Up next, Finished, Learned...).
     Icons: our own set (js/sw-icons.js). UI.lucide (and lx() below) takes the Lucide name the shadcn example uses
     and returns our icon (CHROME in js/ui.js). */

  const lx = (name, cls = "") => UI.lucide(name, cls);
  // shadcn new-york CardTitle: "font-semibold leading-none tracking-tight" (Basecoat's header sets the size).
  const CARD_T = "font-semibold leading-none tracking-tight";
  // A back link above a page heading (the shell's .app-crumb).
  const crumb = (href, words, extra = "") => `<a class="app-crumb${extra}" href="${href}">${UI.lucide("arrow-left")} ${words}</a>`;
  // Basecoat progress with shadcn new-york's Progress track (ui/progress.tsx: "h-2 rounded-full bg-primary/20").
  // The words always sit next to it, so it is hidden from screen readers.
  const bar = (value) => `<div class="progress h-2 bg-primary/20" aria-hidden="true"><span data-w="${Math.max(0, Math.min(100, Math.round(value)))}"></span></div>`;

  // A project's status in words, for a week row: "Project graded 3 of 4."
  function projWord(u, n) {
    const st = subState(u, n), sub = (u.subs || {})[n];
    return st.k === "graded" ? `Project graded ${sub.score} of ${sub.max}.`
      : st.k === "fix" ? "Project sent back to fix."
      : st.k === "wait" ? "Project turned in."
      : "Project not turned in.";
  }
  /* The six weeks: Basecoat's Item component (basecoatui.com/components/item, shadcn/ui's Item), the docs' link
     item: an "item-group" of <a class="item" data-size="sm"> rows, each a <figure> with one icon, a <section>
     with the title (h3) and a description (p), and at the end a chevron. The icon is the week's own icon from
     our set (js/sw-icons.js, content.js weeks[].icon), plain, with no disc behind it. Students also get a Badge
     for live status only (Up next, In progress, Finished); the week that is up next is the "muted" item
     variant. Leaders see the title and "what you learn" only. detail = true adds "what you learn" (#/path). */
  function map(u, detail) {
    const kid = u.role === "kid";
    const next = kid ? S.weeks.find((w) => !punched(u, w.n)) : null;
    return `<nav class="item-group" aria-label="The weeks">${S.weeks.map((w) => {
      const done = kid && punched(u, w.n), here = !!(next && next.n === w.n), c = kid ? doneCount(u, w.n) : 0;
      const started = done || c || (u.subs || {})[w.n] || Object.keys(prog(u, w.n)).length > 0;
      // Leaders get no status line: the page's first sentence already says every week has five tasks, and the
      // week's "what you learn" sentence is the description.
      const line = !kid ? ""
        : started ? `${c} of ${STEPS.length} tasks done. ${projWord(u, w.n)}` : "Not started yet.";
      const badge = !kid ? ""
        : done ? '<span class="badge" data-variant="secondary">Finished</span>'
        : here ? '<span class="badge">Up next</span>'
        : c ? '<span class="badge" data-variant="outline">In progress</span>' : "";
      return `<a href="#/week/${w.n}" class="item"${here ? ' data-variant="muted" aria-current="step"' : ""} data-size="sm">
          <figure>${icon(w.icon, 20, "size-5")}</figure>
          <section>
            <h3>Week ${w.n}: ${esc(w.title)}</h3>
            ${line ? `<p class="line-clamp-none">${line}</p>` : ""}
            ${detail ? `<p class="line-clamp-none">${esc(w.learn)}</p>` : ""}
          </section>
          <div class="flex items-center gap-2">${badge}${UI.lucide("chevron-right", "size-4")}</div>
        </a>`;
    }).join("")}</nav>`;
  }

  /* The exact next task inside a week, in words: "Step 3 of 9", "Challenge 2 of 3"... */
  function taskDetail(u, W, k) {
    const p = prog(u, W.n);
    if (k === "lesson") { const M = W.walkthrough.length; return p.wstep ? `Step ${Math.min(M, p.wstep + 1)} of ${M}. You stopped here last time.` : `${M} short steps with your leader.`; }
    if (k === "activity") {
      const at = labAt(p, W.n);
      if (W.activity.plan && at.talk) return `Plan your talk, then solve ${at.need.problems} problems.`;
      if (at.mail) return `Sort the practice inbox, then solve ${at.need.problems} problems.`;
      return at.solved < at.need.problems ? `Practice problems. ${at.solved ? `${at.solved} solved, ${at.need.problems - at.solved} to go` : `Solve ${at.need.problems} of ${at.all}`}.` : at.need.case && labOf(W.n).case ? `The case: ${labOf(W.n).case.title}.` : W.activity.title + ".";
    }
    if (k === "drill") return `Get ${window.Drills ? Drills.GOAL : 8} answers right. Misses come back later.`;
    if (k === "quiz") return `${W.quiz.length} questions. Get 2 right to pass.`;
    const sub = (u.subs || {})[W.n];
    return sub && sub.status === "returned" ? `${W.task.title}. Your leader sent it back: read the note, fix it and turn it in again.` : `Build ${W.task.title} and turn it in.`;
  }

  /* Student home: port of the shadcn Dashboard example (dashboard/page.tsx). The heading row (h1 + one line, and the
     level as one muted line where the example has its buttons), Tabs (Overview, Projects), then the Overview's
     "grid gap-4 lg:grid-cols-7": on the left (col-span-4) the Continue Card (title, description, Progress, the one
     Button) and the 6 weeks Card; on the right (col-span-3) this week's goals, the next workshop and the leader's
     feedback in the "Recent Sales" Card. */
  const an = (w) => (/^[aeiou]/i.test(w) ? "an " : "a ") + w;
  const isoOf = (t) => { try { return new Date(t).toISOString(); } catch { return ""; } };
  // "13 hours ago", "yesterday": the browser's Intl.RelativeTimeFormat.
  function ago(t) {
    const d = new Date(t);
    if (isNaN(d)) return "";
    const s = (d.getTime() - Date.now()) / 1000;
    let rtf;
    try { rtf = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" }); } catch { return d.toLocaleDateString(); }
    for (const [unit, n] of [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]]) {
      if (Math.abs(s) >= n) return rtf.format(Math.round(s / n), unit);
    }
    return "just now";
  }
  function dashboard(u) {
    const pun = punches(u), n = pun.filter(Boolean).length;
    const tw = thisWeek();
    const next = S.weeks.find((w) => !pun[w.n - 1]);
    // Skills that are new since the kid last saw this page get an alert; finished weeks and skills are remembered.
    const seenS = u.seenStamps || [];
    const newStamps = Object.keys(S.skills).filter((k) => skill(u, k).status === "mastered" && !seenS.includes(k));
    Auth.update((x) => { x.seenPunches = pun; x.seenStamps = seenS.concat(newStamps); });
    const tasks = S.weeks.reduce((t, w) => t + doneCount(u, w.n), 0);
    const L = level(u);
    const nt = next ? nextTask(u, next.n) : null;
    const started = n || tasks || (next && Object.keys(prog(u, next.n)).length > 0);
    const W = next || S.weeks[S.weeks.length - 1];
    const dc = doneCount(u, W.n);

    // Continue: the one main action on the page (a Card with title, description, Progress and a Button).
    const cont = next ? `
      <div class="card" id="home-continue">
        <header>
          <h2 class="${CARD_T}">Week ${next.n}: ${esc(next.title)}</h2>
          <p>Next task: ${esc(tabName(next, nt[0]))}. ${esc(taskDetail(u, next, nt[0]))}</p>
        </header>
        <section class="grid gap-2">
          ${bar(pct(u, next.n))}
          <p class="text-sm text-muted-foreground">${dc} of ${STEPS.length} tasks done this week.</p>
        </section>
        <footer>
          <a class="btn w-full sm:w-auto" data-size="lg" href="#/week/${next.n}/${nt[0]}">${started ? "Continue" : "Start"}<span class="sr-only"> Week ${next.n}: ${esc(tabName(next, nt[0]))}</span>${UI.lucide("arrow-right")}</a>
        </footer>
      </div>` : `
      <div class="card" id="home-continue">
        <header>
          <h2 class="${CARD_T}">You finished every week</h2>
          <p>Your certificate is ready to print. Bring it to Showcase Day.</p>
        </header>
        <section class="grid gap-2">
          ${bar(100)}
          <p class="text-sm text-muted-foreground">6 of 6 finished.</p>
        </section>
        <footer>
          <a class="btn w-full sm:w-auto" data-size="lg" href="#/certificate">Open my certificate${UI.lucide("arrow-right")}</a>
        </footer>
      </div>`;

    const weeks = `
      <div class="card">
        <header>
          <h2 class="${CARD_T}">Your weeks</h2>
          <p>${n} of 6 finished. A week is finished when its code lab, drill and quiz are done.</p>
        </header>
        <section>${map(u, false)}</section>
        <footer>
          <a class="btn -ml-3" data-variant="link" href="#/path">See what each week teaches${UI.lucide("chevron-right")}</a>
        </footer>
      </div>`;

    // This week's goals: one Basecoat field + Progress per goal, the label at the start and the value at the end
    // (the "Upload progress" example on basecoatui.com/components/progress). The label is a link to the place.
    const wkSkills = W.skills.filter((k) => S.skills[k]);
    const sk = wkSkills.filter((k) => skill(u, k).status === "mastered").length;
    const subW = (u.subs || {})[W.n];
    const goal = (text, have, of, href) => {
      const met = have >= of;
      return `<div class="field w-full gap-2">
          <div class="flex items-center gap-3 text-sm font-medium leading-none">
            <a class="py-4 underline-offset-4 hover:text-primary hover:underline" href="${href}">${text}</a>
            <output class="ms-auto inline-flex shrink-0 items-center gap-1 tabular-nums${met ? " text-success" : " font-normal text-muted-foreground"}">${met ? UI.lucide("circle-check", "size-4") : ""}${have} of ${of}${met ? '<span class="sr-only">, done</span>' : ""}</output>
          </div>
          ${bar((Math.min(have, of) / of) * 100)}
        </div>`;
    };
    const goals = `
      <div class="card">
        <header>
          <h2 class="${CARD_T}">This week's goals</h2>
          <p>Week ${W.n}: ${esc(W.title)}</p>
        </header>
        <section class="grid gap-5">
          ${goal(`Finish the ${STEPS.length} tasks`, dc, STEPS.length, `#/week/${W.n}`)}
          ${wkSkills.length ? goal(`Learn this week's ${wkSkills.length === 1 ? "skill" : `${wkSkills.length} skills`}`, sk, wkSkills.length, "#/skills") : ""}
          ${goal("Turn in the project", subW ? 1 : 0, 1, `#/week/${W.n}/takehome`)}
        </section>
      </div>`;

    /* Canned goods: the student logs how many they handed in, from 0 to the limit (3). The choices are Basecoat's
       choice-card radios (the same component as the grade picker on sign up), so a bigger number cannot even be
       picked, and the server refuses one anyway (POST /api/me/cans). Under it, everyone's total against the goal:
       Basecoat Progress, as in "This week's goals". Above it, the student's own 3 cans with real weight (js/cans.js,
       the same pile as the home page's): dark until they are logged, then they fall in in colour. */
    const CAN_MAX = Number(S.foodItems) || 3, CAN_GOAL = (S.food && S.food.goal) || 0;
    const myCans = Math.max(0, Math.min(CAN_MAX, Math.floor(u.cans || 0)));
    const cansCard = `
      <div class="card" id="home-cans">
        <header>
          <h2 class="${CARD_T}">Canned goods</h2>
          <p>Bring ${CAN_MAX} canned goods to get a wristband. Every can goes to ${esc(S.foodBank)}. After you hand yours in, log them here.</p>
        </header>
        <section class="grid gap-5">
          <div class="home-cans-pile" id="cans-pile" aria-hidden="true"></div>
          <form id="cans-form" class="grid gap-3" novalidate>
            <span class="label" id="cans-label">How many have you handed in?</span>
            <div role="radiogroup" class="home-cans-row" aria-labelledby="cans-label">
              ${Array.from({ length: CAN_MAX + 1 }, (_, n) => `<label for="cans-${n}">
                <span class="field" data-orientation="horizontal">
                  <span class="flex-1 text-sm font-medium" id="cans-${n}-t">${n}</span>
                  <input type="radio" class="input" id="cans-${n}" name="cans" value="${n}"${n === myCans ? " checked" : ""} aria-labelledby="cans-${n}-t">
                </span>
              </label>`).join("")}
            </div>
            <div class="flex flex-wrap items-center gap-3">
              <button class="btn" type="submit" id="cans-save">Log my cans</button>
              <p class="text-sm text-muted-foreground" id="cans-status" role="status">${myCans ? `You logged ${myCans} of ${CAN_MAX}.` : "Nothing logged yet."}</p>
            </div>
          </form>
          <div class="field w-full gap-2" id="cans-class"${CAN_GOAL ? "" : " hidden"}>
            <div class="flex items-center gap-3 text-sm font-medium leading-none">
              <span>Everyone together</span>
              <output class="ms-auto tabular-nums font-normal text-muted-foreground" id="cans-total">Counting…</output>
            </div>
            <div class="progress h-2 bg-primary/20" role="progressbar" aria-label="Canned goods from everyone, toward the goal" aria-valuemin="0" aria-valuemax="${CAN_GOAL}" aria-valuenow="0" id="cans-bar"><span data-w="0"></span></div>
          </div>
        </section>
      </div>`;

    // The next workshop: Basecoat Items again (figure icon, title, description), not clickable, so <article>.
    const [room, ...placeRest] = String(S.session.where || "").split(/,\s*/);
    const whenRow = (ic, top, sub) => `<article class="item px-0" data-size="sm">
          <figure>${lx(ic, "size-5")}</figure>
          <section>
            <h3>${top}</h3>
            <p class="line-clamp-none">${sub}</p>
          </section>
        </article>`;
    const startsOn = !tw.started && UI.weekDate(0) ? `Week 1 starts ${esc(UI.weekDate(0))}.` : "";
    const workshop = `
      <div class="card">
        <header>
          <h2 class="${CARD_T}">Next workshop</h2>
          <p>${tw.started && !tw.over ? `This week's workshop is Week ${tw.index + 1}.` : startsOn || "In person, after school."}</p>
        </header>
        <section class="item-group">
          ${whenRow("calendar", "Monday and Tuesday", "Every week")}
          ${whenRow("clock", "3:10 to 4:05 PM", "Right after middle school lets out")}
          ${whenRow("map-pin", esc(room), esc(placeRest.join(", ")) || "Where we meet")}
        </section>
      </div>`;

    // Feedback from a leader, newest first: recent-sales.tsx rows (the leader's initials, the project, the score).
    const subs = Object.keys(u.subs || {}).map((k) => [+k, u.subs[k]]);
    const graded = subs.filter(([, s]) => s.status === "graded" || s.status === "returned").sort((a, b) => new Date(b[1].gradedAt || b[1].at || 0) - new Date(a[1].gradedAt || a[1].at || 0)).slice(0, 3);
    const waiting = subs.filter(([, s]) => s.status === "submitted").map(([k]) => k).sort((a, b) => a - b);
    const wkOf = (k) => S.weeks.find((w) => w.n === k);
    const wait = waiting.length ? `${waiting.length === 1 ? `Your Week ${waiting[0]} project is` : `Your Week ${waiting.join(" and ")} projects are`} turned in. A leader will grade ${waiting.length === 1 ? "it" : "them"} soon.` : "";
    const feedDesc = graded.length ? `${graded.length === 1 ? "1 note" : `${graded.length} notes`} from your leaders.${wait ? " " + wait : ""}`
      : wait || "When a leader grades a project you turned in, their note shows up here.";
    const feedRows = graded.map(([k, s]) => {
      const when = s.gradedAt && isoOf(s.gradedAt) ? ago(s.gradedAt) : "";
      const back = s.status === "returned";
      return `<div class="flex items-start">
          <span class="avatar size-9"><span aria-hidden="true">${esc(initials(s.by || "Leader"))}</span></span>
          <div class="ml-4 min-w-0 flex-1 space-y-1">
            <h3 class="text-sm font-medium leading-snug">Week ${k}: ${esc(wkOf(k).task.title)}</h3>
            <p class="text-sm text-muted-foreground">${back ? "Sent back" : "Graded"} by ${s.by ? esc(s.by) : "your leader"}${when ? ` ${esc(when)}` : ""}.</p>
            ${s.comment ? `<p class="text-sm">${esc(s.comment)}</p>` : ""}
            <a class="inline-flex min-h-8 items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline" href="#/week/${k}/takehome">${back ? "Fix your" : "Open your"} Week ${k} project${UI.lucide("chevron-right", "size-4")}</a>
          </div>
          <div class="ml-auto shrink-0 pl-4">${back ? '<span class="badge" data-variant="outline">Sent back</span>' : `<span class="font-medium">${esc(String(s.score))} of ${esc(String(s.max))}</span>`}</div>
        </div>`;
    }).join("");
    const feedback = `
      <div class="card">
        <header>
          <h2 class="${CARD_T}">Feedback from your leader</h2>
          <p>${feedDesc}</p>
        </header>
        ${graded.length ? `<section class="space-y-8">${feedRows}</section>` : ""}
      </div>`;

    // Projects tab: every week's project in a table (ui/table.tsx), status as a Badge.
    const projects = `
      <div class="card">
        <header>
          <h2 class="${CARD_T}">Your projects</h2>
          <p>Each week ends with a project you build and turn in. A leader grades it and writes you a note.</p>
        </header>
        <section>
          <div class="table-container">
            <table class="table">
              <thead><tr><th>Week</th><th>Project</th><th class="text-end">Status</th></tr></thead>
              <tbody>${S.weeks.map((w) => {
                const st = subState(u, w.n), s = (u.subs || {})[w.n];
                const badge = st.k === "graded" ? `<span class="badge" data-variant="secondary">Graded ${esc(String(s.score))} of ${esc(String(s.max))}</span>`
                  : st.k === "fix" ? '<span class="badge" data-variant="outline">Sent back to fix</span>'
                  : st.k === "wait" ? '<span class="badge" data-variant="outline">Turned in</span>'
                  : '<span class="text-muted-foreground">Not turned in</span>';
                return `<tr><td class="whitespace-nowrap">Week ${w.n}</td><td><a class="font-medium underline-offset-4 hover:text-primary hover:underline" href="#/week/${w.n}/takehome">${esc(w.task.title)}</a></td><td class="text-end">${badge}</td></tr>`;
              }).join("")}</tbody>
            </table>
          </div>
        </section>
      </div>`;

    const fresh1 = newStamps.length ? `<div class="alert" role="status">${UI.lucide("star")}
        <h2>New skill learned: ${newStamps.map((k) => esc(S.skills[k].name)).join(", ")}.</h2>
        <section><p>It's on <a href="#/skills">your skills card</a> now.</p></section>
      </div>` : "";

    const where = !next ? "You finished every week. Nice work." : !started ? `Start with Week 1: ${esc(S.weeks[0].title)}. Your leader will walk you through it.` : `You're on Week ${next.n} of 6: ${esc(next.title)}.`;
    const xp = `You're ${an(`Level ${L.n} ${esc(L.name)}`)} with ${L.xp} XP. ${L.next ? `${L.next - L.xp} more XP makes you ${an(esc(L.nextName))}.` : "That's the top level."}`;
    const nProj = subs.length;
    render(`
      <div class="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div class="space-y-1">
          <h1 class="page-title">${started ? "Welcome back" : "Welcome"}, ${esc(u.name)}</h1>
          <p class="page-sub">${where}</p>
        </div>
        <p class="text-sm text-muted-foreground">${xp}</p>
      </div>
      ${fresh1}
      <div class="tabs space-y-2" id="home-tabs">
        <nav role="tablist" aria-orientation="horizontal" aria-label="Home">
          <button type="button" role="tab" id="home-tabs-tab-1" aria-controls="home-tabs-panel-1" aria-selected="true" tabindex="0" class="text-muted-foreground aria-selected:text-foreground">Overview</button>
          <button type="button" role="tab" id="home-tabs-tab-2" aria-controls="home-tabs-panel-2" aria-selected="false" tabindex="-1" class="text-muted-foreground aria-selected:text-foreground">Projects${nProj ? ` <span class="badge" data-variant="secondary">${nProj}<span class="sr-only"> turned in</span></span>` : ""}</button>
        </nav>
        <div role="tabpanel" id="home-tabs-panel-1" aria-labelledby="home-tabs-tab-1" tabindex="-1">
          <div class="grid gap-4 lg:grid-cols-7">
            <div class="grid content-start gap-4 lg:col-span-4">${cont}${weeks}</div>
            <div class="grid content-start gap-4 lg:col-span-3">${goals}${cansCard}${workshop}${feedback}</div>
          </div>
        </div>
        <div role="tabpanel" id="home-tabs-panel-2" aria-labelledby="home-tabs-tab-2" tabindex="-1" hidden>
          <div class="max-w-3xl">${projects}</div>
        </div>
      </div>`, "Home");
    // Canned goods: show everyone's total, and save this student's number when they press the button.
    const cansForm = view.querySelector("#cans-form");
    if (cansForm) {
      const showTotal = (t) => {
        const out = view.querySelector("#cans-total"), barEl = view.querySelector("#cans-bar");
        if (!out || !barEl || !CAN_GOAL || !t) return;
        const total = Math.max(0, Math.floor(t.total || 0)), pc = Math.min(100, Math.round((total / CAN_GOAL) * 100));
        out.textContent = `${total} of ${CAN_GOAL} canned goods`;
        barEl.setAttribute("aria-valuenow", String(Math.min(total, CAN_GOAL)));
        barEl.firstElementChild.style.width = pc + "%";
      };
      Auth.api("GET", "/api/cans").then(showTotal, () => { const out = view.querySelector("#cans-total"); if (out) out.textContent = ""; });
      // Their own cans: they drop in the first time the card is seen, and again when more are logged.
      const pileEl = view.querySelector("#cans-pile");
      const pile = window.SWCans ? window.SWCans.mount(pileEl, { floor: pileEl, goal: CAN_MAX, calm: window.matchMedia("(prefers-reduced-motion: reduce)").matches }) : null;
      if (!pile) pileEl.hidden = true;
      else if ("IntersectionObserver" in window) { const io = new IntersectionObserver((list) => { if (list.some((en) => en.isIntersecting)) { io.disconnect(); pile.start(Math.max(0, Math.min(CAN_MAX, Math.floor((Auth.current() || u).cans || 0)))); } }, { threshold: 0.4 }); io.observe(pileEl); }
      else pile.start(myCans);
      cansForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const picked = cansForm.querySelector("input[name=cans]:checked"), btn = cansForm.querySelector("#cans-save"), status = view.querySelector("#cans-status");
        if (!picked) return;
        const n = Number(picked.value);
        btn.disabled = true;
        try {
          const r = await Auth.api("POST", "/api/me/cans", { cans: n });
          Auth.update((x) => { x.cans = r.cans; });
          if (pile) pile.set(r.cans);
          status.textContent = r.cans ? `You logged ${r.cans} of ${CAN_MAX}.` : "Nothing logged yet.";
          showTotal(r);
          toast(r.cans ? `Logged: ${r.cans} canned ${r.cans === 1 ? "good" : "goods"}. Thank you.` : "Set back to 0.");
        } catch (ex) { status.textContent = ex.message || "That didn't save. Try again."; }
        btn.disabled = false;
      });
    }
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

  /* The 6 weeks: the dashboard's heading row and one Card of week rows, each with what it teaches. */
  function path(u) {
    const leader = u.role === "leader";
    const done = leader ? 0 : punches(u).filter(Boolean).length;
    render(`
      <div class="app-head">
        ${crumb(leader ? "#/hub" : "#/", leader ? "Run sheets" : "Home")}
        <h1 class="page-title">The weeks</h1>
        <p class="page-sub">Each week has five tasks: step by step, a code lab, a drill, a quiz and a project.</p>
      </div>
      <div class="card max-w-3xl">
        <header>
          <h2 class="${CARD_T}">${leader ? "What students see" : "Your weeks"}</h2>
          <p>${leader ? "Open a week to preview its five tasks." : `${done} of 6 finished.`}</p>
        </header>
        <section>${map(u, true)}</section>
      </div>`, "The weeks");
  }

  /* ---------- A week ----------
     Port of shadcn/ui's Forms example (shadcn@2.1.0, MIT, app/(app)/examples/forms, layout.tsx + sidebar-nav.tsx):
     the page heading (h2 "text-2xl font-bold tracking-tight" over a muted line), a Separator, then from lg two
     columns, "flex flex-col space-y-8 lg:flex-row lg:space-x-12": the week's five tasks as the SidebarNav in an
     "lg:w-1/5" aside (ghost-button links, "justify-start", the current one "bg-muted hover:bg-muted", the others
     "hover:bg-transparent hover:underline") and the open task in a "flex-1 lg:max-w-2xl" column that starts like a
     forms sub-page (h3 "text-lg font-medium", a "text-sm text-muted-foreground" line, a Separator).
     Each task link starts with the status icon of the Tasks example (tasks/data/data.tsx: Circle = to do,
     Stopwatch = in progress, CheckCircled = done), as Lucide circle, timer and circle-check.
     The week's progress sits at the right end of the heading row, where the Tasks page (tasks/page.tsx) puts its
     controls: Basecoat's field + Progress ("Upload progress" example), the progress said in words.
     Skills this week is the Cards example's team-members.tsx: a Card of rows with the status at the end (a Badge).
     Breadcrumb, Card, Alert, Badge, Progress, Accordion, Button, Radio and Textarea are Basecoat 1.3.0 markup.
     Each task keeps its own address (#/week/3/quiz): the task links are plain links. */
  const labOf = (n) => (window.SPARK_LABS || {})[n] || { problems: [] };
  // How far the code lab is: problems solved and case questions right (the places are explained in js/practice.js).
  function labAt(p, n) {
    const L = labOf(n), ok = (p.actData || {}).ok || [], need = Object.assign({ problems: Math.min(4, L.problems.length), case: L.case ? 3 : 0 }, L.need);
    return { all: L.problems.length, solved: L.problems.filter((x) => ok[x.slot]).length, cased: L.case ? L.case.questions.filter((_, q) => ok[30 + q]).length : 0, need, talk: !(p.actData && p.actData.what), mail: !!(S.weeks.find((w) => w.n === n) || { activity: {} }).activity.pre && !(p.actData && p.actData.game) };
  }
  // What a task says under its title: real progress only, in sentences (never facts joined by dots).
  function taskInfo(u, W, n, k) {
    const p = prog(u, n), dn = stepDone(p, k);
    if (k === "lesson") {
      const M = W.walkthrough.length, at = p.wstep || 0;
      return { started: !dn && at > 0, sub: dn ? `Done. All ${M} steps read.` : at > 0 ? `Started. You are on step ${at + 1} of ${M}.` : `${M} short steps.` };
    }
    if (k === "activity") {
      const at = labAt(p, n), started = !dn && !!p.actData;
      const what = `${at.all} problems${labOf(n).case ? " and a case" : ""}.`;
      if (W.activity.plan && at.talk && !dn) return { started, sub: `Plan your talk, then solve ${at.need.problems} of the ${at.all} problems. The case is extra.` };
      if (at.mail && !dn) return { started, sub: `Sort the practice inbox. Then solve ${at.need.problems} of the ${at.all} problems${at.need.case ? " and do the case" : ""}.` };
      return { started, sub: dn ? (at.solved ? `Done. You solved ${at.solved} of ${what}` : "Done. These problems are new if you want more.") : at.solved ? `Started. You solved ${at.solved} so far. ${at.need.problems} finishes this part${at.need.case ? ", then there's a case" : ""}.` : `${what} Solve ${at.need.problems}${at.need.case ? ", then do the case" : ""}.` };
    }
    if (k === "drill") return { started: false, sub: dn ? `Done. You got ${Drills.GOAL} right.` : `Get ${Drills.GOAL} answers right to finish.` };
    if (k === "quiz") {
      const q = p.quiz || 0, N = W.quiz.length;
      return { started: !dn && q > 0, sub: dn ? `Passed with ${q} of ${N} right.` : q > 0 ? `${q} of ${N} right last time. You need 2 to pass.` : `${N} questions. Get 2 right to pass.` };
    }
    const sub = u.role === "kid" ? subState(u, n) : null;
    return { started: !dn && !!p.task, sub: sub ? `${sub.label}.` : W.task.title };
  }
  // Skills this week: team-members.tsx rows (name and line on the left, the status as a Badge on the right).
  function wkSkills(u, W) {
    const kid = u.role === "kid";
    return W.skills.map((k) => {
      const d = S.skills[k], s = skill(u, k), right = [...s.h.slice(-4)].filter((c) => c === "1").length;
      const st = !kid ? "" : s.status === "mastered" ? '<span class="badge shrink-0">Learned</span>'
        : s.status === "practicing" ? '<span class="badge shrink-0" data-variant="secondary">Practicing</span>'
        : '<span class="badge shrink-0" data-variant="outline">Not started</span>';
      const how = kid && s.status === "practicing" ? `<p class="text-sm text-muted-foreground">${right ? `${right} of your last ${Math.min(4, s.h.length)} drill answers were right.` : "Keep going in the drill. Every try counts."}</p>` : "";
      return `<li class="flex items-center justify-between gap-4">
        <div class="min-w-0 space-y-1"><p class="text-sm font-medium leading-none">${esc(d.name)}</p><p class="text-sm text-muted-foreground">${esc(d.can)}</p>${how}</div>${st}</li>`;
    }).join("");
  }
  // A task's status icon (the Tasks example's statuses) and the same state in words for screen readers.
  const statusIcon = (dn, started) => dn ? UI.lucide("circle-check", "text-success") : started ? UI.lucide("timer", "text-muted-foreground") : UI.lucide("circle", "text-muted-foreground");
  const statusWord = (dn, started) => (dn ? "done" : started ? "started" : "not started");
  // One SidebarNav link: a ghost button, the current task "bg-muted".
  function taskLink(u, W, n, k, i, step) {
    const p = prog(u, n), dn = stepDone(p, k), info = taskInfo(u, W, n, k), cur = k === step, kid = u.role !== "leader";
    return `<a href="#/week/${n}/${k}" data-k="${k}" class="btn justify-start ${cur ? "bg-muted hover:bg-muted" : "hover:bg-transparent hover:underline"}" data-variant="ghost"${cur ? ' aria-current="page"' : ""}>${kid ? statusIcon(dn, info.started) : ""}<span>${i + 1}. ${esc(tabName(W, k))}</span>${kid ? `<span class="sr-only">, ${statusWord(dn, info.started)}</span>` : ""}</a>`;
  }
  // The Next button turns from outline to filled (Basecoat's default button) when this task is done.
  // If the task already shows its own filled link to the same place (the code lab's "Next: Drill" after the last
  // challenge), this one stays outline so the screen keeps one main button.
  const nextOn = () => {
    const nx = view.querySelector("[data-next]");
    if (!nx) return;
    const twin = [...view.querySelectorAll("a.btn:not([data-variant])")].some((a) => a !== nx && a.getAttribute("href") === nx.getAttribute("href"));
    if (twin) nx.setAttribute("data-variant", "outline"); else nx.removeAttribute("data-variant");
  };
  // The week's progress in words: "2 of 5 tasks done. Next: Quiz."
  function weekWords(u, W, n) {
    const p = prog(u, n), dc = doneCount(u, n), N = STEPS.length;
    const nx = STEPS.find(([k]) => !stepDone(p, k));
    return dc === N ? `All ${N} tasks done. Week ${n} is finished.`
      : `${dc} of ${N} tasks done.${punched(u, n) ? " This week counts as finished." : ""} Next: ${tabName(W, nx[0])}.`;
  }
  // Set a Basecoat Progress to a value (CSSOM only: the CSP allows no style attributes in markup).
  const setBar = (el, v) => { if (!el) return; el.setAttribute("aria-valuenow", String(v)); const s = el.querySelector("span"); if (s) s.style.width = v + "%"; };
  /* After a save on the week page: bring the task links (status icon), the open task's line, the progress words
     and bar, and the skills list up to date, so a finished task shows as done at once without reloading the page. */
  function refreshWeek(n) {
    const u = Auth.current();
    if (!u || u.role === "leader") return;
    const W = S.weeks.find((w) => w.n === n);
    view.querySelectorAll(".wk-nav a[data-k]").forEach((a) => {
      const k = a.dataset.k, i = STEPS.findIndex(([x]) => x === k);
      a.outerHTML = taskLink(u, W, n, k, i, a.hasAttribute("aria-current") ? k : "");
    });
    const cur = view.querySelector(".wk-nav a[aria-current]"), sub = view.querySelector("#wk-task-sub");
    if (cur && sub) sub.textContent = taskInfo(u, W, n, cur.dataset.k).sub;
    const words = weekWords(u, W, n);
    const w = view.querySelector("#wk-progress-words");
    if (w) w.textContent = words;
    setBar(view.querySelector(".wk-progress-bar"), pct(u, n));
    const sk = view.querySelector(".week-skills");
    if (sk) sk.innerHTML = wkSkills(u, W);
  }
  function week(u, n, step, sub) {
    const W = S.weeks.find((w) => w.n === n);
    if (!W) return go("#/");
    const asked = STEPS.some(([k]) => k === step);
    const p = prog(u, n), leader = u.role === "leader";
    // No task in the address (#/week/3): open the first task that isn't done yet.
    if (!asked) step = (STEPS.find(([k]) => !stepDone(p, k)) || STEPS[0])[0];
    const idx = STEPS.findIndex(([k]) => k === step);
    const nextStep = STEPS[idx + 1];
    const right = UI.lucide("arrow-right"), left = UI.lucide("arrow-left");
    // The end of every task but the lesson: a ghost link back to the task before, and one "Next" (outline until
    // this task is done), laid out like the report-an-issue card's footer ("justify-between").
    const foot = (canNext = true) => `<div class="flex flex-wrap items-center justify-between gap-2 border-t pt-6">
      ${idx > 0 ? `<a class="btn" data-variant="ghost" href="#/week/${n}/${STEPS[idx - 1][0]}">${left}${esc(tabName(W, STEPS[idx - 1][0]))}</a>` : `<a class="btn" data-variant="ghost" href="${leader ? "#/hub" : "#/"}">${left}${leader ? "Run sheets" : "Home"}</a>`}
      ${nextStep ? `<a class="btn"${canNext ? "" : ' data-variant="outline"'} href="#/week/${n}/${nextStep[0]}" data-next>Next: ${esc(tabName(W, nextStep[0]))}${right}</a>`
        : `<a class="btn"${canNext ? "" : ' data-variant="outline"'} href="${n < 6 ? `#/week/${n + 1}` : "#/certificate"}" data-next>${n < 6 ? `On to Week ${n + 1}` : "My certificate"}${right}</a>`}
    </div>`;

    let body = "";
    if (step === "lesson") {
      const WT = W.walkthrough, M = WT.length;
      let i = Number.isInteger(sub) ? sub - 1 : (p.wstep || 0);
      i = Math.max(0, Math.min(M - 1, i));
      const st = WT[i], v = Math.round(((i + 1) / M) * 100);
      /* A lesson step: Basecoat's field + Progress ("Step 3 of 11"), the list of all steps folded in a Basecoat
         Accordion (the same ghost links as the task list), the step, then Back (outline) and Next step (filled). */
      body = `<div class="field gap-2">
          <div class="flex items-center gap-3 text-sm font-medium leading-none"><span id="wk-step-count">Step ${i + 1} of ${M}</span></div>
          <div class="progress" role="progressbar" aria-labelledby="wk-step-count" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100"><span data-w="${v}"></span></div>
        </div>
        <section class="accordion">
          <details class="wk-steps">
            <summary>All ${M} steps${UI.lucide("chevron-down")}</summary>
            <section>
              <ol class="grid">${WT.map((x, j) => {
                const done = !!p.lesson || j < i;
                return `<li><a class="btn w-full justify-start whitespace-normal text-start ${j === i ? "bg-muted hover:bg-muted" : "hover:bg-transparent hover:underline"}" data-variant="ghost" href="#/week/${n}/lesson/${j + 1}"${j === i ? ' aria-current="step"' : ""}>${done && j !== i ? UI.lucide("circle-check", "text-success") : UI.lucide("circle", "text-muted-foreground")}<span>${j + 1}. ${esc(x.title)}</span>${done && j !== i ? '<span class="sr-only">, read</span>' : ""}</a></li>`;
              }).join("")}</ol>
            </section>
          </details>
        </section>
        <article class="wk-step space-y-4">${stepBody(W, n, st, 3)}</article>
        <nav class="flex flex-wrap items-center justify-between gap-2 border-t pt-6" aria-label="Lesson steps">
          ${i > 0 ? `<a class="btn" data-variant="outline" href="#/week/${n}/lesson/${i}">${left}Back</a>` : "<span></span>"}
          ${i < M - 1 ? `<a class="btn" href="#/week/${n}/lesson/${i + 2}">Next step${right}</a>`
            : `<a class="btn" href="#/week/${n}/activity">Done. Next: ${esc(tabName(W, "activity"))}${right}</a>`}
        </nav>`;
      save(n, { wstep: i, ...(i === M - 1 ? { lesson: true } : {}) });
    } else if (step === "activity") {
      body = `${W.activity.intro ? `<p class="leading-7">${ph(W.activity.intro)}</p>` : ""}<div id="act"></div>${foot(!!p.activity)}`;
    } else if (step === "drill") {
      body = `<div class="space-y-2"><h3 class="text-base font-semibold">Make it stick</h3>
        <p class="leading-7">Get ${Drills.GOAL} right to finish. Miss one and it comes back a little later.${n > 1 ? " Some questions review earlier weeks so you don't forget them." : ""} Tip: press 1, 2 or 3 to answer.</p></div>
        <div id="drill"></div>${foot(!!p.drill)}`;
    } else if (step === "quiz") {
      const passed = (p.quiz || 0) >= 2, N = W.quiz.length;
      /* The quiz: shadcn's notifications-form.tsx RadioGroup (FormItem "space-y-3", FormMessage "text-[0.8rem]
         font-medium text-destructive"); each answer is Basecoat's choice-card radio, the same component as the
         drill (js/drills.js: a label around a horizontal field with the words and the radio, full width, 50px
         tall, so the whole row is the tap target), one question
         per Basecoat Card (header = the question and "Choose 1 answer."), the reason after checking in a Basecoat
         Alert inside the card, one "Check my answers" Button, and the result in an Alert with a Progress. */
      body = `<p class="leading-7">Get 2 right to pass. You can try again as many times as you like.</p>
        ${passed ? `<div class="alert">${UI.lucide("circle-check", "text-success")}<h2>You passed with ${p.quiz} of ${N} right.</h2><p>Take it again any time.</p></div>` : ""}
        <form class="space-y-6" id="quiz" novalidate>
          ${W.quiz.map((q, qi) => `
          <div class="card wk-q" data-qi="${qi}">
            <header>
              <h3 id="q${qi}-h">${esc(q.q)}</h3>
              <p>Question ${qi + 1} of ${N}. Choose 1 answer.</p>
            </header>
            <section class="space-y-3">
              ${q.code ? Drills.py(q.code) : ""}
              <div role="radiogroup" id="q${qi}" aria-labelledby="q${qi}-h" aria-describedby="q${qi}-err" class="grid gap-3">
                ${q.options.map((o, oi) => `<label for="q${qi}-${oi}" class="wk-opt">
                  <span class="field" data-orientation="horizontal">
                    <span class="flex-1 text-base font-medium [overflow-wrap:anywhere]" id="q${qi}-${oi}-t">${esc(o)}</span>
                    <input type="radio" class="input" id="q${qi}-${oi}" name="q${qi}" value="${oi}" aria-labelledby="q${qi}-${oi}-t">
                  </span>
                </label>`).join("")}
              </div>
              <p id="q${qi}-err" class="text-[0.8rem] font-medium text-destructive" hidden>Pick one answer for this question.</p>
              <div class="wk-why" aria-live="polite"></div>
            </section>
          </div>`).join("")}
          <div class="alert wk-q-err" data-variant="destructive" hidden>${UI.lucide("circle-alert")}<h2>One question has no answer yet</h2><p class="wk-q-err-text"></p></div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="submit" class="btn wk-q-submit"${passed ? ' data-variant="outline"' : ""}>Check my answers</button>
            <button type="button" class="btn" data-variant="ghost" data-hint aria-expanded="false" aria-controls="wk-hintbox">${UI.lucide("lightbulb")}<span data-hint-words>Show a hint</span></button>
          </div>
          <div class="alert" id="wk-hintbox" hidden>${UI.lucide("lightbulb")}<h2>Stuck on a question?</h2><p>Every answer is in this week's <a href="#/week/${n}/lesson">Step by step</a> lesson. You can also <a href="#/week/${n}/quiz" data-ask-sparky>ask Sparky</a>, or put your hand up and a leader will come over.</p></div>
          <div id="qres" role="status"></div>
        </form>${foot(passed)}`;
    } else {
      // Sent back by a leader: turning it in again is the main action, so Next stays outline until that is done.
      const sentBack = !leader && ((u.subs || {})[n] || {}).status === "returned";
      body = `<p class="leading-7">${ph(W.task.prompt)}</p><div id="task"></div>${foot(leader || (!!p.taskDone && !sentBack))}`;
    }

    const words = weekWords(u, W, n), wide = step === "activity" || step === "takehome";
    const info = taskInfo(u, W, n, step);
    render(`
      <div class="wk space-y-6">
        <div class="space-y-4">
          <nav class="breadcrumb" aria-label="Where you are">
            <ol>
              <li class="inline-flex items-center"><a class="hover:text-foreground" href="${leader ? "#/hub" : "#/"}">${leader ? "Run sheets" : "Home"}</a></li>
              <li class="inline-flex items-center" aria-hidden="true">${UI.lucide("chevron-right")}</li>
              <li class="inline-flex items-center"><a class="hover:text-foreground" href="#/week/${n}">Week ${n}</a></li>
              <li class="inline-flex items-center" aria-hidden="true">${UI.lucide("chevron-right")}</li>
              <li class="inline-flex items-center"><span aria-current="page">${esc(tabName(W, step))}</span></li>
            </ol>
          </nav>
          <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div class="max-w-2xl space-y-1">
              <h1 class="page-title">Week ${n}: ${esc(W.title)}</h1>
              <p class="text-muted-foreground">${esc(W.learn)}</p>
              <p class="text-sm text-muted-foreground">This week's workshop is ${esc(S.session.minutes)} minutes. It ends with a project: ${esc(W.task.title)}.</p>
            </div>
            ${leader ? "" : `<div class="field w-full gap-2 md:w-72 md:shrink-0">
              <div class="flex items-center gap-3 text-sm font-medium leading-snug"><span id="wk-progress-words">${esc(words)}</span></div>
              <div class="progress wk-progress-bar" role="progressbar" aria-labelledby="wk-progress-words" aria-valuenow="${pct(u, n)}" aria-valuemin="0" aria-valuemax="100"><span data-w="${pct(u, n)}"></span></div>
            </div>`}
          </div>
        </div>
        <hr role="separator">
        <div class="flex flex-col gap-8 lg:flex-row lg:gap-12">
          <aside class="lg:-mx-4 lg:w-1/5 lg:shrink-0">
            <nav class="wk-nav grid gap-1 sm:flex sm:flex-wrap sm:gap-2 lg:flex-col lg:gap-1" aria-label="Tasks in Week ${n}">
              ${STEPS.map(([k], i) => taskLink(u, W, n, k, i, step)).join("")}
            </nav>
          </aside>
          <div class="min-w-0 flex-1 space-y-10 ${wide ? "lg:max-w-none" : "lg:max-w-2xl"}">
            <section class="wk-body wk-body--${step} space-y-6" aria-labelledby="wk-task-h">
              <div>
                <h2 class="text-lg font-medium" id="wk-task-h">Task ${idx + 1}: ${esc(tabName(W, step))}</h2>
                <p class="text-sm text-muted-foreground" id="wk-task-sub">${esc(leader && step === "takehome" ? `Project: ${W.task.title}` : info.sub)}</p>
              </div>
              <hr role="separator">
              ${body}
            </section>
            <section class="card" aria-labelledby="ws">
              <header>
                <h2 id="ws">Skills this week</h2>
                <p>${leader ? "What students learn this week." : "A skill is learned when you get 3 of your last 4 drill answers right."}</p>
              </header>
              <section><ul class="week-skills grid gap-6">${wkSkills(u, W)}</ul></section>
            </section>
          </div>
        </div>
      </div>`, `Week ${n}: ${W.title}`);

    // Opened from a link to one task (or a lesson step): focus that task's heading (or the step's) instead of
    // the page title, and bring it into view when it starts low (phones, where the task list comes first).
    if (asked) {
      const h = (step === "lesson" && Number.isInteger(sub) && view.querySelector(".wk-step .wt-title")) || view.querySelector("#wk-task-h");
      if (h) {
        h.setAttribute("tabindex", "-1");
        h.focus({ preventScroll: true });
        const top = view.querySelector("#wk-task-h").getBoundingClientRect().top;
        if (top > window.innerHeight * 0.6) view.querySelector(".wk-body").scrollIntoView({ block: "start" });
      }
    }
    if (step === "lesson") { mountCode(view); refreshWeek(n); }
    if (step === "activity") {
      Activities.run(W.activity.type, view.querySelector("#act"), (data) => {
        const was = punched(Auth.current(), n);
        save(n, { activity: true, actData: data });
        afterSave(n, was);
        nextOn();
      }, p.actData, { ...W.activity, lab: labOf(n), before: !!p.activity }, (data) => save(n, { actData: data }));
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

  /* One walkthrough step: what students see on their screens (the week page and the teach projector).
     big = a sentence or two, code = the example to run, do = what everybody does, more = for anyone who is ahead,
     lesson = the longer explanation, folded under "Read more" (left out on the projector), go = the task it leads to.
     The wt-* class names stay: teach mode can find them. */
  function stepBody(W, n, st, h = 2, board = false) {
    const L = st.lesson != null ? W.lesson[st.lesson] : null, H = Math.min(6, h + 1), md = UI.md;
    return `<h${h} class="wt-title text-xl font-semibold tracking-tight">${esc(st.title)}</h${h}>
      ${st.big ? `<p class="wt-text leading-7">${md(st.big)}</p>` : ""}
      ${st.code ? `<div class="wt-code" data-code="${esc(st.code)}"></div>` : ""}
      ${st.do ? `<div class="card wt-do-card"><header><h${H}>Your turn</h${H}></header><section class="grid gap-4"><ol class="wt-do ml-6 grid list-decimal gap-1 leading-6">${st.do.map((d) => `<li>${md(d)}</li>`).join("")}</ol>
        ${st.more ? `<div class="grid gap-1"><p class="font-medium">If you're ahead</p><ul class="wt-do ml-6 grid list-disc gap-1 leading-6">${st.more.map((d) => `<li>${md(d)}</li>`).join("")}</ul></div>` : ""}</section></div>` : ""}
      ${L && !board ? `<section class="accordion"><details><summary>Read more: ${esc(L.h)}${UI.lucide("chevron-down")}</summary><section class="grid gap-3">${[].concat(L.p).map((t) => `<p class="text-base leading-7">${md(t)}</p>`).join("")}${L.code ? `<pre class="overflow-x-auto rounded-md border bg-muted p-3 font-mono text-sm leading-relaxed [font-variant-ligatures:none]" tabindex="0">${esc(L.code)}</pre>` : ""}</section></details></section>` : ""}
      ${st.go ? `<p class="wt-go"><a class="btn" data-variant="outline" href="#/week/${n}/${st.go}">Open the ${esc(tabName(W, st.go))} task${UI.lucide("arrow-right")}</a></p>` : ""}`;
  }
  // Turn each example in a step into a small editor students (and the projector) can run and change.
  // The editor is CodeMirror 6 with Run, Start over and the output beside it (js/pyrun.js, shadcn's Playground layout).
  function mountCode(root) {
    root.querySelectorAll("[data-code]").forEach((el) => {
      const code = el.dataset.code;
      // Run is a quiet button here: the step's own Next button is the one filled button on the screen.
      PyRun.editor(el, { code, starter: code, file: "example.py", minRows: 3, maxRows: 14, main: false, label: "Example code. You can change it and run it." });
      el.insertAdjacentHTML("beforeend", '<p class="wt-code-note mt-2 text-sm text-muted-foreground">Change anything and press Run. Start over brings the example back.</p>');
    });
  }

  /* Leader teach mode: put this on the projector and walk the class through each step. */
  /* What a teach screen shows is a choice saved on each device:
       both    student screen + your script (for practising at home)
       screen  student screen only. Put THIS on the projector, so the class never sees your script.
       notes   your script only, in big text. Open this on your phone.
     Every leader screen in teach mode follows the same step: press Next on your phone and the projector moves too. */
  const TV = "spk_teach_view";
  const teachView = () => { try { const v = localStorage.getItem(TV); return v === "notes" || v === "both" ? v : "screen"; } catch { return "screen"; } };   // default: Projector, so the class never sees the script unless a leader picks it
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
    const mode = teachView();
    const lu = (name, cls) => (window.Hub && Hub.icon ? Hub.icon(name, cls) : UI.lucide(name, cls));
    /* Teach mode: a presenter view built from shadcn/ui pieces (Basecoat markup):
       dashboard/page.tsx's heading row (title on the left, actions on the right); a Tabs list that switches what
       this screen shows (Projector, My script, Both) over one shared panel; a Progress bar with "Step 3 of 8";
       a DropdownMenu of all steps (radio items; pinned like the table menus in js/hub.js, so it opens inside the
       screen on a phone, where its button sits at the left); Cards for the student screen and the script; Back (outline) and
       Next (the one filled button) at the bottom of the screen. */
    const VIEWS = [["screen", "Projector", " (no script)"], ["notes", "My script", ""], ["both", "Both", ""]];
    const pc = Math.round(((i + 1) / M) * 100);
    render(`
      <div class="teach space-y-4 is-${mode}">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <a class="btn -ml-3" data-variant="ghost" data-size="sm" href="#/hub/week/${n}">${lu("arrow-left")}Exit teach mode</a>
          <div class="tabs" id="teach-view-tabs">
            <nav role="tablist" aria-label="This screen shows">
              ${VIEWS.map(([v, label, sr]) => `<button type="button" role="tab" id="teach-tab-${v}" data-view="${v}" aria-controls="teach-panel" aria-selected="${v === mode}" tabindex="${v === mode ? 0 : -1}">${label}${sr ? `<span class="sr-only">${sr}</span>` : ""}</button>`).join("")}
            </nav>
          </div>
        </div>
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div class="space-y-1">
            <h1 class="page-title">Week ${n}: ${esc(W.title)}</h1>
            <p class="text-muted-foreground">A ${esc(S.session.minutes)}-minute workshop.${mode === "notes" ? "" : " The arrow keys move between steps."}</p>
          </div>
          <div class="dropdown-menu" id="teach-jump" data-pin>
            <button type="button" id="teach-jump-trigger" class="btn" data-variant="outline" data-size="sm" aria-haspopup="menu" aria-controls="teach-jump-menu" aria-expanded="false">All steps${lu("chevron-down")}</button>
            <div id="teach-jump-popover" data-popover aria-hidden="true" data-align="end" class="fixed w-72 max-w-[calc(100vw-1rem)]">
              <div role="menu" id="teach-jump-menu" aria-labelledby="teach-jump-trigger">
                <div role="heading">Week ${n} steps</div>
                ${WT.map((x, j) => `<a role="menuitemradio" aria-checked="${j === i}" href="#/teach/${n}/${j + 1}"><span class="truncate">${j + 1}. ${esc(x.title)}</span><span data-indicator>${lu("check")}</span></a>`).join("")}
              </div>
            </div>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <p class="shrink-0 text-sm font-medium tabular-nums" id="teach-now">Step ${i + 1} of ${M}</p>
          <div class="progress" role="progressbar" aria-labelledby="teach-now" aria-valuenow="${pc}" aria-valuemin="0" aria-valuemax="100"><span data-w="${pc}"></span></div>
        </div>
        ${mode === "both" ? `<div class="alert">${lu("info")}<h2 class="text-sm">Teaching a class?</h2><section><p>Choose <strong>Projector</strong> on the laptop that's on the big screen, and open Teach mode on your phone with <strong>My script</strong>. Press Next on your phone and the projector follows.</p></section></div>` : ""}
        <div role="tabpanel" id="teach-panel" aria-labelledby="teach-tab-${mode}">
        ${mode === "notes" ? `
          <div class="card" aria-label="Leader notes">
            <header><h2 class="text-2xl">${i + 1}. ${esc(st.title)}</h2><p>${st.min ? `About ${st.min} minute${st.min === 1 ? "" : "s"}. ` : ""}Only on your screen. The projector shows step ${i + 1}.</p></header>
            <section class="space-y-6">
              ${Hub.script(st, true)}
              <section class="accordion"><details>
                <summary class="text-base">What's on the big screen${lu("chevron-down")}</summary>
                <section class="grid gap-3">
                  ${st.big ? `<p class="text-lg leading-relaxed">${UI.md(st.big)}</p>` : ""}
                  ${st.code ? `<pre class="overflow-x-auto rounded-md border bg-muted p-3 font-mono text-sm leading-relaxed [font-variant-ligatures:none]" tabindex="0">${esc(st.code)}</pre>` : ""}
                  ${st.do ? `<ol class="ml-6 list-decimal text-lg">${st.do.map((d) => `<li>${UI.md(d)}</li>`).join("")}</ol>` : ""}
                  ${st.more ? `<p class="text-lg">If they're ahead:</p><ul class="ml-6 list-disc text-lg">${st.more.map((d) => `<li>${UI.md(d)}</li>`).join("")}</ul>` : ""}
                </section>
              </details></section>
            </section>
          </div>` : `
          <div class="grid items-start gap-4 ${mode === "both" ? "lg:grid-cols-[minmax(0,1fr)_22rem]" : ""}">
            <div class="card teach-screen min-w-0" aria-label="What students see">
              <header><p class="flex items-center gap-2 text-sm font-medium">${lu("presentation", "size-4 text-muted-foreground")}<span>Students: go to <strong>step ${i + 1}</strong> of ${M}</span></p></header>
              <section${mode === "screen" ? ' class="space-y-4 text-xl leading-relaxed [&_.wt-text]:text-xl [&_.wt-text]:leading-relaxed [&_.wt-do]:text-xl [&_.wt-do]:leading-relaxed [&_.wt-title]:text-3xl [&_.wt-do-card_h3]:text-xl"' : ""}>${stepBody(W, n, st, 2, true)}</section>
            </div>
            ${mode === "both" ? `<div class="card lg:sticky lg:top-6" aria-label="Leader notes"><header><h2>Your script</h2><p>${st.min ? `About ${st.min} minute${st.min === 1 ? "" : "s"}. ` : ""}Only on your screen.</p></header><section class="space-y-4">${Hub.script(st, false)}</section></div>` : ""}
          </div>`}
        </div>
        <div class="sticky bottom-0 z-10 -mx-4 flex items-center justify-between gap-2 border-t bg-background px-4 py-3 pe-24 md:-ml-8 md:-mr-24 md:px-8 md:pe-28">
          ${i > 0 ? `<a class="btn" data-variant="outline" data-size="lg" href="#/teach/${n}/${i}" data-prev>${lu("arrow-left")}Back</a>` : "<span></span>"}
          ${i < M - 1 ? `<a class="btn min-w-0" data-size="lg" href="#/teach/${n}/${i + 2}" data-next-step><span class="truncate">Next<span class="max-sm:sr-only">: ${esc(WT[i + 1].title)}</span></span>${lu("arrow-right")}</a>` : n < 6 ? `<a class="btn" data-size="lg" href="#/hub/week/${n}">Finish<span class="max-sm:sr-only"> Week ${n}</span></a>` : `<a class="btn" data-size="lg" href="#/hub">Finish<span class="max-sm:sr-only"> the workshops</span></a>`}
        </div>
      </div>`, `Teach Week ${n}`);
    mountCode(view);
    // The view tabs share one panel: picking a tab (click, or the arrow keys Basecoat handles) redraws the screen.
    const tabs = view.querySelector("#teach-view-tabs");
    const pick = () => {
      const t = tabs.querySelector('[role="tab"][aria-selected="true"]');
      const v = t && t.dataset.view;
      if (!v || v === mode) return;
      try { localStorage.setItem(TV, v); } catch { /* storage blocked */ }
      following = true; // same step, new layout: nothing to tell the other screens
      teach(u, n, i + 1);
      const b = view.querySelector(`#teach-tab-${v}`); if (b) b.focus();
    };
    tabs.addEventListener("click", () => setTimeout(pick, 0));
    tabs.addEventListener("keydown", () => setTimeout(pick, 0));
    // Tell the leaders' other screens which step we're on (unless we got here by following one of them).
    if (following) following = false;
    else Auth.api("POST", "/api/class/teach", { week: n, step: i + 1 }).then((t) => { teachRev = Math.max(teachRev, t.rev); }).catch(() => {});
    if (!teachTimer) teachTimer = setInterval(teachPoll, 2000);
  }
  document.addEventListener("keydown", (e) => {
    // Arrow keys move between steps, except inside a field, the code editor, the view tabs or a menu that use them itself.
    if (!location.hash.startsWith("#/teach/") || e.target.closest("input, textarea, select, [contenteditable], [role=tablist], .dropdown-menu, .cm-editor")) return;
    const a = view.querySelector(e.key === "ArrowRight" ? "[data-next-step]" : e.key === "ArrowLeft" ? "[data-prev]" : null);
    if (a) { e.preventDefault(); location.hash = a.getAttribute("href"); }
  });

  // When a week becomes punched, say so (a Basecoat Alert at the top of the open task).
  function afterSave(n, was) {
    const u = Auth.current();
    refreshWeek(n);
    if (!was && punched(u, n)) {
      const body = view.querySelector(".wk-body");
      if (body && !body.querySelector(".wk-week-done")) {
        body.insertAdjacentHTML("afterbegin", `<div class="alert wk-week-done" role="status">${UI.lucide("circle-check", "text-success")}<h2>Week ${n} is finished.</h2><p>Your Home page says Finished next to it now. <a href="#/">Go to Home</a></p></div>`);
      }
    }
  }

  function quiz(W, n) {
    const f = view.querySelector("#quiz");
    const N = W.quiz.length;
    const cards = W.quiz.map((_, i) => f.querySelector(`.wk-q[data-qi="${i}"]`));
    const err = f.querySelector(".wk-q-err"), errText = f.querySelector(".wk-q-err-text");
    // "Show a hint" opens the hint Alert in place under the buttons, and closes it again.
    const hb = f.querySelector("[data-hint]"), hbox = f.querySelector("#wk-hintbox");
    hb.addEventListener("click", () => {
      const open = hbox.hidden;
      hbox.hidden = !open;
      hb.setAttribute("aria-expanded", String(open));
      hb.querySelector("[data-hint-words]").textContent = open ? "Hide the hint" : "Show a hint";
    });
    // Clear one question's marks and messages (after a new pick, so old feedback never sits next to a new answer).
    const clearQ = (i) => {
      const c = cards[i];
      c.querySelectorAll(".wk-mark").forEach((m) => m.remove());
      c.querySelector('[role="radiogroup"]').removeAttribute("aria-invalid");
      c.querySelectorAll('input[type="radio"]').forEach((r) => r.removeAttribute("aria-invalid"));
      c.querySelector(`#q${i}-err`).hidden = true;
      c.querySelector(".wk-why").innerHTML = "";
    };
    f.addEventListener("change", (e) => {
      const c = e.target.closest(".wk-q");
      if (!c) return;
      clearQ(+c.dataset.qi);
      if (!f.querySelector('[role="radiogroup"][aria-invalid]')) err.hidden = true;
    });
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const picks = cards.map((c) => { const r = c.querySelector('input[type="radio"]:checked'); return r ? String(r.value) : null; });
      const miss = picks.findIndex((x) => x === null);
      if (miss >= 0) {
        cards.forEach((c, i) => {
          if (picks[i] !== null) return;
          c.querySelector('[role="radiogroup"]').setAttribute("aria-invalid", "true");
          c.querySelectorAll('input[type="radio"]').forEach((r) => r.setAttribute("aria-invalid", "true"));
          c.querySelector(`#q${i}-err`).hidden = false;
        });
        errText.textContent = `Pick an answer for question ${miss + 1} first. Every question needs one.`;
        err.hidden = false;
        cards[miss].querySelector('input[type="radio"]').focus();
        return;
      }
      err.hidden = true;
      let score = 0;
      W.quiz.forEach((q, i) => {
        clearQ(i);
        const c = cards[i];
        const ok = +picks[i] === q.answer;
        if (ok) score++;
        // The picked answer says "Right" or "Not this one" in words with an icon, not colour alone.
        const picked = c.querySelector(`input[value="${picks[i]}"]`);
        if (picked) picked.insertAdjacentHTML("beforebegin", ok
          ? `<span class="wk-mark inline-flex shrink-0 items-center gap-1 text-sm font-medium text-success">${UI.lucide("check", "size-4")}Right</span>`
          : `<span class="wk-mark inline-flex shrink-0 items-center gap-1 text-sm font-medium text-muted-foreground">${UI.lucide("x", "size-4")}Not this one</span>`);
        // One plain reason under the question, kind either way.
        c.querySelector(".wk-why").innerHTML = `<div class="alert">${ok ? UI.lucide("circle-check", "text-success") : UI.lucide("lightbulb")}<h2>${ok ? "Yes!" : "Not quite."}</h2><p>${esc(q.why)}</p></div>`;
      });
      const res = f.querySelector("#qres");
      const was = punched(Auth.current(), n);
      const best = Math.max(score, prog(Auth.current(), n).quiz || 0);
      save(n, { quiz: best });
      const v = Math.round((score / N) * 100);
      const bar = `<div class="progress mt-2" role="progressbar" aria-label="${score} of ${N} right" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100"><span></span></div>`;
      if (score >= 2) {
        res.innerHTML = `<div class="alert">${UI.lucide("circle-check", "text-success")}<h2>${score} of ${N} right. You passed!</h2><section><p class="mb-0">${prog(Auth.current(), n).activity ? "Nice work. Next comes the project." : "Finish the code lab too to finish this week."}</p>${bar}</section></div>`;
        nextOn();
        const sb = f.querySelector(".wk-q-submit");
        if (sb) sb.setAttribute("data-variant", "outline");
      } else {
        res.innerHTML = `<div class="alert">${UI.lucide("lightbulb")}<h2>${score} of ${N} right this time.</h2><section><p class="mb-0">You need 2 to pass. Read the note under each question, change your picks, and check again. You can try as many times as you like.</p>${bar}</section></div>`;
      }
      setBar(res.querySelector(".progress"), v);
      afterSave(n, was);
    });
  }

  /* ---------- Projects: write it, check it, turn it in, read the grade ----------
     Where the project stands comes first: a Basecoat Alert (not turned in, waiting for a grade), or once graded a
     Card (shadcn Card: title, description, content) with the score, the leader's note and the rubric with a mark per
     line. The turn-in form is the Cards example's report-an-issue.tsx: a Card with a title and description, a
     "grid gap-6" content of Label + Textarea, and the Button in the footer. */
  const when = (iso) => { try { return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" }); } catch { return ""; } };
  function gradeBox(W, sub) {
    if (!sub) return `<div class="alert wk-status max-w-2xl">${UI.lucide("info")}<h2>Not turned in yet</h2><p>Build it in the editor, press Check my code, then write a short note and press Turn in.</p></div>`;
    if (sub.status === "submitted") return `<div class="alert wk-status max-w-2xl">${UI.lucide("clock")}<h2>Turned in</h2><p>A leader will grade it soon. You can keep improving it and turn it in again.${sub.prev ? ` Your last grade was ${sub.prev.score} of ${sub.prev.max}.` : ""}</p></div>`;
    const back = sub.status === "returned";
    return `<div class="card wk-grade max-w-2xl">
        <header>
          <h3>${back ? "Sent back with notes" : "Graded"}</h3>
          <p>Your score: <strong class="font-semibold text-foreground">${sub.score} out of ${sub.max}</strong></p>
        </header>
        <section class="grid gap-6">
          ${back ? `<div class="alert">${UI.lucide("rotate-ccw")}<h2>Your leader wants you to change a few things</h2><p>Read the note, fix your code, and turn it in again.</p></div>`
            : '<p class="text-sm">Nice work. Here is what your leader checked.</p>'}
          ${sub.comment ? `<article class="item wk-review-text" data-variant="muted"><section><h3>${sub.by ? `${esc(sub.by)} wrote` : "Your leader wrote"}</h3><p class="line-clamp-none text-sm text-foreground">${esc(sub.comment)}</p></section></article>` : ""}
          <div class="grid gap-3">
            <p class="text-sm font-medium leading-none">What your leader checked</p>
            <ul class="wk-rubric grid gap-3">${W.task.rubric.map((r, i) => { const ok = sub.marks && sub.marks[i]; return `<li class="flex items-start gap-3 text-sm">${ok ? UI.lucide("circle-check", "size-4 mt-0.5 shrink-0 text-success") : UI.lucide("circle", "size-4 mt-0.5 shrink-0 text-muted-foreground")}<span>${esc(r)}</span><span class="sr-only">${ok ? ": yes" : ": not yet"}</span></li>`; }).join("")}</ul>
          </div>
        </section>
      </div>`;
  }
  function task(u, W, n) {
    const box = view.querySelector("#task");
    const T = W.task, p = prog(u, n), leader = u.role === "leader";
    const sub = (u.subs || {})[n];
    const draft = p.task && p.task.code;
    const HINT = "One or two sentences: what does your program do, and what was the hardest part?";
    box.className = "space-y-8";
    box.innerHTML = `
      <div id="grade">${leader ? "" : gradeBox(W, sub)}</div>
      <div class="space-y-3">
        <h3 class="text-base font-semibold">What to build</h3>
        <ol class="ml-6 list-decimal leading-7">${T.steps.map((x) => `<li>${ph(x)}</li>`).join("")}</ol>
        ${T.stretch ? `<section class="accordion">
          <details>
            <summary>Finished early? Stretch goals${UI.lucide("chevron-down")}</summary>
            <section><ul class="ml-6 list-disc">${T.stretch.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>
          </details>
        </section>` : ""}
      </div>
      <div class="space-y-3">
        <h3 class="text-base font-semibold">Your code</h3>
        <p class="text-sm text-muted-foreground">Your code saves by itself as you type. Check my code runs the checks on it. Nothing is sent to your leader until you turn it in.</p>
        <div id="proj-ed"></div>
      </div>
      <div class="max-w-2xl space-y-3">
        <h3 class="text-base font-semibold" id="wk-checks-h">Checks</h3>
        <p class="wk-checks-none text-sm text-muted-foreground">Press Check my code to see which checks your code passes.</p>
        <ul class="wk-checks grid gap-2 empty:hidden" aria-labelledby="wk-checks-h" aria-live="polite"></ul>
        <div class="wk-check-sum empty:hidden" aria-live="polite"></div>
      </div>
      ${leader ? `<div class="alert">${UI.lucide("info")}<h2>Only students turn projects in</h2><p>Leaders can try the project here.</p></div>` : `
      <form id="turnin" class="card max-w-2xl" novalidate>
        <header>
          <h3>Turn it in</h3>
          <p>Your leader sees your code and this note.</p>
        </header>
        <section class="grid gap-6">
          <div class="grid gap-2">
            <label class="label" for="f-note">Note to your leader</label>
            <textarea class="textarea" name="note" id="f-note" rows="3" maxlength="400" aria-describedby="f-note-help f-note-err">${esc(sub ? sub.note || "" : "")}</textarea>
            <p id="f-note-help" class="text-[0.8rem] text-muted-foreground">${HINT}</p>
            <p id="f-note-err" class="text-[0.8rem] font-medium text-destructive" hidden></p>
          </div>
          <div class="alert wk-turnin-err" data-variant="destructive" hidden>${UI.lucide("circle-alert")}<h2>It didn't go through</h2><p class="wk-turnin-err-text"></p></div>
          <div class="alert wk-turnin-ok" role="status" hidden>${UI.lucide("circle-check", "text-success")}<h2>Turned in!</h2><p>A leader will grade it and you'll see your score at the top of this task.</p></div>
        </section>
        <footer class="justify-end">
          <button type="submit" class="btn wk-turnin-btn"${sub && sub.status !== "returned" ? ' data-variant="outline"' : ""}>${sub ? "Turn in again" : "Turn in"}</button>
        </footer>
      </form>`}`;
    let timer = null;
    const ed = PyRun.editor(box.querySelector("#proj-ed"), {
      code: draft != null ? draft : sub ? sub.code : undefined, starter: T.starter, maxRows: 30,
      onChange: (v) => { if (leader) return; clearTimeout(timer); timer = setTimeout(() => { if (Auth.current()) save(n, { task: { code: v } }); }, 2000); }
    });
    // Run and Start over come from js/activities.js tools(); Check my code goes at the end of that row.
    const projHost = box.querySelector("#proj-ed");
    const tb = typeof Activities !== "undefined" && Activities.tools ? Activities.tools(projHost, ed, { starter: T.starter, label: "Run your project", main: leader ? undefined : false }) : null;
    const checkLabel = `${UI.lucide("check")}Check my code`;
    const checkHtml = `<button type="button" class="btn" data-variant="outline" data-check>${checkLabel}</button>`;
    if (tb) tb.end.innerHTML = checkHtml; else projHost.insertAdjacentHTML("afterend", `<div class="mt-2 flex">${checkHtml}</div>`);
    const list = box.querySelector(".wk-checks"), sum = box.querySelector(".wk-check-sum");
    let last = null;
    async function runChecks() {
      const none = box.querySelector(".wk-checks-none");
      if (none) none.remove();
      list.innerHTML = `<li class="flex items-center gap-3 text-sm text-muted-foreground">${UI.lucide("loader-circle", "size-4 animate-spin")}<span>Checking your code…</span></li>`;
      sum.innerHTML = "";
      const res = await PyRun.check(ed.get(), T.checks);
      last = { pass: res.filter((r) => r.ok).length, total: res.length, code: ed.get() };
      list.innerHTML = res.map((r) => `<li class="flex items-start gap-3 text-sm">${r.ok ? UI.lucide("circle-check", "size-4 mt-0.5 shrink-0 text-success") : UI.lucide("circle", "size-4 mt-0.5 shrink-0 text-muted-foreground")}<span class="flex-1">${esc(r.say)}</span>${r.ok ? '<span class="badge shrink-0">Passed</span>' : '<span class="badge shrink-0" data-variant="outline">Not yet</span>'}</li>`).join("");
      const all = last.pass === last.total;
      sum.innerHTML = `<div class="alert">${all ? UI.lucide("circle-check", "text-success") : UI.lucide("lightbulb")}<h2>${all ? "All checks passed. Nice work." : `${last.pass} of ${last.total} checks passed`}</h2>${all ? "" : "<p>You can still turn it in, but try to fix the rest first.</p>"}</div>`;
      return last;
    }
    const checkBtn = box.querySelector("[data-check]");
    checkBtn.addEventListener("click", async () => {
      // A disabled button drops keyboard focus to the page, so remember it and hand it back after the check.
      const hadFocus = document.activeElement === checkBtn;
      checkBtn.disabled = true;
      checkBtn.innerHTML = `${UI.lucide("loader-circle", "animate-spin")}Checking…`;
      try { await runChecks(); } finally {
        checkBtn.disabled = false; checkBtn.innerHTML = checkLabel;
        if (hadFocus && (document.activeElement === document.body || !document.activeElement)) checkBtn.focus();
      }
    });
    const f = box.querySelector("#turnin");
    if (!f) return;
    const noteEl = f.querySelector('[name="note"]'), noteErr = f.querySelector("#f-note-err");
    const err = f.querySelector(".wk-turnin-err"), errText = f.querySelector(".wk-turnin-err-text"), ok = f.querySelector(".wk-turnin-ok"), btn = f.querySelector(".wk-turnin-btn");
    const noteOk = () => { noteEl.removeAttribute("aria-invalid"); noteErr.hidden = true; noteErr.textContent = ""; };
    noteEl.addEventListener("input", () => { if (noteEl.getAttribute("aria-invalid")) noteOk(); });
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      err.hidden = true; ok.hidden = true;
      const note = String(noteEl.value || "").trim();
      if (note.length < 10) {
        noteEl.setAttribute("aria-invalid", "true");
        noteErr.textContent = "Write a short note first: what does your program do, and what was hard?";
        noteErr.hidden = false;
        noteEl.focus();
        return;
      }
      noteOk();
      const words = btn.textContent;
      btn.disabled = true;
      btn.innerHTML = `${UI.lucide("loader-circle", "animate-spin")}Turning in…`;
      let done = false;
      try {
        clearTimeout(timer);
        const auto = last && last.code === ed.get() ? last : await runChecks();
        const s2 = await Auth.turnIn(n, ed.get(), note, { pass: auto.pass, total: auto.total });
        const was = punched(Auth.current(), n);
        save(n, { task: { code: ed.get() }, taskDone: true });
        afterSave(n, was);
        box.querySelector("#grade").innerHTML = gradeBox(W, s2);
        btn.setAttribute("data-variant", "outline");   // the one main action is now Next, at the end of the task
        ok.hidden = false;
        nextOn();
        done = true;
      } catch (ex) { errText.textContent = ex.message; err.hidden = false; }
      btn.disabled = false;
      btn.textContent = done ? "Turn in again" : words;
    });
  }

  /* Certificate: a Card. Locked: the weeks finished in words and a Progress, and one Button on. Unlocked: the
     certificate itself as a printable Card (header with the logo, content, footer), then one Print button. */
  // Skill names can hold "and" themselves ("Variables and types"), so the last one is set off with a comma.
  const listWords = (a) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")}, and ${a[a.length - 1]}`);
  const printBtn = (words) => `<div class="no-print print:hidden"><button type="button" class="btn" data-size="lg" data-print>${lx("printer")}${words}</button></div>`;
  function certificate(u) {
    const pun = punches(u);
    if (pun.some((x) => !x)) {
      const nx = S.weeks.find((w) => !pun[w.n - 1]), got = pun.filter(Boolean).length;
      render(`<div class="app-head">
          ${crumb("#/", "Home")}
          <h1 class="page-title">Your certificate</h1>
          <p class="page-sub">It's ready when every week is finished: the code lab, the drill and the quiz of each week.</p>
        </div>
        <div class="card max-w-xl" id="home-lock">
          <header>
            <h2 class="${CARD_T}">${got} of 6 finished</h2>
            <p>Next up is Week ${nx.n}: ${esc(nx.title)}.</p>
          </header>
          <section>${bar((got / 6) * 100)}</section>
          <footer><a class="btn" href="#/week/${nx.n}">Go to Week ${nx.n}${UI.lucide("arrow-right")}</a></footer>
        </div>`, "Certificate");
      return;
    }
    const learned = Object.keys(S.skills).filter((k) => skill(u, k).status === "mastered").map((k) => esc(S.skills[k].name));
    render(`${crumb("#/", "Home", " no-print print:hidden")}
      <div class="card printable cert max-w-3xl text-center print:shadow-none print:ring-2 print:ring-foreground">
        <header class="justify-items-center gap-6">
          <a class="logo" href="#/" tabindex="-1" aria-hidden="true">${UI.logo()}</a>
          <h1 class="text-2xl font-bold tracking-tight md:text-4xl">Certificate of completion</h1>
        </header>
        <section class="grid justify-items-center gap-4 text-base">
          <p>This certifies that</p>
          <p class="cert-name border-b-2 border-foreground px-6 pb-2 text-3xl font-bold tracking-tight [overflow-wrap:anywhere] md:text-4xl">${esc(u.name)}</p>
          <p class="max-w-xl">finished SparkWrist Workshops: Python programming and cybersecurity, from a first line of code to a working security toolkit.</p>
          ${learned.length ? `<p class="max-w-xl text-muted-foreground">Skills learned: ${listWords(learned)}.</p>` : ""}
        </section>
        <footer class="flex-col gap-1 text-sm text-muted-foreground">
          <p>Given at ${esc(S.school)}.</p>
          <p>${esc(S.slogan)}</p>
        </footer>
      </div>
      ${printBtn("Print my certificate")}`, "Certificate");
    view.querySelector("[data-print]").addEventListener("click", () => window.print());
  }

  /* ---------- Skills card: everything learned so far ----------
     Port of cards/team-members.tsx: a Card (title, description) whose rows are "flex items-center justify-between
     space-x-4": the skill on the left ("text-sm font-medium leading-none" + a muted line), its live status as a
     Badge on the right. Also shown to leaders on a student's page (js/hub.js), so it keeps class "skills-card". */
  function skillsCard(u, who) {
    const keys = Object.keys(S.skills);
    const got = keys.filter((k) => skill(u, k).status === "mastered");
    const H = who === "You" ? "h1" : "h2";
    return `<div class="card printable skills-card max-w-3xl print:shadow-none print:ring-2 print:ring-foreground">
        <header>
          <${H} class="text-xl font-semibold leading-tight tracking-tight">${esc(u.name)}'s skills card</${H}>
          <p>${who} learned ${got.length} of ${keys.length} skills and finished ${punches(u).filter(Boolean).length} of 6.</p>
        </header>
        <section class="grid gap-6">
          ${bar((got.length / keys.length) * 100)}
          <ul class="grid gap-6">${keys.map((k) => {
            const st = skill(u, k), last = [...st.h.slice(-4)], right = last.filter((c) => c === "1").length;
            const badge = st.status === "mastered" ? '<span class="badge">Learned</span>'
              : st.status === "practicing" ? '<span class="badge" data-variant="secondary">Practicing</span>'
              : '<span class="badge" data-variant="outline">Not started</span>';
            return `<li class="flex items-center justify-between space-x-4">
              <div class="min-w-0 space-y-1">
                <p class="text-sm font-medium leading-snug">${esc(S.skills[k].name)}</p>
                <p class="text-sm text-muted-foreground">Week ${S.skills[k].week}: ${esc(S.skills[k].can)}</p>
                ${st.status === "practicing" && last.length ? `<p class="text-sm text-muted-foreground">${right ? `${right} of ${who === "You" ? "your" : "the"} last ${last.length} drill answers right.` : "Keep going in the drill. Every try counts."}</p>` : ""}
              </div>
              <div class="shrink-0">${badge}</div>
            </li>`;
          }).join("")}</ul>
        </section>
        <footer class="text-sm text-muted-foreground"><p>${esc(S.school)}</p></footer>
      </div>`;
  }
  function skillsPage(u) {
    render(`${crumb("#/", "Home", " no-print print:hidden")}
      ${skillsCard(u, "You")}
      <p class="no-print max-w-3xl text-sm text-muted-foreground print:hidden">A skill is learned when you get 3 of your last 4 drill answers right. Drills are in each week's tasks.</p>
      ${printBtn("Print my skills card")}`, "Skills card");
    view.querySelector("[data-print]").addEventListener("click", () => window.print());
  }
  /* ---------- Playground: write any Python you like ---------- */
  function play(u) {
    render(`<div class="app-head">
        ${crumb("#/", "Home")}
        <h1 class="page-title">Playground</h1>
        <p class="page-sub">Write any Python you like and press Run. Nothing here is graded. It saves on this laptop.</p>
      </div>
      <div id="play" class="min-w-0"></div>
      <p class="flex flex-wrap items-center gap-3 text-sm text-muted-foreground"><span>Stuck on an error?</span><button type="button" class="btn" data-variant="outline" data-size="sm" data-ask-sparky>${lx("sparkles")}Ask Sparky</button></p>`, "Playground");
    const starter = '# Try anything. For example:\nname = input("Pick a codename: ")\nfor i in range(3):\n    print("Hello, agent " + name)\n';
    const host = view.querySelector("#play");
    const ed = PyRun.editor(host, { storeKey: "spk_play_" + u.name.toLowerCase(), starter, minRows: 12, maxRows: 34, file: "playground.py" });
    // Run and Start over, errors and input() come from js/activities.js tools() (the lab builder's).
    if (typeof Activities !== "undefined" && Activities.tools) Activities.tools(host, ed, { starter, label: "Run your code" });
  }

  /* ---------- Account ----------
     Port of the shadcn Forms example: forms/layout.tsx (the "space-y-0.5" heading, a Separator, then
     "flex flex-col space-y-8 lg:flex-row lg:space-x-12 lg:space-y-0" with the sidebar-nav.tsx aside "-mx-4 lg:w-1/5"
     and the content "flex-1 lg:max-w-2xl"; written with gap here, as week() does, because Tailwind 4's space-x
     puts its margin on the aside, where the aside's own -mx-4 cancels it), each section like forms/account/page.tsx (an "text-lg font-medium"
     heading, a muted line, a Separator) and account-form.tsx (form "space-y-8" of Label, Input, FormDescription,
     FormMessage, then the Button). The sidebar buttons jump to a section on this page (the router owns "#").
     Delete asks in a Basecoat Dialog (type the password to confirm). Our existing fields only: names old, next
     and password; the same strings reach Auth.changePassword and Auth.remove. */
  function account(u) {
    const kid = u.role === "kid";
    const pwField = (id, name, label, help, auto) => `
            <div class="grid gap-2">
              <label class="label" for="${id}">${label}</label>
              <div class="input-group">
                <input id="${id}" name="${name}" type="password" autocomplete="${auto}" required${help ? ` aria-describedby="${id}-help"` : ""}>
                <button type="button" class="btn" data-variant="ghost" data-size="xs" data-align="end" data-show-pw aria-controls="${id}" aria-pressed="false" aria-label="Show password">Show</button>
              </div>
              ${help ? `<p id="${id}-help" class="text-sm text-muted-foreground">${help}</p>` : ""}
            </div>`;
    const sectionHead = (id, title, sub) => `<div>
            <h2 id="${id}" class="text-lg font-medium">${title}</h2>
            <p class="text-sm text-muted-foreground">${sub}</p>
          </div>
          <hr role="separator">`;
    const fact = (label, value, help) => `<div class="space-y-2">
              <dt class="label">${label}</dt>
              <dd class="text-sm">${value}</dd>
              ${help ? `<dd class="text-sm text-muted-foreground">${help}</dd>` : ""}
            </div>`;
    const navItems = [["acct-profile", "Profile"], ["acct-password", "Password"]].concat(u.admin ? [] : [["acct-delete", "Delete account"]]);
    render(`<div class="space-y-6">
      <div class="space-y-0.5">
        <h1 class="text-2xl font-bold tracking-tight">My account</h1>
        <p class="text-muted-foreground">Your profile, your password and logging out.</p>
      </div>
      <hr role="separator" class="my-6">
      <div class="flex flex-col gap-8 lg:flex-row lg:gap-12">
        <aside class="lg:-mx-4 lg:w-1/5 lg:shrink-0">
          <nav class="flex space-x-2 overflow-x-auto px-0.5 py-0.5 lg:flex-col lg:space-x-0 lg:space-y-1" aria-label="Account sections">
            ${navItems.map(([id, t], i) => `<button type="button" class="btn justify-start ${i === 0 ? "bg-muted hover:bg-muted" : "hover:bg-transparent hover:underline"}" data-variant="ghost" data-jump="${id}"${i === 0 ? ' aria-current="true"' : ""}>${t}</button>`).join("")}
          </nav>
        </aside>
        <div class="flex-1 space-y-12 lg:max-w-2xl">
          <section id="acct-profile" class="space-y-6" aria-labelledby="h-me">
            ${sectionHead("h-me", "Profile", kid ? "Your account, code and progress are saved on the workshop site, so you can log in from any laptop. Only the workshop leaders can see your work." : "Leader accounts can see every student's progress and code, so keep this password private and log out on shared laptops.")}
            <dl class="space-y-8">
              ${fact(kid ? "Nickname" : "Name", esc(u.name), kid ? "This is the name leaders and other students see. Ask a leader if you need to change it." : "")}
              ${kid ? fact("Grade", esc(u.grade || "Not added"), "") + fact("Wristband number", esc(u.band || "Not added"), "The number on your SparkWrist wristband, if you have one.")
                : fact("Account type", u.admin ? "Workshop admin" : "Workshop leader", "")}
            </dl>
            <button type="button" class="btn" data-variant="outline" data-out>${UI.lucide("log-out")}Log out</button>
          </section>
          <section id="acct-password" class="space-y-6" aria-labelledby="h-pw">
            ${sectionHead("h-pw", "Change my password", "You'll use the new password the next time you log in.")}
            <form id="pw" class="space-y-8" novalidate>
              ${pwField("acct-old", "old", "Current password", "", "current-password")}
              ${pwField("acct-next", "next", "New password", `At least ${kid ? 8 : 10} characters. Three random words work great.`, "new-password")}
              <div class="alert home-pw-err" data-variant="destructive" role="alert" hidden>${UI.lucide("circle-alert")}<h3 class="home-pw-err-text"></h3></div>
              <div class="alert home-pw-ok" role="status" hidden>${UI.lucide("circle-check")}<h3>Password changed.</h3><section><p>Use the new one next time you log in.</p></section></div>
              <button type="submit" class="btn">Change password</button>
            </form>
          </section>
          ${u.admin ? "" : `<section id="acct-delete" class="space-y-6" aria-labelledby="h-del">
            ${sectionHead("h-del", "Delete account", "This deletes your account, your code and all your progress. It can't be undone.")}
            <button type="button" class="btn home-del text-destructive" data-variant="outline" id="del">${UI.lucide("trash-2")}Delete my account</button>
          </section>`}
        </div>
      </div>
      ${u.admin ? "" : `<dialog id="del-dlg" class="dialog" aria-labelledby="del-dlg-title" aria-describedby="del-dlg-description">
        <div class="sm:max-w-md">
          <header>
            <h2 id="del-dlg-title">Delete your account?</h2>
            <p id="del-dlg-description">This deletes your account, your code and all your progress. It can't be undone.</p>
          </header>
          <section>
            <form id="del-f" class="grid gap-4" novalidate>
              ${pwField("del-pw", "password", "Type your password to delete it", "", "current-password")}
              <p class="home-del-err text-sm font-medium text-destructive" role="alert" hidden></p>
            </form>
          </section>
          <footer>
            <button type="button" class="btn" data-variant="outline" data-keep>Keep my account</button>
            <button type="button" class="btn" data-variant="destructive" data-del-go>Delete my account</button>
          </footer>
          <button type="button" class="btn" data-variant="ghost" data-size="icon-sm" aria-label="Close dialog" data-keep>${UI.lucide("x")}</button>
        </div>
      </dialog>`}
    </div>`, "My account");
    // Sidebar: jump to a section and mark it as the current item (sidebar-nav.tsx: bg-muted on the current one).
    const jumps = [...view.querySelectorAll("[data-jump]")];
    jumps.forEach((b) => b.addEventListener("click", () => {
      jumps.forEach((x) => { const on = x === b; x.classList.toggle("bg-muted", on); x.classList.toggle("hover:bg-muted", on); x.classList.toggle("hover:bg-transparent", !on); x.classList.toggle("hover:underline", !on); if (on) x.setAttribute("aria-current", "true"); else x.removeAttribute("aria-current"); });
      const sec = view.querySelector("#" + b.dataset.jump), h = sec && sec.querySelector("h2");
      if (!sec) return;
      sec.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    }));
    // Show / Hide on each password (Basecoat input-group, end-aligned ghost button).
    view.querySelectorAll("[data-show-pw]").forEach((b) => b.addEventListener("click", () => {
      const input = view.querySelector(`#${b.getAttribute("aria-controls")}`), showing = input.type === "text";
      input.type = showing ? "password" : "text";
      b.textContent = showing ? "Show" : "Hide";
      b.setAttribute("aria-label", showing ? "Show password" : "Hide password");
      b.setAttribute("aria-pressed", String(!showing));
    }));
    const busyBtn = (btn, on, words) => { btn.disabled = on; btn.innerHTML = (on ? UI.lucide("loader-circle", "animate-spin") : "") + esc(words); };
    const f = view.querySelector("#pw"), err = f.querySelector(".home-pw-err"), ok = f.querySelector(".home-pw-ok");
    const btn = f.querySelector('button[type="submit"]');
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      err.hidden = true; ok.hidden = true;
      busyBtn(btn, true, "Changing password…");
      try {
        await Auth.changePassword(val(f, "old"), val(f, "next"));
        f.querySelectorAll("input").forEach((x) => { x.value = ""; x.type = "password"; });
        f.querySelectorAll("[data-show-pw]").forEach((b) => { b.textContent = "Show"; b.setAttribute("aria-label", "Show password"); b.setAttribute("aria-pressed", "false"); });
        ok.hidden = false;
      } catch (ex) { err.querySelector(".home-pw-err-text").textContent = ex.message; err.hidden = false; }
      finally { busyBtn(btn, false, "Change password"); }
    });
    f.addEventListener("input", () => { err.hidden = true; ok.hidden = true; });
    const del = view.querySelector("#del"), dlg = view.querySelector("#del-dlg");
    if (!del || !dlg) return;
    const df = dlg.querySelector("#del-f"), derr = dlg.querySelector(".home-del-err"), go1 = dlg.querySelector("[data-del-go]");
    const pwIn = df.querySelector('[name="password"]');
    const sayDel = (msg) => { derr.textContent = msg; derr.hidden = false; pwIn.setAttribute("aria-invalid", "true"); };
    const clearDel = () => { derr.hidden = true; derr.textContent = ""; pwIn.removeAttribute("aria-invalid"); };
    del.addEventListener("click", () => { pwIn.value = ""; pwIn.type = "password"; clearDel(); dlg.showModal(); pwIn.focus(); });
    dlg.querySelectorAll("[data-keep]").forEach((b) => b.addEventListener("click", () => dlg.close()));
    // Basecoat's dialog closes on a press that starts and ends on the backdrop.
    dlg.addEventListener("pointerdown", (e) => { dlg.dataset.backdropPress = String(e.target === dlg); });
    dlg.addEventListener("click", (e) => { if (e.target === dlg && dlg.dataset.backdropPress === "true") dlg.close(); });
    dlg.addEventListener("close", () => del.focus());
    const doDelete = async () => {
      const pw = val(df, "password");
      if (!pw) { sayDel("Type your password first. That's how we know it's really you."); pwIn.focus(); return; }
      busyBtn(go1, true, "Deleting…");
      try { await Auth.remove(pw); dlg.close(); go("#/login"); }
      catch (ex) { sayDel(ex.message); pwIn.focus(); }
      finally { busyBtn(go1, false, "Delete my account"); }
    };
    go1.addEventListener("click", doDelete);
    df.addEventListener("submit", (e) => { e.preventDefault(); doDelete(); });
    df.addEventListener("input", clearDel);
  }

  // Shared with js/hub.js (the leader screens).
  window.App = { S, STEPS, tabName, prog, stepDone, punched, punches, skill, masteredCount, level, render, go, skillsCard, subState, when, toast, minutes, view };

  /* ---------- Router ---------- */
  function route() {
    const u = Auth.current();
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    const [a, b, c, d] = parts;
    menu(u);
    document.getElementById("main").classList.toggle("sea", !u);
    if (a === "signup") return u ? go("#/") : b ? go("#/signup") : signup();   // #/signup/leader is gone: old links land on the student form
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
