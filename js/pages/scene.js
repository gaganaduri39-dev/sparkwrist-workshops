/* The moving background of the public pages: slanted panels that turn like the pages of a book.

   It is "Color Panels" from Paper Shaders (https://github.com/paper-design/shaders, Copyright 2026 Paper, Apache-2.0;
   the licence and notice are in vendor/paper-shaders). CHANGED from the original: its maths (the angle of a panel, the
   space between panels, how they fade and which one is in front) is carried over to plain page elements, so it is sharp
   on every screen and needs no graphics card. The colours, the slant (the slant of our logo) and the speed are ours.

     <div class="m-fx m-fx--home" data-scene="home" aria-hidden="true"></div>      size and place: css/main-site.css, section 4

   The panels fan out when they are first seen, then turn slowly, and only while they are on screen. Reduced motion and
   ?still=1 get one still picture. Without JavaScript the page is simply white. */
(() => {
  const blue = ["#CFE0FF", "#8DB4F8", "#EAF2FF", "#2F6FEB", "#CFE0FF"];
  // beams: where each one starts in its turn. sheets: panels in a full turn (more of them = thinner)
  const SCENES = {
    home: { colors: blue, sheets: 20, beams: [0.224] },
    learn: { colors: blue, sheets: 30, beams: [0.43] },
    food: { colors: ["#CFE0FF", "#FFD23F", "#EAF2FF", "#8DB4F8", "#2F6FEB"], sheets: 20, beams: [0.3] },
    parents: { colors: ["#DCE8FF", "#A9C7FB", "#EAF2FF", "#CFE0FF", "#8DB4F8"], sheets: 20, beams: [0.6, 0.15] },
    order: { colors: blue, sheets: 24, beams: [0.35] },
    close: { colors: blue, sheets: 24, beams: [0.2, 0.75] }
  };
  // the library's own numbers: the space between panels, how far one opens, and how long it is seen (color-panels.js)
  const SPACING = 1.67, DENSITY = 3, LIFE = 0.5;
  const EVERY = 3.1, OPEN = 1500;   // ours: a new panel every 3.1 seconds, and 1.5 seconds to fan out
  const FULL = 700;                 // px, the width a panel has before it is scaled (css/main-site.css .m-sheet)
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const still = document.documentElement.classList.contains("still") || calm.matches;
  const mod = (a, b) => ((a % b) + b) % b;
  const clamp = (v) => Math.min(1, Math.max(0, v));

  // the white behind the gap above the navy bar shows only once the page has moved (css/main-site.css, section 4)
  const down = () => document.documentElement.classList.toggle("is-down", scrollY > 24);
  addEventListener("scroll", down, { passive: true });
  down();

  document.querySelectorAll("[data-scene]").forEach((root) => {
    const scene = SCENES[root.dataset.scene];
    if (!scene) return;
    const n = scene.sheets, colors = scene.colors;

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

    const measure = () => beams.forEach((b) => { b.size = parseFloat(getComputedStyle(b.beam).getPropertyValue("--size")) || 1163; });
    // turned: how far this panel has turned, 0 to LIFE
    const put = (sheet, turned, color, size) => {
      const a = (turned / DENSITY) * 2 * Math.PI;
      const reach = Math.sin(a) / (2 - Math.cos(a));
      sheet.el.style.transform = `scaleX(${((reach * size) / FULL).toFixed(5)})`;
      sheet.el.style.opacity = turned < LIFE ? (clamp((LIFE - turned) / 0.1) * clamp(turned / 0.01)).toFixed(3) : 0;
      if (sheet.color !== color) sheet.el.style.backgroundColor = sheet.color = color;
    };
    const draw = (ms, open) => beams.forEach((b) => {
      const p = b.start * n + ms / 1000 / EVERY, whole = Math.floor(p), part = p - whole, size = b.size * open;
      b.right.forEach((s, j) => put(s, (SPACING * (j + part)) / n, colors[mod(j - whole, colors.length)], size));
      b.left.forEach((s, j) => put(s, (SPACING * (j + 1 - part)) / n, colors[mod(-(j + 1 + whole), colors.length)], size));
    });

    measure();
    let ms = 0, seen = false, id = 0, last = 0;
    const opened = () => { const t = clamp(ms / OPEN); return still ? 1 : 1 - (1 - t) ** 4; };
    addEventListener("resize", () => { measure(); draw(ms, opened()); });
    draw(0, opened());
    if (still) return;

    const tick = (now) => {
      ms += last ? Math.min(100, now - last) : 0;
      last = now;
      draw(ms, opened());
      id = seen && !calm.matches ? requestAnimationFrame(tick) : 0;
    };
    const go = () => { if (seen && !id && !calm.matches) { last = 0; id = requestAnimationFrame(tick); } };
    new IntersectionObserver((entries) => {
      seen = entries[entries.length - 1].isIntersecting;
      go();
    }, { rootMargin: "0px 0px -12% 0px" }).observe(root);
    calm.addEventListener("change", go);   // Reduce Motion switched on (they stop) or off again (they go on) while the page is open
  });
})();
