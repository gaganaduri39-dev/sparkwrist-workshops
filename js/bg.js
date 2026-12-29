/* The animated pixel backgrounds: the Dithering shader from Paper Shaders
   (https://github.com/paper-design/shaders, Apache-2.0; on 21st.dev as @paper-design/dithering), used as it comes
   from the library. Each place only picks one of the library's patterns, a colour, a pixel size and a speed.
   Library file: vendor/paper-shaders/dithering.js (rebuild: tools/paper-shaders/build.mjs).

     <div class="sw-bg sw-bg--close" data-bg="close" aria-hidden="true"></div>     first child of the section

   css/sw.css (.sw-bg) places each one and fades it out where words sit. The library pauses itself when it is off
   screen or the tab is hidden. Reduced motion and ?still=1 get one still frame. Without WebGL the section keeps its
   plain colour. window.SWBg.init(root) mounts new ones and frees any that left the page (js/app.js calls it). */
(() => {
  const P = window.PaperShaders;
  if (!P) return;
  const WHITE = "#FFFFFF", BLUE = "#2F6FEB";
  const SETS = {
    hero:    { shape: "warp",    back: WHITE,     front: BLUE,      px: 4, scale: 1.3, speed: 0.6, frame: 9000 },
    learn:   { shape: "warp",    back: WHITE,     front: BLUE,      px: 4, scale: 1.5, speed: 0.6, frame: 21000 },
    food:    { shape: "warp",    back: WHITE,     front: BLUE,      px: 4, scale: 1.3, speed: 0.6, frame: 33000 },
    parents: { shape: "warp",    back: WHITE,     front: BLUE,      px: 4, scale: 1.4, speed: 0.6, frame: 47000 },
    order:   { shape: "warp",    back: "#EAF2FF", front: BLUE,      px: 4, scale: 1.4, speed: 0.6, frame: 62000 },
    close:   { shape: "simplex", back: BLUE,      front: "#2159CC", px: 4, scale: 1.2, speed: 0.5, frame: 15000 },
    foot:    { shape: "simplex", back: BLUE,      front: "#2159CC", px: 4, scale: 1.2, speed: 0.5, frame: 41000 },
    footer:  { shape: "warp",    back: "#13294B", front: "#234C9A", px: 4, scale: 1.1, speed: 0.5, frame: 9000 },
    drive:   { shape: "warp",    back: "#13294B", front: "#2F6FEB", px: 4, scale: 1.1, speed: 0.6, frame: 27000 },
    auth:    { shape: "sphere",  back: "#13294B", front: BLUE,      px: 4, scale: 0.55, speed: 1, frame: 12000, fixed: true }
  };
  const still = document.documentElement.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const phone = matchMedia("(max-width: 599px)").matches;
  const color = P.getShaderColorFromString, d = P.defaultPatternSizing;
  let live = [];

  function init(root = document) {
    live = live.filter((m) => m.box.isConnected || (m.mount.dispose(), false));
    root.querySelectorAll("[data-bg]").forEach((box) => {
      const s = SETS[box.dataset.bg];
      if (!s || box.dataset.bgReady) return;
      box.dataset.bgReady = "1";
      try {
        const mount = new P.ShaderMount(box, P.ditheringFragmentShader, {
          u_colorBack: color(s.back),
          u_colorFront: color(s.front),
          u_shape: P.DitheringShapes[s.shape],
          u_type: P.DitheringTypes["8x8"],
          u_pxSize: phone ? 3 : s.px,
          u_fit: P.ShaderFitOptions[d.fit], u_rotation: d.rotation, u_scale: phone && !s.fixed ? s.scale * 0.6 : s.scale,
          u_originX: d.originX, u_originY: d.originY, u_offsetX: d.offsetX, u_offsetY: d.offsetY,
          u_worldWidth: d.worldWidth, u_worldHeight: d.worldHeight
        }, undefined, still ? 0 : s.speed, s.frame, 1, 1300000);   // at most 1.3 million pixels, for school laptops
        live.push({ box, mount });
        box.classList.add("is-on");
      } catch (e) { /* no WebGL: the plain colour stays */ }
    });
  }
  window.SWBg = { init };
  init();
})();
