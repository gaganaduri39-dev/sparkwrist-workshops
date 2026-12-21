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
    "x": '<path d="M18 6 6 18" /><path d="m6 6 12 12" />'
  };
  const lucide = (name, cls = "") => LUCIDE[name]
    ? `<svg class="lucide lucide-${name}${cls ? " " + esc(cls) : ""}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${LUCIDE[name]}</svg>`
    : "";

  /* The outline of a shield and a lightning bolt, used as small props in the hero and week pictures. */
  const SHIELD = "M100 8 L184 38 V108 C184 164 148 203 100 222 C52 203 16 164 16 108 V38 Z";
  const BOLT = "M112 52 L70 124 H98 L88 178 L132 104 H104 Z";

  // A Font Awesome icon fitted inside a 24 by 24 box, for the pictures that were drawn on a 24px grid.
  const fa24 = (name) => {
    const [w, h, d] = (window.FA || {})[name] || [512, 512, ""];
    const k = 19 / Math.max(w, h);
    return `<path transform="translate(${((24 - w * k) / 2).toFixed(2)} ${((24 - h * k) / 2).toFixed(2)}) scale(${k.toFixed(4)})" d="${d}"/>`;
  };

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

  /* One illustration per week, drawn for a dark navy panel (320 x 150). */
  const F = 'font-family="Baloo 2, Trebuchet MS, sans-serif" font-weight="700"';
  const ART = {
    // Week 1: a first Python program and what it prints.
    1: () => `
        <rect x="22" y="18" width="186" height="114" rx="12" fill="#FFFFFF" fill-opacity=".08" stroke="#FFFFFF" stroke-opacity=".45" stroke-width="2.5"/>
        <circle cx="38" cy="34" r="4" fill="#FF6B57"/><circle cx="52" cy="34" r="4" fill="#FFD23F"/><circle cx="66" cy="34" r="4" fill="#FFFFFF" fill-opacity=".6"/>
        <path d="M22 46 h186" stroke="#FFFFFF" stroke-opacity=".3" stroke-width="2"/>
        <text x="36" y="70" font-family="JetBrains Mono, ui-monospace, Menlo, Consolas, monospace" font-weight="700" font-size="13" fill="#FFFFFF">name = <tspan fill="#FFD23F">input</tspan>()</text>
        <text x="36" y="92" font-family="JetBrains Mono, ui-monospace, Menlo, Consolas, monospace" font-weight="700" font-size="13" fill="#FFFFFF"><tspan fill="#FFD23F">print</tspan>("Hi " + name)</text>
        <rect x="36" y="104" width="9" height="16" rx="2" fill="#FFD23F"/>
        <path d="M214 75 h22 m-7 -7 7 7 -7 7" fill="none" stroke="#FFD23F" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="244" y="54" width="62" height="42" rx="10" fill="#FFD23F"/><text x="275" y="81" text-anchor="middle" ${F} font-size="16" fill="#13294B">Hi Fox</text>`,
    // Week 2: a vault dial and three guesses: too low, too high, cracked.
    2: () => {
      const ticks = Array.from({ length: 12 }, (_, i) => { const a = (Math.PI / 6) * i; return `<path d="M${(96 + 44 * Math.cos(a)).toFixed(1)} ${(75 + 44 * Math.sin(a)).toFixed(1)} L${(96 + 52 * Math.cos(a)).toFixed(1)} ${(75 + 52 * Math.sin(a)).toFixed(1)}" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>`; }).join("");
      const row = (y, n, mark, on) => `<rect x="188" y="${y}" width="110" height="28" rx="8" fill="${on ? "#FFD23F" : "#FFFFFF"}" fill-opacity="${on ? 1 : 0.1}" stroke="#FFFFFF" stroke-opacity="${on ? 0 : 0.35}"/>
        <text x="204" y="${y + 19}" ${F} font-size="15" fill="${on ? "#13294B" : "#FFFFFF"}">${n}</text>
        <text x="286" y="${y + 19}" text-anchor="end" ${F} font-size="13" fill="${on ? "#13294B" : "#FFFFFF"}" fill-opacity="${on ? 1 : 0.85}">${mark}</text>`;
      return `<circle cx="96" cy="75" r="60" fill="#2F6FEB" fill-opacity=".22" stroke="#FFFFFF" stroke-opacity=".5" stroke-width="2.5"/>
        ${ticks}
        <circle cx="96" cy="75" r="30" fill="#13294B" stroke="#FFD23F" stroke-width="3.5"/>
        <path d="M96 75 L112 55" stroke="#FFD23F" stroke-width="5" stroke-linecap="round"/><circle cx="96" cy="75" r="7" fill="#FFD23F"/>
        ${row(22, "12", "too low", false)}${row(60, "17", "too high", false)}${row(98, "15", "cracked!", true)}`;
    },
    // Week 3: a Caesar cipher wheel and a locked message.
    3: () => {
      const ring = (letters, r, color) => [...letters].map((ch, i) => { const a = (Math.PI / 4) * i - Math.PI / 2; return `<text x="${(104 + r * Math.cos(a)).toFixed(1)}" y="${(80 + r * Math.sin(a)).toFixed(1)}" text-anchor="middle" ${F} font-size="13" fill="${color}">${ch}</text>`; }).join("");
      return `<circle cx="104" cy="75" r="58" fill="#2F6FEB" fill-opacity=".22" stroke="#FFFFFF" stroke-opacity=".5" stroke-width="2.5"/>
        <circle cx="104" cy="75" r="38" fill="#13294B" stroke="#FFD23F" stroke-width="2.5"/>
        ${ring("ABCDEFGH", 48, "#FFFFFF")}${ring("DEFGHIJK", 28, "#FFD23F")}
        <rect x="95" y="72" width="18" height="14" rx="4" fill="#FFD23F"/><path d="M99 72 v-4 a5 5 0 0 1 10 0 v4" fill="none" stroke="#FFD23F" stroke-width="3"/>
        <rect x="196" y="28" width="104" height="32" rx="9" fill="#FFFFFF" fill-opacity=".1" stroke="#FFFFFF" stroke-opacity=".4"/><text x="248" y="50" text-anchor="middle" ${F} font-size="16" letter-spacing="3" fill="#FFFFFF">HELLO</text>
        <path d="M248 66 v14 m-6 -6 6 6 6 -6" fill="none" stroke="#FFD23F" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="196" y="88" width="104" height="32" rx="9" fill="#FFD23F"/><text x="248" y="110" text-anchor="middle" ${F} font-size="16" letter-spacing="3" fill="#13294B">KHOOR</text>
        <text x="248" y="138" text-anchor="middle" ${F} font-size="12" fill="#FFFFFF" fill-opacity=".7">shift 3</text>`;
    },
    // Week 4: a password box and a strength meter.
    4: () => `
        <rect x="24" y="24" width="272" height="42" rx="11" fill="#FFFFFF"/>
        ${Array.from({ length: 12 }, (_, i) => `<circle cx="${46 + i * 17}" cy="45" r="5" fill="#13294B"/>`).join("")}
        <path d="M262.5 43 v-5.5 a7.5 7.5 0 0 1 15 0 v5.5" fill="none" stroke="#13294B" stroke-width="4" stroke-linecap="round"/>
        <rect x="257" y="42" width="26" height="19" rx="5" fill="#2F6FEB" stroke="#13294B" stroke-width="2.5"/>
        <circle cx="270" cy="50" r="2.6" fill="#FFFFFF"/><path d="M270 51 v4.5" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
        ${[0, 1, 2, 3].map((i) => `<rect x="${24 + i * 54}" y="80" width="46" height="14" rx="7" fill="${i < 3 ? "#FFD23F" : "#FFFFFF"}" fill-opacity="${i < 3 ? 1 : 0.18}"/>`).join("")}
        <text x="296" y="93" text-anchor="end" ${F} font-size="15" fill="#FFFFFF">3 of 4</text>
        ${[["12+ long", 33], ["a number", 126], ["not common", 218]].map(([t, x]) => `<circle cx="${x}" cy="120" r="9" fill="#FFD23F"/><path d="M${x - 5} 120 l4 4 6 -8" fill="none" stroke="#13294B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="${x + 15}" y="124.5" ${F} font-size="12" fill="#FFFFFF">${t}</text>`).join("")}`,
    // Week 5: a trick message with a warning, and a shield that stops it.
    5: () => `
        <rect x="22" y="26" width="160" height="100" rx="12" fill="#FFFFFF"/>
        <circle cx="42" cy="46" r="9" fill="#2F6FEB" fill-opacity=".25"/><rect x="58" y="40" width="66" height="6" rx="3" fill="#13294B" fill-opacity=".75"/><rect x="58" y="50" width="40" height="5" rx="2.5" fill="#13294B" fill-opacity=".3"/>
        <rect x="34" y="66" width="136" height="6" rx="3" fill="#13294B" fill-opacity=".22"/><rect x="34" y="78" width="104" height="6" rx="3" fill="#13294B" fill-opacity=".22"/>
        <rect x="34" y="94" width="92" height="22" rx="7" fill="#FF6B57"/><text x="80" y="109" text-anchor="middle" ${F} font-size="11" fill="#13294B">CLICK NOW!!!</text>
        <circle cx="180" cy="28" r="15" fill="#FFD23F" stroke="#13294B" stroke-width="4"/><path d="M180 20 v10" stroke="#13294B" stroke-width="4" stroke-linecap="round"/><circle cx="180" cy="35.5" r="2.4" fill="#13294B"/>
        <g transform="translate(206 22) scale(.46)"><path d="${SHIELD}" fill="#2F6FEB" stroke="#FFFFFF" stroke-width="10" stroke-linejoin="round"/><path d="M62 112 l28 28 50 -58" fill="none" stroke="#FFD23F" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/></g>`,
    // Week 6: showcase day, a certificate with a star.
    6: () => `
        ${[[34, 30, "#FFD23F"], [58, 96, "#2F6FEB"], [26, 70, "#FFFFFF"], [286, 40, "#FFD23F"], [270, 108, "#FF6B57"], [298, 78, "#FFFFFF"], [70, 44, "#FF6B57"], [252, 22, "#2F6FEB"]].map(([x, y, c], i) => i % 2 ? `<rect x="${x}" y="${y}" width="9" height="9" rx="2.5" fill="${c}"/>` : `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`).join("")}
        <rect x="90" y="22" width="140" height="100" rx="12" fill="#FFFFFF"/>
        <rect x="100" y="32" width="120" height="80" rx="7" fill="none" stroke="#2F6FEB" stroke-width="2.5" stroke-opacity=".5"/>
        <path d="M160 40 l8.2 16.9 18.6 2.6 -13.5 13 3.3 18.5 -16.6 -8.9 -16.6 8.9 3.3 -18.5 -13.5 -13 18.6 -2.6 z" fill="#FFD23F" stroke="#13294B" stroke-width="3.5" stroke-linejoin="round"/>
        <rect x="124" y="97" width="72" height="6" rx="3" fill="#13294B" fill-opacity=".3"/>
        <path d="M212 108 v26 l10 -7 10 7 v-26" fill="#2F6FEB" stroke="#13294B" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="222" cy="104" r="15" fill="#FFD23F" stroke="#13294B" stroke-width="3.5"/><path d="M215 104 l5 5 9 -10" fill="none" stroke="#13294B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`
  };
  const art = (n) => `<svg class="week-art" viewBox="0 0 320 150" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">${(ART[n] || ART[1])()}</svg>`;

  /* ---------- Islands: the workshop map. Flat shapes, thick navy outlines. ----------
     An island is a flat top, a cliff under it, and a lighter ring of shallow water. */
  const INK = "#13294B";
  const LANDS = [
    { top: "#FFD23F", side: "#D9A300" },   // yellow
    { top: "#FFFFFF", side: "#A9C2EE" },   // white
    { top: "#BFD6FF", side: "#7FA6EE" }    // light blue
  ];
  // A path for a shape made of straight up/down/left/right edges, with rounded corners.
  function poly(pts, r = 16) {
    const n = pts.length; let d = "";
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
      const a = [p1[0] - Math.sign(p1[0] - p0[0]) * r, p1[1] - Math.sign(p1[1] - p0[1]) * r];
      const b = [p1[0] + Math.sign(p2[0] - p1[0]) * r, p1[1] + Math.sign(p2[1] - p1[1]) * r];
      d += `${i ? "L" : "M"}${a} Q${p1} ${b} `;
    }
    return d + "Z";
  }
  function land(pts, { color = 0, depth = 26, r = 16, ring = 20 } = {}) {
    const d = poly(pts, r), c = LANDS[color % 3];
    return `<path d="${d}" transform="translate(0 ${depth})" fill="#4C8DFF" stroke="#4C8DFF" stroke-width="${ring}" stroke-linejoin="round"/>
      <path d="${d}" transform="translate(0 ${depth})" fill="${c.side}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="${d}" fill="${c.top}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  }
  // Props that sit on islands.
  const flagProp = (x, y, h = 46, fill = "#2F6FEB", mark = "check") => `<path d="M${x} ${y} v${-h}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <rect x="${x + 1}" y="${y - h}" width="34" height="24" rx="4" fill="${fill}" stroke="${INK}" stroke-width="3"/>
    ${mark === "check" ? `<path d="M${x + 10} ${y - h + 12} l5 5 9 -10" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M${x + 20} ${y - h + 4} l-8 10 h6 l-2 7 8 -10 h-6 z" fill="#FFD23F" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>`}`;
  const signProp = (x, y, text) => `<rect x="${x + 22}" y="${y + 26}" width="8" height="26" fill="#A9C2EE" stroke="${INK}" stroke-width="3"/>
    <rect x="${x}" y="${y}" width="52" height="32" rx="6" fill="#FFFFFF" stroke="${INK}" stroke-width="3"/>
    <text x="${x + 26}" y="${y + 22}" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, Menlo, Consolas, monospace" font-weight="700" font-size="15" fill="${INK}">${text}</text>`;
  const laptopProp = (x, y) => `<rect x="${x}" y="${y}" width="150" height="96" rx="12" fill="${INK}" stroke="${INK}" stroke-width="3"/>
    <rect x="${x + 10}" y="${y + 10}" width="130" height="76" rx="6" fill="#2F6FEB"/>
    <rect x="${x + 22}" y="${y + 22}" width="62" height="14" rx="5" fill="#FFD23F"/><rect x="${x + 34}" y="${y + 42}" width="82" height="14" rx="5" fill="#FFFFFF"/><rect x="${x + 34}" y="${y + 62}" width="50" height="14" rx="5" fill="#FFFFFF"/>
    <rect x="${x - 16}" y="${y + 96}" width="182" height="16" rx="8" fill="#BFD6FF" stroke="${INK}" stroke-width="3"/>`;
  const blocksProp = (x, y) => `<rect x="${x}" y="${y}" width="86" height="24" rx="7" fill="#FFD23F" stroke="${INK}" stroke-width="3"/>
    <rect x="${x + 14}" y="${y + 24}" width="86" height="24" rx="7" fill="#2F6FEB" stroke="${INK}" stroke-width="3"/>
    <rect x="${x + 14}" y="${y + 48}" width="64" height="24" rx="7" fill="#FFFFFF" stroke="${INK}" stroke-width="3"/>`;
  const shieldProp = (x, y, k = 0.36) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="${SHIELD}" fill="#2F6FEB" stroke="${INK}" stroke-width="${3 / k}" stroke-linejoin="round"/><path d="${BOLT}" fill="#FFD23F" stroke="${INK}" stroke-width="${2.5 / k}" stroke-linejoin="round"/></g>`;
  const canProp = (x, y) => `<rect x="${x}" y="${y}" width="36" height="46" rx="7" fill="#FFFFFF" stroke="${INK}" stroke-width="3"/>
    <rect x="${x + 1.5}" y="${y + 13}" width="33" height="20" fill="#FFD23F"/><path d="M${x} ${y + 13} h36 M${x} ${y + 33} h36" stroke="${INK}" stroke-width="3"/>
    <ellipse cx="${x + 18}" cy="${y + 4}" rx="15" ry="4" fill="#BFD6FF" stroke="${INK}" stroke-width="2.5"/>`;
  const waves = (list) => list.map(([x, y, w = 44]) => `<rect x="${x}" y="${y}" width="${w}" height="14" rx="7" fill="#4C8DFF"/>`).join("");
  // Sparky placed inside another drawing.
  const bot = (x, y, w, opts = {}) => sparky(w, opts).replace("<svg ", `<svg x="${x}" y="${y}" `);

  /* The two big island scenes on either side of the homepage headline. */
  function scene(side) {
    if (side === "left") return `<svg class="scene scene-left" viewBox="0 0 440 640" aria-hidden="true" focusable="false">
      ${waves([[330, 20], [372, 48, 36], [300, 610], [40, 10, 36]])}
      ${land([[-80, 150], [230, 150], [230, 70], [350, 70], [350, 330], [190, 330], [190, 450], [-80, 450]], { depth: 44, r: 28, ring: 26 })}
      ${flagProp(300, 150, 58, "#2F6FEB", "bolt")}
      ${signProp(22, 350, "&lt;/&gt;")}
      ${bot(60, 148, 170)}
      ${land([[250, 500], [400, 500], [400, 580], [250, 580]], { color: 1, depth: 26, r: 20 })}
      ${canProp(276, 510)}${canProp(322, 516)}
      <rect x="352" y="528" width="34" height="34" rx="6" fill="#2F6FEB" stroke="${INK}" stroke-width="3"/><path d="M352 540 h34" stroke="${INK}" stroke-width="3"/>
    </svg>`;
    return `<svg class="scene scene-right" viewBox="0 0 440 640" aria-hidden="true" focusable="false">
      ${waves([[30, 40], [70, 68, 36], [330, 600], [20, 560, 36]])}
      ${land([[110, 110], [520, 110], [520, 400], [290, 400], [290, 310], [110, 310]], { color: 1, depth: 44, r: 28, ring: 26 })}
      ${laptopProp(200, 150)}
      ${blocksProp(330, 300)}
      ${shieldProp(140, 196)}
      ${land([[40, 440], [200, 440], [200, 530], [40, 530]], { depth: 26, r: 20 })}
      <g transform="translate(92 452) scale(2.3)" fill="${INK}">${fa24("padlock")}</g>
    </svg>`;
  }

  /* One island per week for the map. state: "done" plants a flag, "here" puts Sparky on it. */
  const SHAPES = [
    [[20, 22], [200, 22], [200, 112], [20, 112]],
    [[20, 22], [140, 22], [140, 48], [200, 48], [200, 112], [20, 112]],
    [[20, 46], [84, 46], [84, 22], [200, 22], [200, 112], [20, 112]]
  ];
  function island(n, state = "") {
    const W = S.weeks[n - 1], here = state === "here";
    return `<svg class="island" viewBox="0 0 220 160" aria-hidden="true" focusable="false">
      ${land(SHAPES[(n - 1) % 3], { color: n - 1, depth: 22, ring: 16 })}
      <g transform="translate(${here ? 116 : 84} 40) scale(2.3)" fill="${INK}">${fa24(W.icon)}</g>
      ${state === "done" ? flagProp(170, 62, 44) : ""}
      ${here ? bot(26, 28, 74) : ""}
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

  /* Colour a few lines of Python for showing on a page: comments, text in quotes, numbers,
     Python's own words (if, for, def) and its built-in commands (print, input). */
  const PY_WORDS = /^(?:and|def|elif|else|False|for|if|in|not|or|return|True|while)$/;
  const PY_BUILT = /^(?:input|int|len|print|range|str)$/;
  const py = (code) => code.replace(/(#.*$)|("[^"\n]*"|'[^'\n]*')|\b(\d+)\b|\b([A-Za-z_]\w*)\b|[&<>]/gm, (m, com, txt, num, word) =>
    com ? `<i class="py-c">${esc(com)}</i>` : txt ? `<i class="py-s">${esc(txt)}</i>` : num ? `<i class="py-n">${num}</i>`
      : !word ? esc(m) : PY_WORDS.test(word) ? `<i class="py-k">${word}</i>` : PY_BUILT.test(word) ? `<i class="py-b">${word}</i>` : m);

  return { esc, ph, isPh, fill, logo, icon, lucide, sparky, art, scene, island, thisWeek, weekDate, py };
})();
