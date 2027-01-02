/* For parents: blinds that turn while the light passes over them.

   It is "Gradient Blinds" from React Bits by David Haz (https://reactbits.dev/backgrounds/gradient-blinds, MIT + Commons
   Clause; the licence is in vendor/react-bits). CHANGED from the original: rewritten from React to plain JavaScript; the
   blinds stand upright and have sharp edges: where the light is, a blind is wide, and it runs out to a tip where the light
   ends; one flat colour each, so no gradient, no shine and no film grain; no ripple on a click. The colours and the speed
   are ours. One blind is yellow. They open when they are first seen, then turn slowly. When it plays: js/pages/scene.js. */
(() => {
  const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes, uLight, uReach; uniform float uCount, uT, uIntro, uSun; uniform vec3 uC[4], uYellow;
out vec4 o;
vec3 tone(float t) { float x = clamp(t, 0., 1.) * 3.; int i = min(int(floor(x)), 2); return mix(uC[i], uC[i + 1], x - float(i)); }
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float along = uv.x * uCount, blind = floor(along), x = along - blind, middle = (blind + .5) / uCount;   // which blind, and how far across it
  float lit = 1. - length((vec2(middle, uv.y) - uLight) / uReach);                                         // 1 in the light, 0 where it ends
  float sway = .1 * sin(uT * .9 + blind * .55) * (.6 + .4 * sin(uT * .37 + blind * .21));
  float open = smoothstep(0., 1., uIntro * 1.7 - (1. - middle) * .7);                                      // from the edge of the page inwards
  float wide = .92 * smoothstep(0., .86, lit + sway * smoothstep(0., .25, lit)) * open;
  float dot = uCount / uRes.x;                                                                            // one dot of the screen, across a blind
  float there = clamp((wide - x) / dot + .5, 0., 1.) * smoothstep(0., dot * 2., wide);
  o = vec4(mix(vec3(1.), blind == uSun ? uYellow : tone(middle), there), 1.);
}`;

  // light: where it is, from the left and from the foot (0 to 1). drift: how far it wanders. sun: which blind is yellow, counted from the edge of the page
  const blinds = (root, name, set) => {
    const c = Scene.shader(root, name, FRAG, 2);
    if (!c) return null;
    c.colors("uC", ["#EAF2FF", "#CFE0FF", "#8DB4F8", "#2F6FEB"]);
    c.colors("uYellow", ["#FFD23F"]);
    return {
      measure() {
        const css = getComputedStyle(c.el), num = (n) => parseFloat(css.getPropertyValue(n));   // the numbers are in css/main-site.css
        c.measure();
        const count = Math.max(3, Math.round(c.w / (num("--slat") || 60)));
        c.set({ uCount: count, uSun: set.sun ? count - set.sun : -1, uReach: [num("--far") || 0.7, num("--tall") || 0.7] });
      },
      draw(ms) {
        const t = (ms / 1000) * 1.5;
        c.set({
          uT: t, uIntro: Scene.still ? 1 : Math.min(1, ms / 1800),
          uLight: [set.light[0] + set.drift[0] * Math.sin(t * 0.23), set.light[1] + set.drift[1] * Math.sin(t * 0.31 + 0.7)]
        });
        c.paint();
      }
    };
  };

  Scene.play({
    parents: (root) => blinds(root, "m-blinds", { light: [0.86, 0.58], drift: [0.08, 0.1], sun: 4 }),
    close(root) {
      const both = [[0, "m-blinds m-blinds--l"], [3, "m-blinds m-blinds--r"]].map(([sun, name]) => blinds(root, name, { light: [0.9, 0.5], drift: [0.08, 0.07], sun })).filter(Boolean);
      return both.length ? { measure() { both.forEach((b) => b.measure()); }, draw(ms) { both.forEach((b) => b.draw(ms)); } } : null;
    }
  });
})();
