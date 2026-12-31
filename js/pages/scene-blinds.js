/* For parents: light that moves over slanted blinds.

   It is "Gradient Blinds" from React Bits by David Haz (https://reactbits.dev/backgrounds/gradient-blinds, MIT + Commons
   Clause; the licence is in vendor/react-bits). CHANGED from the original: rewritten from React to plain JavaScript, its light
   look only, without the film grain and the ripple on a click. The colours, the lean and the speed are ours.
   The blinds open when they are first seen, then turn slowly while the light passes. When it plays: js/pages/scene.js. */
(() => {
  const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes, uLight; uniform float uAngle, uCount, uRadius, uSoft, uShine, uRelief, uSway, uT, uHover, uIntro, uShift, uDepth; uniform vec3 uC[4];
out vec4 o;
vec2 rot(vec2 p, float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c) * p; }
vec3 grad(float t) { float x = clamp(t, 0., 1.) * 3.; int i = min(int(floor(x)), 2); return mix(uC[i], uC[i + 1], x - float(i)); }
void main() {
  vec2 frag = gl_FragCoord.xy, uv0 = frag / uRes; float aspect = uRes.x / uRes.y;
  vec2 p = uv0 * 2. - 1.; p.x *= aspect; vec2 pr = rot(p, uAngle); pr.x /= aspect; vec2 uv = pr * .5 + .5;
  float phase = uv.x * uCount, pixel = max(fwidth(phase), 1e-5);
  float t = 1. - abs(1. - fract((uv.x + uShift) * .5) * 2.);
  vec3 base = grad(t);
  vec2 q = uv0 - uLight; q.x *= aspect; float d = length(q);
  float spot = 1. - 2. * pow(d / uRadius, uSoft);
  float slat = floor(phase), s = phase - slat;
  float aa = clamp(pixel * 1.25, .001, .12), edgeBlend = 1. - smoothstep(0., aa, min(s, 1. - s)), ramp = mix(s, .5, edgeBlend);
  float near = exp(-dot(q, q) / (uRadius * uRadius));
  float tilt = uSway * .5 * sin(uT * .9 + slat * .55) * (.6 + .4 * sin(uT * .37 + slat * .21)) + uHover * near * .7;
  float settle = smoothstep(0., 1., clamp(uIntro * 1.5 - (1. - uv0.x) * .5, 0., 1.)); tilt -= (1. - settle) * 1.2;
  float edge = ramp; ramp = pow(clamp(ramp, 0., 1.), exp(tilt * .9));
  float crease = uRelief * .38 * smoothstep(.62, 1., ramp), sheen = uShine * exp(-pow((edge - .035) / .07, 2.)) * (.3 + .7 * near) * (1. - edgeBlend);
  vec3 revealed = clamp(vec3(spot) + base - vec3(ramp + crease), 0., 1.); float cover = max(revealed.r, max(revealed.g, revealed.b));
  float stroke = 1. - smoothstep(pixel, pixel * 2.2, edge);
  vec3 col = mix(vec3(1.), base, uDepth * smoothstep(0., 1., cover)); col = mix(col, base * .85, stroke * clamp(cover * 1.5, 0., 1.) * .7); col = mix(col, vec3(1.), clamp(sheen, 0., 1.) * .5);
  o = vec4(clamp(mix(vec3(1.), col, smoothstep(0., .65, uIntro)), 0., 1.), 1.);
}`;
  const TURN = Math.PI / 180;

  // at: where the light is, from the left and from the foot (0 to 1). drift: how far it wanders
  const blinds = (root, name, set) => {
    const c = Scene.shader(root, name, FRAG);
    if (!c) return null;
    c.colors("uC", set.colors);
    c.set({ uAngle: set.lean * TURN, uSoft: 1, uShine: 0.5, uRelief: 0.5, uSway: 2.4, uHover: 0, uShift: 0, uDepth: set.depth });
    return {
      measure() {
        const slat = parseFloat(getComputedStyle(c.el).getPropertyValue("--slat")) || 60;   // how wide one blind is
        c.measure();
        c.set({ uCount: c.w / slat, uRadius: set.radius });
      },
      draw(ms) {
        const t = (ms / 1000) * 1.5;
        c.set({
          uT: t, uIntro: Scene.still ? 1 : Math.min(1, ms / 1800),
          uLight: [set.at[0] + set.drift[0] * Math.sin(t * 0.23), set.at[1] + set.drift[1] * Math.sin(t * 0.31 + 0.7)]
        });
        c.paint();
      }
    };
  };

  const LIGHT = { lean: 24, depth: 0.95, colors: ["#EAF2FF", "#CFE0FF", "#8DB4F8", "#2F6FEB"], radius: 0.95, at: [0.82, 0.6], drift: [0.13, 0.16] };
  Scene.play({
    parents: (root) => blinds(root, "m-blinds", LIGHT),
    close(root) {
      const both = [blinds(root, "m-blinds m-blinds--l", LIGHT), blinds(root, "m-blinds m-blinds--r", LIGHT)].filter(Boolean);
      return both.length ? { measure() { both.forEach((b) => b.measure()); }, draw(ms, open) { both.forEach((b) => b.draw(ms, open)); } } : null;
    }
  });
})();
