/* Food drive page (food.html).
   Draws: the "Good cans" and "Please don't bring" lists from js/content.js (S.food.bring, S.food.dontBring),
   and colours the Python in the head's code window. Everything else on the page is static HTML.
   Needs js/content.js and js/ui.js. */
(() => {
  const S = window.SPARK;
  const { ph, fill, py } = UI;
  const icon = (name, size) => SW.icon(name, size);   // our own icons (js/sw-icons.js)

  // shadcn/ui Item (Basecoat .item, size xs): ItemMedia with our check or cross icon, then the words.
  const row = (t, ic) => `<li class="item" data-size="xs"><figure class="item-mark${ic === "xmark" ? " item-mark--no" : ""}">${icon(ic, 20)}</figure><section><span>${ph(fill(t))}</span></section></li>`;
  const yes = document.getElementById("food-yes");
  if (yes) yes.innerHTML = S.food.bring.map((t) => row(t, "check")).join("");
  // dontBring is one sentence ("Glass jars, expired or opened food, homemade food."): one row per item.
  const no = document.getElementById("food-no");
  if (no) no.innerHTML = S.food.dontBring.replace(/\.$/, "").split(/,\s*/)
    .map((t) => row(t.charAt(0).toUpperCase() + t.slice(1), "xmark")).join("");

  // Colour the code window's Python (keywords, strings, numbers), keeping the leading spaces.
  document.querySelectorAll("code[data-py]").forEach((c) => { c.innerHTML = py(c.textContent); });
})();
