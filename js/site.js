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
     goal. When the band scrolls into view the number counts up (CountUp.js) and the blocks fill one after another
     (Segmented Progress Bar, 21st.dev/@jatin-yadav05/components/progress-bar). It asks again every 30 seconds, so
     when a student logs their cans the number and the blocks move on their own. If the total can't be read the
     band is taken away, so the page never shows a made-up number. */
  const goalBands = [...all("[data-goal]")], goalMax = (S.food && S.food.goal) || 0;
  if (goalBands.length && goalMax) {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const CU = window.countUp && window.countUp.CountUp;
    const SEGMENTS = Math.ceil(goalMax / (Number(S.foodItems) || 3));   // 30 blocks, 3 canned goods each
    const bands = goalBands.map((band) => {
      const bar = band.querySelector("[data-goal-bar]"), now = band.querySelector("[data-goal-now]"), pct = band.querySelector("[data-goal-pct]");
      band.querySelectorAll("[data-goal-max]").forEach((el) => { el.textContent = String(goalMax); });
      bar.innerHTML = "<span></span>".repeat(SEGMENTS);
      bar.setAttribute("aria-valuemax", String(goalMax));
      const cells = [...bar.children];
      // The source's hover (getSegmentStyle): the block under the pointer grows to 1.3 and rises 1px, and the
      // three on each side follow on a cosine falloff.
      const lift = (at) => {
        bar.classList.toggle("is-hover", at != null);
        cells.forEach((c, i) => {
          const d = at == null ? 9 : Math.abs(at - i);
          let scale = 1, y = 0;
          if (d === 0) { scale = 1.3; y = -1; } else if (d <= 3) { const f = Math.cos((d / 3) * (Math.PI / 2)); scale = 1 + 0.2 * f; y = -0.5 * f; }
          c.style.transform = `scaleY(${scale}) translateY(${y}px)`;
        });
      };
      if (!calm) {
        bar.addEventListener("pointerover", (e) => { const i = cells.indexOf(e.target); if (i >= 0) lift(i); });
        bar.addEventListener("pointerleave", () => lift(null));
      }
      const opts = { startVal: 0, duration: 1.6, useGrouping: false };
      const counter = CU && !calm ? new CU(now, 0, opts) : null;
      const pctCounter = CU && !calm ? new CU(pct, 0, Object.assign({ suffix: "%" }, opts)) : null;
      return { band, bar, now, pct, cells, counter, pctCounter, seen: false };
    });
    let total = null;
    const paint = (b) => {
      if (total == null || !b.seen) return;
      const have = Math.min(total, goalMax), percent = Math.round((have / goalMax) * 100);
      const filled = Math.round((have / goalMax) * SEGMENTS);   // the source: Math.round((value / 100) * segments)
      b.cells.forEach((c, i) => { c.style.transitionDelay = calm ? "0ms" : `${i * 20}ms`; c.classList.toggle("is-on", i < filled); });
      if (b.counter && !b.counter.error) b.counter.update(total); else b.now.textContent = String(total);
      if (b.pctCounter && !b.pctCounter.error) b.pctCounter.update(percent); else b.pct.textContent = percent + "%";
      b.bar.setAttribute("aria-valuenow", String(have));
      b.bar.setAttribute("aria-valuetext", `${total} of ${goalMax} canned goods`);
    };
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
