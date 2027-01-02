/* In-browser activities: the Week 5 practice inbox and the Week 6 talk planner, and the way in to the
   code lab (js/practice.js). Each calls done() once its goal is met.
   Every screen is a port of a shadcn/ui example (MIT, design/research/github/raw/), built from Basecoat
   1.3.0 components (btn, card, tabs, alert, badge, progress, accordion, label, select, textarea) and
   Tailwind classes; icons are our own set through UI.lucide (CHROME in js/ui.js). The code editor is CodeMirror 6 through js/pyrun.js.
   - Code lab: the Playground example (Tabs, instructions beside the editor and its output), the results as a
     Table, hints in an Accordion.
   - Practice inbox: the Mail example (js/inbox.js, design/harvest/inbox.md).
   - Talk planner: forms/profile-form.tsx (label, control, description, message, one Button). */
const Activities = (() => {
  const $ = (s, r) => r.querySelector(s);
  const esc = UI.esc, lu = UI.lucide;
  // Focus an element once it is in the page (kept for callers of Activities.focusSl).
  const focusSl = (e) => { if (e) setTimeout(() => e.focus(), 0); };
  // A message under an activity (saved, or what is missing): a Basecoat alert.
  const note = (root, html, kind = "good") => {
    let n = $(".act-note", root);
    if (!n) { n = document.createElement("div"); root.append(n); }
    n.className = "act-note alert mt-4 max-w-2xl";   // the form's reading width (max-w-2xl), not the whole column
    n.setAttribute("role", kind === "good" ? "status" : "alert");
    n.innerHTML = `${lu(kind === "good" ? "circle-check" : "circle-alert", kind === "good" ? "text-success" : "")}<h2>${html}</h2>`;
  };
  /* ---------- Week 5 practice inbox ----------
     A pretend email inbox. Students open each email and decide: report it as phishing, or keep it.
     Nothing here is real: the senders, sites and links are made up, and links never open.
     Pointing at a link shows where it really goes, like the bar at the bottom of a browser.
     In an email body, {{double curly brackets}} mark a red flag; it lights up after the student decides. */
  const MAIL = [
    { name: "Bridgeland Library", addr: "library@schoolmail.org", time: "8:02 AM", subject: "Your book is due Friday",
      body: ["Hi! This is a reminder that your library book is due this Friday.", "You can renew it at the front desk before school or at lunch."],
      fake: false, why: "A real school address, no link, no rush, and it sends you to a real place: the front desk." },
    { name: "GameHub Rewards", addr: "prizes@gamehub-g1fts.biz", time: "8:15 AM", subject: "YOU WON 10,000 FREE COINS!!!",
      body: ["Congratulations, lucky player!", "{{You have been picked to get 10,000 free coins.}} To claim them, {{type your password}} on the page below {{in the next 5 minutes}}."],
      link: { text: "Claim my coins", url: "https://gamehub.com.claim-coins.net/login" },
      fake: true, flags: ["A prize you never entered to win", "A rush: 5 minutes", "It asks for your password", "The address is gamehub-g1fts.biz, not gamehub.com", "The link really goes to claim-coins.net"] },
    { name: "Coach", addr: "coach@schoolmail.org", time: "9:40 AM", subject: "Practice moved to 5:00 today",
      body: ["Team, the gym is booked until 5, so practice starts at 5:00 today.", "Bring water. See you there."],
      fake: false, why: "It comes from a school address, asks for nothing private, and has no link." },
    { name: "GameHub Security", addr: "security@gamehub-acc0unt.net", time: "10:12 AM", subject: "Unusual sign-in. Confirm now.",
      body: ["We saw a sign-in to your account from a new device.", "{{Confirm your password within 10 minutes or your account will be closed.}}"],
      link: { text: "https://gamehub.com/login", url: "https://gamehub.com.login-check.net/" },
      fake: true, flags: ["A threat and a rush: 10 minutes or your account is closed", "The address says acc0unt, with a zero", "The link looks like gamehub.com, but it really goes to login-check.net"] },
    { name: "GameHub", addr: "news@gamehub.com", time: "11:30 AM", subject: "New levels land this weekend",
      body: ["Three new levels come out on Saturday. No need to do anything, they will show up in your game.", "Read what's new on our news page."],
      link: { text: "See what's new", url: "https://gamehub.com/news" },
      fake: false, why: "The address is the real gamehub.com, the link goes to gamehub.com, and it asks for nothing. A link by itself does not make an email fake." },
    { name: "new_friend_22", addr: "newfriend22@quickmail.co", time: "12:05 PM", subject: "oops sent my code to you",
      body: ["hey!! i typed your number by mistake and my {{login code}} got sent to your phone.", "can you {{send it to me}}? {{dont tell anyone}}, its embarrassing lol"],
      fake: true, flags: ["It asks for a login code. That code is the key to your account, not theirs", "It asks you to keep a secret", "You don't know this person"] },
    { name: "Class website", addr: "noreply@schoolmail.org", time: "1:20 PM", subject: "Field trip form due Monday",
      body: ["Don't forget: the signed field trip form is due Monday.", "You can print another copy from the class page."],
      link: { text: "Open the class page", url: "https://schoolmail.org/forms" },
      fake: false, why: "A school address and a link that really goes to schoolmail.org. It doesn't ask you to type anything private." },
    { name: "SchoolMail Help Desk", addr: "helpdesk@schoolmail-reset.org", time: "2:48 PM", subject: "Your mailbox is full",
      body: ["{{Your mailbox is full and new email is being deleted.}}", "{{Sign in today}} to keep your account."],
      link: { text: "Keep my email", url: "https://schoolmail.org.reset-now.net/" },
      fake: true, flags: ["It scares you: email is being deleted", "A rush: sign in today", "The address is schoolmail-reset.org, not schoolmail.org", "The link really goes to reset-now.net"] }
  ];

  /* Layout: the Mail example from shadcn/ui (MIT): js/inbox.js, css/app-inbox.css,
     design/harvest/inbox.md. Same emails, choices, hints, verdicts and done({ first, total }). */
  function realfake(root, done) {
    window.SparkInbox.mount(root, { mail: MAIL, onDone: done });
  }

  /* ---------- The code editor's button row ----------
     js/pyrun.js draws the whole editor now (CodeMirror 6, Basecoat buttons, output, input() field,
     error alert, Start over dialog). tools() is kept for the screens that call it: it hands back the
     editor's button row and its empty end slot, so a screen can add its own button there.
     opts.main === false makes Run a quiet button (the screen's own button is the main action). */
  function tools(host, ed, opts = {}) {
    if (!ed || !ed.bar) return null;
    if (opts.main === false && ed.main) ed.main(false);
    return { tools: ed.bar, end: ed.end };
  }

  /* ---------- Week 6: plan your talk ----------
     Port of shadcn's forms/profile-form.tsx: a space-y-8 form of items (Label, control, description,
     message) and one Button. A native select and Basecoat textareas, so every field is in form.elements.
     The same values reach done(): { pick: number, what, part, bug }. */
  function showcase(root, done, saved) {
    const s = saved || {};
    const W = window.SPARK.weeks;
    const pick = String(s.pick || 6);
    const area = (k, label, help) => `
        <div class="grid gap-2">
          <label class="label" for="sc-${k}">${label}</label>
          <textarea class="textarea min-h-20 resize-none text-base" id="sc-${k}" name="${k}" rows="3" maxlength="200" aria-describedby="sc-${k}-help sc-${k}-err">${esc(s[k] || "")}</textarea>
          <p class="text-sm text-muted-foreground" id="sc-${k}-help">${help}</p>
          <p class="text-sm font-medium text-destructive" id="sc-${k}-err" hidden>Write a sentence or two here.</p>
        </div>`;
    root.innerHTML = `
      <form id="sc" class="sw-plan max-w-2xl space-y-8" novalidate>
        <div class="grid gap-2">
          <label class="label" for="sc-pick">Which project will you present?</label>
          <select class="select w-full text-base" id="sc-pick" name="pick" aria-describedby="sc-pick-help">${W.map((w) => `<option value="${w.n}"${String(w.n) === pick ? " selected" : ""}>Week ${w.n}: ${esc(w.task.title)}</option>`).join("")}</select>
          <p class="text-sm text-muted-foreground" id="sc-pick-help">Pick the one you're proudest of.</p>
        </div>
        ${area("what", "What does your program do?", "One or two sentences, as if you're telling a friend.")}
        ${area("part", "One part of the code you'll explain, and how it works", "Pick a few lines and say what each one does.")}
        ${area("bug", "One bug you fixed, and how you found it", "What went wrong, and what told you where to look.")}
        <button type="submit" class="btn sw-plan-save"${s.what && s.part && s.bug ? ' data-variant="outline"' : ""}>Save my plan</button>
      </form>`;
    const f = $("#sc", root);
    const v = (k) => String(f.elements[k].value || "");
    ["what", "part", "bug"].forEach((k) => f.elements[k].addEventListener("input", () => {
      if (v(k).trim()) { f.elements[k].removeAttribute("aria-invalid"); $(`#sc-${k}-err`, root).hidden = true; }
    }));
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const empty = ["what", "part", "bug"].filter((k) => !v(k).trim());
      ["what", "part", "bug"].forEach((k) => {
        const bad = empty.includes(k);
        if (bad) f.elements[k].setAttribute("aria-invalid", "true"); else f.elements[k].removeAttribute("aria-invalid");
        $(`#sc-${k}-err`, root).hidden = !bad;
      });
      if (empty.length) { note(root, "Fill in all three questions so you know what to say.", "bad"); f.elements[empty[0]].focus(); return; }
      note(root, "Saved. You're ready for Showcase Day.");
      // Saved: the week's Next button is the main action now, so this one steps back to outline.
      $(".sw-plan-save", root).setAttribute("data-variant", "outline");
      done({ pick: +v("pick"), what: v("what").trim(), part: v("part").trim(), bug: v("bug").trim() });
    });
  }

  // The code lab itself is js/practice.js (loaded after this file).
  const practice = (...a) => Practice.run(...a);
  const RUN = { realfake, practice, showcase };
  return { run: (type, root, done, saved, def, draft) => RUN[type](root, done, saved, def, draft), tools, focusSl };
})();
