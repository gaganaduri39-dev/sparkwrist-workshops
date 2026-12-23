/* The animated background behind the home page headline: the Dithering shader from Paper Shaders
   (https://github.com/paper-design/shaders, Apache-2.0; on 21st.dev as @paper-design/dithering-warp), used as it
   comes from the library ("warp" pattern, 8x8 Bayer dithering) in our blue on white.
   Library file: vendor/paper-shaders/dithering.js (rebuild: tools/paper-shaders/build.mjs).
   css/pages/home.css fades it out behind the words and above the code lab.
   The library pauses itself when the hero is off screen or the tab is hidden. Reduced motion and ?still=1 get one
   still frame (speed 0). Without WebGL the hero simply stays white. */
(() => {
  const box = document.querySelector("[data-hero-bg]");
  const P = window.PaperShaders;
  if (!box || !P) return;
  const still = document.documentElement.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const phone = matchMedia("(max-width: 599px)").matches;
  const color = P.getShaderColorFromString, d = P.defaultPatternSizing;
  try {
    new P.ShaderMount(box, P.ditheringFragmentShader, {
      u_colorBack: color("#FFFFFF"),
      u_colorFront: color("#2F6FEB"),
      u_shape: P.DitheringShapes.warp,
      u_type: P.DitheringTypes["8x8"],
      u_pxSize: phone ? 3 : 4,
      u_fit: P.ShaderFitOptions[d.fit], u_rotation: d.rotation, u_scale: phone ? 0.8 : 1.3,
      u_originX: d.originX, u_originY: d.originY, u_offsetX: d.offsetX, u_offsetY: d.offsetY,
      u_worldWidth: d.worldWidth, u_worldHeight: d.worldHeight
    }, undefined, still ? 0 : 0.6, 9000, 1, 1300000);   // start frame, then at most 1.3 million pixels, for school laptops
    box.classList.add("is-on");
  } catch (e) { /* no WebGL: plain white hero */ }
})();
