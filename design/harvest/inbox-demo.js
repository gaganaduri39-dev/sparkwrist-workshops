/* Demo only: mounts js/inbox.js with the Week 5 emails, copied unchanged from js/activities.js
   (const MAIL). In the app, Activities.run("realfake", root, done) does this and done() saves the
   result and the XP. Here onDone only shows what would be saved. */
(() => {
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
  const saved = document.getElementById("demo-saved");
  window.__inboxDone = null;
  window.SparkInbox.mount(document.getElementById("inbox-root"), {
    mail: MAIL,
    onDone: (res) => {
      window.__inboxDone = res;   // read by the browser check
      saved.textContent = "Saved: " + res.first + " of " + res.total + " right on the first try.";
      saved.hidden = false;
    }
  });
})();
