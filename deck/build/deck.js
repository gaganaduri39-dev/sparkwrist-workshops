/* ==================================================================
   EDIT YOUR NUMBERS HERE.

   Every number on the slides and in the charts comes from this list.
   Anything in [brackets] is a sample, not a real figure.
   Replace it with the real one, without the brackets, for example
       budget: "$70"
   and every slide and chart that uses it updates by itself.
   Totals (spent, under budget, left over) are worked out for you.
   ================================================================== */
var FACTS = {
  // Goals
  wristbandGoal: "[60]",
  workshopGoal: "[6]",

  // The food drive
  itemsEach: "[3]",                          // food items each student brings
  foodItems: "[410]",                        // food items collected in total
  foodBank: "[food bank / pantry name]",     // where the food goes

  // Budget
  budget: "[$70]",                           // what we planned to spend
  donations: "[$60]",                        // cash donated to cover our costs
  expenses: [                                // what we spent it on: name, amount
    ["[Wristbands]", "[$28]"],
    ["[Flyers and printing]", "[$14]"],
    ["[Snacks]", "[$10]"]
  ]
};

(function () {
  "use strict";
  var C = { blue: "#2F6FEB", navy: "#13294B", yellow: "#FFD23F", coral: "#FF6B57", sky: "#EAF2FF", white: "#FFFFFF" };
  var BOLT = "M112 52 L70 124 H98 L88 178 L132 104 H104 Z"; // the bolt from the website's shield
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  /* ---------- numbers ---------- */
  var num = function (v) { var n = parseFloat(String(v).replace(/[^0-9.\-]/g, "")); return isNaN(n) ? 0 : n; };
  var isSample = function (v) { return /\[/.test(String(v)); };
  var anySample = function (list) { return list.some(isSample); };
  // Write a worked-out number the same way its sources are written: with $ and with [brackets] while it is a sample.
  function show(n, sample, money) {
    var t = (money ? "$" : "") + String(Math.round(Math.abs(n) * 100) / 100);
    return sample ? "[" + t + "]" : t;
  }
  var spentN = FACTS.expenses.reduce(function (s, e) { return s + num(e[1]); }, 0);
  var expSample = anySample(FACTS.expenses.map(function (e) { return e[1]; }));
  var underN = num(FACTS.budget) - spentN, leftN = num(FACTS.donations) - spentN;
  var VALUES = Object.assign({}, FACTS, {
    spent: show(spentN, expSample, true),
    under: show(underN, expSample || isSample(FACTS.budget), true),
    underWord: underN >= 0 ? "under" : "over",
    left: show(leftN, expSample || isSample(FACTS.donations), true)
  });
  // A sentence about the donations that stays true whichever way the numbers fall.
  VALUES.donationNote = leftN >= 0 ? "It covered every cost, with " + VALUES.left + " left over." : "It did not cover every cost. We were " + VALUES.left + " short.";
  all("[data-v]").forEach(function (el) { var v = VALUES[el.getAttribute("data-v")]; if (v != null) el.textContent = v; });

  /* ---------- the wristband strip ---------- */
  var k = 26 / 126; // bolt height inside a 44px mark
  var bolt = '<path transform="translate(' + (22 - 101 * k) + " " + (22 - 115 * k) + ") scale(" + k + ')" d="' + BOLT + '"/>';
  all(".slide").forEach(function (s) {
    var lit = +s.getAttribute("data-lit") || 0, marks = "";
    // data-new on a slide puts a ring on the mark that this slide has just lit
    var fresh = s.hasAttribute("data-new") ? lit - 1 : -1;
    for (var i = 0; i < 8; i++) marks += '<svg class="mark' + (i < lit ? " lit" : "") + (i === fresh ? " new" : "") + '" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18.5"/>' + bolt + "</svg>";
    var band = document.createElement("div");
    band.className = "band";
    band.setAttribute("role", "img");
    band.setAttribute("aria-label", "Wristband: " + lit + " of 8 rubric sections covered");
    band.innerHTML = '<div class="marks">' + marks + "</div>" +
      (s.hasAttribute("data-nologo") ? "" : '<span class="logo-word" aria-hidden="true">spark wr<span class="logo-i">ı<span class="logo-dot"></span></span>st</span>') +
      '<span class="tip"></span>';
    s.appendChild(band);
  });

  /* ---------- charts ---------- */
  function svg(w, h, inner) { return '<svg viewBox="0 0 ' + w + " " + h + '" width="' + w + '" height="' + h + '" role="img">' + inner + "</svg>"; }

  /* Budget: one bar as long as the planned budget. The filled part is what we spent, split by what it
     went on. The pin marks the donations that came in. If we ever spend more than the budget, the bar
     grows past a dashed line that marks the budget. */
  function budgetChart() {
    var el = $("#chart-budget");
    if (!el) return;
    var W = 1680, top = 74, H = 128;
    var budget = num(FACTS.budget), don = num(FACTS.donations), over = spentN > budget;
    var items = FACTS.expenses.map(function (e) { return { name: e[0], text: e[1], v: num(e[1]) }; });
    var max = Math.max(budget, spentN, don) || 1, px = W / max;
    var barW = Math.max(budget, spentN) * px;
    var fills = [C.blue, C.navy, C.yellow, C.coral], inks = [C.white, C.white, C.navy, C.navy];
    var s = "<title>Budget " + esc(FACTS.budget) + ", spent " + esc(VALUES.spent) + ", donations " + esc(FACTS.donations) + "</title>";
    s += '<defs><clipPath id="bud-clip"><rect x="0" y="' + top + '" width="' + barW + '" height="' + H + '" rx="22"/></clipPath></defs>';
    s += '<g clip-path="url(#bud-clip)"><rect x="0" y="' + top + '" width="' + barW + '" height="' + H + '" fill="' + C.sky + '"/>';
    var x = 0, legend = [], amounts = "";
    items.forEach(function (it, i) {
      var w = it.v * px, f = fills[i % fills.length];
      s += '<rect x="' + x + '" y="' + top + '" width="' + w + '" height="' + H + '" fill="' + f + '"/>';
      if (i) s += '<path d="M' + x + " " + top + " v" + H + '" stroke="' + C.navy + '" stroke-width="6"/>';
      var inside = w >= 190;
      if (inside) amounts += '<text class="amt" x="' + (x + w / 2) + '" y="' + (top + H / 2 + 18) + '" text-anchor="middle" style="fill:' + inks[i % inks.length] + '" data-bg="' + f + '">' + esc(it.text) + "</text>";
      legend.push({ x: x, fill: f, text: it.name + (inside ? "" : " " + it.text) });
      x += w;
    });
    if (x > 0 && x < barW - 1) s += '<path d="M' + x + " " + top + " v" + H + '" stroke="' + C.navy + '" stroke-width="6"/>';
    s += "</g>";
    s += '<rect x="0" y="' + top + '" width="' + barW + '" height="' + H + '" rx="22" fill="none" stroke="' + C.navy + '" stroke-width="6"/>';
    var cap;
    if (over) {
      // past the budget: a dashed line shows where the budget ended
      var bx = budget * px;
      s += '<path d="M' + bx + " " + (top - 14) + " V" + (top + H + 14) + '" stroke="' + C.white + '" stroke-width="10"/><path d="M' + bx + " " + (top - 14) + " V" + (top + H + 14) + '" stroke="' + C.navy + '" stroke-width="6" stroke-dasharray="14 10"/>';
      cap = "Budget: <tspan style=\"font-weight:800\">" + esc(FACTS.budget) + "</tspan> (the dashed line). We went <tspan style=\"font-weight:800\">" + esc(VALUES.under) + "</tspan> over.";
    } else {
      var rest = barW - x;
      if (rest >= 330) s += '<text class="note" x="' + (x + rest / 2) + '" y="' + (top + H / 2 + 13) + '" text-anchor="middle" data-bg="' + C.sky + '">' + esc(VALUES.under) + " under budget</text>";
      cap = "The whole bar is our budget: <tspan style=\"font-weight:800\">" + esc(FACTS.budget) + "</tspan>";
    }
    s += amounts;
    // labels above: what the bar stands for, and a pin where the donations reach
    var dx = Math.min(W, don * px);
    if (dx > barW) s += '<path d="M' + barW + " " + (top + H / 2) + " H" + dx + '" stroke="' + C.navy + '" stroke-width="5" stroke-dasharray="1 12" stroke-linecap="round"/>';
    s += '<text class="lbl" id="bud-cap" x="0" y="' + (top - 30) + '">' + cap + "</text>";
    s += '<path d="M' + dx + " " + (dx > barW ? top + H / 2 : top - 6) + " V" + (top - 40) + '" stroke="' + C.navy + '" stroke-width="6" stroke-linecap="round"/><circle cx="' + dx + '" cy="' + (top - 46) + '" r="11" fill="' + C.yellow + '" stroke="' + C.navy + '" stroke-width="5"/>';
    s += '<text class="lbl" id="bud-don" x="' + (dx - 26) + '" y="' + (top - 30) + '" text-anchor="end">Donations in: <tspan style="font-weight:800">' + esc(FACTS.donations) + "</tspan></text>";
    // names under the bar, each with a swatch of its colour
    s += '<g id="bud-legend">' + legend.map(function (l) {
      return '<g data-x="' + l.x + '"><rect x="0" y="' + (top + H + 28) + '" width="28" height="28" rx="7" fill="' + l.fill + '" stroke="' + C.navy + '" stroke-width="4"/><text class="lbl" x="42" y="' + (top + H + 54) + '">' + esc(l.text) + "</text></g>";
    }).join("") + "</g>";
    el.innerHTML = svg(W, top + H + 74, s);
    // Keep labels from running into each other, whatever the numbers are.
    var at = 0;
    all("#bud-legend > g", el).forEach(function (g) {
      var want = Math.max(+g.getAttribute("data-x") + 4, at);
      g.setAttribute("transform", "translate(" + want + " 0)");
      at = want + 42 + g.querySelector("text").getComputedTextLength() + 44;
    });
    // The donations label sits left of its pin. If the caption is in the way, move it to the right of the pin,
    // and if there is no room there either, lift it onto its own line.
    var d = $("#bud-don", el), capEnd = $("#bud-cap", el).getComputedTextLength(), dw = d.getComputedTextLength();
    if (dx - 26 - dw < capEnd + 40) {
      if (dx + 26 + dw <= W) { d.setAttribute("x", dx + 26); d.setAttribute("text-anchor", "start"); }
      else { d.setAttribute("y", top - 76); $("circle", el).setAttribute("cy", top - 92); }
    }
  }

  function drawCharts() { budgetChart(); }
  drawCharts();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawCharts); // measure again once the fonts are in

  /* ---------- moving between slides: arrow keys, space, click ---------- */
  var slides = all(".slide"), cur = 0;
  function fit() { document.documentElement.style.setProperty("--k", Math.min(window.innerWidth / 1920, window.innerHeight / 1080)); }
  function go(i) {
    cur = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach(function (s, j) { s.classList.toggle("on", j === cur); });
    try { history.replaceState(null, "", "#" + slides[cur].getAttribute("data-n")); } catch (e) { /* file:// in some browsers */ }
  }
  function fromHash() {
    var n = (location.hash || "").replace("#", ""), i = slides.findIndex(function (s) { return s.getAttribute("data-n") === n; });
    go(i < 0 ? 0 : i);
  }
  window.addEventListener("resize", fit);
  window.addEventListener("hashchange", fromHash);
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown" || e.key === " " || e.key === "Enter") { e.preventDefault(); go(cur + 1); }
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp" || e.key === "Backspace") { e.preventDefault(); go(cur - 1); }
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(slides.length - 1);
    else if (e.key === "f" || e.key === "F") { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen(); }
  });
  // Click the right side to go on, the left edge to go back.
  document.addEventListener("click", function (e) { go(cur + (e.clientX < window.innerWidth * 0.2 ? -1 : 1)); });
  fit();
  fromHash();
})();
