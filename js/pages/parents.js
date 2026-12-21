/* For parents page (parents.html) sections, moved unchanged from js/site.js so the page builder can restyle them.
   Draws: safety, when and where, what to bring, the permission slip link, the contact line, the FAQ,
   the heading sea and the closing wave. Needs js/content.js and js/ui.js. */
(() => {
  const S = window.SPARK;
  const { esc, ph, icon, isPh, fill } = UI;
  // A section that is not on this page gets a stand-in that is never shown.
  const $ = (s) => document.querySelector(s) || document.createElement("div");
  const mail = (txt = S.email) => isPh(S.email) ? ph(txt) : `<a href="mailto:${esc(S.email)}">${esc(txt)}</a>`;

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

  // Parents
  $("#safety").innerHTML = S.parents.safety.map((t) => `<li class="d-flex gap-3 mb-3"><span class="text-primary">${icon("circle-check", 22)}</span><span>${ph(t)}</span></li>`).join("");
  const ses = [["clock", "When", S.session.when], ["pin", "Where", S.session.where], ["calendar", "How long", `${S.session.minutes} minutes per session`], ["people", "Supervision", S.session.ratio]];
  $("#session-list").innerHTML = ses.map(([ic, k, v], i) => `<div class="d-flex gap-3${i < ses.length - 1 ? " mb-3" : ""}"><span class="text-primary when-ic">${icon(ic, 20)}</span><div><dt>${k}</dt><dd class="mb-0">${ph(v)}</dd></div></div>`).join("");
  const box = (t, cls) => `<li class="d-flex gap-2 ${cls}"><span class="text-primary">${icon("square", 18)}</span><span>${ph(fill(t))}</span></li>`;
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

  // FAQ: was Bootstrap's accordion. Bootstrap's script is gone, so each question is now a native
  // <details> (the .faq-item markup from css/sw.css): it still opens with a click, Enter or Space.
  $("#faq-list").innerHTML = S.faq.map((f) => `
    <details class="faq-item">
      <summary><span class="faq-icon" aria-hidden="true"></span><span class="faq-q">${esc(f.q)}</span></summary>
      <div class="faq-a"><p>${ph(fill(f.a))}</p></div>
    </details>`).join("");
  $("#faq-contact").innerHTML = "Something else? Email " + mail() + ".";
})();
