/* ==================================================================
   EDIT YOUR NUMBERS AND WORDS HERE.

   Every number on the slides and in the charts comes from this list.
   Anything in [brackets] is a sample or a prompt, not a real fact.
   Replace it with the real one, without the brackets, for example
       budget: "$70"
   and every slide and chart that uses it updates by itself.
   Totals and percentages are worked out for you.
   ================================================================== */
var FACTS = {
  // The food drive
  itemsEach: "[3]",                          // food items each student brings
  foodItems: "[410]",                        // food items collected in total
  foodBank: "[food bank / pantry name]",     // where the food goes

  // Goals
  wristbandGoal: "[60]",
  workshopGoal: "6",

  // Planning
  planWeeks: "[8]",
  meetings: "[8]",
  planWhen: "[Weeks 1 to 3]",
  planLead: "[Name] led [the schedule and the room].",
  buildWhen: "[Weeks 4 to 6]",
  buildLead: "[Name] led [the lessons and the website].",
  launchWhen: "[Weeks 7 and 8]",
  launchLead: "[Name] led [the flyers and sign-ups].",

  // Budget
  budget: "[$70]",                           // what we planned to spend
  donations: "[$60]",                        // cash donated to cover our costs
  donors: "[partner clubs / sponsors]",
  expenses: [                                // what we spent it on: name, amount
    ["[Wristbands]", "[$28]"],
    ["[Flyers and printing]", "[$14]"],
    ["[Snacks]", "[$10]"]
  ],

  // Logistics
  vendors: "[Wristband supplier] and [print shop].",
  leaders: "[3]",                            // student leaders who teach (the yellow dots on the room plan)
  pods: "[6]",                               // tables in the room
  podSize: "[4]",                            // seats at each table

  // Marketing
  msgStudents: "[Crack codes and build your own security tools.]",
  msgParents: "[Free, supervised, and your child learns to stay safe online.]",
  flyerSchools: "[middle schools]",
  funnel: [                                  // biggest first: name, number
    ["flyers sent", "[300]"],
    ["QR code scans", "[85]"],
    ["sign-ups", "[64]"]
  ],

  // Legal and risk
  contracts: "[What we signed, and with whom.]",
  insurance: "[How the event is covered.]",
  permits: "[How the room was booked and approved.]",

  // Workshop day
  eventDate: "[Month day, year]",

  // Challenges: what went wrong, and what we did
  challenge1: "[Challenge 1]", fix1: "[What we did about it]",
  challenge2: "[Challenge 2]", fix2: "[What we did about it]",
  challenge3: "[Challenge 3]", fix3: "[What we did about it]",

  // Results
  attendance: ["[14]", "[18]", "[21]", "[24]", "[26]", "[28]"],   // one number for each workshop, in order
  surveyScore: "[4.8]",
  surveyCount: "[22]",

  // Feedback and lessons
  quote: "[A real quote from a parent goes here, in their own words.]",
  quoteBy: "[Parent of a 7th grader]",
  worked: "[What worked]",
  didnt: "[What didn't work]",
  lesson: "[The lesson we learned]",
  nextTime: "[What we will change next time]"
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
  // Write a worked-out number the same way its sources are written: with $ or % and with [brackets] while it is a sample.
  function show(n, sample, unit) {
    var t = String(Math.round(Math.abs(n) * 100) / 100);
    t = unit === "$" ? "$" + t : unit === "%" ? t + "%" : t;
    return sample ? "[" + t + "]" : t;
  }
  var spentN = FACTS.expenses.reduce(function (s, e) { return s + num(e[1]); }, 0);
  var expSample = anySample(FACTS.expenses.map(function (e) { return e[1]; }));
  var underN = num(FACTS.budget) - spentN, leftN = num(FACTS.donations) - spentN;
  var VALUES = Object.assign({}, FACTS, {
    spent: show(spentN, expSample, "$"),
    under: show(underN, expSample || isSample(FACTS.budget), "$"),
    underWord: underN >= 0 ? "under" : "over",
    left: show(leftN, expSample || isSample(FACTS.donations), "$")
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

  /* ---------- charts and diagrams, all drawn from FACTS ---------- */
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

  /* Marketing funnel: one bar for each step, widest first, with the share that moved on to the next step. */
  function funnelChart() {
    var el = $("#chart-funnel");
    if (!el) return;
    var W = 860, H = 132, gap = 92;
    var rows = FACTS.funnel.map(function (r) { return { name: r[0], text: r[1], v: num(r[1]) }; });
    var max = Math.max.apply(null, rows.map(function (r) { return r.v; })) || 1;
    var fills = [C.blue, C.navy, C.yellow], inks = [C.white, C.white, C.navy];
    var moved = ["", "of flyers were scanned", "of scans became sign-ups"];
    var s = "<title>" + rows.map(function (r) { return r.text + " " + r.name; }).join(", then ") + "</title>", y = 3;
    rows.forEach(function (r, i) {
      var w = Math.max(110, r.v / max * (W - 6)), f = fills[i % 3], inside = w > W * 0.6;
      if (i) {
        var pct = show(rows[i - 1].v ? r.v / rows[i - 1].v * 100 : 0, isSample(r.text) || isSample(rows[i - 1].text), "%");
        pct = pct.replace(/(\d+)\.\d+/, function (m, a) { return String(Math.round(parseFloat(m))); });
        s += '<path d="M34 ' + (y - gap + 16) + " v" + (gap - 34) + ' m-11 -11 l11 11 l11 -11" fill="none" stroke="' + C.navy + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
        s += '<text class="plain" x="70" y="' + (y - gap / 2 + 12) + '"><tspan style="font-weight:700">' + esc(pct) + "</tspan> " + esc(moved[i] || "moved on") + "</text>";
      }
      s += '<rect x="3" y="' + y + '" width="' + w + '" height="' + H + '" rx="22" fill="' + f + '" stroke="' + C.navy + '" stroke-width="6"/>';
      s += '<text x="' + (inside ? 36 : w + 30) + '" y="' + (y + H / 2 + 19) + '"' + (inside ? ' style="fill:' + inks[i % 3] + '" data-bg="' + f + '"' : "") + '><tspan class="amt">' + esc(r.text) + '</tspan><tspan class="lbl" dx="18">' + esc(r.name) + "</tspan></text>";
      y += H + gap;
    });
    el.innerHTML = svg(W, y - gap + 3, s);
  }

  /* Attendance: one column for each workshop. */
  function attendanceChart() {
    var el = $("#chart-attendance");
    if (!el) return;
    var W = 980, base = 480, tall = 370;
    var vals = FACTS.attendance.map(function (t) { return { text: t, v: num(t) }; });
    var max = Math.max.apply(null, vals.map(function (a) { return a.v; })) || 1;
    var step = (W - 20) / vals.length, bw = Math.min(118, step * 0.64);
    var s = "<title>Attendance: " + vals.map(function (a, i) { return "workshop " + (i + 1) + " " + a.text; }).join(", ") + "</title>";
    vals.forEach(function (a, i) {
      var h = Math.max(8, a.v / max * tall), x = 10 + step * i + (step - bw) / 2;
      s += '<rect x="' + x + '" y="' + (base - h) + '" width="' + bw + '" height="' + (h + 20) + '" rx="16" fill="' + C.blue + '" stroke="' + C.navy + '" stroke-width="6"/>';
      s += '<text class="amt" x="' + (x + bw / 2) + '" y="' + (base - h - 18) + '" text-anchor="middle">' + esc(a.text) + "</text>";
      s += '<text class="plain" x="' + (x + bw / 2) + '" y="' + (base + 56) + '" text-anchor="middle">Week ' + (i + 1) + "</text>";
    });
    // a white strip hides the rounded bottoms, then the ground line sits on top
    s += '<rect x="0" y="' + base + '" width="' + W + '" height="24" fill="' + C.white + '"/><path d="M4 ' + base + " H" + (W - 4) + '" stroke="' + C.navy + '" stroke-width="7" stroke-linecap="round"/>';
    el.innerHTML = svg(W, base + 76, s);
  }

  /* The room: a screen at the front, pods of seats, leaders between them, and the door. */
  function roomDiagram() {
    var el = $("#room");
    if (!el) return;
    var W = 880, H = 570, pods = Math.max(1, Math.min(12, Math.round(num(FACTS.pods)) || 1)), size = Math.max(1, Math.min(8, Math.round(num(FACTS.podSize)) || 1));
    var cols = pods <= 3 ? pods : Math.ceil(pods / 2), rows = Math.ceil(pods / cols);
    var x0 = 40, y0 = 132, cw = (W - 80) / cols, ch = (H - 132 - 96) / rows;
    var tw = Math.min(170, cw - 70), th = Math.max(40, Math.min(70, ch - 104));
    var seat = function (x, y, fill) { return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="19" fill="' + fill + '" stroke="' + C.navy + '" stroke-width="5"/>'; };
    var s = '<rect x="3" y="3" width="' + (W - 6) + '" height="' + (H - 6) + '" rx="34" fill="' + C.sky + '" stroke="' + C.navy + '" stroke-width="6"/>';
    s += '<rect x="' + (W / 2 - 170) + '" y="26" width="340" height="28" rx="10" fill="' + C.navy + '"/><text x="' + W / 2 + '" y="94" text-anchor="middle">Screen</text>';
    s += '<rect x="64" y="' + (H - 19) + '" width="150" height="24" rx="9" fill="' + C.yellow + '" stroke="' + C.navy + '" stroke-width="5"/><text x="139" y="' + (H - 34) + '" text-anchor="middle">Door</text>';
    for (var i = 0; i < pods; i++) {
      var cx = x0 + cw * (i % cols + 0.5), cy = y0 + ch * (Math.floor(i / cols) + 0.5), up = Math.ceil(size / 2), down = size - up, j;
      for (j = 0; j < up; j++) s += seat(cx - tw / 2 + tw * (j + 0.5) / up, cy - th / 2 - 27, C.blue);
      for (j = 0; j < down; j++) s += seat(cx - tw / 2 + tw * (j + 0.5) / down, cy + th / 2 + 27, C.blue);
      s += '<rect x="' + (cx - tw / 2).toFixed(1) + '" y="' + (cy - th / 2).toFixed(1) + '" width="' + tw.toFixed(1) + '" height="' + th.toFixed(1) + '" rx="16" fill="' + C.white + '" stroke="' + C.navy + '" stroke-width="6"/>';
    }
    // three leaders: one at the screen, two in the aisles
    s += seat(W / 2 + 222, 40, C.yellow);
    var mid = y0 + ch * rows / 2;
    if (cols >= 3) { s += seat(x0 + cw, mid, C.yellow) + seat(x0 + cw * (cols - 1), mid, C.yellow); }
    else if (cols === 2) { s += seat(x0 + cw, mid, C.yellow) + seat(W - 44, mid, C.yellow); }
    else { s += seat(44, mid, C.yellow) + seat(W - 44, mid, C.yellow); }
    el.innerHTML = svg(W, H, s);
  }

  function drawAll() { budgetChart(); funnelChart(); attendanceChart(); roomDiagram(); }
  drawAll();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawAll); // measure again once the fonts are in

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
