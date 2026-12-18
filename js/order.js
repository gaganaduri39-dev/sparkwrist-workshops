/* Sign-up form for the workshops. They're free: each student brings food items on the first day and gets a wristband.
   The form shows a confirmation and keeps a copy on this device. */
(() => {
  const S = window.SPARK;
  const { esc, ph, icon, isPh, fill } = UI;
  const root = document.getElementById("order-view");

  root.innerHTML = `
    <a class="d-inline-flex align-items-center gap-2 fw-semibold text-decoration-none mb-3" href="index.html">${icon("back", 16)} Back to the workshops page</a>
    <div class="row g-4">
      <div class="col-lg-8"><div class="card"><div class="card-body p-4 p-md-5">
        <h1 class="h2">Sign up for the workshops</h1>
        <p class="text-body-secondary">${ph(fill(S.pitch))}</p>
        <form id="order" class="row g-3 mt-1" novalidate>
          <div class="col-12"><label class="form-label fw-semibold" for="f-parent">Parent or guardian name</label>
            <input class="form-control form-control-lg" id="f-parent" name="parent" autocomplete="name" required maxlength="60"></div>
          <div class="col-md-6"><label class="form-label fw-semibold" for="f-kid">Student's first name</label>
            <input class="form-control form-control-lg" id="f-kid" name="kid" autocomplete="off" required maxlength="80" aria-describedby="h-kid">
            <div class="form-text" id="h-kid">More than one student? Add all their first names.</div></div>
          <div class="col-md-6"><label class="form-label fw-semibold" for="f-grade">Grade</label>
            <select class="form-select form-select-lg" id="f-grade" name="grade" required aria-describedby="h-grade"><option value="">Choose…</option><option>6th grade</option><option>7th grade</option><option>8th grade</option><option>More than one grade</option></select>
            <div class="form-text" id="h-grade">Pick "More than one grade" for siblings.</div></div>
          <div class="col-12"><label class="form-label fw-semibold" for="f-email">Parent email</label>
            <input class="form-control form-control-lg" id="f-email" name="email" type="email" autocomplete="email" required maxlength="90" aria-describedby="h-email">
            <div class="form-text" id="h-email">We only use this to send workshop reminders.</div></div>
          <div class="col-12"><label class="form-label fw-semibold" id="qty-l" for="f-qty">Number of students attending</label>
            <div class="input-group input-group-lg qty" role="group" aria-labelledby="qty-l">
              <button class="btn btn-outline-dark" type="button" data-d="-1" aria-label="One fewer">${icon("minus", 16)}</button>
              <input class="form-control text-center" id="f-qty" name="qty" type="number" min="1" max="10" value="1" inputmode="numeric">
              <button class="btn btn-outline-dark" type="button" data-d="1" aria-label="One more">${icon("plus", 16)}</button>
            </div>
            <div class="form-text">Each student brings ${ph(S.foodItems)} food items and gets their own wristband.</div></div>
          <div class="col-12"><p class="alert alert-danger form-error mb-0" role="alert" hidden></p></div>
          <div class="col-12"><button class="btn btn-primary btn-lg" type="submit">Sign up</button></div>
        </form>
      </div></div></div>
      <div class="col-lg-4"><aside class="card bg-light border-0" aria-labelledby="sum"><div class="card-body p-4">
        <h2 id="sum" class="h5">Your sign-up</h2>
        <p>One wristband gets your student into all 6 weeks: Python, secret codes, strong passwords and online safety.</p>
        <div class="d-flex justify-content-between align-items-baseline border-top border-bottom py-3 my-3"><span id="sum-qty">1 student attending</span><strong class="fs-3">Free</strong></div>
        <p class="fw-bold">Bring your food items on the first day to get your wristband.</p>
        <p class="small text-body-secondary mb-0">Each student brings ${ph(S.foodItems)} non-perishable food items. Everything goes to ${ph(S.foodBank)}.</p>
      </div></aside></div>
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
    f.querySelectorAll("[aria-invalid]").forEach((x) => { x.removeAttribute("aria-invalid"); x.classList.remove("is-invalid"); });
    if (bad.length) {
      bad.forEach(([el]) => { el.setAttribute("aria-invalid", "true"); el.classList.add("is-invalid"); });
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
      <div class="row justify-content-center"><div class="col-lg-8">
        <div class="card" role="status"><div class="card-body p-4 p-md-5">
          <h1 class="h2" tabindex="-1">You're in, ${esc(signup.parent.split(" ")[0])}!</h1>
          <p class="text-body-secondary">${kids(q)} signed up: ${esc(signup.kid)} (${esc(signup.grade)}).</p>
          <p class="alert alert-success fw-bold">Bring your food items on the first day to get your wristband.</p>
          <p>Each week ${q > 1 ? "your students finish" : esc(signup.kid) + " finishes"} is ticked off on the learning site, and all six unlock a certificate.</p>
          <h2 class="h5 mt-4">What's next</h2>
          <ul>
            <li>Bring ${ph(S.foodItems)} non-perishable food items for each student. Everything goes to ${ph(S.foodBank)}.</li>
            <li>Fill out the permission slip: ${isPh(S.formLink) ? "the link is coming soon" : `<a href="${esc(S.formLink)}" target="_blank" rel="noopener">permission slip</a>`}</li>
            <li>First workshop: ${ph(S.session.when)} at ${ph(S.session.where)}</li>
            <li>At Week 1 your student makes a workshop account (nickname only) and gets their wristband.</li>
          </ul>
          <p class="small text-body-secondary">Questions? ${ph(S.email)}</p>
          <a class="btn btn-outline-dark" href="index.html">Back to the workshops page</a>
        </div></div>
      </div></div>`;
    root.querySelector("h1").focus();
    window.scrollTo(0, 0);
  });
})();
