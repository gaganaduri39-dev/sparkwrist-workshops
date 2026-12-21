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

  return { esc, ph, isPh, fill, logo, icon, sparky, art, scene, island, thisWeek, weekDate, py };
})();
