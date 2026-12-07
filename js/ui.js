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
    minus: '<path d="M5 12h14"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h12l-3 4 3 4H5"/>',
    bug: '<rect x="7" y="8" width="10" height="12" rx="5"/><path d="M12 8v12M9 5l1.5 3M15 5l-1.5 3M3 12h4M17 12h4M4 18l3-2M20 18l-3-2M4 7l3 2M20 7l-3 2"/>'
  };
  let uid = 0;
  const icon = (name, size = 24, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${PATHS[name] || ""}</svg>`;

  /* The SparkWrist shield (redrawn from the OpenShield lightning-bolt mark).
     Six pieces, one per week. Finished weeks light up; all six turns the bolt yellow. */
  const SHIELD = "M100 8 L184 38 V108 C184 164 148 203 100 222 C52 203 16 164 16 108 V38 Z";
  const BOLT = "M112 52 L70 124 H98 L88 178 L132 104 H104 Z";
  function shield({ done = [true, true, true, true, true, true], fresh = [], label = "" } = {}) {
    const id = "sh" + uid++;
    const cells = [[0, 0], [100, 0], [0, 80], [100, 80], [0, 150], [100, 150]];
    const hs = [80, 80, 70, 70, 80, 80];
    const fills = ["#2F6FEB", "#245FD6", "#245FD6", "#2F6FEB", "#2F6FEB", "#245FD6"];
    const all = done.length === 6 && done.every(Boolean);
    let pieces = "", nums = "";
    cells.forEach(([x, y], i) => {
      pieces += `<rect x="${x}" y="${y}" width="100" height="${hs[i]}" fill="${done[i] ? fills[i] : "#EAF0FC"}" class="${fresh[i] ? "new-piece" : ""}"/>`;
      const [tx, ty] = [[58, 52], [142, 52], [56, 122], [144, 122], [76, 184], [124, 184]][i];
      if (!done[i]) nums += `<text x="${tx}" y="${ty + 7}" text-anchor="middle" font-family="Bricolage Grotesque, Arial Narrow, sans-serif" font-size="20" font-weight="700" fill="#13294B" fill-opacity=".55">${i + 1}</text>`;
    });
    const n = done.filter(Boolean).length;
    return `<svg class="shield-art" viewBox="0 0 200 230" role="img" aria-label="${esc(label || `Shield: ${n} of 6 pieces`)}" focusable="false">
      <defs><clipPath id="${id}"><path d="${SHIELD}"/></clipPath></defs>
      <g clip-path="url(#${id})">${pieces}
        <path d="M100 0 V230 M0 80 H200 M0 150 H200" stroke="#13294B" stroke-opacity=".18" stroke-width="2" stroke-dasharray="4 5"/>
      </g>
      ${nums}
      <path d="${BOLT}" fill="${all ? "#FFD23F" : "none"}" stroke="#13294B" stroke-width="${all ? 6 : 3}" stroke-linejoin="round" ${all ? "" : 'stroke-opacity=".35" stroke-dasharray="6 5"'}/>
      <path d="${SHIELD}" fill="none" stroke="#13294B" stroke-width="6" stroke-linejoin="round"/>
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

  return { esc, ph, isPh, logo, icon, shield, thisWeek, weekDate };
})();
