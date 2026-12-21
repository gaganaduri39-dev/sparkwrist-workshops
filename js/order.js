/* Sign-up form for the workshops. They're free: each student brings 3 canned goods on the first day and gets a wristband.
   Layout (css/pages/order.css): on a laptop the plain summary sits left and the form card right
   (Leapsome demo-request layout); on a phone the order is intro, form, then the details.
   Data is unchanged: the same five fields, the same checks, POST /api/signups with { parent, kid, grade, email, qty }. */
(() => {
  const S = window.SPARK;
  const { esc, ph, icon, isPh } = UI;
  const root = document.getElementById("order-view");
  const where = S.session.where;            // Room 2008, Bridgeland High School
  const adults = S.session.ratio;           // Mr. Thomas Mosley (FBLA adviser) and Mr. Rayvan Watson (computer science teacher)
  const cans = `Bring ${ph(S.foodItems)} canned goods to get a wristband. Every can goes to ${ph(S.foodBank)}.`;

  root.innerHTML = `
    <div class="order-grid">
      <div class="order-intro fade-up">
        <h1>Sign up. <span class="hl">It's free.</span></h1>
        <p class="lead">Python and cybersecurity workshops for 6th to 8th graders. 6 weeks, 6 projects, ending with Showcase Day.</p>
      </div>

      <section class="order-card fade-up i-1" aria-labelledby="form-h">
        <div class="order-card-head">
          <h2 id="form-h">Parent sign-up</h2>
          <p>It takes about a minute.</p>
        </div>
        <form id="order" class="order-form" novalidate>
          <div class="sw-field">
            <label class="sw-label" for="f-parent">Parent or guardian name</label>
            <input class="sw-input" id="f-parent" name="parent" autocomplete="name" required maxlength="60" aria-describedby="e-parent">
            <p class="sw-error" id="e-parent" hidden></p>
          </div>
          <div class="sw-field">
            <label class="sw-label" for="f-kid">Student's first name</label>
            <p class="sw-help" id="h-kid">More than one student? Add all their first names.</p>
            <input class="sw-input" id="f-kid" name="kid" autocomplete="off" required maxlength="80" aria-describedby="h-kid e-kid">
            <p class="sw-error" id="e-kid" hidden></p>
          </div>
          <div class="sw-field">
            <label class="sw-label" for="f-grade">Grade</label>
            <p class="sw-help" id="h-grade">Pick "More than one grade" for siblings.</p>
            <select class="sw-input" id="f-grade" name="grade" required aria-describedby="h-grade e-grade"><option value="">Choose a grade</option><option>6th grade</option><option>7th grade</option><option>8th grade</option><option>More than one grade</option></select>
            <p class="sw-error" id="e-grade" hidden></p>
          </div>
          <div class="sw-field">
            <label class="sw-label" for="f-email">Parent email</label>
            <p class="sw-help" id="h-email">We only use this to send workshop reminders.</p>
            <input class="sw-input" id="f-email" name="email" type="email" autocomplete="email" required maxlength="90" aria-describedby="h-email e-email">
            <p class="sw-error" id="e-email" hidden></p>
          </div>
          <div class="sw-field">
            <label class="sw-label" id="qty-l" for="f-qty">Number of students attending</label>
            <p class="sw-help" id="h-qty">Each student brings ${ph(S.foodItems)} canned goods and gets their own wristband.</p>
            <div class="order-qty" role="group" aria-labelledby="qty-l">
              <button class="order-step" type="button" data-d="-1" aria-label="One fewer student">${icon("minus", 16)}</button>
              <input class="sw-input order-qty-input" id="f-qty" name="qty" type="number" min="1" max="10" value="1" inputmode="numeric" aria-describedby="h-qty">
              <button class="order-step" type="button" data-d="1" aria-label="One more student">${icon("plus", 16)}</button>
            </div>
          </div>
          <div class="notice notice-error form-error" role="alert" hidden><p data-err-text></p></div>
          <button class="sw-btn sw-btn--primary sw-btn--lg sw-btn--block order-submit" type="submit">Sign up for free</button>
          <p class="order-note"><span id="sum-qty">1 student attending</span>, free. Only the workshop leaders can see what you send.</p>
        </form>
      </section>

      <section class="order-details fade-up i-2" aria-labelledby="sum">
        <h2 id="sum" class="sr-only">What you're signing up for</h2>
        <ul class="order-facts">
          <li><h3>${icon("calendar", 20)}<span>Every Monday and Tuesday</span></h3><p>For 6 weeks, after school.</p></li>
          <li><h3>${icon("clock", 20)}<span>Drop-off <span class="nowrap">3:10 PM,</span> pick-up <span class="nowrap">4:05 PM</span></span></h3><p>A ${ph(S.session.minutes)}-minute session. Middle school lets out at <span class="nowrap">3:05 PM.</span></p></li>
          <li><h3>${icon("pin", 20)}<span>${ph(where)}</span></h3><p>Students stay in the room the whole session.</p></li>
          <li><h3>${icon("can", 20)}<span>${ph(S.foodItems)} canned goods for a wristband</span></h3><p>${cans}</p></li>
          <li><h3>${icon("people", 20)}<span>Supervised by two teachers</span></h3><p>${ph(adults)}.</p></li>
        </ul>
      </section>
    </div>`;

  const f = root.querySelector("#order");
  const err = f.querySelector(".form-error");
  const errText = err.querySelector("[data-err-text]");
  const btn = f.querySelector("button[type=submit]");
  const qtyIn = f.qty;
  const clamp = (v) => Math.min(10, Math.max(1, parseInt(v, 10) || 1));
  const kids = (q) => `${q} student${q > 1 ? "s" : ""}`;
  const update = () => { root.querySelector("#sum-qty").textContent = `${kids(clamp(qtyIn.value))} attending`; };
  f.querySelectorAll("[data-d]").forEach((b) => b.addEventListener("click", () => { qtyIn.value = clamp(+qtyIn.value + +b.dataset.d); update(); }));
  qtyIn.addEventListener("input", update);
  qtyIn.addEventListener("blur", () => { qtyIn.value = clamp(qtyIn.value); update(); });

  // The same four checks as before. Each one says, in plain words, what to fix next to its own field.
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
  const checks = [
    [f.parent, () => f.parent.value.trim() ? "" : "Add your name so we know who to contact."],
    [f.kid, () => f.kid.value.trim() ? "" : "Add your student's first name."],
    [f.grade, () => f.grade.value ? "" : "Choose your student's grade."],
    [f.email, () => emailOk(f.email.value) ? "" : (f.email.value.trim() ? "Check the email. It needs an @ and a dot, like name@example.com." : "Add your email so we can send reminders.")]
  ];
  const show = (el, msg) => {
    const box = f.querySelector(`#e-${el.name}`);
    if (msg) { el.setAttribute("aria-invalid", "true"); box.textContent = msg; box.hidden = false; }
    else { el.removeAttribute("aria-invalid"); box.textContent = ""; box.hidden = true; }
  };
  // A field that was marked wrong clears itself as soon as it is fixed.
  checks.forEach(([el, test]) => {
    const recheck = () => { if (el.getAttribute("aria-invalid") === "true" && !test()) show(el, ""); };
    el.addEventListener("input", recheck);
    el.addEventListener("change", recheck);
  });

  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    err.hidden = true;
    const bad = [];
    checks.forEach(([el, test]) => { const msg = test(); show(el, msg); if (msg) bad.push(el); });
    if (bad.length) { bad[0].focus(); return; }

    const q = clamp(qtyIn.value);
    const signup = { parent: f.parent.value.trim(), kid: f.kid.value.trim(), grade: f.grade.value, email: f.email.value.trim(), qty: q };
    // Send it to the workshop server, where only the leaders can read it.
    btn.disabled = true;
    btn.textContent = "Sending your sign-up…";
    try { await Auth.api("POST", "/api/signups", signup); }
    catch (ex) {
      errText.textContent = ex.message;
      err.hidden = false;
      btn.disabled = false;
      btn.textContent = "Sign up for free";
      return;
    }

    const one = q > 1 ? "your students" : esc(signup.kid);
    root.innerHTML = `
      <section class="order-done fade-up" role="status" aria-labelledby="done-h">
        <div class="order-done-head">
          <span class="order-done-mark" aria-hidden="true">${icon("check", 28)}</span>
          <h1 id="done-h" tabindex="-1">You're in, ${esc(signup.parent.split(" ")[0])}.</h1>
          <p class="lead">${kids(q)} signed up: ${esc(signup.kid)} (${esc(signup.grade)}).</p>
        </div>
        <p class="order-done-cans"><strong>Bring ${ph(S.foodItems)} canned goods for each student on the first day</strong> to get a wristband. Every can goes to ${ph(S.foodBank)}.</p>
        <h2>What happens next</h2>
        <ul class="order-facts order-next">
          <li><h3>${icon("clipboard", 20)}<span>Fill out the permission slip</span></h3><p>${isPh(S.formLink) ? "The link is coming soon." : `<a href="${esc(S.formLink)}" target="_blank" rel="noopener">Open the permission slip (opens in a new tab)</a>`}</p></li>
          <li><h3>${icon("calendar", 20)}<span>Come to the first workshop</span></h3><p>${ph(S.session.when)} ${ph(where)}.</p></li>
          <li><h3>${icon("band", 20)}<span>At Week 1, ${one} make${q > 1 ? "" : "s"} a workshop account</span></h3><p>With a nickname only, and get${q > 1 ? "" : "s"} a wristband. Each finished week is ticked off on the learning site, and finishing all six earns a certificate.</p></li>
        </ul>
        <p class="order-done-help">Questions? Email <a href="mailto:${esc(S.email)}">${ph(S.email)}</a></p>
        <div class="actions"><a class="sw-btn sw-btn--secondary" href="parents.html">Read the parent guide</a><a class="sw-btn sw-btn--text" href="index.html">Back to the home page</a></div>
      </section>`;
    root.querySelector("h1").focus();
    window.scrollTo(0, 0);
  });
})();
