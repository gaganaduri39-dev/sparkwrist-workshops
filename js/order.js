/* Sign-up form for the workshops. They're free: each student brings 3 canned goods on the first day and gets a wristband.
   Layout (css/pages/order.css): on a laptop the plain summary sits left and the form right (Leapsome's demo-request
   layout), in UptimeRobot's framed window; on a phone the order is intro, form, then the details.
   Data is unchanged: the same five fields, the same checks, POST /api/signups with { parent, kid, grade, email, qty }. */
(() => {
  const S = window.SPARK;
  const { esc, ph, isPh } = UI;
  // Icons from our own set (js/sw-icons.js, names in design/icons/README.md), via SW.icon in js/sw.js.
  const icon = (name, size) => SW.icon(name, size);
  const root = document.getElementById("order-view");
  const where = S.session.where;            // Room 2008, Bridgeland High School
  const adults = S.session.ratio;           // Mr. Thomas Mosley (FBLA adviser) and Mr. Rayvan Watson (computer science teacher)
  const cans = `Bring ${ph(S.foodItems)} canned goods to get a wristband. Every can goes to ${ph(S.foodBank)}.`;
  // The Grade field is a port of shadcn/ui's NativeSelect (native-select.tsx): a "relative" wrapper, the select, and the
  // chevron as an icon element at the right; the chevron is our own "angle-down". The errors beside a field and the
  // "not sent" message (a shadcn/ui Alert, Basecoat .alert, destructive) use our "warn" icon.
  // shadcn/ui Item (Basecoat .item, the plain kind): ItemMedia variant="icon" with our icon, ItemTitle, ItemDescription.
  // A list of them is one shadcn/ui ItemGroup with an ItemSeparator between rows (ui.shadcn.com/docs/components/item,
  // "Item Group"), so it reads as one list, not a stack of cards.
  const fact = (ic, title, text) => `<div class="item" role="listitem"><figure class="item-icon">${icon(ic, 20)}</figure><section><h3>${title}</h3><p>${text}</p></section></div>`;
  const facts = (...rows) => rows.join(`<hr role="separator">`);
  // "3:10 PM" and "Drop-off" stay in one piece when a line wraps
  const whole = (t) => t.replace(/(\d) (AM|PM)/g, "$1\u00a0$2").replace(/-(off|up)\b/g, "-\u2060$1");

  root.innerHTML = `
    <div class="order-grid">
      <div class="order-intro fade-up">
        <h1 class="m-title m-title--page"><span class="m-title-l">Sign up.</span> <span class="m-title-l">It's free.</span></h1>
        <p class="m-lede">Python and cybersecurity workshops for 6th to 8th graders<span class="order-wide">, through the end of the school year. 6 projects, ending with Showcase Day.</span><span class="order-narrow">. Every Monday and Tuesday, <span class="nowrap">3:10 to 4:05 PM,</span> in Room 2008 at Bridgeland High School.</span></p>
      </div>

      <div class="m-frame order-frame fade-up i-1">
      <section class="card order-card" aria-labelledby="form-h">
        <header class="order-card-head">
          <h2 id="form-h">Parent sign-up</h2>
          <p>It takes about a minute. Only the workshop leaders can see what you send.</p>
        </header>
        <section>
        <form id="order" class="order-form" novalidate>
          <div class="sw-field">
            <label class="sw-label" for="f-parent">Parent or guardian name</label>
            <input class="sw-input" id="f-parent" name="parent" autocomplete="name" required maxlength="60" aria-describedby="e-parent">
            <p class="sw-error" id="e-parent" hidden></p>
          </div>
          <div class="sw-field">
            <label class="sw-label" for="f-kid">Student's first name</label>
            <p class="sw-help" id="h-kid">More than one student? Add all their first names, and set the number below.</p>
            <input class="sw-input" id="f-kid" name="kid" autocomplete="off" required maxlength="80" aria-describedby="h-kid e-kid">
            <p class="sw-error" id="e-kid" hidden></p>
          </div>
          <div class="sw-field">
            <label class="sw-label" for="f-grade">Grade</label>
            <p class="sw-help" id="h-grade">Siblings in different grades? Pick "More than one grade".</p>
            <div class="relative">
              <select class="sw-input" id="f-grade" name="grade" required aria-describedby="h-grade e-grade"><option value="">Choose a grade</option><option>6th grade</option><option>7th grade</option><option>8th grade</option><option>More than one grade</option></select>
              <span class="pointer-events-none absolute top-1/2 right-3.5 flex -translate-y-1/2 select-none text-foreground" aria-hidden="true">${icon("angle-down", 20)}</span>
            </div>
            <p class="sw-error" id="e-grade" hidden></p>
          </div>
          <div class="sw-field">
            <label class="sw-label" for="f-email">Parent email</label>
            <p class="sw-help" id="h-email">We only use this to send the start date and reminders.</p>
            <input class="sw-input" id="f-email" name="email" type="email" autocomplete="email" required maxlength="90" aria-describedby="h-email e-email">
            <p class="sw-error" id="e-email" hidden></p>
          </div>
          <div class="sw-field">
            <label class="sw-label" id="qty-l" for="f-qty">Number of students attending</label>
            <p class="sw-help" id="h-qty">Each student brings ${ph(S.foodItems)} canned goods and gets their own wristband.</p>
            <div class="order-qty flex items-center space-x-2" role="group" aria-labelledby="qty-l">
              <button class="sw-btn sw-btn--secondary order-qty-btn shrink-0 rounded-full" type="button" data-d="-1" aria-label="One fewer student">${icon("minus", 20)}</button>
              <input class="sw-input order-qty-input" id="f-qty" name="qty" type="number" min="1" max="10" value="1" inputmode="numeric" aria-describedby="h-qty">
              <button class="sw-btn sw-btn--secondary order-qty-btn shrink-0 rounded-full" type="button" data-d="1" aria-label="One more student">${icon("plus", 20)}</button>
            </div>
          </div>
          <div class="alert form-error" data-variant="destructive" role="alert" hidden>${icon("warn", 20)}<h3>Your sign-up was not sent</h3><section><p data-err-text></p></section></div>
          <button class="sw-btn sw-btn--primary sw-btn--lg sw-btn--block order-submit" type="submit">Sign up for free</button>
        </form>
        </section>
      </section>
      </div>

      <section class="order-details fade-up i-2" aria-labelledby="sum">
        <h2 id="sum" class="sr-only">What you're signing up for</h2>
        <div class="card order-facts-card">
          <section>
            <div class="item-group order-facts" role="list" aria-labelledby="sum">
              ${facts(
                fact("calendar", "Every Monday and Tuesday", "After school, through the end of the school year."),
                fact("clock", `<span class="nowrap">Drop-off 3:10 PM,</span> <span class="nowrap">pick-up 4:05 PM</span>`, `A ${ph(S.session.minutes)}-minute session. Middle school lets out at <span class="nowrap">3:05 PM.</span>`),
                fact("pin", ph(where), "Students stay in the room the whole session."),
                fact("can", `${ph(S.foodItems)} canned goods for a wristband`, cans),
                fact("people", "Supervised the whole time", `${ph(adults)}.`)
              )}
            </div>
          </section>
        </div>
      </section>
    </div>`;

  const f = root.querySelector("#order");
  const err = f.querySelector(".form-error");
  const errText = err.querySelector("[data-err-text]");
  const btn = f.querySelector("button[type=submit]");
  const qtyIn = f.qty;
  const clamp = (v) => Math.min(10, Math.max(1, parseInt(v, 10) || 1));
  const kids = (q) => `${q} student${q > 1 ? "s" : ""}`;
  // "Pat Garcia" is thanked as Pat, "Mrs. Garcia" as Mrs. Garcia
  const hello = (name) => { const w = name.trim().split(/\s+/); return (/\.$|^(mr|mrs|ms|miss|mx|dr)$/i.test(w[0]) ? w.join(" ") : w[0]).replace(/\.$/, ""); };
  f.querySelectorAll("[data-d]").forEach((b) => b.addEventListener("click", () => { qtyIn.value = clamp(+qtyIn.value + +b.dataset.d); }));
  qtyIn.addEventListener("blur", () => { qtyIn.value = clamp(qtyIn.value); });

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
    // The mark beside the words is our own "warn" icon (js/sw-icons.js), the one the home lab's alert uses.
    if (msg) { el.setAttribute("aria-invalid", "true"); box.innerHTML = `${icon("warn", 16)}<span>${esc(msg)}</span>`; box.hidden = false; }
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
      // Where the server says "email us", give the address.
      errText.innerHTML = esc(ex.message).replace("email us", `email <a href="mailto:${esc(S.email)}">${esc(S.email)}</a>`);
      err.hidden = false;
      btn.disabled = false;
      btn.textContent = "Sign up for free";
      return;
    }

    root.innerHTML = `
      <section class="card order-done fade-up" role="status" aria-labelledby="done-h">
        <div class="order-done-head">
          <h1 id="done-h" tabindex="-1">Thanks, ${esc(hello(signup.parent))}. <span>We got your sign-up.</span></h1>
          <p class="lead">${kids(q)} signed up: ${esc(signup.kid)} (${esc(signup.grade)}).</p>
        </div>
        <div class="alert order-done-cans">${icon("can", 20)}<h2>Bring ${ph(S.foodItems)} canned goods for each student on the first day</h2><section>Each student gets a wristband. Every can goes to ${ph(S.foodBank)}.</section></div>
        <h2 id="next-h">What happens next</h2>
        <div class="item-group order-facts order-next" role="list" aria-labelledby="next-h">
          ${facts(
            fact("clipboard", "Fill out the permission slip", isPh(S.formLink) ? "The link is coming soon." : `<a href="${esc(S.formLink)}" target="_blank" rel="noopener">Open the permission slip (opens in a new tab)</a>`),
            S.startDate
              ? fact("calendar", "Come to the first workshop", whole(`${ph(S.session.when)} ${ph(where)}.`))
              : fact("calendar", "We'll email you the first date", whole(`${ph(S.session.when)} ${ph(where)}.`)),
            fact("band", "Week 1: make a workshop account", "Students pick a nickname, no real name, and get their wristband. Finishing every week on the site earns a certificate.")
          )}
        </div>
        <p class="order-done-help">Questions? Email <a href="mailto:${esc(S.email)}">${ph(S.email)}</a></p>
        <div class="actions"><a class="sw-btn sw-btn--secondary" href="parents.html">Read the parent guide</a><a class="sw-btn sw-btn--text" href="index.html">Back to the home page</a></div>
      </section>`;
    root.querySelector("h1").focus();
    window.scrollTo(0, 0);
  });
})();
