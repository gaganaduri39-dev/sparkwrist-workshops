/* Shared bits used by every page: escaping, placeholders, logo, icons, Sparky and week artwork. */
const UI = (() => {
  const S = window.SPARK;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Escape, then mark any [placeholder] so the team can spot what's left to fill in.
  // Highlight [placeholders]. Brackets right after a word, like flags[0] in a Python lesson, are code, not placeholders.
  const ph = (s) => esc(s).replace(/(^|[^\w\])])\[[^\]]+\]/g, (m, pre) => `${pre}<span class="ph">${m.slice(pre.length)}</span>`);
  const isPh = (s) => /\[[^\]]+\]/.test(String(s));
  // Fill {items}, {bank} and {phrase} in a line of text from the top of js/content.js.
  const fill = (s) => String(s ?? "").replace(/\{items\}/g, S.foodItems).replace(/\{bank\}/g, S.foodBank).replace(/\{phrase\}/g, S.wristbandPhrase);

  const logo = () => S.logoImage
    ? `<img src="${esc(S.logoImage)}" alt="SparkWrist Workshops">`
    : `<span class="logo-word" aria-hidden="true">spark <svg class="logo-w" viewBox="39 37 101 104" focusable="false"><polygon points="44,51 58,107 93,39 103,108 138,55 107,140 85,140 79,109 64,140 41,140" fill="#FF6B57"/></svg>r<span class="logo-i">ı<span class="logo-dot"></span></span>st</span><span class="sr">SparkWrist Workshops</span>`;

  /* Icons: our own set first (js/sw-icons.js, window.SWI / window.swIcon, see design/icons/README.md).
     A name our set does not have falls back to Font Awesome Free (js/icons.js), where size is the height
     in px and the width follows the icon's own shape. Same call everywhere: UI.icon(name, size, cls). */
  let uid = 0;
  const icon = (name, size = 24, cls = "") => {
    if (window.SWI && window.swIcon && Object.prototype.hasOwnProperty.call(window.SWI, name)) {
      const svg = window.swIcon(name, size);
      return cls ? svg.replace('class="ic"', `class="ic ${esc(cls)}"`) : svg;
    }
    const [w, h, d] = (window.FA || {})[name] || [512, 512, ""];
    return `<svg class="ic ${cls}" viewBox="0 0 ${w} ${h}" width="${Math.round((size * w) / h)}" height="${size}" aria-hidden="true" focusable="false" fill="currentColor"><path d="${d}"/></svg>`;
  };

  /* Lucide icons (ISC License, https://lucide.dev; the icon set shadcn/ui's examples use), copied unchanged
     from lucide-static 1.94.0 (icons/<name>.svg). Copyright (c) for portions of Lucide are held by Cole Bemis
     2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
     UI.lucide(name, cls) returns the same <svg> as the lucide-static file, with class "lucide lucide-<name>"
     plus cls, for chrome icons inside Basecoat components (buttons, menus, inputs). Basecoat sizes them
     (size-4 in buttons and menu rows); add "size-5" or similar in cls to change it.
     To add one: copy the inner paths of node_modules/lucide-static/icons/<name>.svg here (design/APP-UI.md). */
  const LUCIDE = {
    "arrow-down": '<path d="M12 5v14" /><path d="m19 12-7 7-7-7" />',
    "arrow-left": '<path d="m12 19-7-7 7-7" /><path d="M19 12H5" />',
    "arrow-right": '<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />',
    "arrow-up": '<path d="m5 12 7-7 7 7" /><path d="M12 19V5" />',
    "arrow-up-down": '<path d="m21 16-4 4-4-4" /><path d="M17 20V4" /><path d="m3 8 4-4 4 4" /><path d="M7 4v16" />',
    "book-open": '<path d="M12 5v16" /><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />',
    "calendar": '<path d="M8 2v3" /><path d="M16 2v3" /><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" />',
    "check": '<path d="M20 6 9 17l-5-5" />',
    "chevron-down": '<path d="m6 9 6 6 6-6" />',
    "chevron-left": '<path d="m15 18-6-6 6-6" />',
    "chevron-right": '<path d="m9 18 6-6-6-6" />',
    "chevron-up": '<path d="m18 15-6-6-6 6" />',
    "chevrons-left": '<path d="m11 17-5-5 5-5" /><path d="m18 17-5-5 5-5" />',
    "chevrons-right": '<path d="m6 17 5-5-5-5" /><path d="m13 17 5-5-5-5" />',
    "circle": '<circle cx="12" cy="12" r="10" />',
    "circle-alert": '<circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" />',
    "circle-check": '<circle cx="12" cy="12" r="10" /><path d="m16 9-5.5 5.5L8 12" />',
    "circle-help": '<circle cx="12" cy="12" r="10" /><path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" /><path d="M12 17h.01" />',
    "circle-plus": '<circle cx="12" cy="12" r="10" /><path d="M8 12h8" /><path d="M12 8v8" />',
    "circle-x": '<circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" />',
    "clipboard-list": '<rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="M12 11h4" /><path d="M12 16h4" /><path d="M8 11h.01" /><path d="M8 16h.01" />',
    "clock": '<circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />',
    "code": '<path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" />',
    "copy": '<rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />',
    "ellipsis": '<circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />',
    "eye": '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" />',
    "eye-off": '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" /><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /><path d="m2 2 20 20" />',
    "flag": '<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />',
    "house": '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',
    "info": '<circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />',
    "key-round": '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" /><circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />',
    "loader-circle": '<path d="M21 12a9 9 0 1 1-6.219-8.56" />',
    "lightbulb": '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6" /><path d="M10 22h4" />',
    "lock": '<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />',
    "log-out": '<path d="m16 17 5-5-5-5" /><path d="M21 12H9" /><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />',
    "mail": '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /><rect x="2" y="4" width="20" height="16" rx="2" />',
    "message-square": '<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />',
    "menu": '<path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" />',
    "minus": '<path d="M5 12h14" />',
    "play": '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />',
    "plus": '<path d="M5 12h14" /><path d="M12 5v14" />',
    "rotate-ccw": '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" />',
    "search": '<path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" />',
    "settings": '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /><circle cx="12" cy="12" r="3" />',
    "shield-check": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" />',
    "sliders-horizontal": '<path d="M10 5H3" /><path d="M12 19H3" /><path d="M14 3v4" /><path d="M16 17v4" /><path d="M21 12h-9" /><path d="M21 19h-5" /><path d="M21 5h-7" /><path d="M8 10v4" /><path d="M8 12H3" />',
    "square": '<rect width="18" height="18" x="3" y="3" rx="2" />',
    "star": '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />',
    "terminal": '<path d="M12 19h8" /><path d="m4 17 6-6-6-6" />',
    "timer": '<line x1="10" x2="14" y1="2" y2="2" /><line x1="12" x2="15" y1="14" y2="11" /><circle cx="12" cy="14" r="8" />',
    "trash-2": '<path d="M10 11v6" /><path d="M14 11v6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />',
    "triangle-alert": '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" />',
    "user": '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />',
    "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><path d="M16 3.128a4 4 0 0 1 0 7.744" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><circle cx="9" cy="7" r="4" />',
    "x": '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
    "map-pin": '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" />',
    "printer": '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" /><rect x="6" y="14" width="12" height="8" rx="1" />',
    "sparkles": '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /><path d="M20 2v4" /><path d="M22 4h-4" /><circle cx="4" cy="20" r="2" />',
    "undo-2": '<path d="M9 14 4 9l5-5" /><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />',
    "download": '<path d="M12 15V3" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" />',
    "chevrons-up-down": '<path d="m7 15 5 5 5-5" /><path d="m7 9 5-5 5 5" />',
    "circle-dashed": '<path d="M10.1 2.182a10 10 0 0 1 3.8 0" /><path d="M13.9 21.818a10 10 0 0 1-3.8 0" /><path d="M17.609 3.721a10 10 0 0 1 2.69 2.7" /><path d="M2.182 13.9a10 10 0 0 1 0-3.8" /><path d="M20.279 17.609a10 10 0 0 1-2.7 2.69" /><path d="M21.818 10.1a10 10 0 0 1 0 3.8" /><path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" /><path d="M6.391 20.279a10 10 0 0 1-2.69-2.7" />',
    "circle-dot": '<circle cx="12" cy="12" r="1" /><circle cx="12" cy="12" r="10" />',
    "presentation": '<path d="M2 3h20" /><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" /><path d="m7 21 5-5 5 5" />'
  };
  const lucide = (name, cls = "") => LUCIDE[name]
    ? `<svg class="lucide lucide-${name}${cls ? " " + esc(cls) : ""}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${LUCIDE[name]}</svg>`
    : "";



  /* Sparky, the workshop helper robot. size = width in px. "face" crops to just the head (for avatars). */
  function sparky(size = 120, { face = false, wave = true, dark = false, label = "" } = {}) {
    const ink = dark ? "#FFFFFF" : "#13294B"; // outline colour: white when Sparky stands on navy
    const vb = face ? "14 0 172 146" : "0 0 200 226";
    const h = Math.round(size * (face ? 146 / 172 : 226 / 200));
    return `<svg class="sparky-bot${wave ? " waves" : ""}" viewBox="${vb}" width="${size}" height="${h}" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'} focusable="false">
      ${face ? "" : `<g class="bot-arm-l"><path d="M54 170 Q30 174 30 194" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/><circle cx="30" cy="197" r="9" fill="#2F6FEB" stroke="${ink}" stroke-width="5"/></g>
      <g class="bot-arm-r"><path d="M146 168 Q172 164 174 140" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/><circle cx="174" cy="135" r="10" fill="#2F6FEB" stroke="${ink}" stroke-width="5"/></g>
      <rect x="66" y="205" width="26" height="14" rx="7" fill="${ink}"/><rect x="108" y="205" width="26" height="14" rx="7" fill="${ink}"/>
      <rect x="88" y="136" width="24" height="14" fill="${ink}"/>
      <rect x="52" y="147" width="96" height="62" rx="20" fill="#FFFFFF" stroke="${ink}" stroke-width="6"/>
      <path d="M105 158 L88 182 H99 L95 199 L113 174 H102 Z" fill="#FFD23F" stroke="#13294B" stroke-width="4" stroke-linejoin="round"/>`}
      <path d="M100 36 V20" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>
      <circle class="bot-spark" cx="100" cy="14" r="9" fill="#FFD23F" stroke="${ink}" stroke-width="5"/>
      <rect x="17" y="70" width="18" height="36" rx="7" fill="#FFD23F" stroke="${ink}" stroke-width="5"/>
      <rect x="165" y="70" width="18" height="36" rx="7" fill="#FFD23F" stroke="${ink}" stroke-width="5"/>
      <rect x="30" y="34" width="140" height="106" rx="32" fill="#2F6FEB" stroke="${ink}" stroke-width="6"/>
      <rect x="46" y="52" width="108" height="64" rx="22" fill="#13294B"/>
      <g class="bot-eyes"><circle cx="78" cy="80" r="11" fill="#FFD23F"/><circle cx="122" cy="80" r="11" fill="#FFD23F"/><circle cx="82" cy="76" r="3.5" fill="#FFFFFF"/><circle cx="126" cy="76" r="3.5" fill="#FFFFFF"/></g>
      <path d="M87 98 Q100 108 113 98" fill="none" stroke="#FFD23F" stroke-width="5" stroke-linecap="round"/>
      <circle cx="56" cy="124" r="4" fill="#FFFFFF" fill-opacity=".5"/><circle cx="144" cy="124" r="4" fill="#FFFFFF" fill-opacity=".5"/>
    </svg>`;
  }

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

  return { esc, ph, isPh, fill, logo, icon, lucide, sparky, thisWeek, weekDate };
})();
