/* Shared page chrome, all from js/content.js: the logo, [data-text] lines, the school name, the slogan,
   the footer's contact, team and permission-slip lines, and the header's account link and button.
   Each public page's own sections are drawn by js/pages/<page>.js; the header's Menu button and the
   other components (tabs, copy buttons, password toggles) live in js/sw.js.
   The learning site (app.html) loads this file too, for the logo and footer bits only. */
(() => {
  const S = window.SPARK;
  const { esc, ph, isPh, fill } = UI;
  const all = (s) => document.querySelectorAll(s);
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), S);
  document.documentElement.classList.add("js");

  all("[data-logo]").forEach((a) => { a.innerHTML = UI.logo(); });
  all("[data-text]").forEach((el) => { el.innerHTML = ph(fill(get(el.dataset.text))); });
  all("[data-school]").forEach((el) => { el.textContent = S.school; });
  all("[data-slogan-plain]").forEach((el) => { el.textContent = S.slogan; });

  // Footer: the contact email, who runs and supervises it, and the permission slip link.
  const mail = (txt = S.email) => isPh(S.email) ? ph(txt) : `<a href="mailto:${esc(S.email)}">${esc(txt)}</a>`;
  const contact = document.querySelector("#footer-contact");
  if (contact) contact.innerHTML = mail();
  const names = (S.team || []).map((p) => p.name);
  const list = names.length > 1 ? names.slice(0, -1).join(", ") + " and " + names[names.length - 1] : names.join("");
  all("[data-team-line]").forEach((el) => {
    el.textContent = `Run by ${list}. Supervised by ${S.session.ratio}.`;
  });
  all("[data-form-link]").forEach((a) => {
    if (isPh(S.formLink)) { (a.closest("li") || a).hidden = true; return; }
    a.href = S.formLink; a.target = "_blank"; a.rel = "noopener";
  });

  // Food drive goal (.sw-goal, on the home and food drive pages): the real total from the server, against the goal.
  // The card stays hidden if the total can't be read, so the page never shows a made-up number.
  const goalCards = all("[data-goal]"), goalMax = (S.food && S.food.goal) || 0;
  if (goalCards.length && goalMax) {
    fetch("/api/cans", { headers: { Accept: "application/json" } }).then((r) => (r.ok ? r.json() : Promise.reject())).then((t) => {
      const now = Math.max(0, Math.floor(Number(t.total) || 0)), pc = Math.min(100, (now / goalMax) * 100);
      goalCards.forEach((card) => {
        card.querySelector("[data-goal-now]").textContent = String(now);
        card.querySelector("[data-goal-max]").textContent = String(goalMax);
        const bar = card.querySelector("[data-goal-bar]");
        bar.setAttribute("aria-valuemax", String(goalMax));
        bar.setAttribute("aria-valuenow", String(Math.min(now, goalMax)));
        bar.setAttribute("aria-valuetext", `${now} of ${goalMax} canned goods`);
        if (now >= goalMax) card.querySelector(".sw-goal-title").textContent = "Food drive goal reached";
        card.hidden = false;
        // Grow the bar from empty once the card is on screen (the original animates it in the same way).
        requestAnimationFrame(() => requestAnimationFrame(() => { bar.firstElementChild.style.width = pc + "%"; }));
      });
    }, () => {});
  }

  // If someone is logged in on this laptop, the header link goes to their page instead.
  const me = typeof Auth !== "undefined" && Auth.current();
  // If the server says the login changed (logged out elsewhere, or logged in on the app page), redraw.
  if (typeof Auth !== "undefined" && !document.getElementById("view")) window.addEventListener("spk-auth", () => location.reload());
  // The app's own names: a leader lands on "Run sheets"; a student's home shows their 6 weeks.
  const mine = me ? (me.role === "leader" ? "Run sheets" : "My 6 weeks") : "";
  all("[data-account-link]").forEach((a) => { if (me) a.textContent = mine; });
  // Logged in: the header's filled button is their own page too, not the parent sign-up form, and the plain
  // link beside it (and its copy in the phone menu) steps aside. Words and href only.
  if (me) all(".sw-header-actions .sw-btn--primary[href='order.html']").forEach((b) => {
    b.href = "app.html";
    b.dataset.account = "";   // css/sw.css drops the arrow on phones, where these longer words would touch the logo
    const word = [...b.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
    if (word) word.textContent = mine + " "; else b.prepend(mine + " ");
    const bar = b.closest(".sw-header");
    bar.querySelectorAll(".sw-header-login, .sw-nav-mobile").forEach((el) => { el.hidden = true; });
  });
})();
