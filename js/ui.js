/* Shared bits used by every page: escaping, placeholders, logo, icons, wristbands. */
const UI = (() => {
  const S = window.SPARK;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Escape, then mark any [placeholder] so the team can spot what's left to fill in.
  const ph = (s) => esc(s).replace(/\[[^\]]+\]/g, (m) => `<span class="ph">${m}</span>`);
  const isPh = (s) => /\[[^\]]+\]/.test(String(s));

  const logo = () => S.logoImage
    ? `<img src="${esc(S.logoImage)}" alt="SparkWrist Workshops">`
    : `<span class="logo-word" aria-hidden="true">spark wr<span class="logo-i">ı<span class="logo-dot"></span></span>st</span><span class="sr">SparkWrist Workshops</span>`;

  /* Flat icons, 24px grid, 2px stroke, round joins. */
  const PATHS = {
    laptop: '<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 19h20"/><path d="M10 9.5l-2 2 2 2M14 9.5l2 2-2 2"/>',
    loop: '<path d="M17 3l3 3-3 3"/><path d="M4 12V10a4 4 0 0 1 4-4h12"/><path d="M7 21l-3-3 3-3"/><path d="M20 12v2a4 4 0 0 1-4 4H4"/>',
    blocks: '<path d="M4 4h7v3a1.5 1.5 0 0 0 3 0V4h6v7h-3a1.5 1.5 0 0 0 0 3h3v6H4z"/>',
    padlock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><path d="M12 14v3"/>',
    shield: '<path d="M12 3l8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    arrow: '<path d="M5 12h13m-5-6 6 6-6 6"/>',
    back: '<path d="M19 12H6m5-6-6 6 6 6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    people: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.2c2.9.3 5 2.6 5 5.8"/>',
    calendar: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    print: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6l8.5 7 8.5-7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>'
  };
  const icon = (name, size = 24, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${PATHS[name] || ""}</svg>`;

  /* Decorative event wristband: "spark wrist – CODE FOR A CURE" with a perforated tear line and die-cut slits. */
  const COLORS = {
    yellow: { fill: "#FFD23F", ink: "#13294B" },
    navy: { fill: "#13294B", ink: "#FFD23F" },
    coral: { fill: "#FF6B57", ink: "#13294B" },
    blue: { fill: "#2F6FEB", ink: "#FFFFFF" }
  };
  let uid = 0;
  function band(color = "yellow") {
    const { fill, ink } = COLORS[color];
    const id = "bandcut" + uid++;
    let holes = "";
    for (let y = 24; y <= 96; y += 12) holes += `<circle cx="548" cy="${y}" r="3.6" fill="#000"/>`;
    const slits = [652, 668, 684].map((x) => `<rect x="${x}" y="44" width="6" height="32" rx="3" fill="#000"/>`).join("");
    return `<svg viewBox="0 0 720 120" aria-hidden="true" focusable="false">
      <defs><mask id="${id}"><rect width="720" height="120" fill="#fff"/>${holes}${slits}</mask></defs>
      <g mask="url(#${id})">
        <rect x="0" y="10" width="720" height="100" rx="50" fill="${fill}"/>
        <rect x="9" y="19" width="702" height="82" rx="41" fill="none" stroke="${ink}" stroke-opacity=".3" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>
      </g>
      <text x="52" y="71" fill="${ink}" font-family="Bricolage Grotesque, Arial Narrow, sans-serif">
        <tspan font-size="34" font-weight="800" letter-spacing="-1.2">spark wrist</tspan><tspan dx="14" font-size="21" font-weight="700" letter-spacing="1.4">– CODE FOR A CURE</tspan>
      </text>
      <text x="580" y="72" fill="${ink}" font-family="Bricolage Grotesque, Arial Narrow, sans-serif" font-size="28" font-weight="800">$5</text>
    </svg>`;
  }

  /* A kid's own wristband: 6 punch spots, one per week. Finished weeks are punched clean through. */
  function myBand({ name = "", number = "", punched = [], color = "yellow", fresh = [] } = {}) {
    const { fill, ink } = COLORS[color];
    const id = "mine" + uid++;
    const xs = [0, 1, 2, 3, 4, 5].map((i) => 318 + i * 46);
    let cut = "", marks = "";
    xs.forEach((x, i) => {
      if (punched[i]) {
        cut += `<circle cx="${x}" cy="62" r="13" fill="#000"/>`;
        marks += `<circle cx="${x}" cy="62" r="17" fill="none" stroke="${ink}" stroke-opacity=".35" stroke-width="1.5" class="${fresh[i] ? "new-punch" : ""}"/>`;
      } else {
        marks += `<circle cx="${x}" cy="62" r="13" fill="none" stroke="${ink}" stroke-width="2" stroke-dasharray="3 4"/><text x="${x}" y="68" text-anchor="middle" font-size="16" font-weight="700" fill="${ink}">${i + 1}</text>`;
      }
    });
    let perf = "";
    for (let y = 26; y <= 98; y += 12) perf += `<circle cx="608" cy="${y}" r="3.4" fill="#000"/>`;
    const n = punched.filter(Boolean).length;
    return `<svg viewBox="0 0 760 124" role="img" aria-label="${esc(name)}'s wristband: ${n} of 6 weeks punched" focusable="false">
      <defs><mask id="${id}"><rect width="760" height="124" fill="#fff"/>${cut}${perf}</mask></defs>
      <g mask="url(#${id})">
        <rect x="0" y="12" width="760" height="100" rx="50" fill="${fill}"/>
        <rect x="9" y="21" width="742" height="82" rx="41" fill="none" stroke="${ink}" stroke-opacity=".3" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>
      </g>
      <g font-family="Bricolage Grotesque, Arial Narrow, sans-serif" fill="${ink}">
        <text x="48" y="58" font-size="30" font-weight="800" letter-spacing="-1">spark wrist</text>
        <text x="48" y="86" font-size="18" font-weight="600">${esc(name).slice(0, 20)}</text>
        ${marks}
        <text x="684" y="58" text-anchor="middle" font-size="15" font-weight="600">band</text>
        <text x="684" y="82" text-anchor="middle" font-size="20" font-weight="800">${number ? "#" + esc(number) : "$5"}</text>
      </g>
    </svg>`;
  }

  /* Which week is "this week"? Uses startDate from content.js; falls back to Week 1. */
  function thisWeek() {
    if (!S.startDate) return { index: 0, started: false };
    const start = new Date(S.startDate + "T00:00:00");
    const days = Math.floor((Date.now() - start) / 86400000);
    if (isNaN(days) || days < 0) return { index: 0, started: false, start };
    return { index: Math.min(5, Math.floor(days / 7)), started: true, start, over: days >= 42 };
  }
  const weekDate = (i) => {
    if (!S.startDate) return "";
    const d = new Date(S.startDate + "T00:00:00");
    d.setDate(d.getDate() + i * 7);
    return isNaN(d) ? "" : d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  };

  return { esc, ph, isPh, logo, icon, band, myBand, thisWeek, weekDate };
})();
