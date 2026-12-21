/* Food drive page (food.html) sections, moved unchanged from js/site.js so the page builder can restyle them.
   Draws: the collected count, what to bring and not bring, "How it works", the heading sea and the closing wave.
   Needs js/content.js and js/ui.js. */
(() => {
  const S = window.SPARK;
  const { esc, ph, icon, fill } = UI;
  // A section that is not on this page gets a stand-in that is never shown.
  const $ = (s) => document.querySelector(s) || document.createElement("div");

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

  // How it works: six steps, each with a Font Awesome icon
  $("#steps").innerHTML = S.steps.map((st, i) => `<li class="col"><div class="d-flex gap-3"><span class="step-ic">${icon(st.ic, 22)}</span>
      <div><h3 class="h6 mb-1">${i + 1}. ${ph(fill(st.title))}</h3><p class="text-body-secondary mb-0">${esc(st.text)}</p></div></div></li>`).join("");

  // Where the food goes
  const F = S.food;
  const pct = F.collected != null && F.goal ? Math.min(100, Math.round((F.collected / F.goal) * 100)) : 0;
  const num = (n) => Number(n).toLocaleString("en-US");
  $("#food-progress").innerHTML = `
    <h2 class="h4">Canned goods collected</h2>
    ${F.collected != null && F.goal != null ? `<p class="mb-2"><strong class="fs-3">${num(F.collected)}</strong> of ${num(F.goal)} cans goal</p>
    <div class="progress" role="progressbar" aria-label="Canned goods collected" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><div class="progress-bar bg-warning" id="food-bar"></div></div>` : `<p class="fs-5 fw-bold mb-2">Counting starts at the first workshop.</p>`}
    <p class="text-body-secondary mt-3 mb-0">We count what comes in and update this after each workshop.</p>`;
  $("#food-bar").style.width = pct + "%";
  const box = (t, cls) => `<li class="d-flex gap-2 ${cls}"><span class="text-primary">${icon("square", 18)}</span><span>${ph(fill(t))}</span></li>`;
  $("#food-bring").innerHTML = F.bring.map((t) => box(t, "col")).join("");
  $("#food-dont").innerHTML = `<strong>Please don't bring:</strong> ${ph(F.dontBring.charAt(0).toLowerCase() + F.dontBring.slice(1))}`;
})();
