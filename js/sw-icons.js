/* SparkWrist icons, (c) SparkWrist Workshops.
   Our own set for sparkwrist.xyz on a 24x24 grid: 2px stroke, round caps and joins,
   currentColor, soft 3px corners on boxes, straight "spark" marks. The first 61 are original
   drawings; the chrome icons at the end are our own marks turned or doubled, and eight adapted
   from Lucide (ISC, https://lucide.dev) and re-fitted to this grid. Sources: design/icons/README.md
   How to add one: design/icons/README.md
   Use: swIcon("check")            -> decorative 20px icon (aria-hidden)
        swIcon("warn", 24, "Warning") -> labelled icon (role="img" + <title>) */
(function () {
  var SWI = {
    "angle-right": '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
    "xmark": '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    "bars": '<path d="M4 6.5h16M4 12h16M4 17.5h10"/>',
    "laptop": '<rect x="4.5" y="4.5" width="15" height="11" rx="2.5"/><path d="M2.5 19.5h19"/>',
    "loop": '<path d="M10 18H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-3M16.5 15.5 14 18l2.5 2.5"/>',
    "blocks": '<rect x="3.5" y="12" width="8.5" height="8.5" rx="2"/><rect x="12" y="12" width="8.5" height="8.5" rx="2"/><rect x="7.75" y="3.5" width="8.5" height="8.5" rx="2"/>',
    "padlock": '<rect x="4.5" y="10.5" width="15" height="10.5" rx="3"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2.5"/>',
    "shield": '<path d="M12 2.75 19.5 5.5v6c0 4.7-3.1 8.2-7.5 9.75C7.6 19.7 4.5 16.2 4.5 11.5v-6z"/>',
    "star": '<path d="M12 3.4L14.53 9.22L20.84 9.83L16.09 14.03L17.47 20.22L12 17L6.53 20.22L7.91 14.03L3.16 9.83L9.47 9.22Z"/>',
    "arrow": '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
    "back": '<path d="M19.5 12h-15M10.5 6l-6 6 6 6"/>',
    "check": '<path d="M4.5 12.5 9 17l9.5-11.5"/>',
    "clock": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5h4"/>',
    "pin": '<path d="M12 21s-7-6-7-11.5a7 7 0 0 1 14 0C19 15 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    "people": '<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0M15.5 4.7a3.5 3.5 0 0 1 0 6.6M17.5 14.4A6 6 0 0 1 21 20"/>',
    "calendar": '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/><circle cx="15.75" cy="15.25" r="1.4" fill="currentColor" stroke="none"/>',
    "print": '<path d="M7 17H6a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-1M7 9V5a1.5 1.5 0 0 1 1.5-1.5h7A1.5 1.5 0 0 1 17 5v4"/><rect x="7" y="14" width="10" height="7" rx="1.5"/><circle cx="17.25" cy="12" r="1" fill="currentColor" stroke="none"/>',
    "mail": '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M6.5 9l5.5 4 5.5-4"/>',
    "plus": '<path d="M12 5v14M5 12h14"/>',
    "minus": '<path d="M5 12h14"/>',
    "key": '<circle cx="7.5" cy="16.5" r="4"/><path d="M10.4 13.6 20 4M16.75 7.25l2.5 2.5M14.25 9.75l2 2"/>',
    "flag": '<path d="M5 21V3.5M5 4.5h12.5l-3 4.25 3 4.25H5"/>',
    "bug": '<rect x="7" y="7.5" width="10" height="13.5" rx="5"/><path d="M9 7.5a3 3 0 0 1 6 0M12 12.5V21M7 12.5H4M20 12.5h-3M7 17l-2.75 1.5M17 17l2.75 1.5M9.5 4.75 8 3.25M14.5 4.75 16 3.25"/>',
    "can": '<ellipse cx="12" cy="6.5" rx="7" ry="2.5"/><path d="M5 6.5v11c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-11M10.5 6.5h3"/><path d="M12 16.25c-1.6-1-2.75-2-2.75-3.25a1.4 1.4 0 0 1 2.75-.4 1.4 1.4 0 0 1 2.75.4c0 1.25-1.15 2.25-2.75 3.25z"/>',
    "band": '<path d="M3 10.5c0-2.75 4-5 9-5s9 2.25 9 5v3c0 2.75-4 5-9 5s-9-2.25-9-5z"/><path d="M3 10.5c0 2.75 4 5 9 5s9-2.25 9-5M6.25 9.75c1.3-1 3.4-1.6 5.75-1.6s4.45.6 5.75 1.6"/>',
    "trophy": '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4.5v1a3.5 3.5 0 0 0 3 3.45M17 6h2.5v1a3.5 3.5 0 0 1-3 3.45M12 14v6.5M8.5 20.5h7"/>',
    "code": '<path d="M8 7 3.5 12 8 17M16 7l4.5 5-4.5 5M13.5 5l-3 14"/>',
    "terminal": '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9.5l3 2.5-3 2.5M12.5 15H17"/>',
    "secret": '<path d="M3 11.5h18M6 11.5l1.6-6.2a1.5 1.5 0 0 1 1.9-1.05l2.5.75 2.5-.75a1.5 1.5 0 0 1 1.9 1.05L18 11.5"/><circle cx="7.5" cy="16.75" r="2.75"/><circle cx="16.5" cy="16.75" r="2.75"/><path d="M10.25 16.5c1.1-.7 2.4-.7 3.5 0"/>',
    "fish": '<path d="M21 12c-1.8 3.6-4.8 5.5-8 5.5-3 0-5.5-1.8-7-5.5 1.5-3.7 4-5.5 7-5.5 3.2 0 6.2 1.9 8 5.5zM6 12 2.75 8.5v7z"/><circle cx="16.25" cy="11" r="1.1" fill="currentColor" stroke="none"/>',
    "list": '<circle cx="5" cy="6.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="5" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="5" cy="17.5" r="1.3" fill="currentColor" stroke="none"/><path d="M9.5 6.5h10M9.5 12h10M9.5 17.5h10"/>',
    "branch": '<circle cx="6" cy="5.5" r="2.5"/><circle cx="6" cy="18.5" r="2.5"/><circle cx="18" cy="7.5" r="2.5"/><path d="M6 8v8M18 10c0 4.5-12 1.5-12 6"/>',
    "cube": '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',
    "phone": '<rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path d="M10.5 18h3"/>',
    "certificate": '<path d="M11.5 17H5.5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h13a3 3 0 0 1 3 3v5M6.5 8.5h11M6.5 12.25h4"/><circle cx="17" cy="15.5" r="3"/><path d="M15.25 18v3.5l1.75-1 1.75 1V18"/>',
    "circle-check": '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.75 2.75L16 9"/>',
    "square": '<rect x="4" y="4" width="16" height="16" rx="3"/>',
    "clipboard": '<path d="M15.5 4.5h.5a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-11a3 3 0 0 1 3-3h.5"/><rect x="8.5" y="2.5" width="7" height="4" rx="1.5"/><path d="M9 12h6M9 16h4"/>',
    "python": '<rect x="12" y="3" width="8" height="5" rx="2.5"/><path d="M12 5.5h-.75C9.4 5.5 8.5 6.5 8.5 8.25V10c0 1.2-.75 2-2.25 2 1.5 0 2.25.8 2.25 2v1.75c0 1.75.9 2.75 2.75 2.75H15c1.4 0 2.5 1.1 2.5 2.5"/><circle cx="16.75" cy="5.5" r="1" fill="currentColor" stroke="none"/>',
    "user-plus": '<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0M18.5 8v6M15.5 11h6"/>',
    "award": '<circle cx="12" cy="9" r="6"/><path d="M8.75 14 7.5 21l4.5-2.25L16.5 21l-1.25-7"/>',
    "graduation": '<path d="M12 4.5 2.5 9.25 12 14l9.5-4.75zM6 11.25v4.5c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M21.5 9.25v5"/>',
    "pause": '<rect x="5.5" y="4.5" width="4.5" height="15" rx="1.5"/><rect x="14" y="4.5" width="4.5" height="15" rx="1.5"/>',
    "play": '<path d="M7.5 4.75v14.5L19 12z"/>',
    "keyboard": '<rect x="2.5" y="5.5" width="19" height="13" rx="3"/><circle cx="6.75" cy="9.75" r="1" fill="currentColor" stroke="none"/><circle cx="10.25" cy="9.75" r="1" fill="currentColor" stroke="none"/><circle cx="13.75" cy="9.75" r="1" fill="currentColor" stroke="none"/><circle cx="17.25" cy="9.75" r="1" fill="currentColor" stroke="none"/><path d="M7.5 14.5h9"/>',
    "gears": '<path d="M9.8 5.62L10.08 2.95L13.92 2.95L14.2 5.62L16.43 6.91L18.87 5.81L20.8 9.14L18.63 10.71L18.63 13.29L20.8 14.86L18.87 18.19L16.43 17.09L14.2 18.38L13.92 21.05L10.08 21.05L9.8 18.38L7.57 17.09L5.13 18.19L3.2 14.86L5.37 13.29L5.37 10.71L3.2 9.14L5.13 5.81L7.57 6.91Z"/><circle cx="12" cy="12" r="2.75"/>',
    "warn": '<path d="M10.27 4.5a2 2 0 0 1 3.46 0l7.2 12.5a2 2 0 0 1-1.73 3H4.8a2 2 0 0 1-1.73-3z"/><path d="M12 9.5v4"/><circle cx="12" cy="16.9" r="1.1" fill="currentColor" stroke="none"/>',
    "login": '<path d="M14 3.5h3.5a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H14M3.5 12h11M11 8l4 4-4 4"/>',
    "hashtag": '<path d="M10 4 8.25 20M15.75 4 14 20M4.5 9h15.5M4 15h15.5"/>',
    "font": '<path d="M2.5 19.5 8 5l5.5 14.5M4.4 14.5h7.2"/><circle cx="18" cy="16.75" r="2.75"/><path d="M20.75 13.5v6"/>',
    "eye": '<path d="M2.5 12c2.2-4.3 5.6-6.5 9.5-6.5s7.3 2.2 9.5 6.5c-2.2 4.3-5.6 6.5-9.5 6.5S4.7 16.3 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    "eye-off": '<path d="M3 10c2.3 3 5.5 4.5 9 4.5s6.7-1.5 9-4.5M6.25 13l-1.5 2.5M12 14.5v3M17.75 13l1.5 2.5"/>',
    "copy": '<rect x="9" y="9" width="11.5" height="11.5" rx="3"/><path d="M15 9V6.5a3 3 0 0 0-3-3H6.5a3 3 0 0 0-3 3V12a3 3 0 0 0 3 3H9"/>',
    "external": '<path d="M19.5 14v3.5a3 3 0 0 1-3 3h-10a3 3 0 0 1-3-3v-10a3 3 0 0 1 3-3H10M14.5 3.5h6v6M20.5 3.5 11.5 12.5"/>',
    "info": '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.75" r="1.1" fill="currentColor" stroke="none"/>',
    "lightbulb": '<path d="M9 17c0-1.8-.7-2.75-1.8-4A6 6 0 1 1 16.8 13c-1.1 1.25-1.8 2.2-1.8 4zM9.5 20.5h5"/>',
    "chat": '<path d="M4 6.5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-6l-4.5 3.5v-3.5H7a3 3 0 0 1-3-3z"/>',
    "logout": '<path d="M10 3.5H6.5a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3H10M9 12h11.5M16.5 8l4 4-4 4"/>',
    "home": '<path d="M3 10.5 12 3.5l9 7M5.5 9v8.5a3 3 0 0 0 3 3h7a3 3 0 0 0 3-3V9M10 20.5v-4.5a2 2 0 0 1 4 0v4.5"/>',
    "book": '<path d="M12 6.5C10.3 5 8 4.25 5 4.25H3.5v14H5c3 0 5.3.75 7 2.25 1.7-1.5 4-2.25 7-2.25h1.5v-14H19c-3 0-5.3.75-7 2.25zM12 6.5v14"/>',
    "door": '<path d="M5.5 20.5v-14a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v14M3 20.5h18"/><circle cx="15" cy="12.5" r="1.1" fill="currentColor" stroke="none"/>',
    "sparkle": '<path d="M11 4.5c.65 4.4 2.6 6.35 7 7-4.4.65-6.35 2.6-7 7-.65-4.4-2.6-6.35-7-7 4.4-.65 6.35-2.6 7-7z"/><path d="M19 2.75v3.5M17.25 4.5h3.5"/>',
    /* Chrome icons for the learning site's controls (design/icons/README.md, "Chrome icons").
       The first group is our own marks turned or doubled (arrow, angle-right, the r=9 circle, user-plus).
       The second group is adapted from Lucide (ISC), re-fitted to our grid: r=9 circles, the 3 to 21 live
       area, 3-unit corners, straight marks on half units. */
    "arrow-up": '<path d="M12 19.5v-15M6 10.5l6-6 6 6"/>',
    "arrow-down": '<path d="M12 4.5v15M6 13.5l6 6 6-6"/>',
    "angle-left": '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
    "angle-down": '<path d="M5.5 9.5 12 16l6.5-6.5"/>',
    "angle-up": '<path d="M5.5 14.5 12 8l6.5 6.5"/>',
    "angles-left": '<path d="M11.5 5.5 5 12l6.5 6.5M18.5 5.5 12 12l6.5 6.5"/>',
    "angles-right": '<path d="M5.5 5.5 12 12l-6.5 6.5M12.5 5.5 19 12l-6.5 6.5"/>',
    "sort": '<path d="M7.5 9.5 12 5l4.5 4.5M7.5 14.5 12 19l4.5-4.5"/>',
    "circle": '<circle cx="12" cy="12" r="9"/>',
    "circle-dot": '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/>',
    "circle-dashed": '<circle cx="12" cy="12" r="9" stroke-dasharray="2.5 4.57"/>',
    "circle-x": '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
    "dots": '<circle cx="5.5" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
    "user": '<circle cx="12" cy="8" r="3.5"/><path d="M6 20a6 6 0 0 1 12 0"/>',
    "spinner": '<path d="M21 12a9 9 0 1 1-6.22-8.56"/>',
    "search": '<circle cx="10.5" cy="10.5" r="7"/><path d="M15.5 15.5l5 5"/>',
    "download": '<path d="M12 3.5v12M6.5 10l5.5 5.5 5.5-5.5M3.5 16v1.5a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3V16"/>',
    "trash": '<path d="M4 6.5h16M9 6.5v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1M6 6.5v11a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-11M10 10.5v6M14 10.5v6"/>'
  };
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function swIcon(name, size, label) {
    if (size == null) size = 20;
    label = label || "";
    var inner = SWI[name] || "";
    var a11y = label ? ' role="img" aria-label="' + esc(label) + '"' : ' aria-hidden="true"';
    var title = label ? "<title>" + esc(label) + "</title>" : "";
    return '<svg class="ic" viewBox="0 0 24 24" width="' + size + '" height="' + size +
      '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false"' +
      a11y + ">" + title + inner + "</svg>";
  }
  window.SWI = SWI;
  window.swIcon = swIcon;
})();
