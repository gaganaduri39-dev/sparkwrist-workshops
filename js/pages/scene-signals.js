/* What we teach: signals that run along the lines of a circuit board.

   The lines are "Orange Circuit board_02" by Max Baxter from LottieFiles (Lottie Simple License; vendor/lottiefiles).
   CHANGED from the original: our colours, turned round so it comes in from the edge of the page, whole-pixel lines, no
   dots at the ends, and drawn on a canvas, so the page does not need the player. The timing of the signals is ours.
   One of them is yellow. When it plays: js/pages/scene.js. */
(() => {
  const WIDE = 700, MIDDLE = 333;   // the board's own measures: how wide it is, and the line it is mirrored on
  // every line once, as x y x y ...
  const LINES = [
    "712 628 524 628", "712 403 445 403 393 455 249 455", "712 350 106 350 92 364 40 364",
    "712 219 457 219 414 176 277 176 261 160", "712 280 332 280 305 253 174 253 130 209 130 145",
    "712 142 582 142 568 128 511 128", "712 377 332 377 305 404 174 404 130 448 130 511", "712 571 692 591 645 591",
    "712 553 591 553 565 579 404 579", "712 256 445 256 393 204 249 204", "712 196 495 196 446 147 326 147 277 98",
    "712 38 524 38", "712 522 582 522 569 535 511 535", "712 465 495 465 446 514 326 514 277 563",
    "712 165 494 165 450 121 353 121 271 39 206 39", "712 105 692 85 643 85", "712 315 275 315 260 300 210 300",
    "712 436 457 436 415 478 277 478 261 494", "712 496 494 496 450 540 353 540 271 622 206 622",
    "712 113 591 113 565 87 404 87", "602 628 578 652 381 652 367 666 317 666", "577 628 549 600 355 600",
    "405 280 363 238 204 238 182 216 182 196", "405 377 364 418 204 418 181 441 181 461", "301 122 232 122 212 102 179 102",
    "602 38 578 14 381 14 367 0 317 0", "577 38 549 66 355 66", "301 539 232 539 212 559 179 559", "245 39 224 18 173 18",
    "245 622 224 643 173 643"
  ];
  // the way each signal takes, from the edge of the page inwards (some share the first part of a line)
  const ROUTES = [
    "712 628 524 628", "712 403 445 403 393 455 249 455", "712 350 106 350 92 364 40 364",
    "712 219 457 219 414 176 277 176 261 160", "712 280 332 280 305 253 174 253 130 209 130 145",
    "712 142 582 142 568 128 511 128", "712 377 332 377 305 404 174 404 130 448 130 511", "712 571 692 591 645 591",
    "712 553 591 553 565 579 404 579", "712 256 445 256 393 204 249 204", "712 196 495 196 446 147 326 147 277 98",
    "712 38 524 38", "712 522 582 522 569 535 511 535", "712 465 495 465 446 514 326 514 277 563",
    "712 165 494 165 450 121 353 121 271 39 206 39", "712 105 692 85 643 85", "712 315 275 315 260 300 210 300",
    "712 436 457 436 415 478 277 478 261 494", "712 496 494 496 450 540 353 540 271 622 206 622",
    "712 113 591 113 565 87 404 87", "712 628 602 628 578 652 381 652 367 666 317 666", "712 628 577 628 549 600 355 600",
    "712 280 405 280 363 238 204 238 182 216 182 196", "712 377 405 377 364 418 204 418 181 441 181 461",
    "712 196 495 196 446 147 326 147 301 122 232 122 212 102 179 102", "712 38 602 38 578 14 381 14 367 0 317 0",
    "712 38 577 38 549 66 355 66", "712 465 495 465 446 514 326 514 301 539 232 539 212 559 179 559",
    "712 165 494 165 450 121 353 121 271 39 245 39 224 18 173 18",
    "712 496 494 496 450 540 353 540 271 622 245 622 224 643 173 643"
  ];
  const LINE = "#CFE0FF", TAIL = "#8DB4F8", LIGHT = "#2F6FEB", SUN = "#FFD23F";
  const YELLOW = 9, SPEED = 140;   // which signal is yellow, and how far one runs in a second

  const random = (i, n) => { const v = Math.sin((i + 1) * 127.1 + n * 311.7) * 43758.5453; return v - Math.floor(v); };   // the same every time
  const read = (text) => {
    const n = text.split(" ").map(Number), p = [];
    for (let i = 0; i < n.length; i += 2) p.push({ x: n[i], y: n[i + 1], at: i ? p[p.length - 1].at + Math.hypot(n[i] - n[i - 2], n[i + 1] - n[i - 1]) : 0 });
    return p;
  };
  const length = (p) => p[p.length - 1].at;
  const lines = LINES.map(read);
  const signals = ROUTES.map((text, i) => {
    const p = read(text), len = length(p), body = Math.min(len * 0.5, 100 + random(i, 1) * 120), tail = body + 70;
    return { p, body, tail, every: tail + len * (0.85 + random(i, 2) * 0.7), from: random(i, 3), sun: i === YELLOW };
  }).sort((a, b) => a.sun - b.sun);   // the yellow one last, so it lies on top

  const board = (root, name) => {
    const c = Scene.canvas(root, name), g = c.g, rest = document.createElement("canvas");
    let k = 1;
    // the part of a line between two lengths
    const trace = (g2, p, a, b) => {
      if (a >= b) return;   // its tail is further than the line has grown
      let on = false;
      for (let i = 1; i < p.length; i++) {
        const s = p[i - 1], e = p[i], len = e.at - s.at;
        if (e.at <= a || s.at >= b || !len) continue;
        const f = Math.max(0, (a - s.at) / len), t = Math.min(1, (b - s.at) / len);
        const x = (u) => Math.round((c.w - (WIDE - (s.x + (e.x - s.x) * u)) * k) * c.r) / c.r;
        const y = (u) => Math.round((c.h / 2 + (s.y + (e.y - s.y) * u - MIDDLE) * k) * c.r) / c.r;
        if (!on) g2.moveTo(x(f), y(f));
        g2.lineTo(x(t), y(t));
        on = true;
      }
    };
    const pen = (g2, color, wide) => {
      const px = Math.round(wide * c.r), odd = px % 2 ? 0.5 : 0;   // a line of an odd number of pixels stands half a pixel over, to stay sharp
      g2.setTransform(c.r, 0, 0, c.r, odd, odd);
      g2.strokeStyle = color; g2.lineWidth = px / c.r; g2.lineJoin = "miter";
      g2.beginPath();
    };
    return {
      measure() {
        c.measure();
        k = c.w / WIDE;   // the board is as wide as the canvas, and its middle line is in the middle
        rest.width = c.el.width; rest.height = c.el.height;   // the lines at rest, drawn once
        const g2 = rest.getContext("2d");
        pen(g2, LINE, 2);
        lines.forEach((p) => trace(g2, p, 0, length(p)));
        g2.stroke();
      },
      draw(ms, open) {
        if (!c.w || !c.h) return;
        c.clear();
        if (c.w < 240 && innerWidth > 699) return;   // very large letters leave no room for it
        if (open >= 1) g.drawImage(rest, 0, 0);
        else { pen(g, LINE, 2); signals.forEach((s) => trace(g, s.p, 0, length(s.p) * open)); g.stroke(); }   // it opens: the lines grow in from the edge
        const reach = (s) => length(s.p) * open, head = (s) => ((ms / 1000) * SPEED + s.from * s.every) % s.every;
        pen(g, TAIL, 2);
        signals.forEach((s) => { if (!s.sun) trace(g, s.p, Math.max(0, head(s) - s.tail), Math.min(reach(s), head(s))); });
        g.stroke();
        [[LIGHT, 3, false], [SUN, 4, true]].forEach(([color, wide, sun]) => {
          pen(g, color, wide);
          signals.forEach((s) => { if (s.sun === sun) trace(g, s.p, Math.max(0, head(s) - s.body), Math.min(reach(s), head(s))); });
          g.stroke();
        });
      }
    };
  };

  Scene.play({
    learn: (root) => board(root, "m-wire"),
    close(root) {
      const both = [board(root, "m-wire m-wire--l"), board(root, "m-wire m-wire--r")];
      return { measure() { both.forEach((b) => b.measure()); }, draw(ms, open) { both.forEach((b, i) => b.draw(ms + i * 5000, open)); } };
    }
  });
})();
