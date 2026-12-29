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

  /* Food drive goal band (.sw-drive, on the home and food drive pages): the real total from the server against the
     goal. When the band scrolls into view the number counts up (CountUp.js) and each logged can drops into its place
     on the shelf, one after another. It asks again every 30 seconds, so when a student logs their cans the number
     goes up and the new cans drop in on their own. If the total can't be read the
     band is taken away, so the page never shows a made-up number. */
  const goalBands = [...all("[data-goal]")], goalMax = (S.food && S.food.goal) || 0;
  if (goalBands.length && goalMax) {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const CU = window.countUp && window.countUp.CountUp;
    // Lucide's "can" icon (lucide.dev, ISC), as it comes from the library.
    const CAN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10.5a9 2.5 0 0 1-18 0v8a9 2.5 0 0 0 18 0z"/><path d="M21 10.5A9 2.5 25.32 0 0 4.59 3.47 9 2.5 25.32 0 0 21 10.5"/><path d="M3 10.5a9 2.5 0 0 1 6.527-2.405"/><path d="M9 16.858a31 31 0 0 0 6 0"/></svg>';
    const bands = goalBands.map((band) => {
      const bar = band.querySelector("[data-goal-bar]"), now = band.querySelector("[data-goal-now]");
      band.querySelectorAll("[data-goal-max]").forEach((el) => { el.textContent = String(goalMax); });
      bar.innerHTML = `<span class="sw-drive-can">${CAN}</span>`.repeat(goalMax);
      bar.setAttribute("aria-valuemax", String(goalMax));
      const counter = CU && !calm ? new CU(now, 0, { startVal: 0, duration: 1.6, useGrouping: false }) : null;
      return { band, bar, now, cells: [...bar.children], counter, shown: 0, seen: false };
    });
    let total = null;
    // The shelf fills from the bottom row up, left to right: the place of each can depends on how many fit in a row.
    const rank = (b, i) => {
      const cols = Number(getComputedStyle(b.bar).getPropertyValue("--cols")) || 18, rows = Math.ceil(goalMax / cols);
      return (rows - 1 - Math.floor(i / cols)) * cols + (i % cols);
    };
    const paint = (b, still) => {
      if (total == null || !b.seen) return;
      const have = Math.min(total, goalMax), fresh = Math.max(1, have - b.shown), step = Math.min(28, 1500 / fresh);
      b.bar.classList.toggle("is-still", !!still || calm);
      b.cells.forEach((c, i) => {
        const k = rank(b, i), on = k < have;
        if (on && !c.classList.contains("is-in")) c.style.setProperty("--d", `${Math.round(Math.max(0, k - b.shown) * step)}ms`);
        c.classList.toggle("is-in", on);
      });
      if (b.counter && !b.counter.error) b.counter.update(total); else b.now.textContent = String(total);
      b.shown = have;
      b.bar.setAttribute("aria-valuenow", String(have));
      b.bar.setAttribute("aria-valuetext", `${total} of ${goalMax} canned goods`);
    };
    // A narrower screen fits fewer cans in a row: put them back in their places without the drop.
    matchMedia("(max-width: 599px)").addEventListener("change", () => bands.forEach((b) => { b.cells.forEach((c) => c.classList.remove("is-in")); const was = b.shown; b.shown = was; paint(b, true); }));
    const io = "IntersectionObserver" in window ? new IntersectionObserver((list) => list.forEach((en) => {
      if (!en.isIntersecting) return;
      const b = bands.find((x) => x.bar === en.target); b.seen = true; io.unobserve(en.target); paint(b);
    }), { threshold: 0.35 }) : null;
    bands.forEach((b) => { if (io) io.observe(b.bar); else b.seen = true; });
    const load = (first) => fetch("/api/cans", { headers: { Accept: "application/json" } }).then((r) => (r.ok ? r.json() : Promise.reject())).then((t) => {
      const next = Math.max(0, Math.floor(Number(t.total) || 0));
      if (next === total) return;
      total = next; bands.forEach(paint);
    }, () => { if (first) bands.forEach((b) => { b.band.hidden = true; }); });
    load(true);
    setInterval(() => { if (!document.hidden) load(false); }, 30000);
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
