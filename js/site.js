/* Shared page chrome (logo, menu, slogan, footer) plus every section of the public pages, all from js/content.js.
   The public pages are laid out with Bootstrap 5; this file fills its components (cards, list groups, pills,
   accordion) with our words. The learning site (app.html) loads this file too, for the logo and menu only. */
(() => {
  const S = window.SPARK;
  const { esc, ph, icon, thisWeek, weekDate, isPh, fill } = UI;
  // Each page has only some of the sections. A section that is not on this page gets a stand-in that is never shown.
  const $ = (s) => document.querySelector(s) || document.createElement("div");
  const all = (s) => document.querySelectorAll(s);
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), S);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  /* ---- On every page ---- */
  all("[data-logo]").forEach((a) => { a.innerHTML = UI.logo(); });
  all("[data-text]").forEach((el) => { el.innerHTML = ph(fill(get(el.dataset.text))); });
  all("[data-school]").forEach((el) => { el.textContent = S.school; });
  all("[data-slogan-plain]").forEach((el) => { el.textContent = S.slogan; });
  const mail = (txt = S.email) => isPh(S.email) ? ph(txt) : `<a href="mailto:${esc(S.email)}">${esc(txt)}</a>`;
  $("#footer-contact").innerHTML = mail();

  // If someone is logged in on this laptop, the header link goes to their page instead.
  const me = typeof Auth !== "undefined" && Auth.current();
  // If the server says the login changed (logged out elsewhere, or logged in on the app page), redraw.
  if (typeof Auth !== "undefined" && !document.getElementById("view")) window.addEventListener("spk-auth", () => location.reload());
  all("[data-account-link]").forEach((a) => { if (me) a.textContent = me.role === "leader" ? "Leader hub" : "My map"; });

  // The learning site has its own small menu button. (The public pages use Bootstrap's navbar.)
  const btn = document.querySelector(".menu-btn"), nav = document.querySelector("#site-nav");
  if (btn && nav) {
    const set = (open) => { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); btn.textContent = open ? "Close" : "Menu"; };
    btn.addEventListener("click", () => set(!nav.classList.contains("open")));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { set(false); btn.focus(); } });
  }

  // A moving sea behind each page heading: waves drift across, and an island floats on each side.
  const head = document.querySelector(".page-head");
  if (head) {
    const sea = document.createElement("div");
    sea.className = "sea-anim";
    sea.setAttribute("aria-hidden", "true");
    // [how far down (%), width (px), seconds to cross, head start (0 to 1)]
    [[7, 88, 46, .05], [15, 54, 62, .55], [9, 70, 54, .8], [17, 46, 70, .3], [86, 96, 50, .15], [93, 60, 58, .65], [84, 48, 66, .4], [91, 80, 74, .9]]
      .forEach(([y, w, t, d]) => { const i = document.createElement("i"); i.style.top = y + "%"; i.style.width = w + "px"; i.style.left = Math.round(d * 100) + "%"; i.style.animationDuration = t + "s"; i.style.animationDelay = -(t * d).toFixed(1) + "s"; sea.appendChild(i); });
    const pick = { learn: [1, 5], food: [2, 6], parents: [4, 3] }[(location.pathname.split("/").pop() || "").replace(".html", "")] || [1, 2];
    sea.insertAdjacentHTML("beforeend", `<div class="isle-float isle-l">${UI.island(pick[0], "here")}</div><div class="isle-float isle-r">${UI.island(pick[1], "done")}</div>`);
    head.prepend(sea);
  }

  // The closing band: a wave, with Sparky standing on it.
  $("#cta-wave").innerHTML = `<svg class="wave-shape" viewBox="0 0 1440 160" preserveAspectRatio="none" focusable="false"><path d="M0 60 C240 0 420 130 720 96 C1020 62 1200 0 1440 50 V160 H0 Z" fill="#2F6FEB"/></svg><div class="wave-bot">${UI.sparky(150)}</div>`;

  if (!document.body.classList.contains("home")) return;

  /* ---- Public pages ---- */

  // Tabs: click or arrow keys pick one; "active" is Bootstrap's class for the chosen one.
  function tabs(list, pick) {
    list.addEventListener("click", (e) => { const b = e.target.closest("[role=tab]"); if (b) pick(+b.dataset.i); });
    list.addEventListener("keydown", (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const items = [...list.querySelectorAll("[role=tab]")];
      const cur = items.findIndex((b) => b.getAttribute("aria-selected") === "true");
      pick((cur + d + items.length) % items.length, true);
    });
    return (i, focus) => list.querySelectorAll("[role=tab]").forEach((b, j) => {
      b.setAttribute("aria-selected", String(j === i)); b.classList.toggle("active", j === i); b.tabIndex = j === i ? 0 : -1;
      if (j === i && focus) b.focus();
    });
  }

  // Hero: the islands, and a different welcome if someone is logged in on this laptop
  $("#hero-art").innerHTML = UI.scene("left") + UI.scene("right");
  $("#hero-mini").innerHTML = UI.island(1, "here");
  if (me && document.querySelector("#hero-actions")) {
    $("#hero-actions").innerHTML = `<a class="btn btn-light btn-lg" href="app.html">${me.role === "leader" ? "Open the leader hub" : "Go to my map"}</a>
      <a class="btn btn-warning btn-lg" href="order.html">Sign up</a>`;
    $("#hero-note").innerHTML = `Hi, ${esc(me.name)}! You're logged in on this laptop. <button type="button" class="btn btn-link p-0 align-baseline" id="home-out">Log out</button>`;
    $("#home-out").addEventListener("click", () => { Auth.signOut().then(() => location.reload()); });
  }

  // The strip under the hero: what students learn, moving sideways. Made with Splide's auto-scroll.
  const strip = document.querySelector("#strip");
  if (strip) {
    $("#strip-list").innerHTML = S.home.strip.map(([ic, text]) => `<li class="splide__slide"><a class="strip-chip" href="learn.html"><span class="strip-ic">${icon(ic, 18)}</span>${esc(text)}</a></li>`).join("");
    if (typeof Splide !== "undefined" && window.splide && window.splide.Extensions && !still) {
      new Splide(strip, { type: "loop", autoWidth: true, gap: 16, arrows: false, pagination: false, drag: "free", focus: "center", autoScroll: { speed: 0.6, pauseOnHover: true, pauseOnFocus: true } }).mount(window.splide.Extensions);
    } else strip.classList.add("is-still");
  }

  // Try it: the real editor, with a few programs to pick from. Python loads the first time someone presses Run.
  const tryTabs = document.querySelector("#try-tabs");
  if (tryTabs && typeof PyRun !== "undefined") {
    const progs = S.home.tryIt.programs, box = $("#try-editor");
    let ed = null;
    tryTabs.innerHTML = progs.map((p, i) => `<button type="button" class="list-group-item list-group-item-action d-flex align-items-center gap-3 py-3" role="tab" id="try-tab-${i}" aria-controls="try-editor" data-i="${i}">
        <span class="try-week small">Week ${p.week}</span><span class="fw-bold">${esc(p.name)}</span><code class="ms-auto small text-reset opacity-75 d-none d-sm-inline">${esc(p.file)}</code></button>`).join("");
    const markTry = tabs(tryTabs, (i, focus) => showTry(i, focus));
    function showTry(i, focus) {
      if (ed) ed.stop();
      markTry(i, focus);
      box.setAttribute("aria-labelledby", "try-tab-" + i);
      ed = PyRun.editor(box, { code: progs[i].code, starter: progs[i].code, file: progs[i].file, minRows: 8, maxRows: 15, label: progs[i].name + ", a Python program you can edit" });
      $("#try-tip").textContent = progs[i].tip;
    }
    showTry(0);
  }

  // Three of the six weeks, as cards. The top of each card is a few real lines from that week and what they print.
  const cardArt = (f) => f.mail
    ? `<div class="course-art snip-mail" role="img" aria-label="An email from ${esc(f.mail.from)}. Its link says ${esc(f.mail.says)} but really goes to ${esc(f.mail.goes.join(""))}.">
        <span class="snip-from"><b aria-hidden="true">${esc(f.mail.from[0])}</b><span><strong>${esc(f.mail.from)}</strong>${esc(f.mail.subject)}</span></span>
        <span class="snip-link">${esc(f.mail.says)}</span>
        <span class="snip-goes">Really goes to <span>${esc(f.mail.goes[0])}<mark>${esc(f.mail.goes[1])}</mark></span></span></div>`
    : `<div class="course-art snip" role="img" aria-label="Python code: ${esc(f.code)}. It prints: ${esc(f.out)}">
        <span class="snip-file">${esc(f.file)}</span>
        <code class="snip-code">${UI.py(f.code)}</code>
        <code class="snip-out">${esc(f.out)}</code></div>`;
  $("#courses").innerHTML = S.home.featured.map((f) => { const w = S.weeks[f.n - 1]; return `<div class="col"><a class="card h-100 overflow-hidden text-decoration-none course-card" href="learn.html#path">
      ${cardArt(f)}
      <div class="card-body"><p class="small fw-bold text-primary mb-1">Week ${w.n}</p><h3 class="card-title h5">${esc(w.title)}</h3><p class="card-text text-body-secondary">${esc(w.do)}</p></div></a></div>`; }).join("");

  // What is it: a recording of the real site, then three points
  const R = S.home.reel;
  if (document.querySelector("#about-art")) {
    $("#about-art").innerHTML = `<figure class="browser"><div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i><span>sparkwrist.xyz</span></div>
        <video id="reel" muted loop playsinline preload="none" poster="${esc(R.poster)}" width="1120" height="700" aria-label="${esc(R.alt)}"${still ? " controls" : ""}><source src="${esc(R.video)}" type="video/mp4"><source src="${esc(R.webm)}" type="video/webm"></video>
        <figcaption>${esc(R.caption)}</figcaption></figure>`;
    // The recording plays only while it is on screen, and not at all for people who asked for less motion.
    const reel = $("#reel");
    if (!still && "IntersectionObserver" in window) new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) reel.play().catch(() => { reel.controls = true; }); else reel.pause(); }), { threshold: 0.35 }).observe(reel);
    else reel.controls = true;
  }
  $("#rows").innerHTML = S.home.rows.map((r) => `<div class="col"><div class="d-flex gap-3"><span class="feature-ic">${icon(r.ic, 22)}</span>
      <div><h3 class="h5">${esc(r.title)}</h3><p class="text-body-secondary mb-0">${ph(r.text)}</p></div></div></div>`).join("");

  // What we teach: the language and the theme, each with something you can use
  const demos = {
    python: `<div class="try-editor" id="learn-editor"></div>`,
    cipher: `<div class="card"><div class="card-body p-4 cipher">
        <label class="form-label fw-bold" for="cipher-in">Type a word</label>
        <input class="form-control form-control-lg font-monospace text-uppercase cipher-word" id="cipher-in" value="HELLO" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false">
        <span class="tiles mt-3" id="cipher-top" aria-hidden="true"></span>
        <label class="form-label fw-bold mt-3" for="cipher-key">Shift every letter by <output id="cipher-n">3</output></label>
        <input type="range" class="form-range" id="cipher-key" min="1" max="25" value="3">
        <span class="tiles tiles-y mt-2" id="cipher-bot" aria-hidden="true"></span>
        <p class="visually-hidden" id="cipher-say" role="status"></p></div></div>`
  };
  const T = S.teach;
  $("#learn-grid").innerHTML = T.tracks.map((t, i) => `
    <article class="row align-items-center g-4 g-lg-5 ${i ? "mt-4" : ""} ${i % 2 ? "flex-lg-row-reverse" : ""}">
      <div class="col-lg-6">
        <h2>${esc(t.title)}</h2>
        <p class="lead">${ph(t.text)}</p>
        <ul class="list-unstyled topics" aria-label="What students learn">${t.points.map(([a2, b]) => `<li><strong>${esc(a2)}</strong><span class="text-body-secondary">${esc(b)}</span></li>`).join("")}</ul>
        <p class="border-top pt-3 mb-0"><strong>Students make:</strong> ${ph(t.make)}</p>
      </div>
      <div class="col-lg-6">${demos[t.demo] || ""}</div>
    </article>`).join("");
  // The Python on the page runs: the same editor students use, with the Week 1 program in it.
  const learnEd = document.querySelector("#learn-editor");
  if (learnEd && typeof PyRun !== "undefined") { const p = S.home.tryIt.programs[0]; PyRun.editor(learnEd, { code: p.code, starter: p.code, file: p.file, minRows: 7, label: p.name + ", a Python program you can edit" }); }
  // The cipher on the page works: type a word, drag the key, watch the letters move.
  const cIn = document.querySelector("#cipher-in");
  if (cIn) {
    const key = $("#cipher-key"), tile = (t) => t.split("").map((c) => `<span>${esc(c)}</span>`).join("");
    const draw = () => {
      const word = cIn.value.toUpperCase().replace(/[^A-Z]/g, ""), k = +key.value;
      if (cIn.value !== word) cIn.value = word;
      const out = word.replace(/[A-Z]/g, (c) => String.fromCharCode((c.charCodeAt(0) - 65 + k) % 26 + 65));
      $("#cipher-top").innerHTML = tile(word || " "); $("#cipher-bot").innerHTML = tile(out || " ");
      $("#cipher-n").textContent = k;
      $("#cipher-say").textContent = word ? `${word} shifted by ${k} is ${out}.` : "";
    };
    cIn.addEventListener("input", draw); key.addEventListener("input", draw);
    draw();
  }
  $("#learn-finish").innerHTML = `<div class="card-body p-4"><h3 class="h4">${esc(T.finish.when)}: ${esc(T.finish.title)}</h3><p class="mb-0">${ph(T.finish.text)}</p></div>`;

  // The six weeks: pick one, see that week
  const tw = thisWeek();
  const weekTabs = document.querySelector("#week-tabs"), weekPanel = $("#week-panel");
  if (weekTabs) {
    weekTabs.innerHTML = S.weeks.map((w, i) => `<li class="nav-item" role="presentation"><button type="button" class="nav-link" role="tab" id="week-tab-${w.n}" aria-controls="week-panel" data-i="${i}">${w.n}. ${esc(w.title)}</button></li>`).join("");
    const markWeek = tabs(weekTabs, (i, focus) => showWeek(i, focus));
    function showWeek(i, focus) {
      const w = S.weeks[i];
      markWeek(i, focus);
      weekPanel.setAttribute("aria-labelledby", "week-tab-" + w.n);
      weekPanel.innerHTML = `<div class="card-body p-4">
          <p class="small fw-bold text-primary mb-1">Week ${w.n}${weekDate(i) ? " · " + weekDate(i) : ""}</p>
          <h3>${esc(w.title)}</h3>
          <dl class="row mb-0 mt-3">
            <dt class="col-sm-3">Students learn</dt><dd class="col-sm-9">${ph(w.learn)}</dd>
            <dt class="col-sm-3">What we do</dt><dd class="col-sm-9">${ph(w.do)}</dd>
            <dt class="col-sm-3">Take home</dt><dd class="col-sm-9">${ph(w.takeHome)}</dd>
            <dt class="col-sm-3">Skills</dt><dd class="col-sm-9 mb-0">${(w.skills || []).map((k) => esc(S.skills[k] ? S.skills[k].name : k)).join(", ")}</dd>
          </dl></div>`;
    }
    showWeek(tw.index);
    const W = S.weeks[tw.index];
    const when = tw.over ? "This season's workshops are finished. Thanks for coming!" : tw.started ? `This week (${weekDate(tw.index)}):` : S.startDate ? `First session ${weekDate(0)}:` : "First session date coming soon. Up first:";
    $("#this-week").innerHTML = tw.over ? esc(when) : `${esc(when)} <strong>Week ${W.n}: ${esc(W.title)}</strong>. <a href="app.html#/week/${W.n}">Open the lesson</a>`;
  }

  // The learning site: real screenshots
  const shotTabs = document.querySelector("#shot-tabs");
  if (shotTabs) {
    const shots = S.home.app, img = $("#shot-img");
    shotTabs.innerHTML = shots.map((x, i) => `<li class="nav-item" role="presentation"><button type="button" class="nav-link" role="tab" id="shot-tab-${i}" aria-controls="shot-panel" data-i="${i}">${esc(x.tab)}</button></li>`).join("");
    const markShot = tabs(shotTabs, (i, focus) => showShot(i, focus));
    function showShot(i, focus) {
      markShot(i, focus);
      img.src = shots[i].img; img.alt = shots[i].alt;
      $("#shot-panel").setAttribute("aria-labelledby", "shot-tab-" + i);
      $("#shot-cap").textContent = shots[i].text;
    }
    showShot(0);
  }

  // Meet Sparky
  const M = S.home.sparky;
  $("#meet-sparky").innerHTML = `
    <div class="col-md-4 col-lg-3 text-center"><div class="bot-disc mx-auto">${UI.sparky(210)}</div></div>
    <div class="col-md-8 col-lg-6">
      <h2 id="sparky-title">${esc(M.title)}</h2>
      <p class="lead">${esc(M.text)}</p>
      <div class="d-flex flex-wrap gap-2">${M.asks.map((q) => `<button type="button" class="btn btn-outline-dark" data-ask-sparky data-q="${esc(q)}">${esc(q)}</button>`).join("")}
        <button type="button" class="btn btn-dark" data-ask-sparky>Ask Sparky</button></div>
    </div>`;

  // How it works: six steps, each with a Font Awesome icon
  $("#steps").innerHTML = S.steps.map((st, i) => `<li class="col"><div class="d-flex gap-3"><span class="step-ic">${icon(st.ic, 22)}</span>
      <div><h3 class="h6 mb-1">${i + 1}. ${ph(fill(st.title))}</h3><p class="text-body-secondary mb-0">${esc(st.text)}</p></div></div></li>`).join("");
  // Beside the steps: an animation from LottieFiles (credit in js/content.js). It stays on its first frame for people who asked for less motion.
  const anim = document.querySelector("#how-anim");
  if (anim && typeof lottie !== "undefined" && S.home.lottie) lottie.loadAnimation({ container: anim, renderer: "svg", loop: true, autoplay: !still, path: S.home.lottie.file });

  // Where the food goes
  const F = S.food;
  const pct = F.collected != null && F.goal ? Math.min(100, Math.round((F.collected / F.goal) * 100)) : 0;
  const num = (n) => Number(n).toLocaleString("en-US");
  $("#food-progress").innerHTML = `
    <h2 class="h4">Items collected</h2>
    ${F.collected != null && F.goal != null ? `<p class="mb-2"><strong class="fs-3">${num(F.collected)}</strong> of ${num(F.goal)} items goal</p>
    <div class="progress" role="progressbar" aria-label="Food items collected" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><div class="progress-bar bg-warning" id="food-bar"></div></div>` : `<p class="fs-5 fw-bold mb-2">Counting starts at the first workshop.</p>`}
    <p class="text-body-secondary mt-3 mb-0">We count what comes in and update this after each workshop.</p>`;
  $("#food-bar").style.width = pct + "%";
  const box = (t, cls) => `<li class="d-flex gap-2 ${cls}"><span class="text-primary">${icon("square", 18)}</span><span>${ph(fill(t))}</span></li>`;
  $("#food-bring").innerHTML = F.bring.map((t) => box(t, "col")).join("");
  $("#food-dont").innerHTML = `<strong>Please don't bring:</strong> ${ph(F.dontBring.charAt(0).toLowerCase() + F.dontBring.slice(1))}`;

  // Parents
  $("#safety").innerHTML = S.parents.safety.map((t) => `<li class="d-flex gap-3 mb-3"><span class="text-primary">${icon("circle-check", 22)}</span><span>${ph(t)}</span></li>`).join("");
  const ses = [["clock", "When", S.session.when], ["pin", "Where", S.session.where], ["calendar", "How long", `${S.session.minutes} minutes per session`], ["people", "Supervision", S.session.ratio]];
  $("#session-list").innerHTML = ses.map(([ic, k, v], i) => `<div class="d-flex gap-3${i < ses.length - 1 ? " mb-3" : ""}"><span class="text-primary when-ic">${icon(ic, 20)}</span><div><dt>${k}</dt><dd class="mb-0">${ph(v)}</dd></div></div>`).join("");
  $("#bring").innerHTML = S.parents.bring.map((t, i, a) => box(t, i < a.length - 1 ? "mb-2" : "")).join("");
  const slip = document.querySelector("#slip-link");
  if (!slip) { /* the permission slip button is not on this page */ }
  else if (isPh(S.formLink)) {
    slip.removeAttribute("href");
    slip.setAttribute("role", "link");
    slip.setAttribute("aria-disabled", "true");
    slip.classList.add("disabled");
    slip.insertAdjacentHTML("afterend", `<p class="small mt-2">Link coming soon.</p>`);
  } else {
    slip.href = S.formLink;
    slip.target = "_blank";
    slip.rel = "noopener";
  }
  $("#parents-contact").innerHTML = ph(S.parents.contact).replace(ph("[email]"), mail());

  // Team: a round picture (their photo if there is one, otherwise their robot), then name and role.
  $("#team-list").innerHTML = S.team.map((p) => `<div class="col-sm-4 col-lg-3">
      <img class="rounded-circle border bg-white crew-pic${p.photo ? " has-photo" : ""}" src="${esc(p.photo || p.avatar)}" alt="" width="140" height="140" loading="lazy">
      <h3 class="h5 mt-3 mb-1">${esc(p.name)}</h3>
      <p class="text-body-secondary mb-0">${ph(p.role)}</p></div>`).join("");
  $("#team-super").innerHTML = `<span class="text-primary me-2">${icon("people", 20)}</span><strong>Supervised by</strong> ${esc(S.session.ratio)}.`;

  // FAQ: Bootstrap's accordion
  $("#faq-list").innerHTML = S.faq.map((f, i) => `
    <div class="accordion-item">
      <h3 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq-${i}" aria-expanded="false" aria-controls="faq-${i}">${esc(f.q)}</button></h3>
      <div id="faq-${i}" class="accordion-collapse collapse" data-bs-parent="#faq-list"><div class="accordion-body">${ph(fill(f.a))}</div></div>
    </div>`).join("");
  $("#faq-contact").innerHTML = "Something else? Email " + mail() + ".";
})();
