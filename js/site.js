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
  if (fc) fc.innerHTML = "Contact: " + mail();

  // If someone is logged in on this laptop, the header link goes to their page instead.
  const me = typeof Auth !== "undefined" && Auth.current();
  all("[data-account-link]").forEach((a) => { if (me) a.textContent = me.role === "leader" ? "Leader hub" : "My shield"; });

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
      <a class="btn btn-full" href="app.html"><span>${me.role === "leader" ? "Open the leader hub" : "Go to my shield"}</span></a>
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

  // This week
  const tw = thisWeek();
  const W = S.weeks[tw.index];
  const dots = S.weeks.map((w, i) => `<li class="${i < tw.index ? "past" : i === tw.index ? "now" : ""}"><span class="sr">Week ${w.n}: ${esc(w.title)}${i === tw.index ? " (this week)" : ""}</span><span aria-hidden="true">${w.n}</span></li>`).join("");
  const when = tw.over ? "This season's club is finished. Thanks for coming!" : tw.started ? `This week · ${weekDate(tw.index)}` : S.startDate ? `First session · ${weekDate(0)}` : "First session · date coming soon";
  $("#this-week").innerHTML = `
    <div class="tw-icon">${icon(W.icon, 30)}</div>
    <div class="tw-body">
      <p class="tw-when">${esc(when)}</p>
      <h2 class="tw-title">Week ${W.n}: ${esc(W.title)}</h2>
      <p>${ph(W.learn)}</p>
      <p class="tw-links"><a href="app.html#/week/${W.n}">Open this week's lesson</a> <span aria-hidden="true">·</span> <a href="#week-${W.n}">See the plan</a></p>
    </div>
    <ol class="tw-dots" aria-label="Club progress">${dots}</ol>`;

  // Session details
  const ses = [["clock", "When", S.session.when], ["pin", "Where", S.session.where], ["calendar", "Length", `${S.session.minutes} minutes per session`], ["people", "Supervision", S.session.ratio]];
  $("#session-list").innerHTML = ses.map(([ic, k, v]) => `<div><dt>${icon(ic, 20)}${k}</dt><dd>${ph(v)}</dd></div>`).join("");

  // How it works (ticket stub)
  $("#steps").innerHTML = S.steps.map((s, i) => `
    <li class="ticket-part">
      <span class="ticket-num" aria-hidden="true">${i + 1}</span>
      <h3>${esc(s.title)}</h3>
      <p>${ph(s.text)}</p>
    </li>`).join("");

  // Curriculum timeline
  $("#timeline").innerHTML = S.weeks.map((w, i) => `
    <li class="tl-week ${i === tw.index && tw.started && !tw.over ? "is-now" : ""}" id="week-${w.n}">
      <div class="tl-stop" aria-hidden="true">${w.n}</div>
      <article class="tl-card">
        <header class="tl-head">
          <span class="tl-icon">${icon(w.icon, 26)}</span>
          <div>
            <p class="tl-n">Week ${w.n}${weekDate(i) ? " · " + weekDate(i) : ""}</p>
            <h3>${esc(w.title)}</h3>
          </div>
        </header>
        <dl class="tl-details">
          <div><dt>What kids learn</dt><dd>${ph(w.learn)}</dd></div>
          <div><dt>What we do</dt><dd>${ph(w.do)}</dd></div>
          <div class="tl-take"><dt>Take home</dt><dd>${ph(w.takeHome)}</dd></div>
        </dl>
      </article>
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
    return `<li class="tag"><span class="tag-top">Hi, I'm</span><span class="tag-avatar" aria-hidden="true">${esc(ini)}</span><span class="tag-name">${esc(p.name)}</span><span class="tag-role">${ph(p.role)}</span></li>`;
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
  const groups = [".session-ticket", ".sec-head", "#steps > li", "#timeline > li", ".money-grid > *", ".safety li, #slip-link", ".packing, .parents-contact", ".team-copy, #team-list > li", ".faq-grid > :first-child, .faq-item", ".footer-grid > *"];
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
