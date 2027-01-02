/* Food drive: columns that climb towards the goal.

   The moving part is "BarsWave" from ScrollX UI (https://github.com/Adityakishore0/ScrollX-UI, MIT + Commons Clause; the
   licence is in vendor/scrollx-ui). CHANGED from the original: rewritten from React to plain page elements; the heights
   climb to one side instead of being random, each column follows the one beside it, and the colours are ours. One is
   yellow. The columns come up when they are first seen, then rise and sink slowly. When it plays: js/pages/scene.js. */
(() => {
  const HEIGHTS = [1, 0.58, 0.92, 0.5, 1], LOOP = 13, LATER = 0.8;   // the original's idea: a loop of heights. Seconds for one loop, and between neighbours
  const smooth = (t) => t * t * (3 - 2 * t);
  const wave = (s) => { const t = ((s / LOOP) % 1) * (HEIGHTS.length - 1), i = Math.floor(t); return HEIGHTS[i] + (HEIGHTS[i + 1] - HEIGHTS[i]) * smooth(t - i); };

  const steps = (root, climb, sun) => {
    const row = document.createElement("div");
    row.className = "m-steps";
    root.append(row);
    let columns = [];
    return {
      measure() {
        const css = getComputedStyle(row), num = (name) => parseFloat(css.getPropertyValue(name)) || 0;
        const n = Math.max(5, Math.round(row.clientWidth / num("--col"))), sink = num("--sink");
        const low = num("--low"), high = Math.max(low, Math.min(num("--high"), row.clientHeight - num("--free")));   // the numbers are in css/main-site.css
        if (columns.length !== n) row.replaceChildren(...(columns = Array.from({ length: n }, () => ({ el: document.createElement("i") }))).map((c) => c.el));
        row.style.visibility = row.clientWidth < 150 ? "hidden" : "";   // very large letters leave no room for them
        const yellow = sun(n);
        columns.forEach((c, i) => {
          c.tall = Math.round(low + (high - low) * climb((i + 0.5) / n));
          c.sink = Math.min(c.tall * 0.7, sink);
          c.el.style.height = c.tall + "px";
          c.el.classList.toggle("is-sun", i === yellow);
        });
      },
      draw(ms) {
        columns.forEach((c, i) => {
          const up = Scene.still ? 1 : 1 - (1 - Math.min(1, Math.max(0, (ms - i * 70) / 1100))) ** 4;   // it opens: one after another
          c.el.style.transform = `translateY(${((1 - up) * c.tall + (1 - wave(ms / 1000 + 1010 - i * LATER)) * c.sink).toFixed(2)}px)`;
        });
      }
    };
  };

  Scene.play({
    food: (root) => steps(root, (x) => x ** 1.35, (n) => n - 3),
    close: (root) => steps(root, (x) => Math.abs(x * 2 - 1) ** 2.6, (n) => n - 2)   // low in the middle, under the words
  });
})();
