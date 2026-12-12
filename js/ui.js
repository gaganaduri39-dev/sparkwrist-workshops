/* Shared bits used by every page: escaping, placeholders, logo, icons, the shield, Sparky and week artwork. */
const UI = (() => {
  const S = window.SPARK;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Escape, then mark any [placeholder] so the team can spot what's left to fill in.
  const ph = (s) => esc(s).replace(/\[[^\]]+\]/g, (m) => `<span class="ph">${m}</span>`);
  const isPh = (s) => /\[[^\]]+\]/.test(String(s));
  // Fill {items}, {bank} and {phrase} in a line of text from the top of js/content.js.
  const fill = (s) => String(s ?? "").replace(/\{items\}/g, S.foodItems).replace(/\{bank\}/g, S.foodBank).replace(/\{phrase\}/g, S.wristbandPhrase);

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
  const F = 'font-family="Bricolage Grotesque, Arial Narrow, sans-serif" font-weight="700"';
  const ART = {
    // Week 1: program the robot across the grid to the flag.
    1: () => {
      let cells = "";
      const on = { "0,2": 1, "1,2": 1, "2,2": 1, "2,1": 1, "2,0": 1, "3,0": 1, "4,0": 1, "5,0": 1 };
      for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) cells += `<rect x="${55 + c * 36}" y="${24 + r * 36}" width="30" height="30" rx="8" fill="${on[c + "," + r] ? "#2F6FEB" : "#FFFFFF"}" fill-opacity="${on[c + "," + r] ? ".55" : ".07"}" stroke="#FFFFFF" stroke-opacity=".16"/>`;
      return `${cells}
        <path d="M70 111 H142 V39 H240" fill="none" stroke="#FFD23F" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="1 9"/>
        <path d="M250 50 V27" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/><path d="M251 28 h15 l-4 6 4 6 h-15 z" fill="#FFD23F"/>
        <path d="M70 99 v-6" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="91" r="3" fill="#FFD23F"/>
        <rect x="57" y="99" width="26" height="22" rx="8" fill="#2F6FEB" stroke="#FFFFFF" stroke-width="2.5"/><rect x="61" y="104" width="18" height="11" rx="5" fill="#13294B"/><circle cx="66" cy="109.5" r="2.4" fill="#FFD23F"/><circle cx="74" cy="109.5" r="2.4" fill="#FFD23F"/>
        <g fill="#13294B"><rect x="96" y="103" width="18" height="16" rx="5" fill="#FFD23F"/><path d="M101 111 h8 m-3 -3 3 3 -3 3" fill="none" stroke="#13294B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="133" y="67" width="18" height="16" rx="5" fill="#FFD23F"/><path d="M142 79 v-8 m-3 3 3 -3 3 3" fill="none" stroke="#13294B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="187" y="31" width="18" height="16" rx="5" fill="#FFD23F"/><path d="M192 39 h8 m-3 -3 3 3 -3 3" fill="none" stroke="#13294B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    },
    // Week 2: a loop draws a hexagon, one side at a time.
    2: () => {
      const pts = [0, 1, 2, 3, 4, 5].map((i) => [160 + 40 * Math.cos((Math.PI / 3) * i - Math.PI / 2), 75 + 40 * Math.sin((Math.PI / 3) * i - Math.PI / 2)].map((v) => v.toFixed(1)));
      const dots = pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#13294B" stroke="#FFFFFF" stroke-width="2.5"/>`).join("");
      return `<circle cx="160" cy="75" r="60" fill="#2F6FEB" fill-opacity=".18"/>
        <path d="M160 15 A60 60 0 1 1 108 45" fill="none" stroke="#FFD23F" stroke-width="5" stroke-linecap="round"/><path d="M116 31 L100 40.5 L115 50 z" fill="#FFD23F" stroke="#FFD23F" stroke-width="3" stroke-linejoin="round"/>
        <path d="M${pts.slice(0, 6).map((p) => p.join(" ")).join(" L")}" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M${pts[5].join(" ")} L${pts[0].join(" ")}" stroke="#FFD23F" stroke-width="4.5" stroke-dasharray="2 8" stroke-linecap="round"/>
        ${dots}<circle cx="${pts[5][0]}" cy="${pts[5][1]}" r="7" fill="#FFD23F" stroke="#13294B" stroke-width="2.5"/>
        <rect x="14" y="40" width="74" height="28" rx="8" fill="#FFD23F"/><text x="51" y="59" text-anchor="middle" ${F} font-size="14" fill="#13294B">repeat 6</text>
        <rect x="26" y="74" width="70" height="26" rx="8" fill="#2F6FEB" stroke="#FFFFFF" stroke-opacity=".35"/><text x="61" y="92" text-anchor="middle" ${F} font-size="13" fill="#FFFFFF">move 50</text>
        <rect x="26" y="104" width="70" height="26" rx="8" fill="#2F6FEB" stroke="#FFFFFF" stroke-opacity=".35"/><text x="61" y="122" text-anchor="middle" ${F} font-size="13" fill="#FFFFFF">turn 60</text>
        <path d="M18 68 V124 h8" fill="none" stroke="#FFD23F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${238 + (i % 3) * 24}" y="${52 + Math.floor(i / 3) * 24}" width="16" height="16" rx="5" fill="${i < 4 ? "#FFD23F" : "#FFFFFF"}" fill-opacity="${i < 4 ? 1 : 0.18}"/>`).join("")}
        <text x="270" y="118" text-anchor="middle" ${F} font-size="13" fill="#FFFFFF" fill-opacity=".8">4 of 6</text>`;
    },
    // Week 3: if the apple touches the basket, then score a point.
    3: () => `
        <rect x="20" y="30" width="158" height="34" rx="9" fill="#FFD23F"/><text x="34" y="52" ${F} font-size="14" fill="#13294B">if apple hits basket</text>
        <path d="M30 64 V108 h10" fill="none" stroke="#FFD23F" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="42" y="72" width="112" height="30" rx="9" fill="#2F6FEB" stroke="#FFFFFF" stroke-opacity=".35"/><text x="56" y="92" ${F} font-size="14" fill="#FFFFFF">score + 1</text>
        <rect x="42" y="108" width="112" height="26" rx="9" fill="#FFFFFF" fill-opacity=".1" stroke="#FFFFFF" stroke-opacity=".3"/><text x="56" y="126" ${F} font-size="13" fill="#FFFFFF" fill-opacity=".85">new apple</text>
        <path d="M244 18 v10 M244 36 v8" stroke="#FFFFFF" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>
        <circle cx="244" cy="66" r="15" fill="#FF6B57" stroke="#13294B" stroke-width="3"/><path d="M244 52 q2 -8 9 -9" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/><circle cx="239" cy="61" r="3.5" fill="#FFFFFF" fill-opacity=".6"/>
        <path d="M206 98 v14 a14 14 0 0 0 14 14 h48 a14 14 0 0 0 14 -14 v-14" fill="#FFFFFF" fill-opacity=".12" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
        <path d="M200 98 h88" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/><path d="M220 110 v6 M244 110 v6 M268 110 v6" stroke="#FFFFFF" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>
        <circle cx="290" cy="38" r="17" fill="#FFD23F"/><text x="290" y="44" text-anchor="middle" ${F} font-size="16" fill="#13294B">+1</text>`,
    // Week 4: a Caesar cipher wheel and a locked message.
    4: () => {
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
    <text x="${x + 26}" y="${y + 22}" text-anchor="middle" font-family="ui-monospace, Menlo, Consolas, monospace" font-weight="700" font-size="15" fill="${INK}">${text}</text>`;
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
      <g transform="translate(92 452) scale(2.3)" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${PATHS.padlock}</g>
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
      <g transform="translate(${here ? 116 : 84} 40) scale(2.3)" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${PATHS[W.icon] || ""}</g>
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

  return { esc, ph, isPh, fill, logo, icon, shield, sparky, art, scene, island, thisWeek, weekDate };
})();
