/* Shared page chrome (logo, menu, slogan, footer) plus the homepage sections, all from js/content.js. */
(() => {
  const S = window.SPARK;
  const { esc, ph, icon, thisWeek, weekDate, isPh } = UI;
  const $ = (s) => document.querySelector(s);
  const all = (s) => document.querySelectorAll(s);
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), S);
  document.documentElement.classList.add("js");

  /* ---- On every page ---- */
  all("[data-logo]").forEach((a) => { a.innerHTML = UI.logo(); });
  all("[data-text]").forEach((el) => { el.innerHTML = ph(get(el.dataset.text)); });
  all("[data-school]").forEach((el) => { el.textContent = S.school; });
  all("[data-icon]").forEach((el) => { el.outerHTML = icon(el.dataset.icon, 22); });
  all("[data-shield]").forEach((el) => { el.innerHTML = UI.shield({ label: "The SparkWrist shield with a lightning bolt" }); });
  all("[data-icon-sm]").forEach((el) => { el.outerHTML = icon(el.dataset.iconSm, 18); });
  all("[data-slogan]").forEach((el) => { el.innerHTML = esc(S.slogan).replace("five dollars", "<strong>five dollars</strong>"); });
  all("[data-slogan-plain]").forEach((el) => { el.textContent = S.slogan; });
  const mail = (txt = S.email) => isPh(S.email) ? ph(txt) : `<a href="mailto:${esc(S.email)}">${esc(txt)}</a>`;
  const fc = $("#footer-contact");
  if (fc) fc.innerHTML = mail();

  // If someone is logged in on this laptop, the header link goes to their page instead.
  const me = typeof Auth !== "undefined" && Auth.current();
  all("[data-account-link]").forEach((a) => { if (me) a.textContent = me.role === "leader" ? "Leader hub" : "Dashboard"; });

  const btn = $(".menu-btn"), nav = $("#site-nav");
  if (btn && nav) {
    const set = (open) => { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); btn.textContent = open ? "Close" : "Menu"; };
    btn.addEventListener("click", () => set(!nav.classList.contains("open")));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { set(false); btn.focus(); } });
  }

  if (!document.body.classList.contains("home")) return;

  /* ---- Homepage ---- */

  // Login box
  const lc = $("#login-card");
  if (me) {
    lc.innerHTML = `<h2 id="login-title">Hi, ${esc(me.name)}</h2>
      <p class="muted small">You're logged in on this laptop.</p>
      <a class="btn btn-full" href="app.html"><span>${me.role === "leader" ? "Open the leader hub" : "Go to my dashboard"}</span></a>
      <p class="login-alt"><button type="button" class="btn-text" id="home-out">Log out</button></p>`;
    $("#home-out").addEventListener("click", () => { Auth.signOut(); location.reload(); });
  } else {
    const f = $("#home-login"), err = f.querySelector(".form-error");
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      err.hidden = true;
      if (!f.name.value.trim() || !f.password.value) { err.textContent = "Type your nickname and password."; err.hidden = false; return; }
      const b = f.querySelector("button");
      b.disabled = true;
      try { await Auth.signIn(f.name.value, f.password.value); location.href = "app.html"; }
      catch (ex) { err.textContent = ex.message; err.hidden = false; b.disabled = false; }
    });
  }

  // This week bar
  const tw = thisWeek();
  const W = S.weeks[tw.index];
  const when = tw.over ? "Season finished" : tw.started ? `This week · ${weekDate(tw.index)}` : S.startDate ? `First session · ${weekDate(0)}` : "First session · date coming soon";
  $("#this-week").innerHTML = `
    <span class="wb-icon">${icon(W.icon, 24)}</span>
    <div class="wb-body"><p class="wb-when">${esc(when)}</p><p class="wb-title">Week ${W.n}: ${esc(W.title)}</p></div>
    <a class="btn btn-sm" href="app.html#/week/${W.n}"><span>Open lesson</span></a>`;

  // Learning path meta + module cards
  const mins = (w) => ((w.plan && w.plan.steps) || []).reduce((t, r) => t + (+r.min || 0), 0) || S.session.minutes;
  const total = S.weeks.reduce((t, w) => t + (parseInt(mins(w), 10) || 0), 0);
  $("#path-meta").innerHTML = [["Modules", S.weeks.length], ["Skills", Object.keys(S.skills).length], ["Level", "Easy"], ["Time", isNaN(total) || !total ? "6 sessions" : `~${Math.round(total / 60)} hours`]]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
  $("#modules").innerHTML = S.weeks.map((w, i) => `
    <li class="module ${i === tw.index && tw.started && !tw.over ? "is-now" : ""}" id="week-${w.n}">
      <div class="mod-top">
        <span class="mod-icon">${icon(w.icon, 24)}</span>
        <span class="mod-n">Week ${w.n}${weekDate(i) ? " · " + weekDate(i) : ""}</span>
        <span class="badge badge-easy">Easy</span>
      </div>
      <h3>${esc(w.title)}</h3>
      <p class="mod-learn">${ph(w.learn)}</p>
      <dl class="mod-dl">
        <div><dt>What we do</dt><dd>${ph(w.do)}</dd></div>
        <div><dt>Take home</dt><dd>${ph(w.takeHome)}</dd></div>
      </dl>
      <ul class="mod-tags">${(w.skills || []).map((k) => `<li>${esc(S.skills[k] ? S.skills[k].name : k)}</li>`).join("")}</ul>
      <p class="mod-foot">${icon("clock", 16)}<span>${isNaN(parseInt(mins(w), 10)) ? esc(mins(w)) : parseInt(mins(w), 10)} min</span><span class="mod-dot" aria-hidden="true"></span>${icon("check", 16)}<span>5 tasks</span></p>
    </li>`).join("");

  // Session details
  const ses = [["clock", "When", S.session.when], ["pin", "Where", S.session.where], ["calendar", "Length", `${S.session.minutes} minutes per session`], ["people", "Supervision", S.session.ratio]];
  $("#session-list").innerHTML = ses.map(([ic, k, v]) => `<div><dt>${icon(ic, 20)}${k}</dt><dd>${ph(v)}</dd></div>`).join("");

  // How it works
  $("#steps").innerHTML = S.steps.map((s, i) => `
    <li class="step">
      <span class="step-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
      <h3>${esc(s.title)}</h3>
      <p>${ph(s.text)}</p>
    </li>`).join("");

  // Money
  $("[data-money-statement]").innerHTML = esc(S.money.statement).replace("→", '<span class="arrow" aria-label="goes">→</span>');
  const M = S.money;
  const pct = M.raised != null && M.goal ? Math.min(100, Math.round((M.raised / M.goal) * 100)) : 0;
  const fmt = (n) => "$" + Number(n).toLocaleString("en-US");
  const raised = M.raised != null ? fmt(M.raised) : M.raisedLabel;
  const goal = M.goal != null ? fmt(M.goal) : M.goalLabel;
  $("#money-progress").innerHTML = `
    <p class="mp-label"><strong>${ph(raised)}</strong> raised of ${ph(goal)} goal</p>
    <div class="mp-bar" role="progressbar" aria-label="Money raised" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><div class="mp-fill"></div></div>
    <p class="small">Every band sold moves this bar. We update it after each session.</p>`;
  $(".mp-fill").style.width = pct + "%";

  // Parents
  $("#safety").innerHTML = S.parents.safety.map((t) => `<li>${icon("check", 22)}<span>${ph(t)}</span></li>`).join("");
  $("#bring").innerHTML = S.parents.bring.map((t) => `<li>${ph(t)}</li>`).join("");
  const slip = $("#slip-link");
  if (isPh(S.formLink)) {
    slip.removeAttribute("href");
    slip.setAttribute("role", "link");
    slip.setAttribute("aria-disabled", "true");
    slip.insertAdjacentHTML("afterend", `<p class="small slip-note">Link coming soon: ${ph(S.formLink)}</p>`);
  } else {
    slip.href = S.formLink;
    slip.target = "_blank";
    slip.rel = "noopener";
  }
  $("#parents-contact").innerHTML = ph(S.parents.contact).replace(ph(S.email), mail());

  // Team: name tags with initials
  $("#team-list").innerHTML = S.team.map((p) => {
    const ini = p.name.split(/\s+/).map((x) => x[0]).join("").slice(0, 2).toUpperCase();
    return `<li class="member"><span class="member-avatar" aria-hidden="true">${esc(ini)}</span><span class="member-name">${esc(p.name)}</span><span class="member-role">${ph(p.role)}</span></li>`;
  }).join("");

  // FAQ: native details/summary is keyboard-usable out of the box
  $("#faq-list").innerHTML = S.faq.map((f) => `
    <details class="faq-item">
      <summary><span>${esc(f.q)}</span>${icon("plus", 22, "faq-ic")}</summary>
      <div class="faq-a"><p>${ph(f.a)}</p></div>
    </details>`).join("");
  $("#faq-contact").innerHTML = "Something else? Email " + mail() + ".";
})();

/* Scroll reveal: fade and rise once, with a small stagger inside each group. */
(() => {
  if (!document.body.classList.contains("home")) return;
  const groups = [".week-bar", ".path-head", "#modules > li", ".session-box", "#steps > li", ".money-grid > *", ".safety li, #slip-link", ".card-box, .parents-contact", "#team-list > li", ".faq-grid > :first-child, .faq-item", ".footer-grid > *"];
  const items = [];
  groups.forEach((sel) => document.querySelectorAll(sel).forEach((el, i) => { el.classList.add("reveal"); el.style.setProperty("--d", Math.min(i, 6) * 0.08 + "s"); items.push(el); }));
  const bar = document.querySelector(".mp-bar");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("in")); if (bar) bar.classList.add("in"); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  items.forEach((el) => io.observe(el));
  if (bar) io.observe(bar);
})();
