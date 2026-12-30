/* For parents page (parents.html).
   Draws from js/content.js: the When and where table (S.session), safety (S.parents.safety), privacy
   (S.parents.privacy), what to bring (S.parents.bring), the permission slip link (S.formLink), the FAQ (S.faq)
   and the contact lines (S.email). Needs js/content.js and js/ui.js. */
(() => {
  const S = window.SPARK;
  const { esc, ph, isPh, fill } = UI;
  const $ = (s) => document.querySelector(s) || document.createElement("div");
  const mail = (txt = S.email) => isPh(S.email) ? ph(txt) : `<a href="mailto:${esc(S.email)}">${esc(txt)}</a>`;

  // When and where: the row heading, then its value and a small note (css/pages/parents.css)
  const [room, building] = S.session.where.split(/,\s*/);
  const note = (t) => ` <span class="when-note">${t}</span>`;
  const rows = [
    ["Days", "Every Monday and Tuesday"],
    ["Drop-off", "3:10 PM" + note(`Middle school lets out at <span class="nowrap">3:05 PM.</span>`)],
    ["Pick-up", "4:05 PM"],
    ["Length", `${esc(S.session.minutes)} minutes`],
    ["Where", esc(room) + (building ? note(esc(building)) : "")],
    ["Runs", "Through the end of the school year" + note("It may continue over the summer and next year.")]
  ];
  $("#when-rows").innerHTML = rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join("");

  // Safety and privacy: check lists (css/site.css 9). What to bring: one large line each.
  const lines = (list) => (list || []).map((t) => `<li><span>${ph(fill(t))}</span></li>`).join("");
  $("#safety").innerHTML = lines(S.parents.safety);
  $("#privacy").innerHTML = lines(S.parents.privacy);
  $("#bring-list").innerHTML = lines(S.parents.bring);

  // Permission slip: a real link, or a quiet note while the link is a placeholder.
  const slip = document.querySelector("#slip-link");
  if (slip && isPh(S.formLink)) {
    slip.closest("p").textContent = "The permission slip link is coming soon.";
  } else if (slip) {
    slip.href = S.formLink;
    slip.target = "_blank";
    slip.rel = "noopener";
    slip.insertAdjacentHTML("beforeend", `<span class="sr-only"> (opens in a new tab)</span>`);
  }

  // FAQ (UptimeRobot, css/site.css 11): native <details>, every question from S.faq.
  $("#faq-list").innerHTML = S.faq.map((f) => `
    <details class="sw-faq-item">
      <summary><span class="sw-faq-q">${esc(f.q)}</span><span class="sw-faq-icon" aria-hidden="true"></span></summary>
      <div class="sw-faq-a"><p>${ph(fill(f.a))}</p></div>
    </details>`).join("");
  $("#faq-contact").innerHTML = `<strong>Couldn't find your answer?</strong> Email us at ${mail()}.`;
})();
