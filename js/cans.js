/* Cans with real weight: the food drive.

   The goal band on the home and food drive pages holds one can for every canned good in the goal. They rain in, bounce
   and settle into a pile along the bottom of the panel. The ones students have donated light up in colour, one after
   another from the left, and the band's number, percentage and bar go up with them. When a student logs more while
   someone is looking, the new cans fall in from the top. On a student's own page a small pile of 3 does the same for
   the cans they log (js/app.js).

   You can grab a can and throw it, click one to make it hop, or push the pointer through the pile.

   Element from: Sticker Pile, ReactHive UI (21st.dev/@reacthive/components/sticker-pile): the rain on first sight, the
   hand that shoves what it moves through, the grip that keeps the hand's speed when it lets go, running only while
   something moves, and the settled pile for people who asked for less motion. Ours is plain JavaScript on Matter.js
   (vendor/matter, MIT), because cans are boxes and Sticker Pile's own physics is for circles, and it is drawn on one
   canvas. Left out: dropping extra ones with a click, since the pile has to show the real number.
   Artwork: "canned-tomatoes", UIX Icons (MIT), recoloured (assets/cans).

   Nothing here reads or saves data. js/site.js and js/app.js own the numbers and call set(). */
(() => {
  "use strict";
  const M = window.Matter;
  const RATIO = 19.25 / 16.5;                         // the artwork: height over width
  const STEP = 1000 / 60;                              // the physics always moves in sixtieths of a second
  const COLOURS = ["wait", "blue", "yellow", "white"];   // a can not donated yet, then the colours a donated one takes
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const rand = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };   // steady, so every visit looks the same
  const CONTROL = "a, button, input, textarea, select, label, [role=button]";

  // The pictures, loaded once for the page. They sit beside this script and carry its version number.
  const src = (document.currentScript && document.currentScript.src) || "js/cans.js";
  const home = src.replace(/js\/cans\.js.*$/, ""), version = (src.match(/\?.*$/) || [""])[0];
  const art = {};
  const loadArt = (names) => art[names] || (art[names] = Promise.all(names.map((name) => new Promise((ok, no) => {
    const img = new Image(); img.onload = () => ok(img); img.onerror = no; img.src = `${home}assets/cans/can-${name}.svg${version}`;
  }))));

  /* host: the panel the cans fall inside (position: relative, overflow: hidden). opts:
       floor    the element that holds open the room for the pile; its height decides how big the cans are
       goal     how many cans there are in all
       calm     true for people who asked for less motion: the pile is simply there
       onCount  called with the number of lit cans each time it changes
       colours  the files in assets/cans to use, the "not yet" one first (for a ground that is not navy)
     Returns { start(lit), set(lit) }, or null if the physics is missing. */
  function mount(host, opts) {
    if (!M || !host || !opts.floor || !document.createElement("canvas").getContext) return null;
    const goal = opts.goal, colours = opts.colours || COLOURS, WAYS = colours.slice(1), calm = !!opts.calm, onCount = opts.onCount || (() => {});
    const canvas = document.createElement("canvas"), ctx = canvas.getContext("2d");
    canvas.className = "sw-cans"; canvas.setAttribute("aria-hidden", "true");
    host.insertBefore(canvas, opts.floor.parentNode === host ? opts.floor : null);      // after the background, under the words (css/sw.css)

    let W = 0, H = 0, dpr = 1, cw = 0, ch = 0, sprites = null;
    let engine = null, cans = [], walls = [], hand = null;
    let started = false, want = 0, lit = 0, clock = 0, plans = [], poured = false;
    let raf = 0, last = 0, spare = 0, still = 0, serial = 0;

    /* ---------- sizes ---------- */
    function measure() {
      W = host.clientWidth; H = host.clientHeight; dpr = Math.min(2, window.devicePixelRatio || 1);
      const room = opts.floor.offsetHeight;
      // As big as they can be with the whole goal piled up filling most of the room kept for them.
      cw = clamp(Math.sqrt((0.64 * room * W) / (goal * RATIO)), 16, opts.max || 60); ch = cw * RATIO;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    }
    // Each picture drawn once at the size it is shown, so moving 90 cans is only copying pixels.
    function cut(imgs) {
      const w = Math.ceil(cw * dpr), h = Math.ceil(ch * dpr);
      sprites = imgs.map((img) => { const c = document.createElement("canvas"); c.width = w; c.height = h; c.getContext("2d").drawImage(img, 0, 0, w, h); return c; });
    }

    /* ---------- the world ---------- */
    function world() {
      if (engine) M.Engine.clear(engine);
      engine = M.Engine.create({ enableSleeping: true, positionIterations: 8, velocityIterations: 6 });
      engine.gravity.y = 1.5;
      const T = 400, side = { isStatic: true, friction: 0.7 };
      walls = [M.Bodies.rectangle(W / 2, H + T / 2, W + T * 4, T, side), M.Bodies.rectangle(-T / 2, H / 2 - 2000, T, H + 6000, side), M.Bodies.rectangle(W + T / 2, H / 2 - 2000, T, H + 6000, side)];
      // The pointer, as something solid the cans meet. It waits far away until a mouse comes in.
      hand = M.Bodies.circle(-9999, -9999, Math.max(10, cw * 0.5), { isStatic: true, friction: 0.1, restitution: 0.1 });
      M.Composite.add(engine.world, walls.concat(hand));
      M.Events.on(engine, "collisionStart", (ev) => {
        for (const p of ev.pairs) for (const b of [p.bodyA, p.bodyB]) { const c = b.plugin.can; if (c && c.arriving) { c.arriving = false; count(); } }
      });
    }
    function can(x, y, colour) {
      const k = serial++, body = M.Bodies.rectangle(x, y, cw, ch, { chamfer: { radius: cw * 0.1 }, restitution: 0.26, friction: 0.42, frictionStatic: 0.7, frictionAir: 0.013, density: 0.002, slop: 0.04, sleepThreshold: 40 });
      const c = { body, way: 1 + (k * 2 + Math.floor(k / 3)) % 3, lit: colour ? 1 : 0, from: -1, gone: -1, arriving: false, r: rand(k + 3) };
      body.plugin.can = c;
      M.Composite.add(engine.world, body); cans.push(c);
      return c;
    }
    const alive = () => cans.filter((c) => c.gone < 0);
    const isLit = (c) => c.lit > 0 || c.from >= 0;
    const waiting = () => alive().filter((c) => !isLit(c)).sort((a, b) => a.body.position.x - b.body.position.x);
    const plan = (at, run) => { plans.push({ at, run }); plans.sort((a, b) => a.at - b.at); };
    let cheered = false;
    function count() {
      const n = alive().filter((c) => isLit(c) && !c.arriving).length;
      if (n === lit) return;
      lit = n; onCount(n);
      // The whole goal is in: one wave runs along the pile.
      if (n >= goal && goal > 3 && !calm && !cheered) {
        cheered = true;
        alive().sort((a, b) => a.body.position.x - b.body.position.x).forEach((c, i) => plan(clock + 700 + i * 9, () => bump(c, 3.2 + c.r * 1.4)));
      }
    }

    /* ---------- what happens ---------- */
    // The rain: every can in the goal, from above the panel. They fall dark and the donated ones light up once they
    // are down. `again` is a second pour after the page changed width: the donated ones are already in colour, on the
    // left, and the number is left alone.
    function pour(again) {
      const over = calm ? 0 : clamp(goal * 15, 200, 1350);
      // Steps of the golden ratio: each can starts well away from the last few, so none begins inside another.
      const xs = Array.from({ length: goal }, (_, i) => cw * 0.7 + ((i * 0.618034 + 0.31) % 1) * (W - cw * 1.4));
      const done = new Set(again ? xs.map((x, i) => i).sort((a, b) => xs[a] - xs[b]).slice(0, want) : []);
      for (let i = 0; i < goal; i++) {
        const go = () => {
          const c = can(xs[i], -ch * (1 + rand(i + 60) * 0.6), done.has(i));
          M.Body.setAngle(c.body, (rand(i) - 0.5) * Math.PI * 1.6);
          M.Body.setVelocity(c.body, { x: (rand(i + 90) - 0.5) * 3, y: 8 + rand(i + 30) * 5 });
          M.Body.setAngularVelocity(c.body, (rand(i + 120) - 0.5) * 0.16);
        };
        plan(clock + (i / goal) * over + (calm ? i * 6 : 0), go);
      }
      plan(clock + (calm ? goal * 6 : over + 380), () => {
        poured = true;
        if (again && lit !== done.size) { lit = done.size; onCount(lit); }
        light(want - lit, true);
      });
    }
    // Light up `n` more, from the left, each with a small hop.
    function light(n, sweep) {
      const gap = calm ? 0 : sweep ? clamp(1500 / Math.max(1, n), 13, 150) : 150;
      for (let i = 0; i < n; i++) plan(clock + i * gap, () => {
        const c = waiting()[0];
        if (!c) return;
        if (calm) c.lit = 1; else { c.from = clock; bump(c, 2.6 + c.r * 1.6); }
        count();
      });
    }
    // One more was donated while someone is looking: a dark can goes, and a bright one falls in where it was.
    function arrive(n) {
      if (calm) { light(n); return; }
      const gap = clamp(2600 / n, 40, 260);
      for (let i = 0; i < n; i++) plan(clock + 60 + i * gap, () => {
        const old = waiting()[0], x = old ? clamp(old.body.position.x, cw, W - cw) : W / 2;
        if (old) { old.gone = clock; M.Composite.remove(engine.world, old.body); wake(); }
        const c = can(x, -ch, true);
        c.arriving = true;
        M.Body.setAngle(c.body, (c.r - 0.5) * 1.2); M.Body.setVelocity(c.body, { x: 0, y: 9 }); M.Body.setAngularVelocity(c.body, (c.r - 0.5) * 0.14);
        plan(clock + 2500, () => { if (c.arriving) { c.arriving = false; count(); } });          // should it never touch anything
      });
    }
    // Someone lowered their number: the last ones lit go dark again.
    function dim(n) {
      alive().filter(isLit).sort((a, b) => b.body.position.x - a.body.position.x).slice(0, n).forEach((c) => { c.lit = 0; c.from = -1; });
      count();
    }
    const wake = () => { for (const c of cans) if (c.body.isSleeping) M.Sleeping.set(c.body, false); };
    function bump(c, by) {
      M.Sleeping.set(c.body, false);
      M.Body.setVelocity(c.body, { x: c.body.velocity.x + (c.r - 0.5) * 1.6, y: c.body.velocity.y - by });
      M.Body.setAngularVelocity(c.body, c.body.angularVelocity + (c.r - 0.5) * 0.09);
    }

    /* ---------- drawing ---------- */
    function draw() {
      if (!sprites) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const c of cans) {
        let size = 1, on = c.lit, alpha = 1;
        if (c.from >= 0) {
          // Lighting up: the colour rises through the can while it swells and settles.
          const u = clamp((clock - c.from) / 380, 0, 1); on = 1 - Math.pow(1 - clamp(u / 0.75, 0, 1), 2); size = 1 + Math.sin(u * Math.PI) * 0.2;
          if (u >= 1) { c.from = -1; c.lit = 1; }
        }
        if (c.gone >= 0) { const u = clamp((clock - c.gone) / 220, 0, 1); alpha = 1 - u; size = 1 + 0.25 * u; }
        const p = c.body.position, cos = Math.cos(c.body.angle) * dpr * size, sin = Math.sin(c.body.angle) * dpr * size;
        ctx.globalAlpha = alpha; ctx.setTransform(cos, sin, -sin, cos, p.x * dpr, p.y * dpr);
        if (on < 1) ctx.drawImage(sprites[0], -cw / 2, -ch / 2, cw, ch);
        if (on > 0) { const s = sprites[c.way], cutY = s.height * (1 - on); ctx.drawImage(s, 0, cutY, s.width, s.height - cutY, -cw / 2, -ch / 2 + ch * (1 - on), cw, ch * on); }
      }
      ctx.globalAlpha = 1;
    }

    /* ---------- time: runs only while something is moving ---------- */
    function step() {
      clock += STEP;
      while (plans.length && plans[0].at <= clock) plans.shift().run();
      reach();
      M.Engine.update(engine, STEP);
      for (const c of cans) {
        const v = c.body.velocity;
        if (Math.abs(v.x) > 42 || Math.abs(v.y) > 42) M.Body.setVelocity(c.body, { x: clamp(v.x, -42, 42), y: clamp(v.y, -42, 42) });
      }
      if (cans.some((c) => c.gone >= 0 && clock - c.gone > 240)) cans = cans.filter((c) => c.gone < 0 || clock - c.gone <= 240);
    }
    function frame(t) {
      raf = 0;
      spare += Math.min(60, t - (last || t)); last = t;
      while (spare >= STEP) { step(); spare -= STEP; }
      draw();
      const busy = plans.length || held || cans.some((c) => !c.body.isSleeping || c.from >= 0 || c.gone >= 0);
      still = busy ? 0 : still + 1;
      if (still < 8) raf = requestAnimationFrame(frame); else last = 0;
    }
    function run() {
      still = 0;
      if (calm) { settle(); return; }
      if (!raf) { last = 0; spare = 0; raf = requestAnimationFrame(frame); }
    }
    // Less motion: work the whole thing out behind the scenes, a few milliseconds at a time, and show the result.
    let settling = false;
    function settle() {
      if (settling) return;
      settling = true;
      const go = () => {
        const t0 = performance.now(); let n = 0;
        while (performance.now() - t0 < 9) { step(); n++; if (!plans.length && !cans.some((c) => !c.body.isSleeping)) { settling = false; draw(); return; } if (clock > 20000) { settling = false; draw(); return; } }
        setTimeout(go, 0);
      };
      go();
    }

    /* ---------- the pointer ---------- */
    let held = null, at = null, press = null, lower = 0;
    const speed = { x: 0, y: 0, t: 0 };                                           // the hand's own speed, in px a millisecond
    const spot = (e) => { const b = host.getBoundingClientRect(); return { x: e.clientX - b.left - host.clientLeft, y: e.clientY - b.top - host.clientTop }; };
    const under = (p) => { const hit = M.Query.point(alive().map((c) => c.body), p); return hit.length ? hit[hit.length - 1].plugin.can : null; };
    // Each step the hand moves toward the pointer, no faster than the cans can get out of its way.
    function reach() {
      if (held) { held.pin.pointA = { x: at.x, y: at.y }; return; }
      if (!at || !at.mouse) { if (hand.position.x > -9000) M.Body.setPosition(hand, { x: -9999, y: -9999 }); return; }
      const from = hand.position.x < -9000 ? at : hand.position, dx = at.x - from.x, dy = at.y - from.y, d = Math.hypot(dx, dy), k = d > cw * 0.7 ? (cw * 0.7) / d : 1;
      const to = { x: from.x + dx * k, y: from.y + dy * k };
      M.Body.setVelocity(hand, { x: clamp(dx * k, -14, 14), y: clamp(dy * k, -14, 14) }); M.Body.setPosition(hand, to);
      if (d > 0.5 && cans.some((c) => Math.hypot(c.body.position.x - to.x, c.body.position.y - to.y) < ch * 1.1)) wake();
    }
    if (!calm) {
      host.addEventListener("pointermove", (e) => {
        if (!poured) return;
        const p = spot(e), was = at, dt = Math.max(4, e.timeStamp - speed.t); p.mouse = e.pointerType === "mouse" && !e.buttons; at = p;
        if (was) { speed.x += ((p.x - was.x) / dt - speed.x) * 0.5; speed.y += ((p.y - was.y) / dt - speed.y) * 0.5; }
        speed.t = e.timeStamp;
        if (held) { run(); return; }
        const over = e.pointerType === "mouse" && !e.target.closest(CONTROL) ? under(p) : null;
        host.style.cursor = over ? "grab" : "";
        if (p.mouse && (!was || Math.hypot(p.x - was.x, p.y - was.y) > 0.5) && cans.some((c) => Math.abs(c.body.position.x - p.x) < ch * 2 && c.body.position.y - p.y < ch * 2)) run();
      });
      host.addEventListener("pointerdown", (e) => {
        if (!poured || e.button !== 0 || e.target.closest(CONTROL)) return;
        const p = spot(e), c = under(p);
        if (!c) return;
        if (e.pointerType === "mouse") e.preventDefault();                        // no text selection while dragging
        at = p; press = { x: p.x, y: p.y }; speed.x = speed.y = 0; speed.t = e.timeStamp;
        // Held by the point that was grabbed, on a short stiff spring, so it swings from the pointer.
        const b = c.body, pin = M.Constraint.create({ pointA: { x: p.x, y: p.y }, bodyB: b, pointB: { x: p.x - b.position.x, y: p.y - b.position.y }, length: 0, stiffness: 0.16, damping: 0.12 });
        held = { c, id: e.pointerId, pin }; M.Composite.add(engine.world, pin);
        cans.splice(cans.indexOf(c), 1); cans.push(c);                            // what you hold is on top
        try { host.setPointerCapture(e.pointerId); } catch (x) { /* the pointer already left */ }
        clearTimeout(lower); canvas.style.zIndex = 2;                             // and in front of the words, until it has fallen back
        host.style.cursor = "grabbing"; wake(); run();
      });
      const release = (e) => {
        if (!held || e.pointerId !== held.id) return;
        const p = spot(e), c = held.c;
        M.Composite.remove(engine.world, held.pin); held = null; host.style.cursor = "";
        if (e.type === "pointerup") {
          if (press && Math.hypot(p.x - press.x, p.y - press.y) < 6) bump(c, 6.5 + c.r * 2);                           // a click: it hops
          else if (e.timeStamp - speed.t < 90) M.Body.setVelocity(c.body, { x: clamp(speed.x * STEP, -34, 34), y: clamp(speed.y * STEP, -34, 34) });   // let go: it keeps the hand's speed, so a flick throws it
        }
        lower = setTimeout(() => { canvas.style.zIndex = ""; }, 900);
        press = null; at = null; run();
      };
      host.addEventListener("pointerup", release); host.addEventListener("pointercancel", release);
      host.addEventListener("pointerleave", () => { if (!held) { at = null; host.style.cursor = ""; } });
    }

    /* ---------- the page changed shape ---------- */
    function reshape() {
      const w = host.clientWidth, h = host.clientHeight;
      if (!w || (w === W && h === H)) return;
      if (w === W && started) {
        // Only the height changed (words wrapped differently): move the floor, and the pile with it.
        const by = h - H; H = h; canvas.height = Math.round(H * dpr);
        for (const b of walls) M.Body.translate(b, { x: 0, y: by });
        for (const c of cans) M.Body.translate(c.body, { x: 0, y: by });
        draw(); return;
      }
      measure();
      if (!started) return;
      // A new width means new sizes: pour again.
      const first = !poured && !lit;                                              // it had not got as far as counting
      plans = []; cans = []; held = null; at = null; poured = false; world();
      loadArt(colours).then((imgs) => { cut(imgs); pour(!first); run(); }).catch(() => {});
    }
    if ("ResizeObserver" in window) { let timer = 0; new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(reshape, 120); }).observe(host); }

    /* ---------- for js/site.js and js/app.js ---------- */
    function start(n) {
      if (started) { set(n); return; }
      want = clamp(Math.floor(n) || 0, 0, goal);
      started = true; measure(); world();
      loadArt(colours).then((imgs) => { cut(imgs); pour(); run(); }).catch(() => { onCount(want); });
    }
    function set(n) {
      const next = clamp(Math.floor(n) || 0, 0, goal), by = next - want;
      want = next;
      if (!started || !poured || !by) return;                                     // still pouring: the sweep will use the new number
      if (by > 0) arrive(by); else dim(-by);
      run();
    }
    measure();
    return { start, set };
  }

  window.SWCans = { mount };
})();
