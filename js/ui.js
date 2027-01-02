/* Shared bits used by every page: escaping, placeholders, logo, icons, Sparky and week artwork. */
const UI = (() => {
  const S = window.SPARK;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Escape, then mark any [placeholder] so the team can spot what's left to fill in.
  // Highlight [placeholders]. Brackets right after a word, like flags[0] in a Python lesson, are code, not placeholders.
  const ph = (s) => esc(s).replace(/(^|[^\w\])])\[[^\]]+\]/g, (m, pre) => `${pre}<span class="ph">${m.slice(pre.length)}</span>`);
  const isPh = (s) => /\[[^\]]+\]/.test(String(s));
  // Lesson words with `code` in backticks: the code gets the mono chip (shadcn's typography "inline code").
  const CODE = "rounded bg-muted px-[0.3rem] py-[0.15rem] font-mono text-[0.9em] [font-variant-ligatures:none] [overflow-wrap:anywhere]";
  const code = (s) => `<code class="${CODE}">${esc(s)}</code>`;
  const md = (s) => String(s ?? "").split(/(`[^`]+`)/).map((t) => t.length > 2 && t[0] === "`" ? code(t.slice(1, -1)) : ph(t)).join("");
  // Fill {items}, {bank} and {phrase} in a line of text from the top of js/content.js.
  const fill = (s) => String(s ?? "").replace(/\{items\}/g, S.foodItems).replace(/\{bank\}/g, S.foodBank).replace(/\{phrase\}/g, S.wristbandPhrase);

  /* The logo: two equal bands clasped into an S (a wristband closing), then the name set in Figtree ExtraBold, as
     outlines. The first S came from Figma's vector generator and was squared to a 45 degree grid. Files for print and
     slides: assets/logo.svg, logo-white.svg, logo-mark.svg. Colours follow the surface: css/sw.css .logo. */
  const MARK = "M96 0H320L256 64H117L85 96L181 192L138.5 234.5L0 96ZM224 320H0L64 256H203L235 224L139 128L181.5 85.5L320 224Z";
  const mark = (size = 24) => `<svg class="logo-only" viewBox="0 0 320 320" width="${size}" height="${size}" aria-hidden="true" focusable="false"><path fill="currentColor" d="${MARK}"/></svg>`;
  const logo = () => S.logoImage
    ? `<img src="${esc(S.logoImage)}" alt="SparkWrist Workshops">`
    : `<svg class="logo-svg" viewBox="0 0 874 150" aria-hidden="true" focusable="false"><path class="logo-mark" transform="translate(0 9) scale(0.4125)" d="M96 0H320L256 64H117L85 96L181 192L138.5 234.5L0 96ZM224 320H0L64 256H203L235 224L139 128L181.5 85.5L320 224Z"/><path class="logo-name" transform="translate(166 25)" d="M44 101.71Q36.71 101.71 30.07 99.79Q23.43 97.86 18.07 94.50Q12.71 91.14 9.29 86.93Q5.86 82.71 5 77.86L27.71 71.43Q29.29 75.57 33.21 78.64Q37.14 81.71 43.14 81.86Q49 82 52.93 79.14Q56.86 76.29 56.86 71.71Q56.86 68.14 54.07 65.43Q51.29 62.71 46.14 61.29L32 57.71Q24.57 55.86 19.07 51.86Q13.57 47.86 10.50 42.07Q7.43 36.29 7.43 28.86Q7.43 14.43 17 6.36Q26.57-1.71 44-1.71Q53.57-1.71 60.71 0.93Q67.86 3.57 72.93 8.71Q78 13.86 81 21.57L58.43 28.29Q57.29 24.43 53.50 21.29Q49.71 18.14 43.71 18.14Q37.71 18.14 34.36 20.86Q31 23.57 31 28.71Q31 32.29 33.71 34.64Q36.43 37 41.14 38.14L55.29 41.71Q67.43 44.71 74.21 52.93Q81 61.14 81 71.57Q81 81 76.64 87.71Q72.29 94.43 64 98.07Q55.71 101.71 44 101.71M112.14 128.57L89.86 128.57L89.86 28.57L110.86 28.57L111.71 37.71Q115.14 32.43 120.36 29.64Q125.57 26.86 132.43 26.86Q142.43 26.86 149.71 31.36Q157 35.86 160.86 44.21Q164.71 52.57 164.71 64.29Q164.71 75.86 160.86 84.29Q157 92.71 149.71 97.21Q142.43 101.71 132.43 101.71Q125.71 101.71 120.64 99.07Q115.57 96.43 112.14 91.43L112.14 128.57M126.71 81.14Q131 81.14 134.29 79Q137.57 76.86 139.57 73.07Q141.57 69.29 141.57 64.29Q141.57 59.29 139.71 55.50Q137.86 51.71 134.50 49.57Q131.14 47.43 126.86 47.43Q122.57 47.43 119.21 49.57Q115.86 51.71 114 55.57Q112.14 59.43 112.14 64.29Q112.14 69.29 114 73.07Q115.86 76.86 119.14 79Q122.43 81.14 126.71 81.14M194.29 101.71Q181.57 101.71 174.57 96Q167.57 90.29 167.57 79.86Q167.57 68.57 174.86 63Q182.14 57.43 195.29 57.43L212.71 57.43Q212 51.71 209.36 48.50Q206.71 45.29 200.86 45.29Q196.86 45.29 193.86 47.14Q190.86 49 188.71 52.29L169.29 45.86Q171.71 40.57 175.93 36.29Q180.14 32 186.29 29.43Q192.43 26.86 200.57 26.86Q211.71 26.86 219.43 31Q227.14 35.14 231 42.57Q234.86 50 234.86 60.14L234.57 100L213.71 100L213.43 92.71Q210.57 97.14 205.71 99.43Q200.86 101.71 194.29 101.71M199.14 84.86Q203.29 84.86 206.43 83.14Q209.57 81.43 211.36 78.50Q213.14 75.57 213.14 72.14L213.14 71.71L203.71 71.71Q196.57 71.71 193.43 73.71Q190.29 75.71 190.29 79.29Q190.29 81.86 192.64 83.36Q195 84.86 199.14 84.86M266.43 100L244.14 100L244.14 28.57L266.43 28.57L266.43 41.86Q270.86 35.14 277.71 31.71Q284.57 28.29 291.71 28.29L291.71 50Q285.14 50 279.36 51.43Q273.57 52.86 270 55.79Q266.43 58.71 266.43 63.29M319 100L296.71 100L296.71 0L319 0L319 52.57L340.57 28.57L366.71 28.57L339.71 59.43L368.57 100L342.71 100L325.57 75.57L319 82.86M419.57 100L395.71 100L366.57 0L390 0L408 64.57L425.14 0L448 0L465.43 63.43L483.29 0L506.71 0L477.43 100L453.43 100L436.57 35.71M530.71 100L508.43 100L508.43 28.57L530.71 28.57L530.71 41.86Q535.14 35.14 542 31.71Q548.86 28.29 556 28.29L556 50Q549.43 50 543.64 51.43Q537.86 52.86 534.29 55.79Q530.71 58.71 530.71 63.29M584.57 100L562.29 100L562.29 28.57L584.57 28.57L584.57 100M573.43 19.43Q568.43 19.43 564.64 15.64Q560.86 11.86 560.86 6.86Q560.86 1.57 564.64-2.07Q568.43-5.71 573.43-5.71Q578.57-5.71 582.29-2.07Q586 1.57 586 6.86Q586 11.86 582.29 15.64Q578.57 19.43 573.43 19.43M623 101.71Q616 101.71 609.93 99.64Q603.86 97.57 599.43 93.79Q595 90 592.86 84.57L611.14 76.86Q613 80.57 616.29 82.36Q619.57 84.14 623 84.14Q626.57 84.14 628.57 82.93Q630.57 81.71 630.57 79.57Q630.57 77.29 628.50 76Q626.43 74.71 622.57 73.71L616.43 72.14Q606.43 69.57 601.07 63.64Q595.71 57.71 595.71 49.86Q595.71 38.86 603.29 32.86Q610.86 26.86 624.29 26.86Q631.86 26.86 637.64 28.86Q643.43 30.86 647.36 34.50Q651.29 38.14 653 43L635.29 50.29Q634.29 47.43 631.21 45.93Q628.14 44.43 624.43 44.43Q621.29 44.43 619.57 45.79Q617.86 47.14 617.86 49.43Q617.86 51.14 619.93 52.36Q622 53.57 626 54.57L633.57 56.43Q640.29 58.14 644.86 61.64Q649.43 65.14 651.71 69.79Q654 74.43 654 79.71Q654 86.43 650.07 91.36Q646.14 96.29 639.14 99Q632.14 101.71 623 101.71M691 101.71Q678.29 101.71 672.07 95.64Q665.86 89.57 665.86 78.29L665.86 47.29L654.71 47.29L654.71 28.57L665.86 28.57L665.86 6.29L688.14 6.29L688.14 28.57L704.43 28.57L704.43 47.29L688.14 47.29L688.14 72.71Q688.14 77 689.71 79Q691.29 81 694.57 81Q695.86 81 697.57 80.36Q699.29 79.71 700.71 78.71L708.43 95Q705 97.86 700.21 99.79Q695.43 101.71 691 101.71"/></svg><span class="sr">SparkWrist Workshops</span>`;

  /* Icons: our own set (js/sw-icons.js, window.SWI / window.swIcon, see design/icons/README.md).
     UI.icon(name, size, cls) takes one of OUR names. (A name our set does not have falls back to
     window.FA if a page still loads js/icons.js; app.html does not.) */
  let uid = 0;
  const icon = (name, size = 24, cls = "") => {
    if (window.SWI && window.swIcon && Object.prototype.hasOwnProperty.call(window.SWI, name)) {
      const svg = window.swIcon(name, size);
      return cls ? svg.replace('class="ic"', `class="ic ${esc(cls)}"`) : svg;
    }
    const [w, h, d] = (window.FA || {})[name] || [512, 512, ""];
    return `<svg class="ic ${cls}" viewBox="0 0 ${w} ${h}" width="${Math.round((size * w) / h)}" height="${size}" aria-hidden="true" focusable="false" fill="currentColor"><path d="${d}"/></svg>`;
  };

  /* Chrome icons inside the learning site's controls (buttons, menus, alerts, table cells).
     The owner chose OUR icon set (js/sw-icons.js, window.SWI) over Lucide, so UI.lucide(name, cls) keeps its
     name and its call sites, but every Lucide name the app uses is answered with the matching icon from our
     set. This table is the one place that says which. The <svg> wrapper is the one Lucide's files have
     (24 x 24, no fill, currentColor, 2px stroke, round caps and joins), so Basecoat sizes it the same way
     (18px in buttons, 16px in menu rows and alerts); a "size-5" or "h-4 w-4" in cls still changes it.
     A name that is not in the table returns "": add it here, and if our set has no icon for it, add one to
     js/sw-icons.js the way design/icons/README.md says (adapt, never free-hand).
     The practice inbox (js/inbox.js, the shadcn Mail port) keeps its own Lucide icons. */
  const CHROME = {
    "arrow-down": "arrow-down", "arrow-left": "back", "arrow-right": "arrow", "arrow-up": "arrow-up",
    "arrow-up-down": "sort", "book-open": "book", "calendar": "calendar", "check": "check",
    "chevron-down": "angle-down", "chevron-left": "angle-left", "chevron-right": "angle-right", "chevron-up": "angle-up",
    "chevrons-left": "angles-left", "chevrons-right": "angles-right", "chevrons-up-down": "sort",
    "circle": "circle", "circle-alert": "warn", "circle-check": "circle-check", "circle-dashed": "circle-dashed",
    "circle-dot": "circle-dot", "circle-help": "info", "circle-plus": "plus", "circle-x": "circle-x",
    "clipboard-list": "clipboard", "clock": "clock", "code": "code", "copy": "copy", "download": "download",
    "ellipsis": "dots", "eye": "eye", "eye-off": "eye-off", "flag": "flag", "house": "home", "info": "info",
    "key-round": "key", "lightbulb": "lightbulb", "list-checks": "list", "loader-circle": "spinner", "lock": "padlock",
    "log-out": "logout", "mail": "mail", "map-pin": "pin", "menu": "bars", "message-square": "chat", "minus": "minus",
    "play": "play", "plus": "plus", "presentation": "laptop", "printer": "print", "rotate-ccw": "loop",
    "search": "search", "settings": "gears", "shield-check": "shield", "sliders-horizontal": "gears",
    "sparkles": "sparkle", "square": "square", "star": "star", "terminal": "terminal", "timer": "clock",
    "trash-2": "trash", "triangle-alert": "warn", "undo-2": "back", "user": "user", "users": "people", "x": "xmark"
  };
  const lucide = (name, cls = "") => {
    const own = CHROME[name], inner = own && window.SWI ? window.SWI[own] : "";
    return inner
      ? `<svg class="ic ic-${own}${cls ? " " + esc(cls) : ""}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${inner}</svg>`
      : "";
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

  /* Colour a few lines of Python that are shown, not edited (the code windows on learn.html and food.html call
     UI.py). Real software only: CodeMirror's Lezer Python parser (SWEditor.highlight in vendor/codemirror/cm.js)
     when the page loads it; a page that does not load it shows the code plain. The old hand-written colourer
     was removed with the other home-made pieces, but these two pages still call UI.py, so it has to exist. */
  const py = (code) => (window.SWEditor && typeof window.SWEditor.highlight === "function"
    ? window.SWEditor.highlight(String(code ?? "")) : esc(code));

  return { esc, ph, isPh, md, code, fill, logo, mark, icon, lucide, sparky, thisWeek, weekDate, py };
})();
