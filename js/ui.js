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

  return { esc, ph, isPh, fill, logo, icon, lucide, sparky, thisWeek, weekDate, py };
})();
