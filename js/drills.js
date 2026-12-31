/* Drills: quick-fire practice that makes each idea stick.
 *  - Questions are generated fresh every time, so students can't just memorize answers.
 *  - A missed question comes back 2 questions later (retrieval practice).
 *  - About 1 in 3 questions reviews an earlier week (spiral review).
 *  - Finish by getting GOAL answers right. Every answer updates the student's skills tracker.
 */
const Drills = (() => {
  const S = window.SPARK;
  const B = S.drillBank;
  const GOAL = 8;
  const rnd = (n) => Math.floor(Math.random() * n);
  const pick = (a) => a[rnd(a.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = UI.esc;
  // Build a multiple-choice question; options are shuffled and the answer index tracked.
  const mc = (q, right, wrongs, why, art = "") => {
    const uniq = [...new Set(wrongs.map(String))].filter((w) => w !== String(right)).slice(0, 2);
    const options = shuffle([String(right), ...uniq]);
    return { q, options, answer: options.indexOf(String(right)), why, art };
  };
  // A block of Python inside a question: Basecoat's code-block (basecoatui.com/components/code-block:
  // figure.code-block > pre > code), coloured by CodeMirror's Lezer Python parser (SWEditor.highlight), the same
  // colours as the code editor, on the editor's navy. Each line is one <span>, as the component expects.
  // data-wrap is the component's own wrap mode: on a phone a long line goes on underneath, so all of the program can be
  // read. data-in is how far in the code of a line starts (after its number, if it has one), and what goes on underneath
  // starts further in than that (css/app.css). 19 = the letters that fit underneath on the smallest phone.
  const py = (code) => {
    const src = code.split("\n");
    return `<figure class="code-block drl-pre my-3 border-brand-navy bg-brand-navy text-base font-normal text-white"><pre data-wrap class="[mask-image:none]"><code>${(window.SWEditor && SWEditor.highlight ? SWEditor.highlight(code) : esc(code)).split("\n").map((line, i) => { const start = /^(\d+ {2})? */.exec(src[i] || "")[0].length; return `<span data-in="${start}">${breaks(line, src[i] || "", 19 - start)}</span>`; }).join("\n")}</code></pre></figure>`;
  };
  // Where a line may go on underneath on a narrow screen: at a space, but not inside a short "string". A piece that is
  // too long even for a line of its own (room, in letters) may also go on after a bracket, then after a slash, then
  // before an @, then before a dot. So no word and no web address is cut in half: a line that ends in "gamehub.co" looks
  // like a different site.
  const SPOTS = [/[([{](?![)\]}])/g, /[/-](?=\w)/g, /.(?=@)/g, /.(?=\.[a-z])/gi];
  const spots = (piece, room, rules) => piece.length <= room || !rules.length ? piece
    : piece.replace(rules[0], "$&\u200b").split("\u200b").map((part) => spots(part, room, rules.slice(1))).join("\u200b");
  function breaks(html, line, room) {
    const text = line.replace(/"[^"]*"/g, (s) => s.length > room ? s : "_".repeat(s.length))
      .replace(/\S+/g, (piece) => spots(piece, room, SPOTS));
    let i = 0;   // walks through text while the coloured html goes by; <wbr> means "you may go on underneath here"
    return html.replace(/&quot;[^<]*?&quot;/g, (s) => s.replace(/&[^;]+;/g, "_").length > room ? s : `<span class="drl-str">${s}</span>`)
      .replace(/<[^>]*>|&[^;]+;|[^<]/g, (c) => c[0] === "<" ? c : text[i] === "\u200b" ? (i += 2, "<wbr>" + c) : (i++, c));
  }
  // Inline code (shadcn typography's inline code).
  const CODE = "drl-code rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-base font-semibold [overflow-wrap:anywhere] [font-variant-ligatures:none]";
  // A message to judge: Basecoat's Item (basecoatui.com/components/item, the "muted" variant; the component Home
  // uses for its rows): the sender as the title, the words as the description, shown in full at reading size.
  const msg = (m) => `<article class="item drl-msg my-3" data-variant="muted"><section><h3 class="text-base">${esc(m.from)}</h3><p class="line-clamp-none text-base text-foreground">${esc(m.text)}</p></section></article>`;
  const shiftWord = (w, k) => w.replace(/[A-Z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 65 + k + 26) % 26) + 65));

  // ---------------------------------------------------------------------------------------------------------
  // Helpers and word lists for the question generators (GEN) below.
  // ---------------------------------------------------------------------------------------------------------
  const ic = (s) => `<span class="${CODE}">${breaks(esc(s), String(s), 15)}</span>`; // inline code inside a question or a "why"
  const num = (n) => Number(n).toLocaleString("en-US"); // 10000 -> "10,000"
  const rand = (lo, hi) => lo + rnd(hi - lo + 1); // a whole number from lo to hi, both ends included
  const TF = (b) => (b ? "True" : "False"); // how Python prints a boolean
  const cap = (w) => w[0].toUpperCase() + w.slice(1);
  const shift = (w, k) => shiftWord(w, ((k % 26) + 26) % 26); // Caesar shift by any key, negative too
  const spot = (c) => c.charCodeAt(0) - 65; // A is 0, Z is 25
  const letter = (n) => String.fromCharCode(65 + n);
  const lines = (...out) => out.join("\n");
  const andList = (a) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);
  const howLong = (sec) => (sec < 120 ? `${sec} seconds` : sec < 7200 ? `about ${Math.round(sec / 60)} minutes` : sec < 172800 ? `about ${Math.round(sec / 3600)} hours` : `about ${(sec / 86400).toFixed(1)} days`);
  const pin4 = () => String(rand(1000, 9999));
  const listed = (a) => a.map((v) => (v === "" ? "nothing (just Enter)" : ic(v))).join(", then ");
  // A question whose right answer is what a Python program really does. The program rides along as `proof`,
  // so the test script (drills-test.js) can run it in the site's own Python runner and compare. The app never
  // reads it. more: { inputs: what gets typed, out: the exact output when the answer words it differently,
  // error: the error type it stops with, line: the line that error is reported on, forever: true if it never
  // ends, pre / post: lines to run before / after the code that is shown }.
  const trace = (lead, code, right, wrongs, why, more = {}) => Object.assign(mc(`${lead}${py(code)}`, right, wrongs, why), {
    proof: Object.assign({ code: (more.pre || "") + code + (more.post || ""), out: more.error || more.forever ? "" : String(right), inputs: [] }, more)
  });

  // The same for a question that shows no program: the proof is Python that works the answer out independently.
  const checked = (question, code, out) => Object.assign(question, { proof: { code, out: String(out), inputs: [] } });
  const PY_CAESAR = 'def caesar(text, key):\n    out = ""\n    for ch in text:\n        if ch.isalpha():\n            out = out + chr((ord(ch) - ord("A") + key) % 26 + ord("A"))\n        else:\n            out = out + ch\n    return out\n';
  const PY_SITE = 'def site_of(link):\n    parts = link.split("/")[2].split(".")\n    return parts[-2] + "." + parts[-1]\n';

  const LOWER = ["falcon", "otter", "comet", "raven", "pixel", "cobalt", "maple", "ember"]; // made-up codenames
  const DISTINCT = ["CIPHER", "VAULT", "LOGIN", "PROXY", "NIGHT", "BLAZE", "SHIELD", "QUARTZ"]; // no repeated letters
  const WRAPPERS = ["ZAP", "WAX", "YES", "TOY", "SKY", "WEB", "BOX", "FIX", "KEY", "ZIP", "VOW", "TWO"]; // a late letter in each
  const FLAGS = ["deadline", "threat", "prize", "odd sender", "login code", "strange link"];
  const COMMON = ["password", "qwerty", "dragon", "iloveyou"];
  const DRESSED = ["Password123", "Qwerty12345", "Dragon2024", "Iloveyou123"]; // a common password with extras
  const DRESSED_LONG = ["Password1234", "Qwerty123456", "Dragon123456", "Iloveyou1234"]; // the same idea, 12 characters
  const RANDOM8 = ["qhzrmwkv", "xvbnqjtr", "wkzpfhgd", "jqxvmzlb"];
  const SYMBOL8 = ["t#9Kq!2x", "v7$Lm@4z", "R2!xq#8w"];
  const PHRASES = ["maple-otter-lamp-river", "cobalt-wagon-fern-pixel", "anvil-tulip-orbit-clam", "raven-noodle-brick-sky"];

  // Made-up sites and the ways a link can point at them, honestly or not.
  const SITES = B.links.map((l) => l[0]); // gamehub.com, mybank.com, schoolmail.org
  const EVIL = ["login-check.net", "secure-verify.co", "reset-now.net", "clip-share.net"];
  const PAGES = ["login", "account", "reset", "signin"];
  const brand = (site) => ({ gamehub: "GameHub", mybank: "MyBank", schoolmail: "SchoolMail" }[site.split(".")[0]] || cap(site.split(".")[0]));
  const lastTwo = (link) => link.split("/")[2].split(".").slice(-2).join("."); // the site a link really leads to
  const fakeLink = {
    sub: (s, e) => `https://${s}.${e}/${pick(PAGES)}`, // the real name as a subdomain of someone else's site
    hyphen: (s) => `https://${s.split(".")[0]}-${pick(["login", "alerts", "support"])}.${s.split(".")[1]}/${pick(PAGES)}`, // a different site with a similar name
    path: (s, e) => `https://${e}/${s}/${pick(PAGES)}` // the real name as a page name
  };
  const realLink = (s) => (Math.random() < 0.5 ? `https://${s}/${pick(PAGES)}` : `https://${pick(["login", "help", "accounts"])}.${s}/${pick(PAGES)}`);

  // Phishing messages with exactly one red flag each, so "which flag?" has one right answer.
  const FLAG_TEXT = { P: "Pressure: a deadline, a threat or a prize", C: "It asks for a password or a login code", S: "The sender's address is slightly off", L: "The link leads somewhere other than it claims" };
  const MSGS = [
    { from: "GameHub <news@gamehub.com>", text: "Your account will be closed in 30 minutes unless you confirm it in the app.", flag: "P", why: "A 30-minute deadline with a threat attached is pressure. People in a hurry skip the checking, and that is the point of it." },
    { from: "GameHub Rewards <rewards@gamehub.com>", text: "You have won 5,000 coins. Claim them within 5 minutes or they go to the next player.", flag: "P", why: "A prize with a countdown is pressure. It is there to make you act before you check." },
    { from: "Mika, in the class group chat", text: "I typed your number by mistake. Can you send me the 6-digit code you just got?", flag: "C", why: "That code is the second step of a login, most likely a login to your account. Real services and real friends do not need you to pass it on." },
    { from: "MyBank <alerts@mybank.com>", text: "We are updating our records. Please reply with your current password.", flag: "C", why: "Real services do not ask you to send a password in a message. The calm tone does not change that." },
    { from: "SchoolMail Help <help@schoolmai1.org>", text: "Your mailbox settings were updated. No action is needed.", flag: "S", why: "Read the address: schoolmai1.org ends in the digit 1 where the letter l should be. A calm message can still come from a fake address." },
    { from: "MyBank Alerts <alerts@mybank-secure-verify.co>", text: "Your monthly statement is ready to view in the app.", flag: "S", why: "The address ends in mybank-secure-verify.co. That is a different site from mybank.com, whatever the name in front says." },
    { from: "GameHub <news@gamehub.com>", text: "New levels are out. See them at https://gamehub.com.clip-share.net/levels", flag: "L", why: "Read the host from the right: the link leads to clip-share.net. The gamehub.com at the front is a subdomain its owner made up." },
    { from: "Coach R., by text", text: "Team photos are up: https://schoolmail.org.reset-now.net/photos", flag: "L", why: "The host ends in reset-now.net, so that is where the link leads. schoolmail.org at the front is only a subdomain." }
  ];

  const GEN = {
    // ===== Week 1 =====
    printinput: [
      // Text or number: the same two digits give three different results.
      () => {
        const x = rand(2, 8), y = rand(2, 8);
        const forms = [
          [`print("${x} + ${y}")`, `${x} + ${y}`, "The quotes make it a string, so Python prints those characters exactly as written and does no math."],
          [`print(${x} + ${y})`, `${x + y}`, "No quotes, so these are numbers and + adds them."],
          [`print("${x}" + "${y}")`, `${x}${y}`, "Both sides are strings, so + joins them end to end. Nothing is added up."]
        ];
        const [code, right, why] = pick(forms);
        return trace("What does this print?", code, right, forms.map((f) => f[1]), why);
      },
      // Commas in print() and a power.
      () => {
        const d = rand(2, 5);
        return trace("What does this print?", `digits = ${d}\nprint("PINs:", 10 ** digits)`, `PINs: ${10 ** d}`, [`PINs:${10 ** d}`, `PINs: ${10 * d}`],
          `10 ** ${d} is ${d} tens multiplied together, which is ${num(10 ** d)}. A comma inside print() puts one space between the values.`);
      },
      // input() gives back a string, so * repeats it.
      () => {
        const d = rand(2, 9), k = pick([2, 3]);
        return trace(`The user types ${ic(d)}. What does the last line print?`, `n = input("Digits: ")\nprint(n * ${k})`, String(d).repeat(k), [d * k, "A TypeError"],
          `input() always gives back a string, so n is "${d}" and * ${k} repeats it. Wrap the input in int() to get the number ${d}.`, { inputs: [String(d)] });
      },
      // The same typed value used as text and as a number.
      () => {
        const d = rand(2, 8);
        return trace(`The user types ${ic(d)}. What does the last line print?`, `tries = input("Tries so far: ")\nprint(tries + "1", int(tries) + 1)`, `${d}1 ${d + 1}`, [`${d + 1} ${d + 1}`, `${d}1 ${d}1`],
          `tries is the string "${d}", so + "1" joins text and gives ${d}1. int(tries) is the number ${d}, and ${d} + 1 is ${d + 1}.`, { inputs: [String(d)] });
      },
      // Which error type?
      () => {
        const w = pick(LOWER), d = rand(3, 8);
        const [code, type, others, why] = pick([
          [`codename = "${w}"\nprint(Codename)`, "NameError", ["SyntaxError", "TypeError"], "Capital letters count. The variable is codename, and Python has no name Codename."],
          [`print(${w})`, "NameError", ["SyntaxError", "ValueError"], `With no quotes, ${w} is read as a variable name, and no variable has that name. Text needs quotes.`],
          [`digits = ${d}\nprint("Digits: " + digits)`, "TypeError", ["NameError", "ValueError"], "+ cannot join a string to a number. str(digits) turns the number into text first."],
          [`digits = int("${pick(["four", "six", "ten"])}")\nprint(digits)`, "ValueError", ["TypeError", "NameError"], "int() is the right tool, but it only accepts digits. A number spelled out as a word is a value it cannot convert."],
          [`print("Vault ${d} open"`, "SyntaxError", ["NameError", "TypeError"], "The closing bracket is missing, so Python cannot read the line at all."]
        ]);
        return trace("This program stops with an error. Which type?", code, type, others, why, { error: type });
      },
      // An f-string, with and without the f.
      () => {
        const w = pick(LOWER), f = Math.random() < 0.65, body = "{word.title()} has {len(word)} letters", filled = `${cap(w)} has ${w.length} letters`;
        return trace("What does this print?", `word = "${w}"\nprint(${f ? "f" : ""}"${body}")`, f ? filled : body, [filled, body, `${w} has ${w.length} letters`],
          f ? "The f in front makes Python work out what is inside each pair of curly brackets. .title() gives a capital first letter and len() counts the characters."
            : "There is no f in front of the string, so the curly brackets are ordinary characters and nothing gets worked out.");
      },
      // An f-string with a big number.
      () => {
        const d = rand(4, 6);
        return trace("What does this print?", `digits = ${d}\nprint(f"{digits} digits: {10 ** digits:,} PINs")`, `${d} digits: ${num(10 ** d)} PINs`, [`${d} digits: ${10 ** d} PINs`, `${d} digits: ${10 * d} PINs`],
          `10 ** ${d} is ${num(10 ** d)}, and the :, inside the brackets puts the commas in.`);
      },
      // A comment, or a real second assignment.
      () => {
        const a = pin4(), off = Math.random() < 0.6;
        let b = pin4();
        while (b === a) b = pin4();
        return trace("What does this print?", `pin = "${a}"\n${off ? "# " : ""}pin = "${b}"\nprint("PIN:", pin)`, `PIN: ${off ? a : b}`, [`PIN: ${a}`, `PIN: ${b}`, "PIN: pin"],
          off ? "Line 2 starts with #, so it is a comment and Python skips it. pin still holds the first value."
            : "Python runs from top to bottom. Line 2 stores a new value under the same name, and the old one is gone.");
      },
      // "7" * 3 next to 7 * 3.
      () => {
        const d = rand(2, 9), k = pick([2, 3]);
        return trace("What does this print?", `print("${d}" * ${k}, ${d} * ${k})`, `${String(d).repeat(k)} ${d * k}`, [`${d * k} ${d * k}`, `${String(d).repeat(k)} ${String(d).repeat(k)}`],
          `The type decides what * does. "${d}" is a string, so it is repeated ${k} times, and ${d} is a number, so it is multiplied.`);
      }
    ],
    variables: [
      // Two variables, each changed once.
      () => {
        const x = rand(5, 9), y = rand(2, 4);
        return trace("What does this print?", `a = ${x}\nb = ${y}\na = a + b\nb = a - b\nprint(a, b)`, `${x + y} ${x}`, [`${x + y} ${x - y}`, `${x + y} ${y}`, `${x} ${y}`],
          `Line 3 makes a = ${x} + ${y} = ${x + y}. Line 4 uses that new a: ${x + y} - ${y} = ${x}.`);
      },
      // Order of operations.
      () => {
        const a = rand(2, 5), b = rand(2, 5), c = rand(3, 4), p = rand(3, 5);
        const [code, right, wrongs, why] = pick([
          [`print(${a} * ${p} ** 2)`, a * p * p, [(a * p) ** 2, a * p * 2], `Powers come first: ${p} ** 2 is ${p * p}. Then ${a} * ${p * p} is ${a * p * p}.`],
          [`print(${a} + ${b} * ${c})`, a + b * c, [(a + b) * c, a + b + c], `Multiplying comes before adding: ${b} * ${c} is ${b * c}. Then ${a} + ${b * c} is ${a + b * c}.`],
          [`print((${a} + ${b}) * ${c})`, (a + b) * c, [a + b * c, a + b + c], `Brackets go first: ${a} + ${b} is ${a + b}. Then ${a + b} * ${c} is ${(a + b) * c}.`]
        ]);
        return trace("What does this print?", code, right, wrongs, why);
      },
      // // and % as a pair.
      () => {
        const m = rand(1, 5), r = pick([6, 9, 12, 15, 18, 24, 27, 30, 36, 45, 48, 54]), s = m * 60 + r;
        return trace(`A lockout lasts ${s} seconds. What does this print?`, `seconds = ${s}\nprint(seconds // 60, seconds % 60)`, `${m} ${r}`, [`${parseFloat((s / 60).toFixed(2))} ${r}`, `${m} ${Math.round((r / 60) * 100)}`],
          `// divides and drops the remainder, so ${s} // 60 is ${m}. % keeps only the remainder, ${s} - ${m * 60} = ${r}, so together they say ${m} min ${r} sec.`);
      },
      // % wraps a dial around.
      () => {
        const s = rand(5, 9), t = 11 - s + rnd(8);
        return trace(`A dial has positions 0 to 9. It is on ${s} and turns ${t} clicks forward. What does this print?`, `print((${s} + ${t}) % 10)`, (s + t) % 10, [s + t, 1, s + t - 9],
          `${s} + ${t} is ${s + t}, which is past 9. % 10 keeps the remainder after dividing by 10, and that is ${(s + t) % 10}.`);
      },
      // str() to join a number to text.
      () => {
        const t = rand(2, 8);
        const [expr, right, why] = pick([
          ["str(tries + 1)", `Tries: ${t + 1}`, `The brackets hold number math: ${t} + 1 is ${t + 1}. str() then turns ${t + 1} into text so + can join it.`],
          ['str(tries) + "1"', `Tries: ${t}1`, `str(tries) is the text "${t}". Adding "1" to text joins it on the end, so it reads ${t}1.`],
          ["tries + 1", "A TypeError", '"Tries: " + tries is worked out first, and + cannot join text to a number. The number has to go through str().']
        ]);
        return trace("What does this print?", `tries = ${t}\nprint("Tries: " + ${expr})`, right, [`Tries: ${t + 1}`, `Tries: ${t}1`, "A TypeError"], why, right === "A TypeError" ? { error: "TypeError" } : {});
      },
      // String methods return a new string.
      () => {
        const w = pick(LOWER), m = pick(["upper", "title"]), kept = Math.random() < 0.5, made = m === "upper" ? w.toUpperCase() : cap(w);
        return trace("What does this print?", `word = "${w}"\n${kept ? "word = " : ""}word.${m}()\nprint(word)`, kept ? made : w, [w, w.toUpperCase(), cap(w)],
          kept ? `.${m}() returns a new string, and line 2 stores it back under the name word.`
            : `.${m}() returns a new string, but line 2 does nothing with it. word itself never changed.`);
      },
      // len() counts every character.
      () => {
        const a = pick(["red", "night", "ice", "storm", "neon"]), b = pick(["fox", "owl", "wolf", "lynx", "crow"]);
        return trace("What does this print?", `codename = "${a} ${b}"\nprint(len(codename))`, a.length + b.length + 1, [a.length + b.length, 2],
          `len() counts every character, and the space is one of them: ${a.length} + 1 + ${b.length} = ${a.length + b.length + 1}.`);
      },
      // Counting the possibilities.
      () => {
        const b = pick([3, 5, 6, 8, 10, 12]), n = pick([2, 3, 4].filter((v) => v !== b));
        const story = pick([
          `A keypad has ${b} buttons. A code is ${n} presses long and buttons can repeat. How many different codes are possible?`,
          `A bike lock has ${n} dials. Each dial has ${b} symbols. How many different combinations are possible?`,
          `A made-up password is ${n} characters long. Each one can be any of ${b} symbols. How many different passwords are possible?`
        ]);
        return checked(mc(story, `${b} ** ${n} = ${num(b ** n)}`, [`${b} * ${n} = ${b * n}`, `${n} ** ${b} = ${num(n ** b)}`],
          `Each of the ${n} positions has ${b} choices, and the choices multiply: ${b} ** ${n}. ${b} * ${n} only adds them up, and ${n} ** ${b} has the two numbers the wrong way round.`),
          `print(f"${b} ** ${n} = {${b} ** ${n}:,}")`, `${b} ** ${n} = ${num(b ** n)}`);
      },
      // A swap that does not swap.
      () => {
        const x = rand(2, 9);
        let y = rand(2, 9);
        while (y === x) y = rand(2, 9);
        return trace("What does this print?", `a = ${x}\nb = ${y}\na = b\nb = a\nprint(a, b)`, `${y} ${y}`, [`${y} ${x}`, `${x} ${y}`],
          `Line 3 stores ${y} in a, and the ${x} is gone. Line 4 then copies that same ${y} back into b.`);
      },
      // / always gives a float, // drops the remainder.
      () => {
        const n = rand(5, 19), half = Math.floor(n / 2), f = n % 2 ? `${half}.5` : `${half}.0`;
        return trace("What does this print?", `print(${n} / 2, ${n} // 2)`, `${f} ${half}`, [`${half} ${half}`, `${f} ${f}`],
          `/ always gives a float, so ${n} / 2 is ${f}. // divides and drops the remainder, so ${n} // 2 is ${half}.`);
      },
      // How long to try them all.
      () => {
        const n = rand(10, 15); // the speed is always the course's assumption: a billion guesses a second
        return trace(`A code has ${n} digits, so there are 10 ** ${n} possible codes. Assume a computer tries a billion (10 ** 9) of them a second. How many seconds does it need to try them all?`,
          `total = 10 ** ${n}\nper_second = 10 ** 9\nprint(f"{total // per_second:,}")`, num(10 ** (n - 9)), [n - 9, num(10 ** (n - 6))],
          `10 ** ${n} divided by 10 ** 9 takes 9 zeros off the end and leaves 10 ** ${n - 9}, which is ${num(10 ** (n - 9))}. ${num(10 ** (n - 6))} comes from dividing by a million, and a billion is 10 ** 9.`);
      }
    ],

    // ===== Week 2 =====
    conditionals: [
      // elif: the first true branch wins, so order matters.
      () => {
        const L = pick([6, 7, 8, 11, 12, 15]), bug = Math.random() < 0.6;
        const tests = bug ? [[8, "OK"], [12, "Strong"]] : [[12, "Strong"], [8, "OK"]];
        const hit = tests.find(([t]) => L >= t);
        const why = "Python runs the first branch that is True and skips the rest. " + (hit
          ? `${L} >= ${hit[0]} is True, so it prints ${hit[1]}${bug && L >= 12 ? " and never reaches the >= 12 test, which should have come first" : ""}.`
          : `${L} fails both tests, so else runs.`);
        return trace("What does this print?", `length = ${L}\nif length >= ${tests[0][0]}:\n    print("${tests[0][1]}")\nelif length >= ${tests[1][0]}:\n    print("${tests[1][1]}")\nelse:\n    print("Too short")`,
          hit ? hit[1] : "Too short", ["OK", "Strong", "Too short"], why);
      },
      // Text never equals a number.
      () => {
        const d = rand(11, 98);
        const [cond, right, why] = pick([
          [`entered == ${d}`, "Wrong code", `input() gives back the string "${d}", and a string never equals a number. The comparison is simply False, with no error, so else runs.`],
          [`int(entered) == ${d}`, "Open", `int() turns the typed "${d}" into the number ${d}, and ${d} == ${d} is True.`],
          [`entered == "${d}"`, "Open", `input() gives back the string "${d}", and the code compares it with the string "${d}". Text against text matches.`]
        ]);
        return trace(`The user types ${ic(d)}. What does this print after the prompt?`, `entered = input("Code: ")\nif ${cond}:\n    print("Open")\nelse:\n    print("Wrong code")`, right, ["Open", "Wrong code", "A TypeError"], why, { inputs: [String(d)] });
      },
      // and, or, not on real values.
      () => {
        const ok = Math.random() < 0.5, t = rand(1, 4), left = t < 3, plain = Math.random() < 0.5;
        const code = `pin_ok = ${TF(ok)}\ntries = ${t}\n` + (plain ? "print(pin_ok and tries < 3, pin_ok or tries < 3)" : "print(not pin_ok, pin_ok and not tries < 3)");
        const right = plain ? `${TF(ok && left)} ${TF(ok || left)}` : `${TF(!ok)} ${TF(ok && !left)}`;
        const why = `${ic("tries < 3")} is ${TF(left)} because tries is ${t}. ` + (plain
          ? "With and, both sides must be True, and with or, one is enough."
          : "not flips a value, and with and, both sides must be True.");
        return trace("What does this print?", code, right, plain ? ["True True", "False True", "False False"] : ["False False", "False True", "True False"], why);
      },
      // if / elif / else with and, then or.
      () => {
        const ok = Math.random() < 0.5, t = rand(1, 4), left = t < 3;
        const right = ok && left ? "Open" : ok || left ? "Try again" : "Locked";
        return trace(`pin_ok is ${TF(ok)} and tries is ${t}. What does this print?`, `if pin_ok and tries < 3:\n    print("Open")\nelif pin_ok or tries < 3:\n    print("Try again")\nelse:\n    print("Locked")`, right, ["Open", "Try again", "Locked"],
          `pin_ok is ${TF(ok)} and ${ic("tries < 3")} is ${TF(left)}. ` + (ok && left ? "Both are True, so the first branch runs." : ok || left ? "Only one of them is True, so the and test fails and the or test passes." : "Neither is True, so both tests fail and else runs."),
          { pre: `pin_ok = ${TF(ok)}\ntries = ${t}\n` });
      },
      // An if inside an if.
      () => {
        const pin = pin4(), t = rand(1, 4), good = Math.random() < 0.6;
        let typed = good ? pin : pin4();
        while (!good && typed === pin) typed = pin4();
        const right = t < 3 ? (good ? "Open" : "Wrong PIN") : "Locked";
        return trace(`tries is ${t} and entered is "${typed}". What does this print?`, `if tries < 3:\n    if entered == "${pin}":\n        print("Open")\n    else:\n        print("Wrong PIN")\nelse:\n    print("Locked")`, right, ["Open", "Wrong PIN", "Locked"],
          t < 3 ? `${ic(`${t} < 3`)} is True, so Python goes on to the inner if, and the PIN ${good ? "matches" : "does not match"}.`
            : `${ic(`${t} < 3`)} is False, so Python jumps straight to the outer else. It never looks at the PIN${good ? ", even though it is right" : ""}.`,
          { pre: `tries = ${t}\nentered = "${typed}"\n` });
      },
      // Test at the boundary.
      () => {
        const vault = Math.random() < 0.5, N = vault ? rand(3, 6) : rand(8, 14);
        const [rule, name, yes, no] = vault
          ? [`The vault should lock once wrong_tries reaches ${N}.`, "wrong_tries", "Locked", "Try again"]
          : [`A password should pass when it has ${N} characters or more.`, "length", "Pass", "Too short"];
        return trace(`${rule} Which test value shows that this code is wrong?`, `if ${name} > ${N}:\n    print("${yes}")\nelse:\n    print("${no}")`, N, [N - 1, N + 1],
          `With ${N} it should print ${yes}, but ${N} > ${N} is False, so it prints ${no}. ${N - 1} and ${N + 1} come out the same with > or >=, so only the boundary value shows the bug.`,
          { pre: `${name} = ${N}\n`, out: no });
      },
      // Two ifs, or if and elif.
      () => {
        const L = pick([8, 10, 12, 14, 16]), kw = pick(["if", "elif"]), both = kw === "if" && L >= 12;
        return trace("What does this print?", `length = ${L}\nif length >= 8:\n    print("OK")\n${kw} length >= 12:\n    print("Strong")`, both ? "OK, then Strong" : "OK", ["OK", "Strong", "OK, then Strong"],
          kw === "if" ? `These are two separate ifs, so both tests run. ${L} >= 8 is True, and ${L} >= 12 is ${TF(L >= 12)}.`
            : `${L} >= 8 is True, so OK prints. An elif is only tested when everything above it was False, so the second test is skipped.`,
          { out: both ? "OK\nStrong" : "OK" });
      },
      // Why a PIN is kept as text.
      () => {
        const zeros = pick(["0", "00"]), rest = zeros.length === 1 ? rand(100, 998) : rand(10, 98), pin = zeros + rest;
        return trace("What does this print?", `pin = "${pin}"\nprint(int(pin) + 1, pin + "1")`, `${rest + 1} ${pin}1`, [`${zeros}${rest + 1} ${pin}1`, `${rest + 1} ${rest}1`],
          `int() makes it a number, and a number has no leading zeros: ${rest}, then ${rest + 1}. The string keeps every character, so + "1" gives ${pin}1, which is why a PIN is stored as text.`);
      }
    ],
    loops: [
      // Count the passes of a doubling or halving loop.
      () => {
        if (Math.random() < 0.5) {
          const T = pick([10, 20, 30, 50, 100, 200, 500, 1000]);
          let n = 1, c = 0; const seen = [1];
          while (n < T) { n *= 2; c++; seen.push(n); }
          return trace("What does this print?", `n = 1\ncount = 0\nwhile n < ${T}:\n    n = n * 2\n    count = count + 1\nprint(count)`, c, [c - 1, c + 1],
            `n goes ${seen.map(num).join(", ")}, which is ${c} doublings. The loop stops as soon as n is not less than ${num(T)}.`);
        }
        const N = pick([20, 40, 50, 64, 80, 200, 500, 1000]);
        let n = N, c = 0; const seen = [N];
        while (n > 1) { n = Math.floor(n / 2); c++; seen.push(n); }
        return trace("What does this print?", `n = ${N}\ncount = 0\nwhile n > 1:\n    n = n // 2\n    count = count + 1\nprint(count)`, c, [c + 1, N / 2],
          `n goes ${seen.map(num).join(", ")}, which is ${c} halvings. ${num(N / 2)} is n after one pass, not the count.`);
      },
      // A running total, and where the counter ends up.
      () => {
        const k = rand(3, 6), sum = (k * (k + 1)) / 2;
        return trace("What does this print?", `total = 0\nn = 1\nwhile n <= ${k}:\n    total = total + n\n    n = n + 1\nprint(total, n)`, `${sum} ${k + 1}`, [`${sum} ${k}`, `${sum - k} ${k}`],
          `total adds up 1 to ${k}, which is ${sum}. The loop only stops once ${ic(`n <= ${k}`)} is False, so n has already gone on to ${k + 1}.`);
      },
      // Does it ever stop?
      () => {
        const say = 'print("Wrong PIN")';
        if (Math.random() < 0.5) {
          const k = rand(2, 5), bug = Math.random() < 0.55;
          return trace("How many times does this print Wrong PIN?", `tries = 0\nwhile tries < ${k}:\n    ${say}\n${bug ? "" : "    "}tries = tries + 1`, bug ? "It never stops" : `${k} times`, [`${k} times`, "It never stops", `${k + 1} times`],
            bug ? "The last line is not indented, so it is outside the loop. Nothing inside the loop changes tries, and the condition stays True forever."
              : `tries goes up by 1 on every pass: ${Array.from({ length: k }, (_, i) => i).join(", ")}, and then ${ic(`${k} < ${k}`)} is False. That is ${k} passes.`,
            bug ? { forever: true } : { out: Array(k).fill("Wrong PIN").join("\n") });
        }
        const t = rand(5, 10), odd = t % 2 === 1;
        return trace("How many times does this print Wrong PIN?", `n = 0\nwhile n != ${t}:\n    ${say}\n    n = n + 2`, odd ? "It never stops" : `${t / 2} times`, [`${Math.floor(t / 2)} times`, "It never stops", `${t} times`],
          odd ? `n goes 0, 2, 4 and so on. It jumps from ${t - 1} to ${t + 1} and is never equal to ${t}, so the condition never turns False.`
            : `n goes up in twos and reaches ${t} after ${t / 2} passes. Then n != ${t} is False and the loop ends.`,
          odd ? { forever: true } : { out: Array(t / 2).fill("Wrong PIN").join("\n") });
      },
      // A lockout loop with break.
      () => {
        const pin = pin4(), max = rand(2, 3), p = rand(1, 4), typed = [];
        while (typed.length < 4) { const w = pin4(); if (w !== pin && !typed.includes(w)) typed.push(w); }
        typed[p - 1] = pin;
        const right = Math.min(p, max);
        return trace(`The PIN is ${pin}. Each time it asks, the user types the next one of these: ${typed.join(", ")}. What does it print at the end?`,
          `tries = 0\nwhile tries < ${max}:\n    entered = input("PIN: ")\n    tries = tries + 1\n    if entered == "${pin}":\n        break\nprint(tries)`, right, [p, max, right + 1, right - 1, right + 2].filter((v) => v > 0),
          p <= max ? `The right PIN is typed on try ${p}. break leaves the loop at once, so tries stays at ${p}.`
            : `The loop allows ${max} tries and ${max === 2 ? "both" : "all"} are wrong, so it ends when ${ic(`tries < ${max}`)} turns False. The right PIN was number ${p} in the list and never got asked for.`,
          { inputs: typed });
      },
      // What a lockout does to a blind guesser.
      () => {
        const d = pick([3, 4]), k = pick([2, 4, 5, 8, 10]), total = 10 ** d;
        return checked(mc(`A ${d}-digit PIN has 10 ** ${d} = ${num(total)} possibilities. The lock allows ${k} tries, then locks for good. An attacker guesses blindly, a different PIN each time. What are the chances of getting in?`,
          `1 in ${num(total / k)}`, [`1 in ${num(total)}`, `1 in ${k}`],
          `${k} guesses out of ${num(total)} possible PINs is ${k} in ${num(total)}, and dividing both by ${k} makes that 1 in ${num(total / k)}. 1 in ${num(total)} would be the odds with a single guess.`),
          `total = 10 ** ${d}\nprint(f"1 in {total // ${k}:,}", total % ${k})`, `1 in ${num(total / k)} 0`);
      },
      // Halving: how many guesses are enough?
      () => {
        const N = pick([30, 50, 200, 500, 1000, 2000]);
        let g = 0;
        while (2 ** g <= N) g++;
        return checked(mc(`A secret code is a number from 1 to ${num(N)}. Every wrong guess gets a "too high" or "too low" hint. You know that 2 ** ${g - 1} = ${num(2 ** (g - 1))} and 2 ** ${g} = ${num(2 ** g)}. What is the smallest number of guesses that always cracks it?`,
          g, [g - 1, num(N / 2)],
          `Guess the middle and each hint throws away half of what is left, so ${g} guesses cover 2 ** ${g} = ${num(2 ** g)} possibilities, the first power of 2 above ${num(N)}. ${g - 1} guesses only cover ${num(2 ** (g - 1))}.`),
          `worst = 0\nfor secret in range(1, ${N} + 1):\n    low = 1\n    high = ${N}\n    tries = 0\n    guess = 0\n    while guess != secret:\n        guess = (low + high) // 2\n        tries = tries + 1\n        if guess < secret:\n            low = guess + 1\n        else:\n            high = guess - 1\n    if tries > worst:\n        worst = tries\nprint(worst)`, g);
      },
      // Halving: the next guess.
      () => {
        const high = pick([40, 60, 80, 100, 200, 1000]), mid = Math.floor((1 + high) / 2), low = Math.random() < 0.5;
        const right = low ? Math.floor((mid + 1 + high) / 2) : Math.floor(mid / 2);
        const other = low ? Math.floor(mid / 2) : Math.floor((mid + 1 + high) / 2);
        return trace("What does this print?", `low = 1\nhigh = ${high}\nguess = (low + high) // 2\n# The hint says: too ${low ? "low" : "high"}\n${low ? "low = guess + 1" : "high = guess - 1"}\nguess = (low + high) // 2\nprint(guess)`, right, [other, low ? mid + 1 : mid - 1],
          `The first guess is ${mid} and it is too ${low ? "low" : "high"}, so the code is between ${low ? mid + 1 : 1} and ${low ? high : mid - 1}. The middle of that is ${right}, and going to ${low ? mid + 1 : mid - 1} would rule out only one more number.`);
      },
      // Brute force, and where the counter starts.
      () => {
        const s = rand(12, 60), t0 = pick([0, 1]);
        return trace("What does this print?", `secret = ${s}\nguess = 0\ntries = ${t0}\nwhile guess != secret:\n    guess = guess + 1\n    tries = tries + 1\nprint(tries)`, s + t0, [s - 1, s, s + 1],
          t0 ? `guess climbs from 0 to ${s}, which is ${s} passes. tries started at 1, because the guess 0 is the first try, so it ends at ${s + 1}.`
            : `guess climbs from 0 to ${s}, one step per pass, so the loop runs ${s} times. tries started at 0, so it counts the passes and leaves out the first guess, 0.`);
      },
      // random.randint includes both ends.
      () => {
        const [a, b] = pick([[0, 9], [1, 6], [0, 99], [1, 100], [5, 10], [10, 20], [0, 9999], [1000, 9999]]);
        return mc(`How many different values can ${ic("code")} be?${py(`import random\ncode = random.randint(${a}, ${b})`)}`, num(b - a + 1), [num(b - a), num(b), num(b - a + 2)],
          `randint includes both ends, so every whole number from ${a} to ${b} is possible. That is ${num(b)} - ${num(a)} + 1 = ${num(b - a + 1)} values.`);
      }
    ],

    // ===== Week 3 =====
    strings: [
      // Building a string: which side does the new character go on?
      () => {
        const w = pick(B.words.filter((x) => x.length === 4)), front = Math.random() < 0.55, rev = w.split("").reverse().join("");
        return trace("What does this print?", `built = ""\nfor ch in "${w}":\n    built = ${front ? "ch + built" : "built + ch"}\nprint(built)`, front ? rev : w, [w, rev, w[w.length - 1]],
          front ? "Each new character goes on the front, in front of the ones already there, so the word comes out backwards."
            : "Each new character goes on the end, so the string is rebuilt in the same order.");
      },
      // Positions start at 0.
      () => {
        const w = pick(DISTINCT), n = w.length;
        if (Math.random() < 0.3) {
          return trace("What happens when this runs?", `word = "${w}"\nprint(word[len(word)])`, `An IndexError: there is no position ${n}`, [`It prints ${w[n - 1]}`, `It prints ${w[0]}`],
            `${w} has ${n} characters at positions 0 to ${n - 1}, so there is nothing at position ${n}. The last one is word[len(word) - 1].`, { error: "IndexError" });
        }
        const i = rand(0, 2);
        return trace("What does this print?", `word = "${w}"\nprint(word[${i}], word[len(word) - 1])`, `${w[i]} ${w[n - 1]}`, [`${w[i + 1]} ${w[n - 1]}`, `${w[i]} ${w[n - 2]}`],
          `Positions start at 0, so word[${i}] is ${w[i]}. len(word) is ${n}, so the last position is ${n - 1}, and that is ${w[n - 1]}.`);
      },
      // Keep only the characters that pass a test.
      () => {
        const text = shuffle([...shuffle("KQMZTRB".split("")).slice(0, 2), ...shuffle("admxwe".split("")).slice(0, 2), ...shuffle("2379".split("")).slice(0, rand(1, 2))]).join("");
        const keep = { isalpha: /[A-Za-z]/, isupper: /[A-Z]/, islower: /[a-z]/ }, m = pick(Object.keys(keep));
        const out = (k) => text.split("").filter((c) => keep[k].test(c)).join("");
        return trace("What does this print?", `out = ""\nfor ch in "${text}":\n    if ch.${m}():\n        out = out + ch\nprint(out)`, out(m), Object.keys(keep).map(out),
          `The loop looks at every character and keeps only the ones where .${m}() is True: ${m === "isalpha" ? "the letters" : m === "isupper" ? "the capital letters" : "the lowercase letters"}. They are added on the end, so they stay in order.`);
      },
      // Counting what is not a letter.
      () => {
        const text = pick(["Hi 5!", "Gate 7 now", "Room 12 at 5", "Go: bay 3", "Key #42", "Meet at 9!", "Deck 4, row 2"]);
        const chars = text.split(""), letters = chars.filter((c) => /[A-Za-z]/.test(c)).length, spaces = chars.filter((c) => c === " ").length, right = chars.length - letters;
        return trace("What does this print?", `count = 0\nfor ch in "${text}":\n    if not ch.isalpha():\n        count = count + 1\nprint(count)`, right, [right - spaces, letters, chars.length],
          `not flips the test, so this counts everything that is not a letter. Spaces, digits and punctuation all count: ${right} of the ${chars.length} characters.`);
      },
      // ord() and chr().
      () => {
        if (Math.random() < 0.5) {
          const s = rand(1, 25), L = letter(s);
          return trace(`ord("A") is 65. What does this print?`, `print(ord("${L}") - ord("A"))`, s, [s + 1, 65 + s],
            `ord("${L}") is ${65 + s}, and ${65 + s} - 65 is ${s}. Spots count from 0: A is 0, so ${L} is ${s}.`);
        }
        const k = rand(2, 9);
        return trace(`ord("A") is 65. What does this print?`, `print(chr(ord("A") + ${k}))`, letter(k), [letter(k - 1), letter(k + 1)],
          `65 + ${k} is ${65 + k}, and chr(${65 + k}) is the letter ${k} places after A. A itself is 0 places on, so count B as 1: ${letter(k)}.`);
      },
      // range(a, b) stops just before b.
      () => {
        const a = rand(1, 3), b = a + rand(3, 4), vals = Array.from({ length: b - a }, (_, i) => a + i), sum = vals.reduce((x, y) => x + y, 0);
        return trace("What does this print?", `total = 0\nfor key in range(${a}, ${b}):\n    total = total + key\nprint(total)`, sum, [sum + b, b - a],
          `range(${a}, ${b}) gives ${vals.join(", ")} and stops just before ${b}. Added up, that is ${sum}.`);
      },
      // What exactly gets added on each pass?
      () => {
        const w = pick(B.words.filter((x) => x.length <= 4)), dash = Math.random() < 0.5;
        return dash
          ? trace("What does this print?", `out = ""\nfor ch in "${w}":\n    out = out + ch + "-"\nprint(out)`, w.split("").join("-") + "-", [w.split("").join("-"), w + "-"],
            "Every pass adds one character and then a dash, and that includes the last pass. So the string ends with a dash.")
          : trace("What does this print?", `out = ""\nfor ch in "${w}":\n    out = out + ch + ch\nprint(out)`, w.split("").map((c) => c + c).join(""), [w + w, w],
            "Every pass adds the current character twice before the loop moves on, so each letter is doubled in place.");
      },
      // A loop that turns letters into numbers.
      () => {
        const w = pick(["CAB", "BAD", "ACE", "FED", "BEG", "DAB", "FAD", "AGE"]), right = w.split("").reduce((t, c) => t + spot(c), 0);
        return trace(`ord("A") is 65, so ord(ch) - ord("A") is a letter's spot: A is 0, B is 1. What does this print?`, `total = 0\nfor ch in "${w}":\n    total = total + ord(ch) - ord("A")\nprint(total)`, right, [right + w.length, w.length, right + 1],
          `The spots are ${w.split("").map((c) => `${c} = ${spot(c)}`).join(", ")}, which add up to ${right}. Counting A as 1 gives an answer that is ${w.length} too high.`);
      }
    ],
    caesar: [
      // Encrypt by hand, with a wrap.
      () => {
        const w = pick(WRAPPERS), top = Math.max(...w.split("").map(spot)), k = rand(Math.max(3, 26 - top), 8);
        return checked(mc(`Encrypt ${ic(w)} with a Caesar key of ${k}.`, shift(w, k), [shift(w, -k), shift(w, k - 1), shift(w, k + 1)],
          `Move each letter ${k} places forward, and carry on from Z round to A: ${w.split("").map((c) => `${c} becomes ${shift(c, k)}`).join(", ")}.`), `${PY_CAESAR}print(caesar("${w}", ${k}))`, shift(w, k));
      },
      // Decrypt by hand.
      () => {
        const k = rand(3, 7), code = shuffle([letter(rand(26 - k, 25)), letter(rand(0, 25)), letter(rand(0, 25))]).join(""), c = shift(code, k);
        return checked(mc(`A 3-letter vault code was encrypted with a Caesar key of ${k} and came out as ${ic(c)}. What was the code?`, code, [shift(c, k), shift(c, -(k - 1)), shift(c, -(k + 1))],
          `Decrypting moves each letter ${k} places back, and carries on from A round to Z: ${c.split("").map((x) => `${x} becomes ${shift(x, -k)}`).join(", ")}.`), `${PY_CAESAR}print(caesar("${c}", -${k}), caesar("${code}", ${k}))`, `${code} ${c}`);
      },
      // (spot + key) % 26, with keys that go past either end.
      () => {
        const neg = Math.random() < 0.4, s = neg ? rand(0, 4) : rand(18, 25), k = neg ? -(s + rand(1, 6)) : 26 - s + rand(0, 5), right = (((s + k) % 26) + 26) % 26;
        return trace("What does this print?", `spot = ${s}\nkey = ${k}\nprint((spot + key) % 26)`, right, neg ? [s + k, -(s + k)] : [s + k, s + k - 25],
          neg ? `${s} - ${-k} is ${s + k}. % 26 always lands between 0 and 25, so a negative number counts back from 26: 26 - ${-(s + k)} = ${right}.`
            : `${s} + ${k} is ${s + k}, which is past 25. % 26 gives the remainder: ${s + k} - 26 = ${right}.`);
      },
      // Which test letter shows a missing wrap?
      () => {
        const k = rand(2, 6), bad = letter(rand(26 - k, 25)), edge = letter(25 - k), early = letter(rand(0, 10));
        return checked(mc(`This line shifts a capital letter and does nothing else. With key = ${k}, which test letter shows the bug?${py("new = chr(ord(ch) + key)")}`, bad, [edge, early],
          `${bad} plus ${k} goes past Z, and with no % 26 it turns into a symbol. ${edge} lands exactly on Z and ${early} stays inside the alphabet, so both hide the bug.`),
          `key = ${k}\nfor ch in "${bad}${edge}${early}":\n    new = chr(ord(ch) + key)\n    print(new.isalpha())`, "False\nTrue\nTrue");
      },
      // Big keys repeat.
      () => {
        let K = rand(27, 90);
        while (K % 26 === 0) K = rand(27, 90);
        const r = K % 26, q = Math.floor(K / 26);
        return checked(mc(`A Caesar program accepts any whole number as its key. Which key from 1 to 25 gives exactly the same ciphertext as key ${K}?`, r, [K % 25, q, 26 - r, r + 1, r - 1].filter((v) => v >= 1 && v <= 25),
          `After 26 places a letter is back where it started, so only the remainder matters: ${K} % 26 is ${r}. However big the key, there are only 25 different shifts.`),
          `${PY_CAESAR}abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"\nfor key in range(1, 26):\n    if caesar(abc, key) == caesar(abc, ${K}):\n        print(key)`, r);
      },
      // The key that undoes a key.
      () => {
        const k = pick([3, 4, 5, 6, 7, 8, 9, 10, 11, 15, 17, 19, 21, 22]);
        return checked(mc(`A message was encrypted with key ${k}. Running the same encrypt function again can decrypt it. Which key from 1 to 25 undoes the shift?`, 26 - k, [k, 25 - k],
          `${k} places and then ${26 - k} more is 26 places in total, which is all the way round. It is the same as key -${k}, because -${k} % 26 is ${26 - k}.`),
          `${PY_CAESAR}abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"\nfor key in range(1, 26):\n    if caesar(caesar(abc, ${k}), key) == abc:\n        print(key, -${k} % 26)`, `${26 - k} ${26 - k}`);
      },
      // How much work is brute force?
      () => {
        const w = pick(DISTINCT.concat(["VAULTS", "KEYPAD", "GATE"])), n = w.length;
        return trace("What does this print?", `count = 0\nfor key in range(1, 26):\n    for ch in "${w}":\n        count = count + 1\nprint(count)`, 25 * n, [26 * n, 25 + n],
          `range(1, 26) gives the 25 keys from 1 to 25, and for each key the inner loop runs once per character. ${w} has ${n}, so that is 25 * ${n} = ${25 * n}.`);
      },
      // Only letters are shifted.
      () => {
        const w = pick(["BAY", "GATE", "DOOR", "ROOM", "DECK", "LAB"]), d = rand(2, 9), k = rand(1, 3), enc = shift(w, k);
        return checked(mc(`A Caesar program shifts letters and copies every other character across unchanged. With key ${k}, what does ${ic(`${w} ${d}`)} become?`, `${enc} ${d}`, [`${enc} ${d + k}`, `${enc}${d}`],
          `Only the letters move: ${w} becomes ${enc}. The space and the ${d} fail .isalpha(), so they are copied across exactly as they are.`), `${PY_CAESAR}print(caesar("${w} ${d}", ${k}))`, `${enc} ${d}`);
      },
      // Every extra bit doubles the key space.
      () => {
        const n = pick([8, 16, 40, 56, 64, 128]), k = rand(3, 6);
        return checked(mc(`A cipher with a ${n}-bit key has 2 ** ${n} possible keys. How many times more keys does a ${n + k}-bit key have?`, `${2 ** k} times`, [`${k} times`, `${2 * k} times`],
          `Every extra bit doubles the number of keys. ${k} extra bits double it ${k} times over: 2 ** ${k} = ${2 ** k}.`), `print(2 ** ${n + k} // 2 ** ${n}, "times")`, `${2 ** k} times`);
      }
    ],

    // ===== Week 4 =====
    functions: [
      // Arguments fill the parameters in order.
      () => {
        const [a, b] = pick([[2, 5], [5, 2], [2, 3], [3, 2], [10, 3], [3, 4], [4, 3], [10, 2], [2, 6]]);
        return trace("What does this print?", `def guesses(pool, length):\n    return pool ** length\n\nprint(guesses(${a}, ${b}))`, a ** b, [b ** a, a * b],
          `The call fills the parameters in order: pool is ${a} and length is ${b}, so it is ${a} ** ${b} = ${num(a ** b)}. The other way round would be ${b} ** ${a} = ${num(b ** a)}.`);
      },
      // return or print?
      () => {
        const a = rand(2, 9), b = rand(2, 9), ret = Math.random() < 0.45, v = a * b;
        return trace("What appears on the screen?", `def area(w, h):\n    ${ret ? "return w * h" : "print(w * h)"}\n\nx = area(${a}, ${b})\nprint(x)`, ret ? `Only ${v}` : `${v}, then None`, [`${v}, then None`, `${v}, then ${v}`, `Only ${v}`],
          ret ? `The function returns ${v} without printing anything, so x is ${v} and the last line prints it once.`
            : `The call prints ${v}. The function has no return, so it hands back None, and that is what x holds.`,
          { out: ret ? `${v}` : `${v}\nNone` });
      },
      // A function body only runs when it is called.
      () => {
        const calls = rand(0, 2), body = ["warn(2)", "warn(1)"].slice(0, calls);
        return trace("How many lines does this print?", lines("def warn(n):", '    print("Tries left:", n)', "", 'print("Start")', ...body), calls + 1, [calls + 2, calls],
          calls ? `def only creates the function, and its body runs once for each call. There ${calls === 1 ? "is 1 call" : "are 2 calls"}, plus the Start line, so ${calls + 1} lines.`
            : "def only creates the function. Nothing ever calls warn, so its body never runs, and only Start is printed.",
          { out: lines("Start", ...["Tries left: 2", "Tries left: 1"].slice(0, calls)) });
      },
      // return ends the function, so where it sits matters.
      () => {
        const w = pick(["maple", "otter", "river", "lamp"]), d = rand(2, 9), bug = Math.random() < 0.6;
        const text = Math.random() < 0.12 ? "" : pick([`${d}${w}`, `${w}${d}`, `${w}${d}`, w, `${w.slice(0, 2)}${d}${w.slice(2)}`]);
        const has = /\d/.test(text), first = /^\d/.test(text);
        const right = bug ? (text === "" ? "None" : TF(first)) : TF(has);
        const code = bug
          ? lines("def has_digit(text):", "    for ch in text:", "        if ch.isdigit():", "            return True", "        else:", "            return False", "", `print(has_digit("${text}"))`)
          : lines("def has_digit(text):", "    for ch in text:", "        if ch.isdigit():", "            return True", "    return False", "", `print(has_digit("${text}"))`);
        const why = bug
          ? (text === "" ? "The string is empty, so the loop body never runs and the function reaches its end with no return. A function with no return hands back None."
            : `return ends the function at once, and here both branches return. So the loop only ever looks at the first character, ${text[0]}, and the answer is ${TF(first)}${has && !first ? ", even though there is a digit later on" : ""}.`)
          : (has ? "The loop goes through the characters and returns True the moment it finds a digit." : "The loop finds no digit and finishes. Only then does the line after the loop run, and it returns False.");
        return trace("What does this print?", code, right, ["True", "False", "None"], why);
      },
      // The inner call runs first.
      () => {
        const x = rand(3, 9), outer = Math.random() < 0.5;
        return trace("What does this print?", lines("def add_two(n):", "    return n + 2", "", "def double(n):", "    return n * 2", "", outer ? `print(double(add_two(${x})))` : `print(add_two(double(${x})))`),
          outer ? 2 * x + 4 : 2 * x + 2, outer ? [2 * x + 2, x + 2] : [2 * x + 4, 2 * x],
          outer ? `The inner call runs first: add_two(${x}) returns ${x + 2}. That value goes into double, which returns ${2 * x + 4}.`
            : `The inner call runs first: double(${x}) returns ${2 * x}. That value goes into add_two, which returns ${2 * x + 2}.`);
      },
      // A function that answers True or False, used in an if.
      () => {
        const T = pick([8, 10]), L = T + pick([-1, 0, 1]), w = pick(["otter", "lamp", "river", "maple"]), pw = `${w}-${"7392648".slice(0, L - w.length - 1)}`, ok = L >= T;
        return trace("What does this print?", lines("def long_enough(password):", `    return len(password) >= ${T}`, "", `if long_enough("${pw}"):`, '    print("OK")', "else:", '    print("Too short")'), ok ? "OK" : "Too short", ok ? ["Too short", "True"] : ["OK", "False"],
          `${pw} has ${L} characters, the dash included, so len(password) >= ${T} is ${TF(ok)}. The function returns that value to the if, and nothing prints True or False.`);
      },
      // What happens: called too early, or None used in math.
      () => {
        const n = rand(3, 9), v = pick(["early", "none", "fine"]);
        if (v === "early") {
          return trace("What happens when this runs?", lines(`print(double(${n}))`, "", "def double(n):", "    return n * 2"), "A NameError", [`It prints ${2 * n}`, "It prints None"],
            "Python runs from top to bottom. Line 1 calls double before the def further down has created it, so the name does not exist yet.", { error: "NameError", line: 1 });
        }
        const ret = v === "fine";
        return trace("What happens when this runs?", lines("def double(n):", ret ? "    return n * 2" : "    print(n * 2)", "", `x = double(${n})`, "print(x + 1)"), ret ? `It prints ${2 * n + 1}` : `It prints ${2 * n}, then a TypeError`, [`It prints ${2 * n + 1}`, `It prints ${2 * n}, then a TypeError`, `It prints ${2 * n}, then ${2 * n + 1}`],
          ret ? `double returns ${2 * n} without printing it, so x is ${2 * n} and the last line prints ${2 * n} + 1.`
            : `The call prints ${2 * n}, but the function has no return, so x is None. None + 1 is a TypeError.`,
          ret ? { out: `${2 * n + 1}` } : { out: `${2 * n}`, error: "TypeError", line: 5 });
      },
      // in needs an exact match.
      () => {
        const three = shuffle(COMMON).slice(0, 2), w = pick(three), low = Math.random() < 0.5;
        return trace("What does this print?", lines(`common = ["123456", "${three[0]}", "${three[1]}"]`, "", "def is_common(pw):", `    return pw${low ? ".lower()" : ""} in common`, "", `print(is_common("${cap(w)}"), is_common("${w}1"))`), low ? "True False" : "False False", ["True False", "False False", "True True"],
          low ? `.lower() turns ${cap(w)} into ${w}, which is in the list. ${w}1 is not in the list, because in needs the whole string to match.`
            : `in needs an exact match, capitals included, so ${cap(w)} is not found and neither is ${w}1. A checker has to compare the lowercase version.`);
      }
    ],
    passwords: [
      // Which line counts the possibilities?
      () => {
        const L = rand(6, 12);
        if (Math.random() < 0.25) {
          const w = rand(3, 6);
          return mc(`A passphrase is ${w} words, each picked at random from a list of 7,776 words. Which line counts the possible passphrases?`, `7776 ** ${w}`, [`7776 * ${w}`, `${w} ** 7776`],
            `Each of the ${w} words has 7,776 choices, and the choices multiply: 7776 ** ${w}. It is pool ** length with words as the characters.`);
        }
        const [desc, parts] = pick([
          ["a lowercase letter or a digit", [26, 10]],
          ["a lowercase letter or a capital letter", [26, 26]],
          ["a lowercase letter, a capital letter or a digit", [26, 26, 10]],
          ["a letter (lowercase or capital), a digit or one of 32 symbols", [52, 10, 32]]
        ]);
        const pool = parts.reduce((a, b) => a + b, 0);
        return mc(`A made-up password has ${L} random characters. Each one can be ${desc}. Which line counts the possible passwords?`, `${pool} ** ${L}`, [parts.map((p) => `${p} ** ${L}`).join(" + "), `${pool} * ${L}`, `${L} ** ${pool}`],
          `The pool is ${parts.join(" + ")} = ${pool} choices for every position, and the choices multiply: ${pool} ** ${L}. Adding separate powers would count passwords made of one kind of character only.`);
      },
      // How many times more?
      () => {
        if (Math.random() < 0.5) {
          const n = rand(6, 10), k = pick([2, 3]);
          return checked(mc(`A password of ${n} random lowercase letters gets ${k} more random lowercase letters. How many times more possibilities does it have now?`, `${num(26 ** k)} times`, [`${26 * k} times`, `${k} times`],
            `Each extra letter multiplies the total by 26. ${k} extra letters multiply it by 26 ** ${k} = ${num(26 ** k)}.`), `print(f"{26 ** ${n + k} // 26 ** ${n}:,} times")`, `${num(26 ** k)} times`);
        }
        const n = rand(6, 10);
        return checked(mc(`A password has ${n} random lowercase letters: 26 choices each. Allow capitals as well and it is 52 choices each, at the same length. How many times more possibilities is that?`, `${num(2 ** n)} times`, ["2 times", `${2 * n} times`],
          `52 is 2 times 26, and that doubling happens at every one of the ${n} positions: 2 ** ${n} = ${num(2 ** n)}.`), `print(f"{52 ** ${n} // 26 ** ${n}:,} times")`, `${num(2 ** n)} times`);
      },
      // From guesses to seconds.
      () => {
        const [pool, len] = pick([[26, 8], [26, 9], [26, 10], [36, 8], [62, 8], [10, 12]]), total = pool ** len;
        return trace(`${pool} ** ${len} is ${num(total)}. Assume an attacker tests a billion (10 ** 9) passwords a second. What does this print?`,
          `total = ${pool} ** ${len}\nper_second = 10 ** 9\nprint(total // per_second)`, Math.floor(total / 1e9), [Math.floor(total / 1e6), Math.floor(total / 1e10)],
          `Dividing by 10 ** 9 with // drops the last 9 digits of ${num(total)} and leaves ${num(Math.floor(total / 1e9))}. That is the number of seconds to try every one: ${howLong(Math.floor(total / 1e9))}.`);
      },
      // Which falls first, which lasts longest?
      () => {
        const a = pick(DRESSED), b = pick(RANDOM8), c = pick(PHRASES), first = Math.random() < 0.5;
        const setup = "An attacker has a stolen password file and a list of leaked passwords. The file holds three made-up passwords: a common one with a capital and digits added, 8 random lowercase letters, and 4 random words from a 7,776-word list.";
        return first
          ? mc(`${setup} Which one falls first?`, a, [b, c], `${a} is a common password with extras, and attackers try those variations before any brute force. The other two have to be searched for.`)
          : mc(`${setup} Which one lasts longest?`, c, [a, b], `The passphrase has 7776 ** 4 possibilities, thousands of times more than the 26 ** 8 of ${b}. ${a} is on the list of first guesses, whatever its mix of characters.`);
      },
      // A checker that only measures length.
      () => {
        const a = pick(DRESSED_LONG), b = pick(SYMBOL8), c = pick(PHRASES);
        return mc("A checker prints Strong for any password of 12 or more characters. Which made-up password does it call Strong even though it would be among an attacker's first guesses?", a, [b, c],
          `${a} is 12 characters long, so the checker passes it, but it is a common password with digits added. The 8-character one is not called Strong, and the passphrase is called Strong and deserves it.`);
      },
      // Which habit stops which attack?
      () => {
        const s = brand(pick(SITES));
        const [q, right, wrongs, why] = pick([
          [`The password file of ${s} leaks. What keeps the attacker out of your other accounts?`, "A different password for every account", ["One long password, used everywhere", "Swapping letters for symbols, like a for @"],
            "A leaked password gets tried, with your email, on other sites. If every account has its own password, one leak stays one leak."],
          [`An attacker has the correct password for your ${s} account. What can still keep them out?`, "Two-step login: they also need the code from your phone", ["The lockout after 5 wrong tries", "The length of the password"],
            "A lockout and a long password only slow down guessing, and nobody is guessing any more. Two-step login asks for something the attacker does not have."],
          ["You need a different long random password for 30 accounts. What makes that workable?", "A password manager: it makes and stores them, and you memorize one", ["One pattern, with the last digit changed for each site", "A sentence you thought of, reused on every site"],
            "A pattern or a reused sentence falls apart after one leak. A manager stores 30 unrelated random passwords behind the one you memorize."]
        ]);
        return mc(q, right, wrongs, why);
      },
      // pool ** length assumes random characters.
      () => {
        const pw = pick(DRESSED);
        return mc(`${pw} is ${pw.length} characters from a pool of 62, so the math says 62 ** ${pw.length} guesses. Why would it fall in seconds anyway?`,
          "The math assumes random characters, and this is a common password with extras", [`62 ** ${pw.length} is a small number for a computer`, "Mixing capitals and digits makes a password weaker"],
          "pool ** length counts every possible string, but attackers do not go through them in order. They start with leaked passwords and the usual variations: a capital first letter, digits on the end.");
      },
      // A lockout guards the login page, not a stolen file.
      () => {
        const k = pick([3, 5, 10]), s = brand(pick(SITES));
        return mc(`${s} stores each password as a hash and locks the login page after ${k} wrong tries. An attacker steals the file of hashes. How many guesses can they now make at one password?`,
          "As many as their own computer can run", [`${k}, then the account locks`, `${k} a day`],
          "The lockout only counts tries at the login page. With the file, the attacker hashes guesses and compares them on their own computer, with nothing to stop them.");
      }
    ],

    // ===== Week 5 =====
    lists: [
      // append, len and the last item.
      () => {
        const l = shuffle(FLAGS).slice(0, 4), x = l.pop();
        return trace("What does this print?", `flags = ${JSON.stringify(l).replace(/,/g, ", ")}\nflags.append("${x}")\nprint(len(flags), flags[-1])`, `4 ${x}`, [`3 ${l[2]}`, `4 ${l[2]}`, `3 ${x}`],
          `append adds "${x}" to the end, so the list now has 4 items and flags[-1], the last one, is the new item.`);
      },
      // The last position is len - 1.
      () => {
        const n = rand(3, 4), codes = shuffle([17, 23, 38, 41, 56, 62, 74, 89]).slice(0, n), ok = Math.random() < 0.5;
        return trace("What happens when this runs?", `codes = [${codes.join(", ")}]\nprint(codes[len(codes)${ok ? " - 1" : ""}])`, ok ? `It prints ${codes[n - 1]}` : "An IndexError", [`It prints ${codes[n - 1]}`, "An IndexError", `It prints ${codes[n - 2]}`],
          ok ? `The list has ${n} items at positions 0 to ${n - 1}. len(codes) - 1 is ${n - 1}, which is the last one.`
            : `The list has ${n} items at positions 0 to ${n - 1}. len(codes) is ${n}, and there is no position ${n}.`,
          ok ? { out: `${codes[n - 1]}` } : { error: "IndexError" });
      },
      // Pull the real site out of a link.
      () => {
        const s = pick(SITES), e = pick(EVIL), link = Math.random() < 0.6 ? fakeLink.sub(s, e) : `https://${pick(["login", "help", "accounts"])}.${s}/${pick(PAGES)}`;
        const host = link.split("/")[2], parts = host.split(".");
        return trace("What does this print?", `link = "${link}"\nhost = link.split("/")[2]\nparts = host.split(".")\nprint(parts[-2] + "." + parts[-1])`, lastTwo(link), [`${parts[0]}.${parts[1]}`, host],
          `The host is ${host}. Split on the dots, its last two parts are ${parts[parts.length - 2]} and ${parts[parts.length - 1]}, and that is the site the link really leads to.`);
      },
      // split("/") leaves an empty piece between the two slashes.
      () => {
        const s = pick(SITES), path = shuffle(PAGES).slice(0, rand(1, 2)), link = `https://${s}/${path.join("/")}`, n = 3 + path.length;
        return trace("What does this print?", `link = "${link}"\npieces = link.split("/")\nprint(len(pieces), pieces[2])`, `${n} ${s}`, [`${n - 1} ${s}`, `${n} ${path[0]}`],
          `The pieces are ${["https:", "an empty string", s, ...path].join(", ")}. The empty one comes from between the two slashes, and it is why the host sits at position 2.`);
      },
      // A list of dictionaries: position, then key.
      () => {
        const senders = shuffle(["coach@schoolmail.org", "win@gamehub-g1fts.biz", "news@gamehub.com", "alerts@mybank.com"]).slice(0, 2), v = pick(["ok", "ok", "index", "key"]), i = rand(0, 1);
        const head = lines("inbox = [", `    {"sender": "${senders[0]}"},`, `    {"sender": "${senders[1]}"},`, "]");
        if (v === "ok") {
          return trace("What happens when this runs?", lines(head, `print(inbox[${i}]["sender"])`), `It prints ${senders[i]}`, [`It prints ${senders[1 - i]}`, "An IndexError"],
            `Read it left to right: inbox[${i}] is the ${i ? "second" : "first"} dictionary, because positions start at 0, and ["sender"] looks up its sender.`, { out: senders[i] });
        }
        return v === "index"
          ? trace("What happens when this runs?", lines(head, 'print(inbox[2]["sender"])'), "An IndexError", ["A KeyError", `It prints ${senders[1]}`],
            "The list has 2 dictionaries, at positions 0 and 1. There is no position 2, and a list answers that with an IndexError.", { error: "IndexError" })
          : trace("What happens when this runs?", lines(head, `print(inbox[${i}]["from"])`), "A KeyError", ["An IndexError", `It prints ${senders[i]}`],
            `inbox[${i}] exists, but that dictionary has no key called "from", only "sender". A missing key is a KeyError.`, { error: "KeyError" });
      },
      // A loop with a counter and a boundary.
      () => {
        const t = rand(1, 3);
        let l, c, strict;
        do {
          l = Array.from({ length: rand(4, 6) }, () => rand(0, 4));
          c = l.filter((n) => n >= t).length; strict = l.filter((n) => n > t).length;
        } while (!l.includes(t) || new Set([c, strict, l.length - c]).size < 3);
        return trace("Each number is how many red flags one message has. What does this print?", `flags = [${l.join(", ")}]\nrisky = 0\nfor n in flags:\n    if n >= ${t}:\n        risky = risky + 1\nprint(risky, "of", len(flags))`, `${c} of ${l.length}`, [`${strict} of ${l.length}`, `${l.length - c} of ${l.length}`],
          `The loop adds 1 for every number that is ${t} or more, and >= includes ${t} itself. That is ${c} of the ${l.length} messages.`);
      },
      // Clean the text before you compare it.
      () => {
        const s = pick(SITES), messy = ` ${brand(s)}.${s.split(".")[1]}`, clean = pick([".strip().lower()", ".strip().lower()", ".lower()", ".strip()"]), ok = clean === ".strip().lower()";
        const other = SITES.find((x) => x !== s);
        return trace("What does this print?", `trusted = ["${s}", "${other}"]\nsite = "${messy}"\nprint(site in trusted, site${clean} in trusted)`, ok ? "False True" : "False False", ["False True", "False False", "True True"],
          ok ? `in needs an exact match, and the typed text has a space in front and capital letters, so the first test fails. .strip() removes the space and .lower() the capitals, and then it matches.`
            : `in needs an exact match, and the typed text has a space in front and capital letters. ${clean} fixes only one of those, so neither test finds it in the list.`);
      },
      // split(" ") and in: counting pressure words.
      () => {
        const text = pick(["verify your account now", "your prize is waiting", "act now or lose access", "practice moved to five", "urgent verify your login now", "new levels on saturday", "claim your prize now"]);
        const words = text.split(" "), keys = ["now", "urgent", "verify", "prize"], hits = words.filter((w) => keys.includes(w)).length;
        return trace("What does this print?", `text = "${text}"\nhits = 0\nfor word in text.split(" "):\n    if word in ["now", "urgent", "verify", "prize"]:\n        hits = hits + 1\nprint(hits)`, hits, [hits + 1, hits ? hits - 1 : words.length, words.length],
          `split(" ") cuts the text into ${words.length} words. ${hits ? `${hits === 1 ? "The only one in the list is" : "The ones in the list are"} ${andList(words.filter((w) => keys.includes(w)))}, so hits ends at ${hits}` : "None of them is in the list, so hits stays at 0"}.`);
      },
      // endswith is not enough.
      () => {
        const s = pick(SITES), e = pick(EVIL), bad = `${pick(["not", "get", "real", "the"])}${s}`;
        return checked(mc(`A link checker calls a host safe when this is True. Which host does it wrongly call safe?${py(`host.endswith("${s}")`)}`, bad, [`${s}.${e}`, `login.${s}`],
          `${bad} ends with ${s}, so it passes, but it is a different site, and comparing the last two parts with == would catch it. login.${s} really is ${brand(s)}, and ${s}.${e} fails the test.`),
          `for host in ["${bad}", "${s}.${e}", "login.${s}"]:\n    parts = host.split(".")\n    print(host.endswith("${s}"), parts[-2] + "." + parts[-1] == "${s}")`, "True False\nFalse False\nTrue True");
      }
    ],
    phishing: [
      // Read the host from the right.
      () => {
        const s = pick(SITES), e = pick(EVIL);
        const [link, tail] = pick([
          [fakeLink.sub(s, e), `${s} at the front is only a subdomain, and the owner of ${e} can put any name there.`],
          [fakeLink.path(s, e), `${s} comes after the single slash, so it is only a page name on someone else's site.`],
          [fakeLink.hyphen(s), "A hyphen does not split a name: it is one made-up site that anyone could have registered."],
          [`https://${e}.${s}/${pick(PAGES)}`, `${e} at the front is only a subdomain that the owner of ${s} chose.`],
          [`https://${s}/${e}/${pick(PAGES)}`, `${e} comes after the single slash, so it is only a page name on ${s}.`]
        ]);
        const right = lastTwo(link);
        return checked(mc(`Whose site does this link really lead to? ${ic(link)}`, right, [right === s ? e : s, "You cannot tell without opening it"],
          `${link.split("/")[2] === right ? `The host, between the // and the next single slash, is ${right}.` : `Read the host from the right: the last two parts of ${link.split("/")[2]} are ${right}.`} ${tail}`), `${PY_SITE}print(site_of("${link}"))`, right);
      },
      // One real link among fakes.
      () => {
        const s = pick(SITES), e = pick(EVIL), real = realLink(s), kinds = shuffle(["sub", "hyphen", "path"]).slice(0, 2);
        const q = mc(`Which link really leads to <strong>${esc(s)}</strong>?`, real, kinds.map((k) => fakeLink[k](s, e)),
          `Read each host, between the // and the next single slash, from the right. Only ${breaks(real, real, 15)} has ${s} as its last two parts${real.split("/")[2] === s ? "" : ", and the part in front is a subdomain that the site's owner chose"}.`);
        return checked(q, `${PY_SITE}for link in ${JSON.stringify(q.options)}:\n    print(site_of(link) == "${s}")`, q.options.map((_, i) => TF(i === q.answer)).join("\n"));
      },
      // Which red flag?
      () => {
        const m = pick(MSGS);
        return mc(`${msg(m)}Which red flag does this message have?`, FLAG_TEXT[m.flag], shuffle(Object.keys(FLAG_TEXT).filter((k) => k !== m.flag)).map((k) => FLAG_TEXT[k]), m.why);
      },
      // What to do next.
      () => {
        const s = pick(SITES), name = brand(s), e = pick(EVIL);
        const [q, right, wrongs, why] = pick([
          [`A message that looks like it is from ${name} says someone logged in from a new device, and gives a link to review it. It might be real. How do you check?`,
            `Open ${name} the way you normally do and look there`, ["Tap the link and see whether the page looks right", "Reply and ask the sender whether it is real"],
            "The app, a bookmark or typing the address yourself all get you to the real site. A fake page can look perfect, and a fake sender will say yes."],
          ['A friend\'s account sends you "is this you in this video?" with a link. No deadline, no threat, good spelling. What do you do?',
            "Ask the friend some other way before you open it", ["Open it. No red flags means it is real", "Open it. It came from a name you know"],
            "No flags does not prove a message is real. A stolen account sends from a name you know, and careful attackers write calm messages."],
          [`You typed your ${name} password into a page and pressed Log in. Then you see the address is ${s}.${e}. What do you do first?`,
            `Change the password on the real ${name} right away, and tell an adult you trust`, ["Wait and see whether anything strange happens", "Delete the message so it cannot happen again"],
            `The owner of ${e} now has that password. Changing it on the real site makes the stolen one worthless, and saying so early is how the damage stays small.`],
          ['Someone messages: "I sent my 6-digit code to your number by mistake. Can you send it to me?" A code really did just arrive. What is going on?',
            "They are logging in as you and need your two-step code", ["A wrong number. Sending it back is harmless", "Nothing risky. The code only works on their phone"],
            "The code arrived because someone typed your details into a login page. Two-step login only protects you if the code never leaves your hands."]
        ]);
        return mc(q, right, wrongs, why);
      },
      // The sender's address is read the same way as a link.
      () => {
        const s = pick(SITES), [name, tld] = s.split("."), e = pick(EVIL), box = pick(["help", "support", "news", "alerts"]);
        const right = Math.random() < 0.5 ? `${box}@${s}` : `${box}@mail.${s}`;
        const fakes = shuffle([`${box}@${name}${name.slice(-1)}.${tld}`, `${box}@${name}-${box}.${tld}`, `${name}.${tld}@${e}`, `${box}@${s}.${e}`]);
        const q = mc(`Which sender address really belongs to <strong>${esc(s)}</strong>?`, right, fakes,
          `The site is whatever follows the @, read from the right, the same as a link. Only ${right} ends in ${s}.`);
        return checked(q, `for sender in ${JSON.stringify(q.options)}:\n    parts = sender.split("@")[1].split(".")\n    print(parts[-2] + "." + parts[-1] == "${s}")`, q.options.map((_, i) => TF(i === q.answer)).join("\n"));
      },
      // Why phishing is worth an attacker's time.
      () => {
        const r = pick([50, 100, 200, 500]), N = pick([2000, 5000, 10000, 20000]);
        return checked(mc(`Suppose 1 in ${r} people who get a phishing message type their password into the fake page. The attacker sends it to ${num(N)} people. About how many passwords come back?`, num(N / r), ["1", num(r), num((N / r) * 10)],
          `${num(N)} / ${r} = ${num(N / r)}. The attacker does not need most people to fall for it, only a few, and sending a message costs almost nothing.`), `print(f"{${N} // ${r}:,}", ${N} % ${r})`, `${num(N / r)} 0`);
      },
      // What on the page can be trusted?
      () => {
        const name = brand(pick(SITES));
        return mc(`You tap a link and the page looks exactly like the ${name} login. What tells you whose page it really is?`, "The host in the address bar, read from the right", [`The ${name} logo and layout`, "The https at the start of the address"],
          "Anyone can copy a logo and a layout, and anyone can get https for a site they own. The host is the one thing on the screen that says where you are.");
      }
    ],

    // ===== Week 6 =====
    debug: [
      // Which error type?
      () => {
        const n = rand(2, 9), [good, typo] = pick([["tries", "trys"], ["count", "cuont"], ["total", "totl"], ["digits", "digit"]]);
        const codes = shuffle([17, 23, 38, 41, 56, 62]).slice(0, 3);
        const [code, type, others, why, more] = pick([
          [`${good} = ${n}\nprint(${typo} + 1)`, "NameError", ["TypeError", "ValueError"], `The variable is ${good}. ${typo} is a typo, and Python has no such name.`, {}],
          [`digits = ${n}\nprint("Digits: " + digits)`, "TypeError", ["ValueError", "NameError"], "+ cannot join text to a number. str(digits) fixes it.", {}],
          [`answer = "${pick(["ten", "3.5", "4 digits", "four"])}"\nprint(int(answer) * 2)`, "ValueError", ["TypeError", "NameError"], "int() was given a string, which is the right type, but its value is not a whole number written in digits.", {}],
          [`codes = [${codes.join(", ")}]\nprint(codes[3])`, "IndexError", ["KeyError", "ValueError"], "Three items sit at positions 0, 1 and 2. There is no position 3.", {}],
          ['msg = {"sender": "coach@schoolmail.org"}\nprint(msg["from"])', "KeyError", ["IndexError", "NameError"], 'The dictionary has one key, "sender". Asking for a key that is not there is a KeyError.', {}],
          [lines("def double(n):", "    print(n * 2)", "", `print(double(${n}) + 1)`), "TypeError", ["NameError", "ValueError"], `double prints ${2 * n} but has no return, so the call hands back None. None + 1 mixes types, and that is a TypeError.`, { out: `${2 * n}` }]
        ]);
        return trace("This program stops with an error. Which type?", code, type, others, why, Object.assign({ error: type }, more));
      },
      // Read the error, then follow the call.
      () => {
        const d = rand(3, 6), bug = pick([2, 4, 5]);
        const src = ["def pin_count(digits):", bug === 2 ? "    return 10 ** digit" : "    return 10 ** digits", "", bug === 4 ? `total = pin_cout(${d})` : `total = pin_count(${d})`, bug === 5 ? 'print("PINs: " + total)' : 'print("PINs: " + str(total))'];
        const said = bug === 2 ? "NameError on line 4: name 'digit' is not defined" : bug === 4 ? "NameError on line 4: name 'pin_cout' is not defined" : "TypeError on line 5";
        const why = bug === 2 ? "Line 4 only calls pin_count, so the mistake is inside the function. Line 2 says digit, but the parameter is called digits."
          : bug === 4 ? "The error names pin_cout, and that is on line 4 itself. The function is called pin_count."
            : "Line 5 joins text to total, and total is a number. It needs str(total).";
        const q = Object.assign(mc(`The editor says: ${esc(said)}. Which line has the mistake?${py(src.map((l, i) => `${i + 1}  ${l}`).join("\n"))}`, `Line ${bug}`, ["Line 2", "Line 4", "Line 5"], why),
          { proof: { code: src.join("\n"), out: "", inputs: [], error: bug === 5 ? "TypeError" : "NameError", line: bug === 5 ? 5 : 4, numbered: true } });
        return q;
      },
      // Check before you convert.
      () => {
        const [typed, right, wrongs, why] = pick([
          ["12", "24", ["1212", "Digits only"], '"12" is all digits, so the check passes. int() makes it the number 12, and 12 * 2 is 24.'],
          ["7", "14", ["77", "Digits only"], '"7" is all digits, so the check passes. int() makes it the number 7, and 7 * 2 is 14.'],
          ["ten", "Digits only", ["tenten", "It stops with a ValueError"], "The letters fail .isdigit(), so int() is never reached and nothing crashes. That is what the check is for."],
          ["-5", "Digits only", ["-10", "It stops with a ValueError"], "The minus sign is not a digit, so .isdigit() is False and the else branch runs."],
          ["3.5", "Digits only", ["7.0", "It stops with a ValueError"], "The dot is not a digit, so .isdigit() is False. int() never sees the text, so there is no error."],
          ["", "Digits only", ["0", "It stops with a ValueError"], ".isdigit() needs at least one character, so an empty answer is False and the else branch runs."]
        ]);
        return trace(`The user types ${listed([typed])}. What does this print after the prompt?`, `answer = input("Digits: ")\nif answer.isdigit():\n    print(int(answer) * 2)\nelse:\n    print("Digits only")`, right, wrongs, why, { inputs: [typed] });
      },
      // if checks once, while keeps checking.
      () => {
        const kw = pick(["if", "while"]), bad = shuffle(["ten", "four", "3.5", "x9", "abc"]), g = rand(2, 8), twoBad = Math.random() < 0.6;
        let g2 = rand(2, 8);
        while (g2 === g) g2 = rand(2, 8);
        const typed = twoBad ? [bad[0], bad[1], String(g)] : [bad[0], String(g), String(g2)];
        const code = `answer = input("Digits: ")\n${kw} not answer.isdigit():\n    answer = input("Digits: ")\nprint(int(answer) + 1)`;
        const lead = `Each time it asks, the user types the next one of these: ${listed(typed)}. How does it end?`;
        if (!twoBad) {
          return trace(lead, code, `It prints ${g + 1}`, [`It prints ${g2 + 1}`, "It stops with a ValueError"],
            `${bad[0]} fails the check, so it asks again and gets ${g}. That passes, so ${g2} is never asked for, and ${g} + 1 is ${g + 1}.`, { inputs: typed, out: `${g + 1}` });
        }
        return kw === "if"
          ? trace(lead, code, "It stops with a ValueError", [`It prints ${g + 1}`, `It prints ${g}1`],
            `An if runs once. ${bad[0]} fails the check, so it asks one more time, and then ${bad[1]} goes straight into int() without being checked.`, { inputs: typed, error: "ValueError" })
          : trace(lead, code, `It prints ${g + 1}`, ["It stops with a ValueError", `It prints ${g}1`],
            `A while tests again after every answer. ${bad[0]} and ${bad[1]} both fail, so it keeps asking until it gets ${g}, and ${g} + 1 is ${g + 1}.`, { inputs: typed, out: `${g + 1}` });
      },
      // Pick the test that exposes a missing % 26.
      () => {
        const pool = ["CAB", "DIG", "FOG", "HEN", "JAM", "LOG", "MAP", "NET", "PEG", "RIM", "TOP", "SUN", "WAX", "VAN", "YAK", "ZIP", "TOY", "WEB"], top = (w) => Math.max(...w.split("").map(spot));
        const a = pick(pool.filter((w) => top(w) >= 19)), ka = rand(Math.max(2, 26 - top(a)), 9);
        const b = pick(pool.filter((w) => w !== a && top(w) >= 16 && top(w) <= 23)), kb = 25 - top(b);
        const c = pick(pool.filter((w) => top(w) <= 15)), kc = rand(1, 5);
        const test = (w, k) => `caesar("${w}", ${k}) == "${shift(w, k)}"`, tests = [test(a, ka), test(b, kb), test(c, kc)];
        const buggy = lines("def caesar(text, key):", '    result = ""', "    for ch in text:", '        result = result + chr(ord(ch) + key)', "    return result", "");
        return Object.assign(mc("A caesar(text, key) function is missing its % 26, so a letter that goes past Z comes out wrong. All three tests below are correct. Which one prints False and exposes the bug?", tests[0], tests.slice(1),
          `The bug only shows when a letter is pushed past Z, which happens in ${a} with key ${ka}. In ${b} with key ${kb} the furthest letter lands exactly on Z, and ${c} with key ${kc} stays well inside the alphabet.`),
          { proof: { code: buggy + tests.map((t) => `print(${t})`).join("\n"), out: "False\nTrue\nTrue", inputs: [] } });
      },
      // Pick the test that exposes an early return.
      () => {
        const w = pick(["maple", "otter", "river", "lamp"]), d = rand(2, 9);
        const fn = lines("def has_digit(text):", "    for ch in text:", "        if ch.isdigit():", "            return True", "        else:", "            return False");
        const tests = [`has_digit("${w}${d}") == True`, `has_digit("${d}${w}") == True`, `has_digit("${w}") == False`];
        return Object.assign(mc(`This function has a bug. All three tests below are correct. Which one prints False and exposes it?${py(fn)}`, tests[0], tests.slice(1),
          `Both branches return, so the function decides on the first character alone. ${d}${w} and ${w} come out right by luck, and only ${w}${d}, with the digit at the end, shows the bug.`),
          { proof: { code: fn + "\n\n" + tests.map((t) => `print(${t})`).join("\n"), out: "False\nTrue\nTrue", inputs: [] } });
      },
      // A wrong answer that looks fine on the easy test.
      () => {
        const d = rand(3, 5), [expr, right] = pick([["10 ** digits", "True, then True"], ["10 * digits", "True, then False"], ["digits ** 10", "False, then False"]]);
        return trace("What does this print?", lines("def pin_count(digits):", `    return ${expr}`, "", "print(pin_count(1) == 10)", `print(pin_count(${d}) == ${10 ** d})`), right, ["True, then True", "True, then False", "False, then False"],
          expr === "10 ** digits" ? `10 ** 1 is 10 and 10 ** ${d} is ${num(10 ** d)}, so both tests pass.`
            : expr === "10 * digits" ? `10 * 1 is 10, so the first test passes by luck, but 10 * ${d} is ${10 * d}, not ${num(10 ** d)}. One easy test is not enough to trust a function.`
              : `1 ** 10 is 1, not 10, and ${d} ** 10 is ${num(d ** 10)}, not ${num(10 ** d)}. The two numbers are the wrong way round.`,
          { out: right.replace(", then ", "\n") });
      },
      // A menu loop, with and without .lower().
      () => {
        const low = Math.random() < 0.5, typed = shuffle(["1", "2", "3"]).slice(0, rand(1, 2)).concat("Q"), gap = rand(0, 1);
        if (gap) typed.push(pick(["1", "2"]));
        typed.push("q");
        const pQ = typed.indexOf("Q") + 1, pq = typed.length, right = low ? pQ : pq;
        return trace(`Each time it asks, the user types the next one of these: ${listed(typed)}. What does it print at the end?`,
          `choice = ""\ncount = 0\nwhile choice != "q":\n    choice = input("Pick one: ")${low ? ".lower()" : ""}\n    count = count + 1\nprint(count)`, right, [low ? pq : pQ, right - 1, right + 1],
          low ? `.lower() turns the capital Q into q, so the loop ends on answer ${pQ}. The pass that reads the q still adds 1 to count.`
            : `"Q" is not equal to "q", so the capital Q does not end the loop. It carries on until the lowercase q, which is answer ${pq}.`,
          { inputs: typed });
      },
      // An off-by-one in range.
      () => {
        const d = rand(2, 4), n = 10 ** d;
        return checked(mc(`A brute-force loop is meant to try every PIN from 0 to ${num(n - 1)}, once each. Which first line does that?`, `for pin in range(0, ${n}):`, [`for pin in range(1, ${n}):`, `for pin in range(0, ${n - 1}):`],
          `range stops just before its second number, so range(0, ${n}) gives 0 to ${n - 1}. range(1, ${n}) skips PIN 0, and range(0, ${n - 1}) stops one short and misses ${n - 1}.`),
          `for pins in [list(range(0, ${n})), list(range(1, ${n})), list(range(0, ${n - 1}))]:\n    print(pins[0], pins[-1], len(pins))`, `0 ${n - 1} ${n}\n1 ${n - 1} ${n - 1}\n0 ${n - 2} ${n - 1}`);
      }
    ]
  };

  const drillable = Object.keys(S.skills).filter((k) => !S.skills[k].noDrill);
  const make = (skill) => Object.assign(pick(GEN[skill])(), { skill });

  // Mix: this week's skills about 2/3 of the time, earlier weeks for review the rest.
  function plan(week) {
    const now = week.skills.filter((k) => GEN[k]);
    const earlier = drillable.filter((k) => S.skills[k].week < week.n);
    const pool = week.n === 6 ? drillable : now;
    return () => (earlier.length && Math.random() < (week.n === 6 ? 0.6 : 0.34) ? pick(earlier) : pick(pool));
  }

  /* Layout: shadcn's forms/notifications-form.tsx (a RadioGroup and one Button) inside a Card
     (cards examples): the question as the card's content, the answers as Basecoat's choice-card radios
     (label > .field > text + radio), Check my answer, then a Badge on the right row (and on a wrong pick),
     an Alert with why and Next question.
     Over the card: Basecoat's field + Progress with its value at the end ("Right answers", "3 of 8":
     the "Upload progress" example on basecoatui.com/components/progress).
     Keys 1, 2 and 3 pick an answer and check it at once. */
  function run(root, week, onAnswer, onDone) {
    const nextSkill = plan(week);
    const retry = []; // skills to bring back after a miss: [{skill, due}]
    let right = 0, tries = 0, streak = 0, best = 0, cur = null, answered = false;
    const lu = UI.lucide;
    // Drilling again after the drill is done: the week's Next button is already the filled one, so the drill's
    // own buttons are outline (one filled button on a screen).
    const quiet = () => (document.querySelector("[data-next]:not([data-variant])") ? ' data-variant="outline"' : "");

    root.innerHTML = `
      <div class="drl max-w-2xl space-y-4">
        <div class="field w-full gap-2">
          <div class="flex items-center gap-3 text-sm font-medium leading-none">
            <span id="drl-bar-label">Right answers</span>
            <output class="ms-auto tabular-nums" aria-live="polite"><span id="dr">0</span> of ${GOAL}</output>
          </div>
          <div class="drl-bar progress" role="progressbar" aria-labelledby="drl-bar-label" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div>
        </div>
        <div class="card drl-card" id="dc"></div>
      </div>`;
    const card = root.querySelector("#dc");
    const fill = root.querySelector(".drl-bar > span");
    fill.style.width = "0%";

    function next() {
      tries++;
      const due = retry.findIndex((r) => r.due <= tries);
      const skill = due >= 0 ? retry.splice(due, 1)[0].skill : nextSkill();
      cur = make(skill);
      answered = false;
      const kind = due >= 0 ? "You missed this kind before, so here it is again." : S.skills[skill].week < week.n && week.n !== 6 ? "A review from an earlier week." : "";
      card.innerHTML = `
        <header>
          <h2>Question ${tries}</h2>
          <p>Skill: ${esc(S.skills[skill].name)}.${kind ? " " + kind : ""}</p>
        </header>
        <section class="grid gap-6">
          <div class="drl-q min-w-0 text-lg font-semibold leading-7 [overflow-wrap:anywhere]" id="dq-${tries}">${cur.q}</div>
          <div role="radiogroup" aria-labelledby="dq-${tries}" class="drl-opts grid gap-3">${cur.options.map((o, i) => `
            <label for="drl-${tries}-${i}" class="drl-opt" data-i="${i}">
              <span class="field" data-orientation="horizontal">
                <kbd class="kbd" aria-hidden="true">${i + 1}</kbd>
                <span class="flex-1 text-base font-medium [overflow-wrap:anywhere]" id="drl-${tries}-${i}-t">${breaks(esc(o), o, 15)}</span>
                <span class="drl-tag hidden shrink-0" data-tag></span>
                <input type="radio" class="input" id="drl-${tries}-${i}" name="drl-${tries}" value="${i}" aria-labelledby="drl-${tries}-${i}-t">
              </span>
            </label>`).join("")}</div>
        </section>
        <footer class="drl-fb flex flex-col items-stretch gap-4 sm:items-start">
          <button type="button" class="btn" id="dcheck"${quiet()} disabled>Check my answer</button>
        </footer>`;
      const check = card.querySelector("#dcheck");
      card.querySelectorAll('input[type="radio"]').forEach((r) => r.addEventListener("change", () => { check.disabled = false; }));
      check.addEventListener("click", () => {
        const picked = card.querySelector('input[type="radio"]:checked');
        if (picked) answer(+picked.value);
      });
      setTimeout(() => { const r = card.querySelector('input[type="radio"]'); if (r) r.focus(); }, 0);
    }

    function answer(i) {
      if (answered) return;
      answered = true;
      const ok = i === cur.answer;
      const radios = card.querySelectorAll('input[type="radio"]');
      radios.forEach((r) => { r.checked = +r.value === i; r.disabled = true; });
      card.querySelector(".drl-opts").classList.add("is-answered");
      // The rows keep Basecoat's own choice-card look (the student's pick is the checked one). What happened is said
      // with a Basecoat Badge in each row's tag slot: "Right answer" on the right row, "Your answer" on a wrong pick.
      card.querySelectorAll(".drl-opt").forEach((b, j) => {
        const tag = b.querySelector("[data-tag]");
        b.classList.add("pointer-events-none", "opacity-100");
        if (j === cur.answer) { b.classList.add("right"); tag.className = "drl-tag shrink-0"; tag.innerHTML = `<span class="badge">${lu("check")}Right answer</span>`; }
        else if (j === i) { b.classList.add("wrong"); tag.className = "drl-tag shrink-0"; tag.innerHTML = '<span class="badge" data-variant="outline">Your answer</span>'; }
      });
      onAnswer(cur.skill, ok);
      if (ok) { right++; streak++; best = Math.max(best, streak); }
      else { streak = 0; retry.push({ skill: cur.skill, due: tries + 2 }); }
      const pct = Math.round((Math.min(right, GOAL) / GOAL) * 100);
      root.querySelector(".drl-bar").setAttribute("aria-valuenow", pct);
      fill.style.width = pct + "%";
      root.querySelector("#dr").textContent = right;
      const fb = card.querySelector(".drl-fb");
      const done = right >= GOAL;
      fb.innerHTML = `<div class="alert" role="status">${lu(ok ? "circle-check" : "lightbulb", ok ? "text-success" : "")}
          <h2 class="drl-fb-title">${ok ? "Correct." : "Not quite."}</h2>
          <section><p class="[overflow-wrap:anywhere]">${cur.why}${ok ? "" : " This kind of question will come back so you can try again."}</p></section></div>
        <button type="button" class="btn" id="dn"${quiet()}>${done ? "Finish" : "Next question"}${lu("arrow-right")}</button>`;
      const nb = fb.querySelector("#dn");
      nb.focus();
      nb.addEventListener("click", () => {
        if (!done) return next();
        card.innerHTML = `<header><h2 class="drl-done outline-none" tabindex="-1">Drill done.</h2><p>${GOAL} right in ${tries} tries.</p></header>
          <section class="drl-done grid gap-1 text-base">
            <p>Most in a row: ${best}.</p>
            <p>${tries <= GOAL + 1 ? "Close to a perfect run." : "The ones you missed came back, and you got them."}</p>
          </section>
          <footer><button type="button" class="btn" data-variant="outline" id="again">${lu("rotate-ccw")}Drill again</button></footer>`;
        card.querySelector("#again").addEventListener("click", () => run(root, week, onAnswer, onDone));
        card.querySelector("h2").focus();
        onDone({ tries, best });
      });
    }
    // Keys 1, 2, 3 answer while the drill is on screen, unless the student is typing somewhere else
    // (a field, Sparky's panel). Listening on the document also catches a key pressed while the page
    // still has focus on the body, between one question and the next.
    const onKey = (e) => {
      if (!root.isConnected || !card.isConnected) { document.removeEventListener("keydown", onKey); return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (answered || !/^[1-3]$/.test(e.key) || e.target.closest("input:not([type=radio]), textarea, select, [contenteditable], .sparky, dialog")) return;
      const b = card.querySelector(`.drl-opt[data-i="${+e.key - 1}"]`);
      if (b) { e.preventDefault(); answer(+e.key - 1); }
    };
    document.addEventListener("keydown", onKey);
    next();
  }

  return { run, GOAL, make, GEN };
})();
