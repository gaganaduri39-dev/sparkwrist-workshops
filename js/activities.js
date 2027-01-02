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
     In an email body, {{double curly brackets}} mark a red flag; it lights up after the student decides.
     hint is shown after a wrong pick. Addresses end in .example, which can never be a real site (RFC 2606).
     The leader script's "Sort the practice inbox" step names these emails: change them together. */
  const MAIL = [
    { name: "School library", addr: "library@schoolmail.example", time: "8:02 AM", subject: "Last reminder: your book is due today",
      body: ["Your book is due today. Bring it to the front desk before 3:00.", "After today it costs 10 cents a day."],
      hint: "It does rush you. Now check what it wants you to do, and where.",
      fake: false, why: "It rushes you, and it's still real. The address is the school's own, there's no link, and all it wants is for you to walk to a desk." },
    { name: "GameHub Rewards", addr: "rewards@gamehub-g1fts.example", time: "8:15 AM", subject: "Your 2,000 coins expire tonight",
      body: ["Thanks for playing this season.", "You still have 2,000 coins waiting. {{They expire at midnight.}} Sign in to move them to your account."],
      link: { text: "Move my coins", url: "https://gamehub.example.claim-coins.example/login" },
      hint: "Read the sender's address one character at a time. Then point at the link.",
      fake: true, flags: ["A rush: the coins are gone at midnight", "The address is gamehub-g1fts.example, with a 1 where the i should be", "The link goes to claim-coins.example. The gamehub.example in front is only there to fool you"] },
    { name: "GameHub Security", addr: "security@gamehub-login.example", time: "9:40 AM", subject: "Someone signed in to your account",
      body: ["A new computer signed in to your account at 9:31 AM.", "{{If this wasn't you, reset your password in the next 10 minutes.}} After that we can't get it back for you."],
      link: { text: "https://gamehub.example/reset", url: "https://gamehub.example.login-check.example/reset" },
      hint: "The link shows one address. Point at it and see where it really goes.",
      fake: true, flags: ["A rush: 10 minutes", "It came from gamehub-login.example. The real site is gamehub.example", "The link shows gamehub.example and goes to login-check.example"] },
    { name: "Coach", addr: "coach@schoolmail.example", time: "10:12 AM", subject: "Pracitce moved to 5:00 today",
      body: ["Gym is booked until 5 so we start at 5:00 today. Bring water.", "Also reply with your shirt size by tomorow, I have to order them."],
      hint: "It has typos, and it asks for something. Could anybody get into an account with what it asks for?",
      fake: false, why: "Typos prove nothing. Fakes are often spelled perfectly now, and coaches type in a hurry. It comes from the school's address, and a shirt size doesn't open any account." },
    { name: "GameHub", addr: "security@gamehub.example", time: "11:30 AM", subject: "New sign-in to your account",
      body: ["A new computer signed in to your account at 11:24 AM.", "If that was you, you don't have to do anything. If it wasn't, open GameHub the way you always do and change your password there."],
      hint: "Compare it with the other security email. What's different about the address, and about what it wants?",
      fake: false, why: "Same news as the fake one, and this one is real. The address is gamehub.example, there's no link and no countdown, and it tells you to go there the way you always do." },
    { name: "Jay", addr: "jay.science07@quickmail.example", time: "12:05 PM", subject: "its jay from science",
      body: ["hey new email bc i lost my phone", "i put your number as my backup so {{a code is about to come to your phone}}. {{can you send it to me?}} need it before lunch ends"],
      hint: "Whose account does a code on your phone open?",
      fake: true, flags: ["A code on your phone opens your account, not Jay's", "quickmail.example is free mail. Anybody can sign up there and call themselves Jay", "A rush: before lunch ends"] },
    { name: "Class website", addr: "noreply@schoolmail.example", time: "1:20 PM", subject: "Field trip form due Monday",
      body: ["The signed field trip form is due Monday.", "Lost yours? You can print another one."],
      link: { text: "Print the form", url: "https://forms.schoolmail.example/trip.pdf" },
      hint: "Point at the link and read the address from the right.",
      fake: false, why: "The link goes to forms.schoolmail.example. Read it from the right and it's still schoolmail.example: the school can put any word in front of its own name. And it doesn't ask you to type anything." },
    { name: "SchoolMail Help Desk", addr: "helpdesk@sch00lmai1.example", time: "2:48 PM", subject: "Your mailbox is 98% full",
      body: ["Your mailbox is 98% full. {{New email will stop coming in today.}}", "Sign in to add 5 GB for free."],
      link: { text: "Add storage", url: "https://schoolmail.example.reset-now.example/login" },
      hint: "Read the sender's address slowly. Is every letter really a letter?",
      fake: true, flags: ["It scares you: no more email from today", "The address is sch00lmai1.example: two zeros and a 1", "The link goes to reset-now.example"] }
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
