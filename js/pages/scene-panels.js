/* Home page: slanted panels that turn like the pages of a book.

   It is "Color Panels" from Paper Shaders (https://github.com/paper-design/shaders, Copyright 2026 Paper, Apache-2.0;
   the licence and notice are in vendor/paper-shaders). CHANGED from the original: its maths (the angle of a panel, the
   space between panels, how they fade and which one is in front) is carried over to plain page elements, so it is sharp
   on every screen and needs no graphics card. The colours, the slant (the slant of our logo) and the speed are ours.
   The panels fan out when they are first seen, then turn slowly. When it plays: js/pages/scene.js. */
(() => {
  const blue = ["#CFE0FF", "#8DB4F8", "#EAF2FF", "#2F6FEB", "#CFE0FF"];
  // beams: where each one starts in its turn. sheets: panels in a full turn (more of them = thinner)
  const HOME = { sheets: 20, beams: [0.224] }, CLOSE = { sheets: 24, beams: [0.2, 0.75] };
  // the library's own numbers: the space between panels, how far one opens, and how long it is seen (color-panels.js)
  const SPACING = 1.67, DENSITY = 3, LIFE = 0.5;
  const EVERY = 3.1;   // ours: a new panel every 3.1 seconds
  const FULL = 700;    // px, the width a panel has before it is scaled (css/main-site.css .m-sheet)
  const mod = (a, b) => ((a % b) + b) % b;
  const clamp = (v) => Math.min(1, Math.max(0, v));

  const panels = (scene) => (root) => {
    const n = scene.sheets;
    const beams = scene.beams.map((start) => {
      const cut = document.createElement("div"), beam = document.createElement("div");
      cut.className = "m-cut";
      beam.className = "m-beam";
      const side = (name) => Array.from({ length: Math.ceil((LIFE / SPACING) * n) + 1 }, (_, j) => {
        const el = document.createElement("div");
        el.className = `m-sheet m-sheet--${name}`;
        el.style.zIndex = 99 - j;   // the newest one is in front
        beam.append(el);
        return { el, color: "" };
      });
      const right = side("r"), left = side("l");
      cut.append(beam);
      root.append(cut);
      return { beam, start, right, left, size: 0 };
    });
    // turned: how far this panel has turned, 0 to LIFE
    const put = (sheet, turned, color, size) => {
      const a = (turned / DENSITY) * 2 * Math.PI;
      const reach = Math.sin(a) / (2 - Math.cos(a));
      sheet.el.style.transform = `scaleX(${((reach * size) / FULL).toFixed(5)})`;
      sheet.el.style.opacity = turned < LIFE ? (clamp((LIFE - turned) / 0.1) * clamp(turned / 0.01)).toFixed(3) : 0;
      if (sheet.color !== color) sheet.el.style.backgroundColor = sheet.color = color;
    };
    return {
      measure() { beams.forEach((b) => { b.size = parseFloat(getComputedStyle(b.beam).getPropertyValue("--size")) || 1163; }); },
      draw(ms, open) {
        beams.forEach((b) => {
          const p = b.start * n + ms / 1000 / EVERY, whole = Math.floor(p), part = p - whole, size = b.size * open;
          b.right.forEach((s, j) => put(s, (SPACING * (j + part)) / n, blue[mod(j - whole, blue.length)], size));
          b.left.forEach((s, j) => put(s, (SPACING * (j + 1 - part)) / n, blue[mod(-(j + 1 + whole), blue.length)], size));
        });
      }
    };
  };

  Scene.play({ home: panels(HOME), close: panels(CLOSE) });
})();
