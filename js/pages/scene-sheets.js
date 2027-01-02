/* Sign-up page: the form lies on a stack of sheets, and every few seconds the front one goes to the back.

   It is "Stack" from React Bits by David Haz (https://reactbits.dev/components/stack, MIT + Commons Clause; the licence is
   in vendor/react-bits). CHANGED from the original: rewritten from React to plain JavaScript; its "fan" only, turned
   around the corner and as wide open as the page has room for; plain sheets in our colours instead of photos, and the form
   is the card on top, which never moves; a slower spring; and the front sheet does not fly off, it slips under the form and
   comes out again behind the others. When it plays: js/pages/scene.js. */
(() => {
  const COLORS = ["#8DB4F8", "#CFE0FF", "#2F6FEB", "#EAF2FF", "#FFD23F"];
  const OPEN = 1.1, EVERY = 2.6, LATER = 0.06;   // seconds: to open, between two changes, and between one sheet and the next
  const UNDER = 0.35;                         // seconds the front sheet takes to slip under the form
  const BREATH = 0.06;                        // the whole fan opens and closes this much all the time
  const STIFF = 42, DAMP = 9.5;               // the spring of the original, slower
  const WAVE = Math.sqrt(STIFF - (DAMP * DAMP) / 4);
  const spring = (s) => (s <= 0 ? 0 : 1 - Math.exp((-DAMP / 2) * s) * (Math.cos(WAVE * s) + (DAMP / 2 / WAVE) * Math.sin(WAVE * s)));

  Scene.play({
    order(root) {
      const n = COLORS.length, form = () => document.querySelector(".order-frame, .order-done");
      const sheets = COLORS.map((color) => {
        const el = document.createElement("i");
        el.className = "m-paper";
        el.style.backgroundColor = color;
        root.append(el);
        return el;
      });
      let card = null, turn = 2;
      // each sheet is exactly as large as the form and lies exactly under it
      const place = () => {
        card = form();
        root.hidden = !card;
        if (!card) return;
        let x = -root.offsetLeft, y = -root.offsetTop;
        for (let el = card; el && el !== root.parentElement; el = el.offsetParent) { x += el.offsetLeft; y += el.offsetTop; }
        sheets.forEach((el) => { el.style.cssText += `;left:${x}px;top:${y}px;width:${card.offsetWidth}px;height:${card.offsetHeight}px`; });
        root.style.bottom = "auto"; root.style.height = `${y + card.offsetHeight}px`;   // the area ends with the form, so the sheets rest once the form is off the screen
        // the whole fan fits between the form and the edge of the page and stays under the navy bar, but it never closes further than --turn
        const css = parseFloat(getComputedStyle(root).getPropertyValue("--turn")) || 2, room = root.offsetWidth - x - card.offsetWidth;
        turn = Math.max(css, Math.min(1.7, (Math.asin(Math.min(1, room / card.offsetHeight)) * 180) / Math.PI / n / (1 + BREATH)));
      };
      const watch = new ResizeObserver(place);
      const find = () => { if (form() !== card) { watch.disconnect(); place(); if (card) watch.observe(card); } };   // js/order.js draws the form, and the message once it is sent
      new MutationObserver(find).observe(document.getElementById("order-view"), { childList: true, subtree: true });
      return {
        measure() { find(); place(); },
        draw(ms) {
          const t = ms / 1000, step = Math.max(0, Math.floor((t - OPEN) / EVERY)), since = t - OPEN - step * EVERY;
          const wide = turn * (Scene.still ? 1 : 1 + BREATH * Math.sin(t * 1.1));
          sheets.forEach((el, i) => {
            const now = (((i - step) % n) + n) % n;       // its place in the stack: 0 is right under the form
            const back = step > 0 && now === n - 1, slips = back && since < UNDER;   // the front one, on its way to the back
            const from = step && !back ? now + 1 : -1;       // where it comes from: the place behind, or from under the form
            const late = step ? (back ? UNDER : now * LATER) : (n - 1 - now) * LATER;
            const at = slips ? -((since / UNDER) ** 2) * (3 - (2 * since) / UNDER) : from + (now - from) * (Scene.still ? 1 : spring((step ? since : t) - late));
            el.style.zIndex = slips ? n + 1 : n - now;
            el.style.transform = `rotate(${((at + 1) * wide).toFixed(3)}deg)`;
          });
        }
      };
    }
  });
})();
