/* Shared page chrome, all from js/content.js: the logo, [data-text] lines, the school name, the slogan,
   the footer's contact, team and permission-slip lines, and the header's account link.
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

  // If someone is logged in on this laptop, the header link goes to their page instead.
  const me = typeof Auth !== "undefined" && Auth.current();
  // If the server says the login changed (logged out elsewhere, or logged in on the app page), redraw.
  if (typeof Auth !== "undefined" && !document.getElementById("view")) window.addEventListener("spk-auth", () => location.reload());
  // The app's own names: a leader lands on "Run sheets"; a student's home shows their 6 weeks.
  all("[data-account-link]").forEach((a) => { if (me) a.textContent = me.role === "leader" ? "Run sheets" : "My 6 weeks"; });
})();
