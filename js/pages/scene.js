/* The scene behind a main-site headline (css/main-site.css, section 4). Everything that moves is an effect from
   Paper Shaders (https://github.com/paper-design/shaders, Apache-2.0; vendor/paper-shaders/scene.js, built by
   tools/paper-shaders), used as the library ships it:
   - the logo mark: liquid metal, given our own logo (assets/scene/mark-map.webp is the library's own processed copy of it)
   - the planet: dithering, the sphere shape, the same pixels as the log in page
   - the light behind the horizon: god rays

     <div class="m-scene" data-scene aria-hidden="true">
       <div class="m-sky"></div> <div class="m-rays" data-scene-rays></div> <div class="m-air"></div>
       <div class="m-world"><div class="m-px" data-scene-world><img …></div></div>
       <div class="m-mark" data-scene-mark><img …></div>
     </div>

   A piece that is not in the markup is skipped. It draws 30 times a second, only while it is on screen and the tab is
   open. Reduced motion and ?still=1 get one frame. No WebGL, or a machine too slow for it: the pictures stay, and they come back if
   the browser drops the graphics later. */
(() => {
  const P = window.PaperShaders;
  const scenes = document.querySelectorAll("[data-scene]");
  if (!P || !scenes.length) return;
  const still = document.documentElement.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const color = P.getShaderColorFromString;
  const wave = (ms, seconds) => Math.sin((ms / 1000 / seconds) * Math.PI * 2);
  const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

  scenes.forEach((root) => {
    const part = (name) => root.querySelector(`[data-scene-${name}]`);
    const layers = [];
    // speed 0: the library draws only when we ask for a frame, so one clock runs all the layers
    const add = (box, shader, uniforms, frameAt, ratio, maxPixels) => {
      try {
        const mount = new P.ShaderMount(box, shader, uniforms, undefined, 0, frameAt(0), ratio, maxPixels);
        const layer = { mount, frameAt };
        layers.push(layer);
        box.classList.add("is-on");
        // A browser can take the graphics away again (phones do, from a page left in the background): back to the picture
        box.querySelector("canvas").addEventListener("webglcontextlost", (e) => {
          layers.splice(layers.indexOf(layer), 1);
          box.classList.remove("is-on");
          e.target.remove();
        }, { once: true });
        return mount;
      } catch (e) { box.querySelectorAll("canvas").forEach((c) => c.remove()); return null; }
    };

    const planet = part("world");
    if (planet) {
      const size = () => { const r = Math.max(416, innerWidth * 0.625); return { u_worldWidth: r * 2, u_worldHeight: r * 2 }; };   // --R in css/main-site.css
      const mount = add(planet, P.ditheringFragmentShader, {
        u_colorBack: color("#000000"), u_colorFront: color("#FFFFFF"),
        u_shape: P.DitheringShapes.sphere, u_type: P.DitheringTypes["8x8"], u_pxSize: matchMedia("(max-width: 599px)").matches ? 3 : 4,
        u_fit: 0, u_scale: 1, u_rotation: 0, u_originX: 0.5, u_originY: 0, u_offsetX: 0, u_offsetY: 0, ...size()
      }, (ms) => 27400 + 300 * wave(ms, 18), 1, 1200000);   // the sun leans a little left, then a little right
      if (mount) addEventListener("resize", () => mount.setUniforms(size()));
    }

    const rays = part("rays");
    if (rays) {
      const noise = P.getShaderNoiseTexture();   // comes with the library
      const go = () => add(rays, P.godRaysFragmentShader, {
        u_noiseTexture: noise, u_colorBack: color("#0A142600"), u_colorBloom: color("#2F6FEB"),
        u_colors: ["#9DBBFF99", "#2F6FEB99", "#EAF2FF66"].map(color), u_colorsCount: 3,
        u_density: 0.3, u_spotty: 0.3, u_midSize: 0, u_midIntensity: 0, u_intensity: 0.72, u_bloom: 0.25,
        u_fit: 0, u_scale: 1, u_rotation: 0, u_originX: 0.5, u_originY: 1, u_offsetX: 0, u_offsetY: 0.5 - 160 / 1440,   // they start 160px up: the horizon
        u_worldWidth: 1440, u_worldHeight: 1440
      }, (ms) => 20000 + ms * 0.45, 1, 420000);   // soft light, so a small canvas is plenty
      if (noise.complete && noise.naturalWidth) go(); else noise.onload = go;
    }

    const mark = part("mark");
    if (mark) load(mark.dataset.sceneMark).then((map) => add(mark, P.liquidMetalFragmentShader, {
      u_image: map, u_colorBack: color("#0B162800"), u_colorTint: color("#8FB4FF"),
      u_repetition: 1.5, u_softness: 0.5, u_shiftRed: 0, u_shiftBlue: 0, u_distortion: 0.05, u_contour: 0.8, u_angle: 90,
      u_shape: 0, u_isImage: true, u_fit: 1, u_scale: 1, u_rotation: 0, u_offsetX: 0, u_offsetY: 0, u_originX: 0.5, u_originY: 0.5, u_worldWidth: 0, u_worldHeight: 0
    }, (ms) => 2960 + 420 * wave(ms, 11), 2, 700000)).catch(() => {});   // the light slides along the metal and back

    if (still) return;
    let seen = true, id = 0, last = 0, start = 0, slow = 0, count = 0;
    const tick = (now) => {
      id = requestAnimationFrame(tick);
      if (now - last < 32) return;
      if (last && now - last > 120) slow++;   // under eight frames a second
      last = now; start = start || now;
      if (++count === 60 && slow > 30) { cancelAnimationFrame(id); id = -1; return; }   // too slow a machine: hold this frame
      layers.forEach((l) => l.mount.setFrame(l.frameAt(now - start)));
    };
    const update = () => {
      const run = seen && !document.hidden && id !== -1;
      if (run && !id) { last = 0; id = requestAnimationFrame(tick); }
      if (!run && id > 0) { cancelAnimationFrame(id); id = 0; }
    };
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; update(); }).observe(root);
    document.addEventListener("visibilitychange", update);
    update();
  });
})();
