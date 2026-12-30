/* For parents page (parents.html).
   Draws from js/content.js: the When and where facts (S.session), safety (S.parents.safety), privacy
   (S.parents.privacy), what to bring (S.parents.bring), the permission slip link (S.formLink), the FAQ (S.faq)
   and the contact lines (S.email). Needs js/content.js and js/ui.js. */
(() => {
  const S = window.SPARK;
  const { esc, ph, isPh, fill } = UI;
  const icon = (name, size) => SW.icon(name, size);   // our own icons (js/sw-icons.js)
  const $ = (s) => document.querySelector(s) || document.createElement("div");
  const mail = (txt = S.email) => isPh(S.email) ? ph(txt) : `<a href="mailto:${esc(S.email)}">${esc(txt)}</a>`;

  // When and where: the same facts as in parents.html, a value and an optional second line, from js/content.js.
  const [room, ...place] = S.session.where.split(", ");
  const rows = [
    ["Days", "Every Monday and Tuesday"],
    ["Drop-off", "3:10 PM", "Middle school lets out at 3:05 PM."],
    ["Pick-up", "4:05 PM", "A teacher walks each student out to the parent's car."],
    ["Length", `${esc(S.session.minutes)} minutes a session`],
    ["Runs", "Through the end of the school year", "It may continue over the summer and next year."],
    ["Where", esc(room), esc(place.join(", "))]
  ];
  $("#when-rows").innerHTML = rows.map(([k, v, more]) => `<div><dt>${k}</dt><dd>${v}${more ? ` <span class="m-fact-more">${more}</span>` : ""}</dd></div>`).join("");

  // Safety, privacy and what to bring: shadcn/ui Items (Basecoat .item, size xs), our check icon (js/sw-icons.js).
  const tick = (t) => `<li class="item" data-size="xs"><figure class="item-mark">${icon("check", 20)}</figure><section><span>${t}</span></section></li>`;
  $("#safety").innerHTML = S.parents.safety.map((t) => tick(ph(t).replace(/Mr\. /g, "Mr.&nbsp;"))).join("");
  const keep = (t) => t.replace(/made-up/g, '<span class="nowrap">made-up</span>');   // the word never breaks at its hyphen
  $("#privacy").innerHTML = (S.parents.privacy || []).map((t) => tick(keep(ph(t)))).join("");
  $("#bring-list").innerHTML = S.parents.bring.map((t) => tick(ph(fill(t)))).join("");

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

  // FAQ (UptimeRobot accordion in css/sw.css): native <details>, every question from S.faq.
  $("#faq-list").innerHTML = S.faq.map((f) => `
    <details class="sw-faq-item">
      <summary><span class="sw-faq-q">${esc(f.q)}</span><span class="sw-faq-icon" aria-hidden="true"></span></summary>
      <div class="sw-faq-a"><p>${keep(ph(fill(f.a)))}</p></div>
    </details>`).join("");
  $("#faq-contact").innerHTML = `<strong>Couldn't find your answer?</strong> Email us at ${mail()}.`;
  $("#parents-contact").innerHTML = `Questions? Email ${mail()}.`;
})();
