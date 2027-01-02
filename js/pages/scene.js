/* What the moving backgrounds of the public pages share. Every page has a design of its own, in a file of its own:

     index.html     scene-panels.js    slanted panels that turn like the pages of a book
     learn.html     scene-signals.js   signals that run along the lines of a circuit board
     food.html      scene-steps.js     columns that climb towards the goal
     parents.html   scene-blinds.js    upright blinds that turn as the light passes over them
     order.html     scene-sheets.js    the stack of sheets the form lies on

     <div class="m-fx m-fx--learn" data-scene="learn" aria-hidden="true"></div>      size and place: css/main-site.css, section 4

   data-scene="close" is the same design again at the end of the page. A design opens when it is first seen, then moves
   slowly, and only while it is on screen. Reduced motion and ?still=1 get one still picture. Without JavaScript the
   page is simply white. */
window.Scene = (() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const still = document.documentElement.classList.contains("still") || calm.matches;

  // the white behind the gap above the navy bar shows only once the page has moved (css/main-site.css, section 4)
  const down = () => document.documentElement.classList.toggle("is-down", scrollY > 24);
  addEventListener("scroll", down, { passive: true });
  down();

  /* designs: { name: (root) => ({ measure(), draw(ms, open) }) }
     ms: how long it has been moving. open: 0 to 1 while it opens, then 1. */
  const play = (designs, opening = 1500) => document.querySelectorAll("[data-scene]").forEach((root) => {
    const make = designs[root.dataset.scene], fx = make && make(root);
    if (!fx) return;
    let ms = 0, seen = false, id = 0, last = 0, dots = devicePixelRatio;
    const show = () => fx.draw(ms, still ? 1 : 1 - (1 - Math.min(1, ms / opening)) ** 4);
    const again = () => { dots = devicePixelRatio; fx.measure(); show(); };
    addEventListener("resize", again);
    root.addEventListener("webglcontextrestored", again, true);   // the graphics card was away and is back
    fx.measure();
    show();
    if (still) return;

    const tick = (now) => {
      ms += last ? Math.min(100, now - last) : 0;
      last = now;
      if (dots !== devicePixelRatio) again(); else show();   // moved to a sharper screen: no resize event says so
      id = seen && !calm.matches ? requestAnimationFrame(tick) : 0;
    };
    const go = () => { if (seen && !id && !calm.matches) { last = 0; id = requestAnimationFrame(tick); } };
    new IntersectionObserver((entries) => {
      seen = entries[entries.length - 1].isIntersecting;
      go();
    }, { rootMargin: "0px 0px -12% 0px" }).observe(root);
    calm.addEventListener("change", go);   // Reduce Motion switched on (they stop) or off again (they go on) while the page is open
  });

  // setting a canvas's size empties it, so only when it is another one (phones report a new size whenever their address bar slides away)
  const fit = (el, w, h) => { if (el.width !== w) el.width = w; if (el.height !== h) el.height = h; };

  // a canvas as sharp as the screen, in the size and place css/main-site.css gives it
  const canvas = (root, name) => {
    const el = document.createElement("canvas"), g = el.getContext("2d"), c = { el, g, w: 0, h: 0, r: 1 };
    el.className = name;
    root.append(el);
    c.measure = () => {
      c.r = Math.min(3, devicePixelRatio || 1);
      c.w = el.clientWidth;
      c.h = el.clientHeight;
      fit(el, Math.round(c.w * c.r), Math.round(c.h * c.r));
    };
    c.clear = () => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, el.width, el.height); };
    return c;
  };

  // a picture the graphics card works out, dot by dot, in the size css/main-site.css gives it. Without one: nothing, the page stays white
  const shader = (root, name, source, sharpest = 1.5) => {
    const el = document.createElement("canvas");
    const gl = el.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "low-power" });
    if (!gl) return null;
    let program, places;
    const kept = {};   // every value set so far, for when the graphics card was away and is back
    const start = () => {
      program = gl.createProgram();
      places = {};
      [[gl.VERTEX_SHADER, "#version 300 es\nvoid main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2. - 1., 0., 1.); }"], [gl.FRAGMENT_SHADER, source]].forEach(([kind, code]) => {
        const part = gl.createShader(kind);
        gl.shaderSource(part, code); gl.compileShader(part); gl.attachShader(program, part);
      });
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
      gl.useProgram(program);
      gl.bindVertexArray(gl.createVertexArray());
      for (const n in kept) kept[n]();
      return true;
    };
    if (!start()) return null;
    el.addEventListener("webglcontextlost", (e) => e.preventDefault());
    el.addEventListener("webglcontextrestored", start);
    el.className = name;
    root.append(el);
    const at = (n) => (n in places ? places[n] : (places[n] = gl.getUniformLocation(program, n)));
    const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
    const c = {
      el, w: 0, h: 0, r: 1,
      set(values) { for (const n in values) { const v = [].concat(values[n]); (kept[n] = () => gl[`uniform${v.length}f`](at(n), ...v))(); } },
      colors(n, list) { (kept[n] = () => gl.uniform3fv(at(n), list.flatMap(rgb)))(); },
      measure() {
        c.r = Math.min(sharpest, devicePixelRatio || 1);
        c.w = el.clientWidth; c.h = el.clientHeight;
        fit(el, Math.max(1, Math.round(c.w * c.r)), Math.max(1, Math.round(c.h * c.r)));
        gl.viewport(0, 0, el.width, el.height);
        c.set({ uRes: [el.width, el.height] });
      },
      paint() { gl.drawArrays(gl.TRIANGLES, 0, 3); }
    };
    return c;
  };

  return { still, play, canvas, shader };
})();
