/* Shared page chrome (logo, menu, slogan, footer) plus the homepage sections, all from js/content.js. */
(() => {
  const S = window.SPARK;
  const { esc, ph, icon, thisWeek, weekDate, isPh, fill } = UI;
  // Each page has only some of the sections. A section that is not on this page gets a stand-in that is never shown.
  const $ = (s) => document.querySelector(s) || document.createElement("div");
  const all = (s) => document.querySelectorAll(s);
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), S);
  document.documentElement.classList.add("js");

  /* ---- On every page ---- */
  all("[data-logo]").forEach((a) => { a.innerHTML = UI.logo(); });
  all("[data-text]").forEach((el) => { el.innerHTML = ph(fill(get(el.dataset.text))); });
  all("[data-school]").forEach((el) => { el.textContent = S.school; });
  all("[data-slogan-plain]").forEach((el) => { el.textContent = S.slogan; });
  const mail = (txt = S.email) => isPh(S.email) ? ph(txt) : `<a href="mailto:${esc(S.email)}">${esc(txt)}</a>`;
  const fc = $("#footer-contact");
  if (fc) fc.innerHTML = mail();

  // If someone is logged in on this laptop, the header link goes to their page instead.
  const me = typeof Auth !== "undefined" && Auth.current();
  // If the server says the login changed (logged out elsewhere, or logged in on the app page), redraw.
  if (typeof Auth !== "undefined" && !document.getElementById("view")) window.addEventListener("spk-auth", () => location.reload());
  all("[data-account-link]").forEach((a) => { if (me) a.textContent = me.role === "leader" ? "Leader hub" : "My map"; });

  const btn = $(".menu-btn"), nav = $("#site-nav");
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

  // One workshop, from drop-off to pick-up.
  const runEl = document.querySelector("#run");
  if (runEl) runEl.innerHTML = S.home.run.map(([t, what, text]) => `<li${t ? ' class="end"' : ""}><span class="run-time">${esc(t)}</span><strong>${esc(what)}</strong><span class="run-text">${esc(text)}</span></li>`).join("");
  // Three of the six weeks, as course cards. The picture is a few real lines from that week and what they print.
  const courses = document.querySelector("#courses");
  const cardArt = (f) => f.mail
    ? `<span class="course-art snip-mail" role="img" aria-label="An email from ${esc(f.mail.from)}. Its link says ${esc(f.mail.says)} but really goes to ${esc(f.mail.goes.join(""))}.">
        <span class="snip-from"><b aria-hidden="true">${esc(f.mail.from[0])}</b><span><strong>${esc(f.mail.from)}</strong>${esc(f.mail.subject)}</span></span>
        <span class="snip-link">${esc(f.mail.says)}</span>
        <span class="snip-goes">Really goes to <span>${esc(f.mail.goes[0])}<mark>${esc(f.mail.goes[1])}</mark></span></span></span>`
    : `<span class="course-art snip" role="img" aria-label="Python code: ${esc(f.code)}. It prints: ${esc(f.out)}">
        <span class="snip-file">${esc(f.file)}</span>
        <code class="snip-code">${UI.py(f.code)}</code>
        <code class="snip-out">${esc(f.out)}</code></span>`;
  if (courses) courses.innerHTML = S.home.featured.map((f) => { const w = S.weeks[f.n - 1]; return `<li><a class="course" href="learn.html#path">
      ${cardArt(f)}
      <span class="course-body"><span class="course-week">Week ${w.n}</span><strong>${esc(w.title)}</strong><span>${esc(w.do)}</span></span></a></li>`; }).join("");
  // Try it: the real editor, with a few programs to pick from. Python loads the first time someone presses Run.
  const tryTabs = document.querySelector("#try-tabs");
  if (tryTabs && typeof PyRun !== "undefined") {
    const progs = S.home.tryIt.programs, box = document.querySelector("#try-editor"), tip = document.querySelector("#try-tip");
    let ed = null;
    tryTabs.innerHTML = progs.map((p, i) => `<button type="button" role="tab" id="try-tab-${i}" aria-controls="try-editor" data-i="${i}"><span class="try-week">Week ${p.week}</span><span class="try-name">${esc(p.name)}</span><span class="try-file">${esc(p.file)}</span></button>`).join("");
    const show = (i, focus) => {
      if (ed) ed.stop();
      tryTabs.querySelectorAll("[role=tab]").forEach((b, j) => { b.setAttribute("aria-selected", String(j === i)); b.tabIndex = j === i ? 0 : -1; if (j === i && focus) b.focus(); });
      box.setAttribute("aria-labelledby", "try-tab-" + i);
      ed = PyRun.editor(box, { code: progs[i].code, starter: progs[i].code, file: progs[i].file, minRows: 8, maxRows: 15, label: progs[i].name + ", a Python program you can edit" });
      tip.textContent = progs[i].tip;
    };
    tryTabs.addEventListener("click", (e) => { const b = e.target.closest("[role=tab]"); if (b) show(+b.dataset.i); });
    tryTabs.addEventListener("keydown", (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const cur = [...tryTabs.querySelectorAll("[role=tab]")].findIndex((b) => b.getAttribute("aria-selected") === "true");
      show((cur + d + progs.length) % progs.length, true);
    });
    show(0);
  }
  // The closing band: a wave, with Sparky standing on it.
  const wave = document.querySelector("#cta-wave");
  if (wave) wave.innerHTML = `<svg class="wave-shape" viewBox="0 0 1440 160" preserveAspectRatio="none" focusable="false"><path d="M0 60 C240 0 420 130 720 96 C1020 62 1200 0 1440 50 V160 H0 Z" fill="#2F6FEB"/></svg><div class="wave-bot">${UI.sparky(150)}</div>`;

  if (!document.body.classList.contains("home")) return;

  /* ---- Homepage ---- */

  // Simple tabs: arrow keys move, one panel.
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
    return (i, focus) => list.querySelectorAll("[role=tab]").forEach((b, j) => { b.setAttribute("aria-selected", String(j === i)); b.tabIndex = j === i ? 0 : -1; if (j === i && focus) b.focus(); });
  }

  // Hero: the islands, and a different welcome if someone is logged in on this laptop
  $("#hero-art").innerHTML = UI.scene("left") + UI.scene("right");
  $("#hero-mini").innerHTML = UI.island(1, "here");
  if (me) {
    $("#hero-actions").innerHTML = `<a class="btn btn-white" href="app.html">${me.role === "leader" ? "Open the leader hub" : "Go to my map"}</a>
      <a class="btn btn-yellow" href="order.html">Sign up</a>`;
    $("#hero-note").innerHTML = `Hi, ${esc(me.name)}! You're logged in on this laptop. <button type="button" class="btn-text" id="home-out">Log out</button>`;
    $("#home-out").addEventListener("click", () => { Auth.signOut().then(() => location.reload()); });
  }

  // What is it: picture on one side, a few words on the other
  const R = S.home.reel, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  $("#about-art").innerHTML = `<figure class="browser"><div class="browser-bar"><i></i><i></i><i></i><span>sparkwrist.xyz</span></div>
      <video id="reel" muted loop playsinline preload="none" poster="${esc(R.poster)}" width="1120" height="700" aria-label="${esc(R.alt)}"${still ? " controls" : ""}><source src="${esc(R.video)}" type="video/mp4"><source src="${esc(R.webm)}" type="video/webm"></video>
      <figcaption>${esc(R.caption)}</figcaption></figure>`;
  // The recording plays only while it is on screen, and not at all for people who asked for less motion.
  const reel = document.querySelector("#reel");
  if (reel && !still && "IntersectionObserver" in window) new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) reel.play().catch(() => { reel.controls = true; }); else reel.pause(); }), { threshold: 0.35 }).observe(reel);
  else if (reel) reel.controls = true;
  $("#rows").innerHTML = S.home.rows.map((r) => `<div><dt>${esc(r.title)}</dt><dd>${ph(r.text)}</dd></div>`).join("");

  // What we teach: the language, the topics, and what students make
  const demos = {
    python: `<div id="learn-editor"></div>`,
    cipher: `<div class="demo cipher">
        <label class="cipher-field"><span>Type a word</span><input id="cipher-in" value="HELLO" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>
        <span class="tiles" id="cipher-top" aria-hidden="true"></span>
        <label class="cipher-key"><span>Shift every letter by <output id="cipher-n">3</output></span><input type="range" id="cipher-key" min="1" max="25" value="3"></label>
        <span class="tiles tiles-y" id="cipher-bot" aria-hidden="true"></span>
        <p class="sr" id="cipher-say" role="status"></p></div>`
  };
  const T = S.teach;
  $("#learn-grid").innerHTML = T.tracks.map((t, i) => `
    <article class="split track${i % 2 ? " flip" : ""}">
      <div class="split-text">
        <p class="when-tag">${esc(t.when)}</p>
        <h2>${esc(t.title)}</h2>
        <p>${ph(t.text)}</p>
        <ul class="chips" aria-label="What students learn">${t.points.map(([a2, b]) => `<li title="${esc(b)}">${esc(a2)}</li>`).join("")}</ul>
        <p class="learn-make"><strong>Students make:</strong> ${ph(t.make)}</p>
      </div>
      <div class="${t.demo === "python" ? "try-editor" : "road road-demo"}">${demos[t.demo] || ""}</div>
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
  $("#learn-finish").innerHTML = `<p class="when-tag">${esc(T.finish.when)}</p>
    <div><h3>${esc(T.finish.title)}</h3><p>${ph(T.finish.text)}</p></div>`;

  // The six weeks: pick a badge, see that week
  const tw = thisWeek();
  const weekTabs = $("#week-tabs"), weekPanel = $("#week-panel");
  weekTabs.innerHTML = S.weeks.map((w, i) => `<div class="road-node" role="presentation">
      <button type="button" class="road-tile" role="tab" id="week-tab-${w.n}" aria-controls="week-panel" data-i="${i}"><span class="road-num">${w.n}</span>${icon(w.icon, 40)}</button>
      <span class="road-label">${esc(w.title)}</span></div>`).join("");
  const markWeek = tabs(weekTabs, (i, focus) => showWeek(i, focus));
  function showWeek(i, focus) {
    const w = S.weeks[i];
    markWeek(i, focus);
    weekPanel.setAttribute("aria-labelledby", "week-tab-" + w.n);
    weekPanel.innerHTML = `<div class="art-block">${UI.art(w.n)}</div>
      <div>
        <p class="wk">Week ${w.n}${weekDate(i) ? " · " + weekDate(i) : ""}</p>
        <h3>${esc(w.title)}</h3>
        <dl class="facts">
          <div><dt>Students learn</dt><dd>${ph(w.learn)}</dd></div>
          <div><dt>What we do</dt><dd>${ph(w.do)}</dd></div>
          <div><dt>Take home</dt><dd>${ph(w.takeHome)}</dd></div>
          <div><dt>Skills</dt><dd>${(w.skills || []).map((k) => esc(S.skills[k] ? S.skills[k].name : k)).join(", ")}</dd></div>
        </dl>
      </div>`;
  }
  showWeek(tw.index);
  const W = S.weeks[tw.index];
  const when = tw.over ? "This season's workshops are finished. Thanks for coming!" : tw.started ? `This week (${weekDate(tw.index)}):` : S.startDate ? `First session ${weekDate(0)}:` : "First session date coming soon. Up first:";
  $("#this-week").innerHTML = tw.over ? esc(when) : `${esc(when)} <strong>Week ${W.n}: ${esc(W.title)}</strong>. <a href="app.html#/week/${W.n}">Open the lesson</a>`;

  // The learning site: real screenshots
  const shots = S.home.app, shotTabs = $("#shot-tabs"), img = $("#shot-img");
  shotTabs.innerHTML = shots.map((x, i) => `<button type="button" role="tab" id="shot-tab-${i}" aria-controls="shot-panel" data-i="${i}">${esc(x.tab)}</button>`).join("");
  const markShot = tabs(shotTabs, (i, focus) => showShot(i, focus));
  function showShot(i, focus) {
    markShot(i, focus);
    img.src = shots[i].img; img.alt = shots[i].alt;
    $("#shot-panel").setAttribute("aria-labelledby", "shot-tab-" + i);
    $("#shot-cap").textContent = shots[i].text;
  }
  showShot(0);

  // Meet Sparky
  const M = S.home.sparky;
  $("#meet-sparky").innerHTML = `
    <div class="row-art"><div class="bot-disc">${UI.sparky(210)}</div></div>
    <div>
      <h2 id="sparky-title">${esc(M.title)}</h2>
      <p>${esc(M.text)}</p>
      <div class="asks">${M.asks.map((q) => `<button type="button" class="btn btn-ghost btn-sm" data-ask-sparky data-q="${esc(q)}">${esc(q)}</button>`).join("")}
        <button type="button" class="btn btn-sm" data-ask-sparky>Ask Sparky</button></div>
    </div>`;

  // How it works: three big numbers
  const draw = { can: '<rect x="6" y="3.5" width="12" height="17" rx="2.5"/><path d="M6 8.5h12M6 15.5h12"/>', band: '<ellipse cx="12" cy="9.5" rx="9" ry="4.5"/><path d="M3 9.5v5c0 2.5 4 4.5 9 4.5s9-2 9-4.5v-5"/>' };
  const stepIcon = (n) => draw[n] ? icon("check", 40).replace(/(<svg[^>]*>)[\s\S]*(<\/svg>)/, "$1" + draw[n] + "$2") : icon(n, 40);
  $("#steps").innerHTML = `<ol class="road-path">${S.steps.map((st, i) => `<li class="road-node">
      <span class="road-tile"><span class="road-num">${i + 1}</span>${stepIcon(st.ic)}</span>
      <span class="road-label"><strong>${ph(fill(st.title))}</strong>${esc(st.text)}</span></li>`).join("")}</ol>`;

  // Where the food goes
  const F = S.food;
  $("#food-flow").innerHTML = F.flow.map(([v, k]) => `<li><strong>${ph(fill(v))}</strong><span>${esc(k)}</span></li>`).join("");
  const pct = F.collected != null && F.goal ? Math.min(100, Math.round((F.collected / F.goal) * 100)) : 0;
  const num = (n) => Number(n).toLocaleString("en-US");
  $("#food-progress").innerHTML = `
    <h3>Items collected</h3>
    ${F.collected != null && F.goal != null ? `<p class="fp-label"><strong>${num(F.collected)}</strong> of ${num(F.goal)} items goal</p>
    <div class="fp-bar" role="progressbar" aria-label="Food items collected" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><div class="fp-fill"></div></div>` : `<p class="fp-label"><strong>Counting starts at the first workshop.</strong></p>`}
    <p class="small">We count what comes in and update this after each workshop.</p>`;
  if ($(".fp-fill")) $(".fp-fill").style.width = pct + "%";
  $("#food-bring").innerHTML = F.bring.map((t) => `<li>${ph(t)}</li>`).join("");
  $("#food-dont").innerHTML = `<strong>Please don't bring:</strong> ${ph(F.dontBring.charAt(0).toLowerCase() + F.dontBring.slice(1))}`;

  // Parents
  $("#safety").innerHTML = S.parents.safety.map((t) => `<li><span class="tick">${icon("check", 22)}</span><span>${ph(t)}</span></li>`).join("");
  const ses = [["clock", "When", S.session.when], ["pin", "Where", S.session.where], ["calendar", "How long", `${S.session.minutes} minutes per session`], ["people", "Supervision", S.session.ratio]];
  $("#session-list").innerHTML = ses.map(([ic, k, v]) => `<div>${icon(ic, 22)}<dt>${k}</dt><dd>${ph(v)}</dd></div>`).join("");
  $("#bring").innerHTML = S.parents.bring.map((t) => `<li>${ph(fill(t))}</li>`).join("");
  const slip = $("#slip-link");
  if (!slip.parentNode) { /* the permission slip button is not on this page */ }
  else if (isPh(S.formLink)) {
    slip.removeAttribute("href");
    slip.setAttribute("role", "link");
    slip.setAttribute("aria-disabled", "true");
    slip.insertAdjacentHTML("afterend", `<p class="small slip-note">Link coming soon.</p>`);
  } else {
    slip.href = S.formLink;
    slip.target = "_blank";
    slip.rel = "noopener";
  }
  $("#parents-contact").innerHTML = ph(S.parents.contact).replace(ph("[email]"), mail());

  // Team
  // Each leader gets a name badge, like the ones worn at an event.
  $("#team-list").innerHTML = S.team.map((p) => {
    const ini = p.name.split(/\s+/).map((x) => x[0]).join("").slice(0, 2).toUpperCase();
    return `<li class="badge">
      <span class="badge-slot" aria-hidden="true"></span>
      <span class="badge-top">${p.photo ? `<img class="badge-photo" src="${esc(p.photo)}" alt="" loading="lazy">` : `<span class="badge-ini" aria-hidden="true">${esc(ini)}</span>`}</span>
      <span class="badge-body"><span class="badge-name">${esc(p.name)}</span><span class="badge-role">${ph(p.role)}</span>
      <span class="badge-school">${icon("pin", 18)}${esc(S.school)}</span></span></li>`;
  }).join("");
  $("#team-super").innerHTML = `${icon("people", 22)}<span><strong>Supervised by</strong> ${esc(S.session.ratio)}.</span>`;

  // FAQ: native details/summary is keyboard-usable out of the box
  $("#faq-list").innerHTML = S.faq.map((f) => `
    <details class="faq-item">
      <summary><span>${esc(f.q)}</span>${icon("plus", 24, "faq-ic")}</summary>
      <div class="faq-a"><p>${ph(fill(f.a))}</p></div>
    </details>`).join("");
  $("#faq-contact").innerHTML = "Something else? Email " + mail() + ".";
})();
