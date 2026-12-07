/* Wristband order form. No real payments yet: it shows a confirmation and keeps a copy on this device. */
(() => {
  const S = window.SPARK;
  const { esc, ph, icon, shield, isPh } = UI;
  const root = document.getElementById("order-view");
  const PRICE = 5;

  root.innerHTML = `
    <a class="back" href="index.html">${icon("back", 18)} Back to the club page</a>
    <div class="order-grid">
      <div class="order-form panel">
        <h1 class="page-title">Get a wristband</h1>
        <p class="page-sub">One $5 band gets your kid into all 6 weeks. All of it goes to MD Anderson Children's Cancer Hospital.</p>
        <form id="order" class="form-grid" novalidate>
          <label class="field full"><span>Parent or guardian name</span><input name="parent" autocomplete="name" required maxlength="60"></label>
          <label class="field"><span>Kid's first name</span><input name="kid" autocomplete="off" required maxlength="40"></label>
          <label class="field"><span>Grade</span><select name="grade" required><option value="">Choose…</option><option>4th grade</option><option>5th grade</option></select></label>
          <label class="field full"><span>Parent email</span><span class="hint">We only use this to send session reminders.</span><input name="email" type="email" autocomplete="email" required maxlength="90"></label>
          <div class="field full"><span id="qty-l">Number of bands</span><span class="hint">Siblings or a spare band to donate? Add more.</span>
            <div class="qty" role="group" aria-labelledby="qty-l">
              <button type="button" data-d="-1" aria-label="One fewer">${icon("minus", 20)}</button>
              <input name="qty" type="number" min="1" max="20" value="1" inputmode="numeric" aria-labelledby="qty-l">
              <button type="button" data-d="1" aria-label="One more">${icon("plus", 20)}</button>
            </div></div>
          <p class="form-error full" role="alert" hidden></p>
          <div class="full"><button class="btn" type="submit"><span>Place my order</span><span class="btn-stub" aria-hidden="true" id="stub">$5</span></button></div>
        </form>
      </div>
      <aside class="order-side panel" aria-labelledby="sum">
        <h2 id="sum" class="h-small">Your order</h2>
        <div class="order-art">${shield({ label: "The SparkWrist shield" })}<p>One band gets your kid into all 6 weeks: coding, loops, games, secret codes, strong passwords and online safety.</p></div>
        <div class="total-row"><span id="sum-qty">1 wristband</span><strong id="sum-total">$5</strong></div>
        <p class="small">100% to MD Anderson Children's Cancer Hospital, Houston, Texas.</p>
        <p class="small muted" id="pay-note"></p>
      </aside>
    </div>`;

  const f = root.querySelector("#order");
  const err = f.querySelector(".form-error");
  const qtyIn = f.qty;
  const clamp = (v) => Math.min(20, Math.max(1, parseInt(v, 10) || 1));
  const update = () => {
    const q = clamp(qtyIn.value);
    root.querySelector("#sum-qty").textContent = `${q} wristband${q > 1 ? "s" : ""}`;
    root.querySelector("#sum-total").textContent = "$" + q * PRICE;
    root.querySelector("#stub").textContent = "$" + q * PRICE;
  };
  f.querySelectorAll("[data-d]").forEach((b) => b.addEventListener("click", () => { qtyIn.value = clamp(+qtyIn.value + +b.dataset.d); update(); }));
  qtyIn.addEventListener("input", update);
  qtyIn.addEventListener("blur", () => { qtyIn.value = clamp(qtyIn.value); update(); });

  // TODO: When we have a real payment page, put it in paymentLink in js/content.js ([payment link]).
  // Then send families there after they place the order (see the confirmation below).
  root.querySelector("#pay-note").innerHTML = isPh(S.paymentLink)
    ? `Payment: pay at the first session for now. Online payment coming soon (${ph(S.paymentLink)}).`
    : "You'll pay online after you place the order.";

  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const bad = [];
    if (!f.parent.value.trim()) bad.push([f.parent, "your name"]);
    if (!f.kid.value.trim()) bad.push([f.kid, "your kid's first name"]);
    if (!f.grade.value) bad.push([f.grade, "a grade"]);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim())) bad.push([f.email, "a working email"]);
    f.querySelectorAll("[aria-invalid]").forEach((x) => x.removeAttribute("aria-invalid"));
    if (bad.length) {
      bad.forEach(([el]) => el.setAttribute("aria-invalid", "true"));
      err.textContent = "Please add " + bad.map((b) => b[1]).join(", ") + ".";
      err.hidden = false;
      bad[0][0].focus();
      return;
    }
    const q = clamp(qtyIn.value);
    const order = { parent: f.parent.value.trim(), kid: f.kid.value.trim(), grade: f.grade.value, email: f.email.value.trim(), qty: q, at: new Date().toISOString() };
    try { const all = JSON.parse(localStorage.getItem("spk_orders_v1")) || []; all.push(order); localStorage.setItem("spk_orders_v1", JSON.stringify(all)); } catch { /* storage off: still confirm */ }

    const pay = isPh(S.paymentLink)
      ? `<p>Bring <strong>$${q * PRICE}</strong> (cash or check) to the first session and we'll hand over ${q > 1 ? "the bands" : "the band"}. Online payment is coming soon.</p>`
      : `<p><a class="btn" href="${esc(S.paymentLink)}" target="_blank" rel="noopener"><span>Pay $${q * PRICE} now</span></a></p>`;
    root.innerHTML = `
      <div class="narrow">
        <div class="panel" role="status">
          <h1 class="page-title" tabindex="-1">You're in, ${esc(order.parent.split(" ")[0])}!</h1>
          <p class="page-sub">${q} wristband${q > 1 ? "s" : ""} for ${esc(order.kid)} (${esc(order.grade)}). That's $${q * PRICE} for MD Anderson Children's Cancer Hospital.</p>
          <div class="order-art">${shield({ label: "The SparkWrist shield" })}<p>Every week ${esc(order.kid)} finishes lights up a piece of their shield in the club app.</p></div>
          ${pay}
          <h2 class="h-small">What's next</h2>
          <ul class="mats">
            <li>Fill out the permission slip: ${isPh(S.formLink) ? ph(S.formLink) : `<a href="${esc(S.formLink)}" target="_blank" rel="noopener">permission slip</a>`}</li>
            <li>First session: ${ph(S.session.when)} at ${ph(S.session.where)}</li>
            <li>At Week 1 your kid makes a club account (nickname only) and gets their band.</li>
          </ul>
          <p class="small muted">Questions? ${ph(S.email)}</p>
          <div class="act-row"><a class="btn btn-ghost" href="index.html"><span>Back to the club page</span></a></div>
        </div>
      </div>`;
    root.querySelector("h1").focus();
    window.scrollTo(0, 0);
  });
})();
