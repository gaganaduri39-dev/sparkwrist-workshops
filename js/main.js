/* SparkWrist Workshops: renders content from js/content.js into the page. */
(() => {
  const S = window.SPARK;
  document.documentElement.classList.add("js");

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Escape text, then highlight any [placeholder] so the team can spot it.
  const ph = (s) => esc(s).replace(/\[[^\]]+\]/g, (m) => `<span class="ph">${m}</span>`);
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), S);

  /* Simple text bindings: <p data-text="hero.line"></p> */
  document.querySelectorAll("[data-text]").forEach((el) => { el.innerHTML = ph(get(el.dataset.text)); });

  /* Slogan, word for word, with "five dollars" marked like a highlighter */
  const slogan = document.querySelector("[data-slogan]");
  if (slogan) slogan.innerHTML = esc(S.slogan).replace("five dollars", '<span class="hl">five dollars</span>');

  /* Optional logo image swap */
  if (S.logoImage) {
    document.querySelectorAll("[data-logo]").forEach((a) => {
      a.innerHTML = `<img src="${esc(S.logoImage)}" alt="SparkWrist Workshops">`;
    });
  }

  /* Wristbands: flat SVG event bands with a perforated tear line and die-cut slits */
  const BANDS = {
    yellow: { fill: "var(--yellow)", ink: "var(--navy)" },
    navy: { fill: "var(--navy)", ink: "var(--yellow)" },
    coral: { fill: "var(--coral)", ink: "var(--navy)" }
  };
  function bandSVG(name) {
    const { fill, ink } = BANDS[name];
    const id = "band-cut-" + name;
    const holes = [];
    for (let y = 24; y <= 96; y += 12) holes.push(`<circle cx="548" cy="${y}" r="3.6" fill="#000"/>`);
    const slits = [652, 668, 684].map((x) => `<rect x="${x}" y="44" width="6" height="32" rx="3" fill="#000"/>`).join("");
    return `
      <svg viewBox="0 0 720 120" aria-hidden="true" focusable="false">
        <defs>
          <mask id="${id}">
            <rect width="720" height="120" fill="#fff"/>
            ${holes.join("")}
            ${slits}
          </mask>
        </defs>
        <g mask="url(#${id})">
          <rect x="0" y="10" width="720" height="100" rx="50" fill="${fill}"/>
          <rect x="9" y="19" width="702" height="82" rx="41" fill="none" stroke="${ink}" stroke-opacity=".28" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>
        </g>
        <text class="band-text" x="52" y="71" fill="${ink}">
          <tspan font-size="34" font-weight="800" letter-spacing="-1.2">spark wrist</tspan><tspan dx="14" font-size="21" font-weight="700" letter-spacing="1.4">– CODE FOR A CURE</tspan>
        </text>
        <text class="band-text" x="580" y="72" fill="${ink}" font-size="28" font-weight="800">$5</text>
      </svg>`;
  }
  document.querySelectorAll("[data-band]").forEach((el) => { el.innerHTML = bandSVG(el.dataset.band); });

  /* Mobile menu */
  const btn = document.querySelector(".menu-btn");
  const nav = document.getElementById("site-nav");
  if (btn && nav) {
    const set = (open) => { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); btn.textContent = open ? "Close" : "Menu"; };
    btn.addEventListener("click", () => set(!nav.classList.contains("open")));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { set(false); btn.focus(); } });
  }

  /* Fade-and-rise once when scrolled into view */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.15 });
    items.forEach((el) => io.observe(el));
  }
})();
