/* Sign-up form for the workshops. They're free: each student brings food items on the first day and gets a wristband.
   The form shows a confirmation and keeps a copy on this device. */
(() => {
  const S = window.SPARK;
  const { esc, ph, icon, shield, isPh, fill } = UI;
  const root = document.getElementById("order-view");

  root.innerHTML = `
    <a class="back" href="index.html">${icon("back", 18)} Back to the workshops page</a>
    <div class="order-grid">
      <div class="order-form panel">
        <h1 class="page-title">Sign up for the workshops</h1>
        <p class="page-sub">${ph(fill(S.pitch))}</p>
        <form id="order" class="form-grid" novalidate>
          <label class="field full"><span>Parent or guardian name</span><input name="parent" autocomplete="name" required maxlength="60"></label>
          <label class="field"><span>Student's first name</span><span class="hint">More than one student? Add all their first names.</span><input name="kid" autocomplete="off" required maxlength="80"></label>
          <label class="field"><span>Grade</span><span class="hint">Pick "More than one grade" for siblings.</span><select name="grade" required><option value="">Choose…</option><option>6th grade</option><option>7th grade</option><option>8th grade</option><option>More than one grade</option></select></label>
          <label class="field full"><span>Parent email</span><span class="hint">We only use this to send workshop reminders.</span><input name="email" type="email" autocomplete="email" required maxlength="90"></label>
          <div class="field full"><span id="qty-l">Number of students attending</span><span class="hint">Each student brings ${ph(S.foodItems)} food items and gets their own wristband.</span>
            <div class="qty" role="group" aria-labelledby="qty-l">
              <button type="button" data-d="-1" aria-label="One fewer">${icon("minus", 20)}</button>
              <input name="qty" type="number" min="1" max="10" value="1" inputmode="numeric" aria-labelledby="qty-l">
              <button type="button" data-d="1" aria-label="One more">${icon("plus", 20)}</button>
            </div></div>
          <p class="form-error full" role="alert" hidden></p>
          <div class="full"><button class="btn" type="submit">Sign up</button></div>
        </form>
      </div>
      <aside class="order-side panel" aria-labelledby="sum">
        <h2 id="sum" class="h-small">Your sign-up</h2>
        <div class="order-art">${shield({ label: "The SparkWrist shield" })}<p>One wristband gets your student into all 6 weeks: Python, secret codes, strong passwords and online safety.</p></div>
        <div class="total-row"><span id="sum-qty">1 student attending</span><strong>Free</strong></div>
        <p><strong>Bring your food items on the first day to get your wristband.</strong></p>
        <p class="small">Each student brings ${ph(S.foodItems)} non-perishable food items. Everything goes to ${ph(S.foodBank)}.</p>
      </aside>
    </div>`;

  const f = root.querySelector("#order");
  const err = f.querySelector(".form-error");
  const qtyIn = f.qty;
  const clamp = (v) => Math.min(10, Math.max(1, parseInt(v, 10) || 1));
  const kids = (q) => `${q} student${q > 1 ? "s" : ""}`;
  const update = () => { root.querySelector("#sum-qty").textContent = `${kids(clamp(qtyIn.value))} attending`; };
  f.querySelectorAll("[data-d]").forEach((b) => b.addEventListener("click", () => { qtyIn.value = clamp(+qtyIn.value + +b.dataset.d); update(); }));
  qtyIn.addEventListener("input", update);
  qtyIn.addEventListener("blur", () => { qtyIn.value = clamp(qtyIn.value); update(); });

  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    const bad = [];
    if (!f.parent.value.trim()) bad.push([f.parent, "your name"]);
    if (!f.kid.value.trim()) bad.push([f.kid, "your student's first name"]);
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
    const signup = { parent: f.parent.value.trim(), kid: f.kid.value.trim(), grade: f.grade.value, email: f.email.value.trim(), qty: q };
    // Send it to the workshop server, where only the leaders can read it.
    const btn = f.querySelector("button[type=submit]");
    btn.disabled = true;
    try { await Auth.api("POST", "/api/signups", signup); }
    catch (ex) { err.textContent = ex.message; err.hidden = false; btn.disabled = false; return; }

    root.innerHTML = `
      <div class="narrow">
        <div class="panel" role="status">
          <h1 class="page-title" tabindex="-1">You're in, ${esc(signup.parent.split(" ")[0])}!</h1>
          <p class="page-sub">${kids(q)} signed up: ${esc(signup.kid)} (${esc(signup.grade)}).</p>
          <p class="form-ok"><strong>Bring your food items on the first day to get your wristband.</strong></p>
          <div class="order-art">${shield({ label: "The SparkWrist shield" })}<p>Every week ${q > 1 ? "your students finish" : esc(signup.kid) + " finishes"} lights up a piece of their shield on the learning site.</p></div>
          <h2 class="h-small">What's next</h2>
          <ul class="mats">
            <li>Bring ${ph(S.foodItems)} non-perishable food items for each student. Everything goes to ${ph(S.foodBank)}.</li>
            <li>Fill out the permission slip: ${isPh(S.formLink) ? "the link is coming soon" : `<a href="${esc(S.formLink)}" target="_blank" rel="noopener">permission slip</a>`}</li>
            <li>First workshop: ${ph(S.session.when)} at ${ph(S.session.where)}</li>
            <li>At Week 1 your student makes a workshop account (nickname only) and gets their wristband.</li>
          </ul>
          <p class="small">Questions? ${ph(S.email)}</p>
          <div class="act-row"><a class="btn btn-ghost" href="index.html">Back to the workshops page</a></div>
        </div>
      </div>`;
    root.querySelector("h1").focus();
    window.scrollTo(0, 0);
  });
})();
