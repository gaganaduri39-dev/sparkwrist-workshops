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
  // Helpers and word lists for the question makers (GEN) below.
  //
  // What makes a question worth asking: it shows a program, a table, a log or a message, and the only way to the answer
  // is working it out. Every wrong option is what you get from one real mistake, and "why" says which mistake that is.
  // A skill only uses what its own week and the weeks before it have taught. Short sentences, "you", contractions,
  // no praise. drills-test.js draws every maker hundreds of times and runs every proof in the page's own Python.
  // ---------------------------------------------------------------------------------------------------------
  const ic = (s) => `<span class="${CODE}">${breaks(esc(s), String(s), 15)}</span>`; // inline code inside a question or a "why"
  const num = (n) => Number(n).toLocaleString("en-US"); // 10000 -> "10,000"
  const rand = (lo, hi) => lo + rnd(hi - lo + 1); // a whole number from lo to hi, both ends included
  const other = (v, draw) => { let w = draw(); while ([].concat(v).includes(w)) w = draw(); return w; }; // draw again until it's a different one
  // Two wrong numbers out of the mistakes you can make. The right one ends up lowest, in the middle or highest about
  // equally often, so nobody gets there by always taking the middle one.
  const near = (right, ...made) => {
    const ok = [...new Set(made)].filter((v) => Number.isInteger(v) && v >= 0 && v !== right), lo = shuffle(ok.filter((v) => v < right)), hi = shuffle(ok.filter((v) => v > right));
    return pick([[lo[0], hi[0]], [lo[0], lo[1]], [hi[0], hi[1]]].filter((w) => w.every((v) => v !== undefined)));
  };
  const TF = (b) => (b ? "True" : "False"); // how Python prints True and False
  const cap = (w) => w[0].toUpperCase() + w.slice(1);
  const shift = (w, k) => shiftWord(w, ((k % 26) + 26) % 26); // Caesar shift by any key, negative too
  const spot = (c) => c.charCodeAt(0) - 65; // A is 0, Z is 25
  const letter = (n) => String.fromCharCode(65 + n);
  const lines = (...out) => out.filter((l) => l !== null).join("\n");
  const numbered = (code) => code.split("\n").map((l, i) => String(i + 1).padEnd(4) + l).join("\n"); // for "which line?"
  const andList = (a) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);
  const span = (sec) => (sec < 1 ? "less than a second" : sec < 120 ? `${Math.round(sec)} seconds` : sec < 7200 ? `about ${Math.round(sec / 60)} minutes` : sec < 172800 ? `about ${Math.round(sec / 3600)} hours` : sec < 63072000 ? `about ${num(Math.round(sec / 86400))} days` : `about ${num(Math.round(sec / 31536000))} years`);
  const pow = (a, b) => `${a}&nbsp;**&nbsp;${b}`; // a ** b that stays on one line on a phone
  const pin4 = () => { let p = ""; while (!p || /69|420|666|911|1488/.test(p)) p = String(rand(1000, 9999)); return p; }; // not the ones a class laughs at
  const plain = (...t) => !t.some((w) => /^.[AEIOUY]|(.)\1|WTF|FTW|STD|LSD|KMS|FCK|THC|DMT/.test(w)); // three random letters that don't spell anything
  const listed = (a) => a.map((v) => (v === "" ? "nothing (only Enter)" : ic(v))).join(", then ");
  const quoted = (a) => `[${a.map((v) => (typeof v === "string" ? `"${v}"` : v)).join(", ")}]`; // a list the way you type it in Python
  const shown = (a) => `[${a.map((v) => (typeof v === "string" ? `'${v}'` : v)).join(", ")}]`; // and the way Python prints it
  // A question whose right answer is what a Python program really does. The program rides along as `proof`, so
  // drills-test.js can run it in the site's own Python and compare. The app never reads it.
  // more: { inputs: what gets typed, out: the exact output when the answer words it differently, error: the error type it
  // stops with, line: the line that error is on, forever: true if it never ends, pre / post: lines to run before / after
  // the code that is shown, code: what to run instead of what is shown, not: programs that may NOT print the same,
  // also: [{ code, out, inputs }] more programs with what they have to print }.
  const trace = (lead, code, right, wrongs, why, more = {}) => Object.assign(mc(`${lead}${py(code)}`, right, wrongs, why), {
    proof: Object.assign({ code: (more.pre || "") + code + (more.post || ""), out: more.error || more.forever ? "" : String(right), inputs: [] }, more)
  });
  // The same for a question that shows no program: the proof is Python that works the answer out another way.
  const checked = (question, code, out, more = {}) => Object.assign(question, { proof: Object.assign({ code, out: String(out), inputs: [] }, more) });
  // A program with a gap (____) to fill. The proof fills in all three: only the right one may print `want`.
  const gap = (lead, code, right, wrongs, want, why) => {
    const q = mc(`${lead}${py(code)}`, right, wrongs, why), fill = (o) => code.replace("____", () => o);
    return checked(q, fill(right), want, { not: q.options.filter((_, i) => i !== q.answer).map(fill) });
  };
  // "Which line prints this?" right and wrongs are [line, what it does]. The "why" is about the lines that were shown.
  const whichLine = (want, setup, right, wrongs) => {
    const r = pick(right), two = shuffle(wrongs).slice(0, 2);
    const q = mc(`Which line prints ${ic(want)}?${py(setup)}`, r[0], two.map((w) => w[0]), `${r[1]} ${two.map(([l, does]) => `${ic(l)} ${does}.`).join(" ")}`);
    return checked(q, `def show(*things):\n    return " ".join([str(t) for t in things])\n${setup}\n${q.options.map((l) => `try:\n    print(show${l.slice(5)} == ${JSON.stringify(want)})\nexcept Exception:\n    print(False)`).join("\n")}`, q.options.map((_, i) => TF(i === q.answer)).join("\n"));
  };
  // A small table, the same one the code lab uses. rows: lists of plain text. On a phone a long address goes on underneath
  // (the end of it is what the question is about), and never in the middle of a name.
  const table = (head, rows) => `<div class="table-container my-3 rounded-md border text-base font-normal" tabindex="0" role="region" aria-label="${esc(head.join(", "))}"><table class="table"><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td class="align-top font-mono text-sm whitespace-pre-wrap [font-variant-ligatures:none] [overflow-wrap:break-word]">${breaks(esc(c), String(c), 14)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const PY_CAESAR = 'def caesar(text, key):\n    out = ""\n    for ch in text:\n        if ch.isalpha():\n            out = out + chr((ord(ch) - ord("A") + key) % 26 + ord("A"))\n        else:\n            out = out + ch\n    return out\n';
  const PY_SITE = 'def site_of(link):\n    parts = link.split("/")[2].split(".")\n    return parts[-2] + "." + parts[-1]\n';
  const PY_HASH = 'def toy_hash(text):\n    h = 5381\n    for ch in text:\n        h = (h * 33 + ord(ch)) % 4294967291\n    h = h * 1103515245 % 4294967291\n    return f"{h:08x}"\n';
  // The same toy hash as in the code lab (weeks 4 to 6). Real ones are slow on purpose, this one only looks like one.
  const toyHash = (text) => { let h = 5381n; for (const c of text) h = (h * 33n + BigInt(c.charCodeAt(0))) % 4294967291n; return ((h * 1103515245n) % 4294967291n).toString(16).padStart(8, "0"); };

  const STOPS = "It stops with a TypeError";
  const LOWER = ["falcon", "otter", "comet", "raven", "pixel", "cobalt", "maple", "ember"]; // made-up codenames
  const CREW = ["Marta", "Dez", "Priya", "Lou", "Tomas", "Hana", "Cole"]; // the people of Pinwheel Arcade, from the cases
  const DISTINCT = ["CIPHER", "VAULT", "LOGIN", "PROXY", "NIGHT", "BLAZE", "SHIELD", "QUARTZ"]; // no repeated letters
  const WRAPPERS = ["ZAP", "WAX", "YES", "TOY", "SKY", "WEB", "BOX", "FIX", "KEY", "ZIP", "VOW", "TWO"]; // a late letter in each
  const FLAGS = ["deadline", "threat", "prize", "odd sender", "login code", "strange link"];
  const COMMON = ["qwerty", "dragon", "iloveyou", "sunshine", "monkey"]; // on every list of common passwords
  const DRESSED = ["Password123", "Qwerty12345", "Dragon2024!", "Iloveyou123", "Sunshine99!"]; // a common password with extras
  const DRESSED_LONG = ["Password1234567", "Qwerty123456789", "Dragon123456789", "Iloveyou1234567", "Sunshine1234567"]; // the same, 15 characters
  const RANDOM8 = ["qhzrmwkv", "xvbnqjtr", "wkzpfhgd", "jqxvmzlb"];
  const SYMBOL10 = ["t#9Kq!2xLm", "v7$Lm@4zQr", "R2!xq#8wTz"];
  const PHRASES = ["maple-otter-lamp-river", "cobalt-wagon-fern-pixel", "anvil-tulip-orbit-clam", "raven-noodle-brick-sky"];

  // Made-up sites and the ways a link can point at them, honestly or not.
  const SITES = B.links.map((l) => l[0]); // gamehub.example, mybank.example, schoolmail.example
  const MINE = ["gamehub.example", "schoolmail.example"]; // the ones a student has an account on
  const EVIL = ["login-check.example", "secure-verify.example", "reset-now.example", "clip-share.example", "claim-coins.example"];
  const PAGES = ["login", "account", "reset", "signin"];
  const brand = (site) => ({ gamehub: "GameHub", mybank: "MyBank", schoolmail: "SchoolMail" }[site.split(".")[0]] || cap(site.split(".")[0]));
  const lastTwo = (link) => link.split("/")[2].split(".").slice(-2).join("."); // the site a link really leads to
  const fakeLink = {
    sub: (s, e) => `https://${s}.${e}/${pick(PAGES)}`, // the real name in front of somebody else's site
    hyphen: (s) => `https://${s.split(".")[0]}-login.${s.split(".")[1]}/${pick(PAGES)}`, // another site with a similar name
    path: (s, e) => `https://${e}/${s}/${pick(PAGES)}` // the real name as the name of a page
  };
  const realLink = (s) => `https://${pick(["", "", "help.", "my.", "accounts."])}${s}/${pick([pick(PAGES), "help/new-phone/signin", "settings/password/reset", "account/new-device/signin"])}`;

  // The messages are in the word banks (drillBank.messages). Each has one flag (what gives it away) or one wants (what it's after).
  const FLAG_TEXT = { rush: "It rushes you or scares you", asks: "It asks for a password or a code", sender: "The sender's address is wrong", link: "The link goes somewhere else" };
  const WANTS_TEXT = { password: "Your password", code: "Your login code", money: "Money", facts: "Facts about you", open: "You to open a file", nothing: "Nothing, it's only news" };

  const GEN = {
    // ===== Week 1: print, variables, text and numbers, input, math, f-strings =====
    printinput: [
      // Quotes, plus and commas: four lines that look alike.
      () => {
        const x = rand(2, 8), y = rand(2, 8);
        const forms = [
          [`print("${x} + ${y}")`, `${x} + ${y}`, "It's all inside one pair of quotes, so it's text. Python prints it the way it is and does no math."],
          [`print(${x} + ${y})`, `${x + y}`, "There are no quotes, so these are numbers and + adds them up."],
          [`print("${x}" + "${y}")`, `${x}${y}`, `The quotes make both of them text, and + puts text together. To get ${x + y}, take the quotes off.`],
          [`print("${x}", "${y}")`, `${x} ${y}`, "The comma prints two separate things with a space between them. Nothing gets added and nothing gets joined."]
        ];
        const f = pick(forms);
        return trace("What does this print?", f[0], f[1], shuffle(forms.map((g) => g[1])), f[2]);
      },
      // Which of these lines prints exactly that?
      () => {
        const w = pick(LOWER), n = rand(2, 9), d = rand(4, 6);
        return pick([
          () => whichLine(`${w}-${n}`, `w = "${w}"\nn = ${n}`,
            [['print(f"{w}-{n}")', "The f fills in both of them."], ['print(w + "-" + str(n))', "str() turns the number into text, so + can put it on the end."]],
            [['print(w, "-", n)', "puts a space on each side of the dash"], ['print(w + " - " + str(n))', "puts a space on each side of the dash"], ['print("{w}-{n}")', "has no f, so you'd see the curly brackets"], ['print(w + "-" + n)', "stops, because + can't join text and a number"]]),
          () => whichLine(`Lives: ${n}`, `lives = ${n}`,
            [['print("Lives:", lives)', "The comma puts the space in for you."], ['print(f"Lives: {lives}")', "The f fills in the number."], ['print("Lives: " + str(lives))', "str() turns the number into text, so + can put it on the end."]],
            [['print("Lives: lives")', "prints the word lives, because it's inside the quotes"], ['print("Lives: " + "lives")', "prints the word lives, because of the quotes around it"], ['print("Lives:" + str(lives))', "leaves no space after the colon"], ['print("Lives: " + lives)', "stops, because + can't join text and a number"]]),
          () => whichLine(`PINs: ${num(10 ** d)}`, `digits = ${d}`,
            [['print(f"PINs: {10 ** digits:,}")', "The :, puts the comma in."]],
            [['print("PINs:", 10 ** digits)', `prints ${10 ** d}, with no comma`], ['print(f"PINs: {10 * digits:,}")', `is 10 times ${d}, so ${10 * d}`], ['print("PINs: {10 ** digits:,}")', "has no f, so you'd see the curly brackets"], ['print(f"PINs: {10 ** digits}:,")', `has the :, outside the curly brackets, so you get ${10 ** d}:,`]])
        ])();
      },
      // input() gives you text. Where the int() goes decides what + and * do.
      () => {
        const a = rand(2, 9), b = other(a, () => rand(2, 9)), one = 'n = input("Number: ")\n', two = 'a = input("First: ")\nb = input("Second: ")\n';
        const [code, typed, right, wrongs, why] = pick([
          [`${one}print(n * 3)`, [a], `${a}${a}${a}`, [3 * a, STOPS], "input() always gives you text, even if you type a number. Text times 3 is the same text three times."],
          [`${one}print(int(n) * 3)`, [a], 3 * a, [`${a}${a}${a}`, STOPS], `int() turns the text "${a}" into the number ${a} first, so this is real math.`],
          [`${two}print(a + b)`, [a, b], `${a}${b}`, [a + b, STOPS], "input() gives you text both times, and + puts text together. To add them, put int() around each one."],
          [`${two}print(int(a) + int(b))`, [a, b], a + b, [`${a}${b}`, STOPS], `Both of them become numbers before the +, so it's ${a} + ${b}.`],
          [`${two}print(int(a + b))`, [a, b], `${a}${b}`, [a + b, STOPS], `Python does the inside of the brackets first, and that's the text "${a}${b}". By the time int() gets it, there's nothing left to add.`]
        ]);
        return trace(`You type ${listed(typed)}. What does the last line print?`, code, right, wrongs, why, { inputs: typed.map(String) });
      },
      // Which error?
      () => {
        const w = pick(LOWER), d = rand(3, 8);
        const [code, type, others, why] = pick([
          [`codename = "${w}"\nprint(Codename)`, "NameError", ["SyntaxError", "TypeError"], "Line 1 makes codename with a small c. Line 2 asks for Codename, and there's no such name. Capital letters count."],
          [`print(${w})`, "NameError", ["SyntaxError", "ValueError"], `There are no quotes, so Python takes ${w} for a variable and can't find one. Text needs quotes.`],
          [`digits = ${d}\nprint("Digits: " + digits)`, "TypeError", ["NameError", "ValueError"], "+ adds two numbers or joins two pieces of text. It can't mix them. Put str() around digits."],
          [`digits = int("${pick(["four", "six", "ten"])}")\nprint(digits)`, "ValueError", ["TypeError", "NameError"], "Giving int() some text is fine, that's what it's for. But it only knows digits, and this is a word."],
          [`print("Vault ${d} open"`, "SyntaxError", ["NameError", "TypeError"], "The bracket at the end is missing, so Python can't read the line at all."]
        ]);
        return trace("This program stops. Which error do you get?", code, type, others, why, { error: type });
      },
      // How far does it get before the error?
      () => {
        const n = rand(2, 5), v = pick(["type", "name", "syntax"]);
        const code = lines('print("Start")', `tries = ${n}`, v === "type" ? 'print("Tries left: " + tries)' : 'print("Tries left:", tries)', { type: 'print("Done")', name: "print(done)", syntax: 'print("Done"' }[v]);
        const all = { type: "Start", name: `Start, then Tries left: ${n}`, syntax: "Nothing at all" };
        return trace("This program stops with an error. What does it print before that?", code, all[v], Object.values(all), {
          type: "Line 3 breaks, because + can't join text and a number. Line 1 had already run by then, and line 4 never gets its turn.",
          name: "Line 4 has no quotes, so Python looks for a variable called done and can't find one. Lines 1 and 3 had already printed by then.",
          syntax: "Line 4 is missing its last bracket. Python reads the whole program before it runs any of it, so not even line 1 gets printed."
        }[v], { error: { type: "TypeError", name: "NameError", syntax: "SyntaxError" }[v], out: { type: "Start", name: `Start\nTries left: ${n}`, syntax: "" }[v] });
      },
      // The line Python names isn't always the line with the mistake.
      () => {
        const w = pick(LOWER), d = rand(2, 8), v = pick(["bracket", "bracket", "quote", "int"]);
        const [src, bad, said, why] = {
          bracket: [[`name = "${w}"`, 'print("Agent", name', `digits = ${d}`, 'print("PINs:", 10 ** digits)'], 2, 3, "Line 2 opens a bracket and never closes it. Python keeps reading, and only gets stuck on line 3. When the line it names looks fine, check the one above."],
          quote: [[`name = "${w}"`, 'print("Agent", name)', `digits = ${d}`, 'print("PINs:, 10 ** digits)'], 4, 4, "The quote after PINs: is missing. Quotes have to close on their own line, so this time Python names the right one."],
          int: [['digits = int(input("Digits: ")', "total = 10 ** digits", 'print("PINs:", total)', 'print("Done")'], 1, 2, "Count the brackets on line 1: two open, one closes. Python keeps reading, and only gets stuck on line 2. When the line it names looks fine, check the one above."]
        }[v];
        return trace(`Python says SyntaxError on line ${said}. Which line has the mistake?`, numbered(src.join("\n")), `Line ${bad}`, [`Line ${said}`, ...shuffle([1, 2, 3, 4]).map((n) => `Line ${n}`)], why, { code: src.join("\n"), error: "SyntaxError", line: said, inputs: ["4"] });
      },
      // With or without the f.
      () => {
        const w = pick(LOWER), f = Math.random() < 0.6, body = "{word.upper()} has {len(word)} letters";
        return trace("What does this print?", `word = "${w}"\nprint(${f ? "f" : ""}"${body}")`, f ? `${w.toUpperCase()} has ${w.length} letters` : body, [`${w.toUpperCase()} has ${w.length} letters`, body, `${w} has ${w.length} letters`],
          f ? "The f tells Python to fill in the curly brackets. .upper() gives you the word in capitals and len() counts the letters."
            : "There's no f in front of the quotes, so this is plain text. Python prints the curly brackets and everything in them.");
      },
      // A note, a new value, or a new value that comes too late.
      () => {
        const a = pin4(), b = other(a, pin4), [code, right, why] = pick([
          [`pin = "${a}"\n# pin = "${b}"\nprint("PIN:", pin)`, a, "Line 2 starts with #, so it's a note for people and Python skips it."],
          [`pin = "${a}"\npin = "${b}"\nprint("PIN:", pin)`, b, `Line 2 saves a new value under the same name. ${a} is gone.`],
          [`pin = "${a}"\nprint("PIN:", pin)\npin = "${b}"`, a, "Python goes from top to bottom. When line 2 prints, line 3 hasn't happened yet."]
        ]);
        return trace("What does this print?", code, `PIN: ${right}`, [`PIN: ${a}`, `PIN: ${b}`, "PIN: pin"], why);
      },
      // Which answer breaks int(input())?
      () => {
        const [bad, has] = pick([[pick(["four", "six", "ten"]), "is a word"], [`${rand(2, 9)}.5`, "has a dot in it"], [`${rand(2, 9)}.0`, "has a dot in it, even if it comes out even"], [`${rand(2, 9)},000`, "has a comma in it"], [`${rand(2, 9)} tries`, "has a word in it"]]);
        const ok = shuffle([["007", "turns into 7"], [`-${rand(2, 9)}`, "is a whole number too"], ["0", "is a number like any other"], [String(rand(200, 900) * 100), "is fine, big or not"], [`-${rand(20, 90)}0`, "is a whole number too"], ["00042", "turns into 42"]]).filter((o, i, a) => a.findIndex((z) => z[1] === o[1]) === i).slice(0, 2);
        return checked(mc(`Which answer stops this program with an error?${py('n = int(input("How many? "))\nprint(n * 2)')}`, bad, ok.map((o) => o[0]),
          `int() only takes whole numbers written in digits. ${bad} ${has}, so you get a ValueError. ${ok[0][0]} ${ok[0][1]} and ${ok[1][0]} ${ok[1][1]}.`),
          `for t in ${quoted([bad, ...ok.map((o) => o[0])])}:\n    try:\n        print(int(t) * 2 == int(t) + int(t))\n    except ValueError:\n        print("ValueError")`, "ValueError\nTrue\nTrue");
      },
      // Do two lines print the same thing?
      () => {
        const w = pick(LOWER), n = rand(2, 9), [set, b, right, why, more] = pick([
          [`name = "${w}"`, 'print("Agent " + name)', "Yes", `Line A gets its space from the comma. Line B has one inside the quotes, right after Agent. Both print Agent ${w}.`, { out: `Agent ${w}\nAgent ${w}` }],
          [`name = "${w}"`, 'print("Agent" + name)', "No, only A has a space", `The comma puts a space in. + puts nothing between them, so line B prints Agent${w}.`, { out: `Agent ${w}\nAgent${w}` }],
          [`name = ${n}`, 'print("Agent " + name)', "No, B stops with an error", `name is a number here. A comma can print anything, but + can't join text and a number.`, { out: `Agent ${n}`, error: "TypeError", line: 3 }]
        ]);
        return trace("Do lines A and B print the same thing?", `${set}\nprint("Agent", name)    # A\n${b}${" ".repeat(Math.max(1, 24 - b.length))}# B`, right, ["Yes", "No, only A has a space", "No, B stops with an error"], why, more);
      },
      // Backwards: this came out, so what went in?
      () => {
        const big = Math.random() < 0.5, d = big ? 2 * rand(6, 40) : 2 * rand(1, 4), out = Number(`${d}${d}`), int = Math.random() < 0.5;
        return trace(`It printed ${ic(out)}. What did you type?`, int ? 'n = int(input("Number: "))\nprint(n * 2)' : 'n = input("Number: ")\nprint(n * 2)', int ? out / 2 : d, [int ? d : out / 2, out],
          int ? `int() makes it a number, so * 2 doubles it, and ${out} is 2 times ${out / 2}. Without int() you'd have to type ${d}.`
            : `There's no int(), so n is text and * 2 writes it twice: ${d} and ${d}. With int() you'd have to type ${out / 2}.`, { inputs: [String(int ? out / 2 : d)], out });
      },
      // Commas, times with a number, times with text.
      () => {
        const d = rand(2, 9), k = pick([2, 3]), room = pick(["Room", "Gate", "Locker"]), first = Math.random() < 0.5, m = String(d * k), t = String(d).repeat(k);
        return trace("What does this print?", `print("${room}", ${first ? `${d} * ${k}, "${d}" * ${k}` : `"${d}" * ${k}, ${d} * ${k}`})`, first ? `${room} ${m} ${t}` : `${room} ${t} ${m}`, shuffle([first ? `${room} ${t} ${m}` : `${room} ${m} ${t}`, `${room} ${m} ${m}`, `${room} ${t} ${t}`]),
          `${d} without quotes is a number, so ${d} * ${k} is ${m}. "${d}" is text, and text times ${k} is the same text ${k} times.`);
      }
    ],
    variables: [
      // A copy doesn't follow the original, and a new value is used right away.
      () => {
        const x = rand(5, 9), y = rand(2, 4);
        return Math.random() < 0.5
          ? trace("What does this print?", `mine = ${x}\nyours = mine\nmine = mine + ${y}\nprint(mine, yours)`, `${x + y} ${x}`, [`${x + y} ${x + y}`, `${x} ${x}`],
            `Line 2 copies the ${x} into ${ic("yours")}. After that the two have nothing to do with each other, so line 3 only changes ${ic("mine")}.`)
          : trace("What does this print?", `a = ${x}\nb = ${y}\na = a + b\nb = a - b\nprint(a, b)`, `${x + y} ${x}`, [`${x + y} ${x - y}`, `${x + y} ${y}`, `${x} ${y}`],
            `Line 3 puts ${x + y} in ${ic("a")}. Line 4 uses that new one, so ${ic("b")} is ${x + y} - ${y} = ${x}. You only get ${x - y} if you use the old ${ic("a")}.`);
      },
      // A result nobody saves is gone.
      () => {
        const [s, p] = pick([[10, 5], [20, 5], [30, 10], [10, 15], [20, 15], [30, 5]]), v = pick(["both", "first", "second"]);
        const all = { both: (s + p) * 2, first: s * 2, second: s + p };
        return trace("What does this print?", lines(`score = ${s}`, v === "first" ? `score + ${p}` : `score = score + ${p}`, v === "second" ? "score * 2" : "score = score * 2", "print(score)"), all[v], shuffle(Object.values(all)), {
          both: `Both lines save what they work out, so score goes ${s}, ${s + p}, ${(s + p) * 2}.`,
          first: `Line 2 works out ${s + p} and drops it, because nothing saves it. score is still ${s} when line 3 doubles it.`,
          second: `Line 3 works out ${(s + p) * 2} and drops it, because nothing saves it. score is still the ${s + p} from line 2.`
        }[v]);
      },
      // Which one goes in the gap: how many fit, or what's left over?
      () => {
        const time = Math.random() < 0.5, k = time ? 60 : pick([30, 40, 50]), n = other([], () => { const v = k * rand(2, 6) + 5 * rand(1, k / 5 - 1); return Math.floor(v / k) === v % k ? v + 5 : v; }), full = Math.floor(n / k), left = n % k, last = Math.random() < 0.5;
        const [v, big] = time ? ["seconds", "minutes"] : ["tickets", "prizes"], out = time ? `${full} min ${left} sec` : `${full} prizes, ${left} left`;
        return gap(`${time ? "A lock stays shut" : `A prize costs ${k} tickets and you have ${n}`}${time ? ` for ${n} seconds` : ""}. This should print ${ic(out)}. What goes in the gap?`,
          lines(`${v} = ${n}`, `${big} = ${last ? `${v} // ${k}` : "____"}`, `left = ${last ? "____" : `${v} % ${k}`}`, time ? 'print(minutes, "min", left, "sec")' : 'print(prizes, "prizes,", left, "left")'),
          last ? `${v} % ${k}` : `${v} // ${k}`, shuffle([last ? `${v} // ${k}` : `${v} % ${k}`, `${v} / ${k}`, `${v} - ${k}`]), out,
          last ? `% gives you what's left over. ${k} fits ${full} times into ${n}. That uses up ${full * k}, and ${left} are left. // would tell you how many times it fits.`
            : `// tells you how many times ${k} fits into ${n}, and that's ${full}. % gives you the ${left} left over, and / gives you a decimal.`);
      },
      // One row of a table is wrong: a decimal isn't a number of seconds.
      () => {
        const m = rand(1, 5), [r, fake] = pick([[6, 10], [12, 20], [15, 25], [18, 30], [24, 40], [27, 45], [30, 50]]), s = m * 60 + r;
        const good = shuffle([[59, "0 min 59 sec"], [60, "1 min 0 sec"], [61, "1 min 1 sec"], [125, "2 min 5 sec"], [180, "3 min 0 sec"], [302, "5 min 2 sec"]].filter((g) => g[0] !== s)).slice(0, 2);
        const rows = shuffle([[s, `${m} min ${fake} sec`], ...good]);
        return checked(mc(`A lock turns seconds into minutes. One row is wrong. Which one?${table(["Seconds", "It says"], rows)}`, `${s} seconds`, good.map((g) => `${g[0]} seconds`),
          `${s} / 60 is ${parseFloat((s / 60).toFixed(2))}, and that's where the ${fake} comes from. But a minute has 60 seconds, so use %. ${s} % 60 is ${r}, which makes it ${m} min ${r} sec.`),
          rows.map(([a, b]) => `print(f"{${a} // 60} min {${a} % 60} sec" == "${b}")`).join("\n"), rows.map(([a]) => TF(a !== s)).join("\n"));
      },
      // % brings you back to the start.
      () => {
        const clock = Math.random() < 0.5, m = clock ? 24 : 10, s = clock ? rand(19, 23) : rand(5, 9), t = clock ? rand(6, 11) : 11 - s + rnd(8), r = (s + t) % m;
        return trace(clock ? `It's ${s}:00 on a 24-hour clock. This works out what it says ${t} hours later. What does it print?` : `A dial goes from 0 to 9. It's on ${s} and you turn it ${t} clicks up. What does this print?`,
          clock ? `hour = ${s}\nprint((hour + ${t}) % 24)` : `spot = ${s}\nprint((spot + ${t}) % 10)`, r, near(r, s + t, r + 1, r - 1),
          `${s} + ${t} is ${s + t}, and that's past the end. % ${m} takes off one full round of ${m} and leaves ${r}. ${m - 1} is followed by 0, so 0 is a ${clock ? "full hour" : "click"} too.`);
      },
      // Text plus a number: where does str() go?
      () => {
        const t = rand(2, 8), [expr, right, why, more] = pick([
          ["str(tries + 1)", `Tries: ${t + 1}`, `The inside of the brackets goes first: ${t} + 1 is ${t + 1}. Then str() makes it text, so + can join it.`, {}],
          ['str(tries) + "1"', `Tries: ${t}1`, `str(tries) is the text "${t}", and + puts a "1" right behind it. Nothing gets counted up.`, {}],
          ["tries + 1", STOPS, 'Python goes from left to right. "Tries: " + tries comes first, and + can\'t join text and a number. It never gets to the + 1.', { error: "TypeError" }]
        ]);
        return trace("What does this print?", `tries = ${t}\nprint("Tries: " + ${expr})`, right, shuffle([`Tries: ${t + 1}`, `Tries: ${t}1`, STOPS]), why, more);
      },
      // .upper() and .title() make a copy.
      () => {
        const w = pick(LOWER), m = pick(["upper", "title"]), kept = Math.random() < 0.5, made = m === "upper" ? w.toUpperCase() : cap(w);
        return trace("What does this print?", `word = "${w}"\n${kept ? "word = " : ""}word.${m}()\nprint(word)`, kept ? made : w, [w, made, m === "upper" ? cap(w) : w.toUpperCase()],
          kept ? `.${m}() makes a changed copy, and line 2 saves that copy under the name word.`
            : `.${m}() makes a changed copy and leaves word alone. Line 2 doesn't save the copy anywhere, so it's gone.`);
      },
      // len() counts every character of whatever text it gets.
      () => {
        const a = pick(["red", "night", "ice", "storm", "neon"]), b = pick(["fox", "owl", "wolf", "lynx", "crow"]), w = pick(LOWER), k = pick([2, 3]), d = rand(3, 6);
        const [code, right, wrongs, why] = pick([
          [`name = "${a} ${b}"\nprint(len(name))`, a.length + b.length + 1, [a.length + b.length, 2], `The space is a character too, so it's ${a.length} + 1 + ${b.length} = ${a.length + b.length + 1}.`],
          [`total = 10 ** ${d}\nprint(len(str(total)))`, d + 1, [d, 10 ** d], `10 ** ${d} is ${10 ** d}. str() makes that text, and len() counts ${d + 1} characters: a 1 and ${d} zeros.`],
          [`word = "${w}"\nprint(len(word * ${k}))`, w.length * k, [w.length, w.length + k], `word * ${k} is ${w.repeat(k)}, and len() counts all of it: ${w.length} * ${k} = ${w.length * k}.`]
        ]);
        return trace("What does this print?", code, right, wrongs, why);
      },
      // Counting possibilities: the choices multiply.
      () => {
        const b = pick([3, 5, 6, 8, 12]), n = pick([2, 3, 4].filter((v) => v !== b));
        const story = pick([
          `A keypad has ${b} buttons. A code is ${n} presses long, and you can use a button twice. How many codes are there?`,
          `A bike lock has ${n} wheels with ${b} pictures on each. How many settings are there?`,
          `A codename is ${n} symbols long, and there are ${b} symbols to pick from every time. How many codenames are there?`
        ]);
        return checked(mc(story, `${b} ** ${n} = ${num(b ** n)}`, [`${b} * ${n} = ${b * n}`, `${n} ** ${b} = ${num(n ** b)}`],
          `The first spot has ${b} choices. For each of those, the second has ${b} again, so you multiply ${b} by itself: ${b} ** ${n}. ${b} * ${n} only adds them up.`),
          `print(f"${b} ** ${n} = {${b} ** ${n}:,}")`, `${b} ** ${n} = ${num(b ** n)}`);
      },
      // One row of a table is wrong: added instead of multiplied, or 000 forgotten.
      () => {
        const [what, says, fix, why] = pick([
          ["3 small letters", "78", 26 ** 3, "78 is 26 + 26 + 26. Every new letter multiplies, so it's 26 * 26 * 26 = 17,576."],
          ["2 small letters", "52", 26 ** 2, "52 is 26 + 26. Each of the 26 first letters goes with 26 second ones, so it's 26 * 26 = 676."],
          ["3 digits", "999", 10 ** 3, "They go from 000 to 999, and 000 counts too. That makes 10 ** 3 = 1,000."],
          ["5 digits", "50", 10 ** 5, "50 is 10 + 10 + 10 + 10 + 10. Every new digit multiplies by 10, so it's 10 ** 5 = 100,000."],
          ["4 digits, all even", "20", 5 ** 4, "There are 5 even digits: 0, 2, 4, 6 and 8. 20 is 5 * 4. The choices multiply, so it's 5 ** 4 = 625."]
        ]);
        const good = shuffle([["3 digits", "1,000"], ["4 digits", "10,000"], ["2 small letters", "676"], ["1 letter, small or capital", "52"], ["6 digits", "1,000,000"], ["3 small letters", "17,576"]].filter((g) => g[0] !== what)).slice(0, 2);
        return checked(mc(`How many different codes are there? One row is wrong. Which one?${table(["Code", "How many"], shuffle([[what, says], ...good]))}`, what, good.map((g) => g[0]), why), `print("${what}", ${{ "3 small letters": "26 * 26 * 26", "2 small letters": "26 * 26", "3 digits": "10 * 10 * 10", "5 digits": "10 * 10 * 10 * 10 * 10", "4 digits, all even": "5 * 5 * 5 * 5" }[what]})`, `${what} ${fix}`);
      },
      // Swapping two values needs a third name.
      () => {
        const x = rand(2, 9), y = other(x, () => rand(2, 9));
        return Math.random() < 0.5
          ? trace("What does this print?", `a = ${x}\nb = ${y}\na = b\nb = a\nprint(a, b)`, `${y} ${y}`, [`${y} ${x}`, `${x} ${y}`], `Line 3 puts ${y} in ${ic("a")}, and the ${x} is gone for good. Line 4 copies that same ${y} back into ${ic("b")}.`)
          : gap(`This should swap the two numbers and print ${ic(`${y} ${x}`)}. What goes in the gap?`, `a = ${x}\nb = ${y}\nkeep = a\na = b\n____\nprint(a, b)`, "b = keep", shuffle(["b = a", "keep = b", "a = keep"]), `${y} ${x}`,
            `Line 4 writes over the ${x} in ${ic("a")}, but line 3 saved a copy in ${ic("keep")}. ${ic("b")} has to get it from there. ${ic("b = a")} would give you ${y} twice.`);
      },
      // / gives a decimal, // gives how many full ones, % what's left.
      () => {
        const k = pick([2, 4, 5]), n = k * rand(2, 6) + pick([0, 1, 1]), q = Number.isInteger(n / k) ? `${n / k}.0` : String(n / k), f = Math.floor(n / k);
        return trace("What does this print?", `print(${n} / ${k}, ${n} // ${k})`, `${q} ${f}`, shuffle([`${f} ${f}`, `${q} ${q}`, `${f} ${q}`]),
          `/ always gives you a decimal${n % k ? "" : ", even when it comes out even"}, so ${n} / ${k} is ${q}. // only tells you how many times ${k} fits, and that's ${f}.`);
      },
      // How long until they're all tried?
      () => {
        const n = rand(10, 14);
        return checked(mc(`A code has ${n} digits, so there are ${pow(10, n)} of them. Our guess for a fast computer is a billion tries a second, ${pow(10, 9)}. How long until it has tried them all?`, `${num(10 ** (n - 9))} seconds`, shuffle([n - 9, 10 ** (n - 6), 10 ** (n - 8)]).map((v) => `${num(v)} second${v === 1 ? "" : "s"}`),
          `Divide: 10 ** ${n} // 10 ** 9. That takes 9 zeros off, and ${n - 9 === 1 ? "1 zero is" : `${n - 9} zeros are`} left, so ${num(10 ** (n - 9))} seconds${10 ** (n - 9) > 200 ? `, or ${span(10 ** (n - 9))}` : ""}. Every digit you add makes it ten times as long.`),
          `print(f"{10 ** ${n} // 10 ** 9:,} seconds")`, `${num(10 ** (n - 9))} seconds`);
      }
    ],

    // ===== Week 2: if, elif, else, and, or, not, while, for with range, break, random =====
    conditionals: [
      // The first check that's true wins, so the order matters.
      () => {
        const L = pick([6, 7, 8, 11, 13, 14, 15, 16, 20]), bug = Math.random() < 0.6, many = [15, "Long enough by itself"], few = [8, "Add a second step"], tests = bug ? [few, many] : [many, few];
        const hit = tests.findIndex(([t]) => L >= t), check = (i) => ic(`${L} >= ${tests[i][0]}`);
        return trace("What does this print?", `length = ${L}\nif length >= ${tests[0][0]}:\n    print("${tests[0][1]}")\nelif length >= ${tests[1][0]}:\n    print("${tests[1][1]}")\nelse:\n    print("Too short")`,
          hit < 0 ? "Too short" : tests[hit][1], ["Long enough by itself", "Add a second step", "Too short"],
          hit < 0 ? `${L} is under both numbers, so both checks fail and ${ic("else")} runs.`
            : hit === 1 ? `${check(0)} is False, so Python tries the next check. ${check(1)} is True.`
              : `Python takes the first check that's true and skips the rest. ${check(0)} is True, so that's the one.${bug && L >= 15 ? " It never gets to >= 15. The bigger number has to go first." : ""}`);
      },
      // Text is never equal to a number.
      () => {
        const d = rand(11, 98), [cond, right, why] = pick([
          [`entered == ${d}`, "Wrong code", `You typed text, so entered is "${d}". The code compares it with the number ${d}, and text is never equal to a number. You don't get an error, it's False.`],
          [`entered == ${d}`, "Wrong code", `input() gives you the text "${d}", and ${d} without quotes is a number. Those are never equal, so ${ic("else")} runs. It needs int() or a pair of quotes.`],
          [`int(entered) == ${d}`, "Open", `int() turns the text "${d}" into the number ${d}, so it's a number against a number.`],
          [`entered == "${d}"`, "Open", `input() gives you the text "${d}", and the code compares it with the text "${d}". That works without int().`]
        ]);
        return trace(`You type ${ic(d)}. What does this print?`, `entered = input("Code: ")\nif ${cond}:\n    print("Open")\nelse:\n    print("Wrong code")`, right, shuffle(["Open", "Wrong code", "It stops with a TypeError"]), why, { inputs: [String(d)] });
      },
      // and, or, not.
      () => {
        const ok = Math.random() < 0.5, t = rand(1, 4), left = t < 3, plain = Math.random() < 0.5;
        return trace("What does this print?", `pin_ok = ${TF(ok)}\ntries = ${t}\n${plain ? "print(pin_ok and tries < 3)\nprint(pin_ok or tries < 3)" : "print(not pin_ok)\nprint(pin_ok and not tries < 3)"}`,
          plain ? `${TF(ok && left)}, then ${TF(ok || left)}` : `${TF(!ok)}, then ${TF(ok && !left)}`, shuffle(["True, then True", "False, then True", "False, then False", "True, then False"]),
          `tries is ${t}, so ${ic("tries < 3")} is ${TF(left)}. ${plain ? `${ic("and")} needs both sides to be true. ${ic("or")} is happy with one.` : `${ic("not")} turns it around, so ${ic("not tries < 3")} is ${TF(!left)}. ${ic("and")} needs both sides to be true.`}`,
          { out: plain ? `${TF(ok && left)}\n${TF(ok || left)}` : `${TF(!ok)}\n${TF(ok && !left)}` });
      },
      // Who gets through the door?
      () => {
        const [a, b, c] = shuffle(CREW), one = pick([[true, false], [false, true]]), say = ([x, y]) => `${x ? "a" : "no"} badge, ${y ? "right" : "wrong"} PIN`;
        if (Math.random() < 0.3) {
          const late = rand(21, 23), early = rand(15, 19), who = [[a, false, late], [b, true, late], [c, false, early]], opt = ([n, x, h]) => `${n}: ${x ? "a" : "no"} badge, ${h}:00`;
          return checked(mc(`Who can't get in?${py('if badge or hour < 20:\n    print("Open")\nelse:\n    print("Stay out")')}`, opt(who[0]), [opt(who[1]), opt(who[2])],
            `${ic("or")} needs one of the two. ${b} has the badge and ${c} is early enough. ${a} has neither.`),
            who.map(([, x, h]) => `badge = ${TF(x)}\nhour = ${h}\nif badge or hour < 20:\n    print("Open")\nelse:\n    print("Stay out")`).join("\n"), "Stay out\nOpen\nOpen");
        }
        const bug = Math.random() < 0.5 ? "or" : "and", people = [[a, one], [b, [true, true]], [c, [false, false]]], opt = ([n, p]) => `${n}: ${say(p)}`;
        return checked(mc(`${bug === "or" ? "This door should need both, a badge and the right PIN. Who gets in and shouldn't?" : "For this door a badge or the right PIN should be enough. Who's stuck outside and shouldn't be?"}${py(`if badge ${bug} pin_ok:\n    print("Open")\nelse:\n    print("Stay out")`)}`, opt(people[0]), [opt(people[1]), opt(people[2])],
          bug === "or" ? `${ic("or")} is happy with one of them, so ${a} gets in with only ${one[0] ? "a badge" : "the PIN"}. The line needs ${ic("and")}. ${b} should get in and ${c} shouldn't, and both of those work.`
            : `${ic("and")} wants both of them, so ${a} stays outside with only ${one[0] ? "a badge" : "the PIN"}. The line needs ${ic("or")}. ${b} and ${c} get the right answer either way.`),
          people.map(([, p]) => `badge = ${TF(p[0])}\npin_ok = ${TF(p[1])}\nif badge ${bug} pin_ok:\n    print("Open")\nelse:\n    print("Stay out")`).join("\n"), bug === "or" ? "Open\nOpen\nStay out" : "Stay out\nOpen\nStay out");
      },
      // An if inside an if: the outer one decides whether the inner one runs at all.
      () => {
        const pin = pin4(), t = rand(1, 4), good = Math.random() < 0.6, typed = good ? pin : other(pin, pin4), right = t < 3 ? (good ? "Open" : "Wrong PIN") : "Locked";
        return trace(`tries is ${t} and entered is "${typed}". What does this print?`, `if tries < 3:\n    if entered == "${pin}":\n        print("Open")\n    else:\n        print("Wrong PIN")\nelse:\n    print("Locked")`, right, shuffle(["Open", "Wrong PIN", "Locked"]),
          t < 3 ? `${ic(`${t} < 3`)} is True, so Python goes on to the if inside. The PIN ${good ? "matches" : "doesn't match"}.`
            : `${ic(`${t} < 3`)} is False, so Python goes straight to the last ${ic("else")}. ${good ? "The PIN is right, but nobody looks at it any more." : "It never looks at the PIN."}`,
          { pre: `tries = ${t}\nentered = "${typed}"\n` });
      },
      // Which number shows that > should be >= (or the other way round)?
      () => {
        const [rule, name, N, op, yes, no, want] = pick([
          (() => { const n = rand(3, 6); return [`The lock should shut at ${n} wrong tries.`, "wrong_tries", n, ">", "Locked", "Try again", "Locked"]; })(),
          [`A password should pass with 15 characters or more.`, "length", 15, ">", "Pass", "Too short", "Pass"],
          (() => { const n = pick([40, 60, 75]); return [`A prize costs ${n} tickets.`, "tickets", n, ">", "You can have it", "Not enough", "You can have it"]; })(),
          (() => { const n = pick([20, 30, 45]); return [`Anybody under ${n} seconds gets a badge.`, "seconds", n, "<=", "Badge", "No badge", "No badge"]; })()
        ]);
        const says = op === ">" ? no : yes, step = pick([1, 1, 5]);
        return trace(`${rule} Which number shows that this code is wrong?`, `if ${name} ${op} ${N}:\n    print("${yes}")\nelse:\n    print("${no}")`, N, shuffle([N - step, N + step, N * 2, N * 2 + 1]),
          `With ${N} it prints ${says}, and it should say ${want}. ${ic(op === ">" ? ">" : "<=")} and ${ic(op === ">" ? ">=" : "<")} only disagree when the two numbers are the same. Always test the number in the rule itself.`,
          { pre: `${name} = ${N}\n`, out: says });
      },
      // Two ifs are two questions. An elif only counts if the one above failed.
      () => {
        const L = pick([9, 12, 15, 16, 18, 20]), kw = pick(["if", "elif"]), [a, b] = shuffle([8, 15]), hits = [a, b].filter((n) => L >= n).slice(0, kw === "if" ? 2 : 1);
        return trace("What does this print?", `length = ${L}\nif length >= ${a}:\n    print("${a} or more")\n${kw} length >= ${b}:\n    print("${b} or more")`, hits.map((n) => `${n} or more`).join(", then "), shuffle([`${a} or more`, `${b} or more`, `${a} or more, then ${b} or more`]),
          kw === "if" ? `These are two separate ifs, so Python checks both. ${ic(`${L} >= ${a}`)} is ${TF(L >= a)} and ${ic(`${L} >= ${b}`)} is ${TF(L >= b)}.`
            : L >= a ? `${ic(`${L} >= ${a}`)} is True, so the first one prints. An elif only gets its turn when everything above it was False.`
              : `${ic(`${L} >= ${a}`)} is False, so the elif gets its turn, and ${ic(`${L} >= ${b}`)} is True.`,
          { out: hits.map((n) => `${n} or more`).join("\n") });
      },
      // A PIN is text: int() drops the zeros in front.
      () => {
        const z = pick(["0", "00"]), rest = z === "0" ? other([911, 119, 420, 666], () => rand(101, 989)) : other(69, () => rand(11, 98)), pin = z + rest, bad = pick([String(rest), z === "00" ? `0${rest}` : `00${pin}`, `0${pin}`]), flip = String(rest).split("").reverse().join("");
        return checked(mc(`The PIN is ${pin}. Which wrong PIN opens this lock too?${py(`entered = input("PIN: ")\nif int(entered) == int("${pin}"):\n    print("Open")\nelse:\n    print("Wrong PIN")`)}`, bad, shuffle([`${rest}${z}`, z + (flip === String(rest) ? rest + 1 : flip), `${rest}0`]),
          `int() makes both of them numbers, and a number has no zeros in front. ${pin} and ${bad} both turn into ${rest}. Compare them as text and it can't happen.`),
          `for entered in ["${bad}", "${rest}${z}", "${z + (flip === String(rest) ? rest + 1 : flip)}", "${rest}0"]:\n    print(int(entered) == int("${pin}"), entered == "${pin}")`, "True False\nFalse False\nFalse False\nFalse False");
      },
      // or lets everything through.
      () => {
        const lo = pick([4, 5]), hi = lo + rand(2, 4), out = pick([lo - 1, lo - 2, hi + 1, hi + 3]), ins = shuffle([lo, hi, lo + 1, hi - 1]);
        return trace(`A PIN should have ${lo} to ${hi} digits. Which length gets through and shouldn't?`, `if length >= ${lo} or length <= ${hi}:\n    print("Fine")\nelse:\n    print("Wrong length")`, out, [...new Set(ins)],
          `${ic(out < lo ? `${out} <= ${hi}` : `${out} >= ${lo}`)} is True, and ${ic("or")} only needs one. Every number there is passes one of the two, so this never says Wrong length. It needs ${ic("and")}.`,
          { pre: `length = ${out}\n`, out: "Fine", also: [{ code: `n = 0\nfor length in range(0, 100):\n    if length >= ${lo} or length <= ${hi}:\n        n = n + 1\nprint(n)`, out: "100" }] });
      },
      // Each side of an or needs its own ==.
      () => {
        const [v, a, b, no, ask, yes, nope] = pick([["answer", "y", "yes", "no", "Delete it? ", "Deleted", "Kept"], ["choice", "q", "quit", "play", "Play or quit? ", "Bye", "Next round"], ["reply", "r", "run", "stay", "Run or stay? ", "Running", "Staying"]]);
        const right = `if ${v} == "${a}" or ${v} == "${b}":`, [w1, w2, w3] = [[`if ${v} == "${a}" and ${v} == "${b}":`, "can't ever be true, because it can't be both at once"], [`if ${v} == ("${a}" or "${b}"):`, `only checks for ${a}, so ${b} doesn't work`], [`if "${a}" or ${v} == "${b}":`, `has the same problem the other way round`]];
        const two = shuffle([w1, w2, w3]).slice(0, 2), q = mc(`You type ${ic(no)} and it still prints ${yes}. Which line 2 fixes it?${py(numbered(`${v} = input("${ask}")\nif ${v} == "${a}" or "${b}":\n    print("${yes}")\nelse:\n    print("${nope}")`))}`, right, two.map((w) => w[0]),
          `Python looks at each side of ${ic("or")} by itself, and "${b}" alone counts as true. So both sides need their own ==. ${two.map(([l, does]) => `${ic(l)} ${does}.`).join(" ")}`);
        return checked(q, q.options.map((o) => `good = 0\nfor ${v} in "${a} ${b} ${no}".split(" "):\n    said = "${nope}"\n    ${o}\n        said = "${yes}"\n    if (said == "${nope}") == (${v} == "${no}"):\n        good = good + 1\nprint(good == 3)`).join("\n"), q.options.map((_, i) => TF(i === q.answer)).join("\n"), { also: [{ code: `${v} = "${no}"\nif ${v} == "${a}" or "${b}":\n    print("${yes}")`, out: yes }] });
      },
      // One row of a table is wrong.
      () => {
        const lo = rand(2, 4), hi = lo + rand(2, 3), says = (n) => (n >= hi ? "Locked" : n >= lo ? "Last warning" : "Try again");
        const [bad, fake, why] = pick([
          [lo, "Try again", `${ic(`${lo} >= ${lo}`)} is True, because >= counts the number itself too. So ${lo} prints Last warning.`],
          [hi, "Last warning", `${ic(`${hi} >= ${hi}`)} is True, because >= counts the number itself too. So ${hi} prints Locked.`],
          [hi + 2, "Last warning", `${hi + 2} passes both checks, but Python stops at the first one that's true. So it prints Locked.`]
        ]);
        const good = shuffle([lo - 1, lo, hi - 1, hi, hi + 1, hi + 2].filter((n) => n !== bad)).slice(0, 2), rows = [[bad, fake], ...good.map((n) => [n, says(n)])].sort((x, y) => x[0] - y[0]);
        const code = `if tries >= ${hi}:\n    print("Locked")\nelif tries >= ${lo}:\n    print("Last warning")\nelse:\n    print("Try again")`;
        return checked(mc(`One row doesn't match the program. Which one?${py(code)}${table(["tries", "It prints"], rows)}`, `tries = ${bad}`, good.map((n) => `tries = ${n}`), why), [bad, ...good].map((n) => `tries = ${n}\n${code}`).join("\n"), [bad, ...good].map(says).join("\n"));
      },
      // Turning a rule around with not.
      () => {
        const lo = rand(3, 5), hi = lo + rand(2, 4), nums = Math.random() < 0.6;
        const from = nums ? `if not (length < ${lo} or length > ${hi}):` : "if not (badge and pin_ok):";
        const [right, ...wrongs] = nums ? [`if length >= ${lo} and length <= ${hi}:`, `if length >= ${lo} or length <= ${hi}:`, `if length > ${lo} and length < ${hi}:`] : ["if not badge or not pin_ok:", "if not badge and not pin_ok:", "if not badge and pin_ok:"];
        const q = mc(`Which line does the same job as this one?${py(from)}`, right, wrongs, nums
          ? `Not too short and not too long means both: at least ${lo}, and at most ${hi}. With ${ic("or")}, every number gets in. With ${ic(">")} and ${ic("<")}, ${lo} and ${hi} themselves are left out.`
          : `It isn't true that you have both, so at least one is missing: no badge, or no right PIN. With ${ic("and")} in the middle, both would have to be missing.`);
        const loop = nums ? "for length in range(0, 20):" : "for n in range(4):\n    badge = n % 2 == 0\n    pin_ok = n > 1", test = (l) => l.replace(/^if /, "").replace(/:$/, "");
        return checked(q, q.options.map((o) => `same = True\n${loop}\n    if (${test(o)}) != (${test(from)}):\n        same = False\nprint(same)`).join("\n"), q.options.map((_, i) => TF(i === q.answer)).join("\n"));
      },
      // The rule real sites should use: 15 characters, or 8 with a second step.
      () => {
        const ok = [[rand(15, 20), false], [rand(8, 14), true], [rand(15, 18), true]], bad = [[rand(8, 13), false], [rand(4, 7), true], [14, false]], say = ([n, s]) => `${n} characters, ${s ? "with a second step" : "no second step"}`;
        const pass = Math.random() < 0.6, r = pick(pass ? ok : bad), w = shuffle(pass ? bad : ok).slice(0, 2), why = ([n, s]) => (n >= 15 ? `${n} is enough by itself` : n >= 8 && s ? `${n} is enough because of the second step` : n >= 8 ? `${n} would only be enough with a second step` : `${n} is too short, second step or not`);
        const q = mc(`${pass ? "Which login passes?" : "Which login doesn't pass?"}${py('if length >= 15 or (length >= 8 and second_step):\n    print("OK")\nelse:\n    print("Not enough")')}`, say(r), w.map(say), `Either it's 15 or more, or it's 8 or more with a second step. Here ${why(r)}, so it ${pass ? "passes" : "doesn't pass"}.`);
        return checked(q, [r, ...w].map(([n, s]) => `length = ${n}\nsecond_step = ${TF(s)}\nprint(length >= 15 or (length >= 8 and second_step))`).join("\n"), [pass, !pass, !pass].map(TF).join("\n"));
      }
    ],
    loops: [
      // How many times around? Doubling, or cutting in half.
      () => {
        if (Math.random() < 0.5) {
          const T = pick([10, 20, 30, 50, 60, 100, 200, 500, 1000]);
          let n = 1, c = 0; const seen = [1];
          while (n < T) { n *= 2; c++; seen.push(n); }
          return trace("Every wrong PIN doubles the wait. What does this print?", `wait = 1\ntries = 0\nwhile wait < ${T}:\n    wait = wait * 2\n    tries = tries + 1\nprint(tries)`, c, near(c, c - 1, c + 1, n, T),
            `wait goes ${seen.join(", ")}. That's ${c} times around. At ${n} the check is False, and the loop is over.`);
        }
        const N = pick([20, 40, 50, 64, 80, 200, 500, 1000]);
        let n = N, c = 0; const seen = [N];
        while (n > 1) { n = Math.floor(n / 2); c++; seen.push(n); }
        return trace("Every guess cuts what's left in half. What does this print?", `left = ${N}\nguesses = 0\nwhile left > 1:\n    left = left // 2\n    guesses = guesses + 1\nprint(guesses)`, c, near(c, c - 1, c + 1, N / 2, N),
          `left goes ${seen.join(", ")}. That's ${c} times around. ${N} different codes, and after ${c} guesses only one is left.`);
      },
      // What's left in the variable when the loop is over?
      () => {
        const k = rand(3, 6), sum = (k * (k + 1)) / 2, T = pick([20, 30, 40, 50, 60, 90]);
        let n = 1;
        while (n * n < T) n++;
        return pick([
          () => trace("What does this print?", `total = 0\nn = 1\nwhile n <= ${k}:\n    total = total + n\n    n = n + 1\nprint(total, n)`, `${sum} ${k + 1}`, [`${sum} ${k}`, `${sum - k} ${k}`],
            `total adds up 1 to ${k}, which is ${sum}. A ${ic("while")} only stops once its check is False, and that takes an n of ${k + 1}.`),
          () => trace("What does this print?", `total = 0\nfor n in range(1, ${k + 1}):\n    total = total + n\nprint(total, n)`, `${sum} ${k}`, [`${sum} ${k + 1}`, `${sum + k + 1} ${k + 1}`],
            `${ic("range")} stops before its second number, so the last n is ${k}. It's still in n after the loop. total is 1 to ${k} added up, ${sum}.`),
          () => trace("What does this print?", `n = 1\nwhile n * n < ${T}:\n    n = n + 1\nprint(n)`, n, near(n, n - 1, n + 1, n * n, T),
            `${n - 1} * ${n - 1} is ${(n - 1) ** 2}, still under ${T}, so n goes up once more. ${n} * ${n} is ${n * n}, and the loop is over with n at ${n}.`)
        ])();
      },
      // Does it ever stop?
      () => {
        const say = 'print("Wrong PIN")';
        if (Math.random() < 0.5) {
          const k = rand(2, 5), bug = Math.random() < 0.55;
          return trace("How many times does this print Wrong PIN?", `tries = 0\nwhile tries < ${k}:\n    ${say}\n${bug ? "" : "    "}tries = tries + 1`, bug ? "It never stops" : `${k} times`, [`${k} times`, "It never stops", `${k + 1} times`],
            bug ? "The last line isn't indented, so it isn't part of the loop. Nothing inside the loop ever changes tries."
              : `tries goes ${Array.from({ length: k }, (_, i) => i).join(", ")}, and that's ${k} times around. At ${k} the check is False. Starting at 0 and using ${ic("<")} gives you exactly ${k}.`,
            bug ? { forever: true } : { out: Array(k).fill("Wrong PIN").join("\n") });
        }
        const t = rand(5, 10), odd = t % 2 === 1;
        return trace("How many times does this print Wrong PIN?", `n = 0\nwhile n != ${t}:\n    ${say}\n    n = n + 2`, odd ? "It never stops" : `${t / 2} times`, [`${Math.floor(t / 2)} times`, "It never stops", `${t} times`],
          odd ? `n goes 0, 2, 4 and jumps from ${t - 1} to ${t + 1}. It's never ${t}, so the check never turns False. With ${ic("<")} in place of ${ic("!=")} it would stop.`
            : `n goes up by 2 and gets to ${t} after ${t / 2} times around. Then ${ic(`n != ${t}`)} is False.`,
          odd ? { forever: true } : { out: Array(t / 2).fill("Wrong PIN").join("\n") });
      },
      // A lock that gives up, and a break that gets out early.
      () => {
        const pin = pin4(), max = rand(2, 3), p = rand(1, 4), typed = [];
        while (typed.length < 4) typed.push(other([pin, ...typed], pin4));
        typed[p - 1] = pin;
        const right = Math.min(p, max);
        return trace(`Somebody types ${andList(typed)}, in that order. What does this print?`,
          `tries = 0\nwhile tries < ${max}:\n    entered = input("PIN: ")\n    tries = tries + 1\n    if entered == "${pin}":\n        break\nprint(tries)`, right, shuffle([p, max, right + 1, right - 1, 4].filter((v) => v > 0 && v !== right)),
          p <= max ? `The right PIN is number ${p}. ${ic("break")} gets out of the loop right there, so tries stays at ${p}.`
            : `You only get ${max} tries here, and ${max === 2 ? "both" : "all 3"} are wrong. The right PIN is number ${p}, and by then the loop is over.`,
          { inputs: typed });
      },
      // What a few tries are worth against a random PIN.
      () => {
        const d = pick([3, 4, 4, 6]), k = pick([2, 4, 5, 8, 10]), total = 10 ** d;
        return checked(mc(`A PIN has ${d} random digits. Somebody gets ${k} tries before it locks for good, and never tries the same one twice. What are their chances?`,
          `1 in ${num(total / k)}`, shuffle([total, total * k, total - k, (10 * d) / k].filter(Number.isInteger)).map((v) => `1 in ${num(v)}`),
          `There are 10 ** ${d} = ${num(total)} PINs, and they get ${k} of them. ${num(total)} / ${k} = ${num(total / k)}, so 1 in ${num(total / k)}.${d < 6 ? " Two more digits would make that 100 times as hard." : ""}`),
          `total = 10 ** ${d}\nprint(f"1 in {total // ${k}:,}", total % ${k})`, `1 in ${num(total / k)} 0`);
      },
      // Halving: how many guesses are always enough?
      () => {
        const N = pick([30, 50, 100, 200, 500, 1000]);
        let g = 0;
        while (2 ** g <= N) g++;
        return checked(mc(`A code is a number from 1 to ${num(N)}. After every wrong guess you hear "too high" or "too low", so you always guess the middle. How many guesses do you need at most?`,
          g, near(g, g - 1, g + 1, N / 2, N - 1).map(num),
          `Every guess throws away half of what's left. ${g} guesses can sort out ${2 ** g - 1} numbers, and ${g - 1} only ${2 ** (g - 1) - 1}, so for ${num(N)} you need ${g}.`),
          `worst = 0\nfor secret in range(1, ${N} + 1):\n    low = 1\n    high = ${N}\n    tries = 0\n    guess = 0\n    while guess != secret:\n        guess = (low + high) // 2\n        tries = tries + 1\n        if guess < secret:\n            low = guess + 1\n        else:\n            high = guess - 1\n    if tries > worst:\n        worst = tries\nprint(worst)`, g);
      },
      // Halving: the next guess.
      () => {
        const high = pick([40, 60, 80, 100, 200, 1000]), mid = Math.floor((1 + high) / 2), low = Math.random() < 0.5;
        const right = low ? Math.floor((mid + 1 + high) / 2) : Math.floor(mid / 2), wrong = low ? Math.floor(mid / 2) : Math.floor((mid + 1 + high) / 2);
        return trace(`The first guess was too ${low ? "low" : "high"}. What does this print?`, `low = 1\nhigh = ${high}\nguess = (low + high) // 2\n${low ? "low = guess + 1" : "high = guess - 1"}\nguess = (low + high) // 2\nprint(guess)`, right, near(right, wrong, low ? mid + 1 : mid - 1, low ? high : 1, mid),
          `The first guess was ${mid}, so now it's somewhere from ${low ? mid + 1 : 1} to ${low ? high : mid - 1}. The middle of that is ${right}. Going up or down by one would only rule out one number.`);
      },
      // Where does the counting start?
      () => {
        const s = rand(12, 60), g0 = pick([0, 1]), t0 = pick([0, 1]), right = s - g0 + t0;
        return trace("What does this print?", `pin = ${s}\nguess = ${g0}\ntries = ${t0}\nwhile guess != pin:\n    guess = guess + 1\n    tries = tries + 1\nprint(tries)`, right, near(right, s - 2, s - 1, s, s + 1, s + 2),
          `guess goes from ${g0} to ${s}, so the loop runs ${s - g0} times, and tries starts at ${t0}. ${t0 ? `That 1 counts the first guess, ${g0}.` : `So the first guess, ${g0}, never gets counted.`}`);
      },
      // range stops one short.
      () => {
        const d = pick([2, 3, 4]), top = 10 ** d - 1, [head, right, why] = pick([
          [`range(0, ${top})`, String(top), `${ic("range")} stops before its second number, so the last guess is ${top - 1}. It has to say ${top + 1} to get all of them.`],
          [`range(1, ${top + 1})`, "0", `This one starts at 1. randint can pick 0 too, and the loop never guesses it.`],
          [`range(${top + 1})`, "None, it gets them all", `With one number, ${ic("range")} starts at 0 and stops before ${top + 1}. That's 0 to ${top}, every PIN there is.`]
        ]);
        return checked(mc(`Which PIN does this never find?${py(`import random\npin = random.randint(0, ${top})\nfor guess in ${head}:\n    if guess == pin:\n        print("Got it")`)}`, right, ["0", String(top), "None, it gets them all"], why),
          `missed = "None, it gets them all"\nfor pin in range(0, ${top + 1}):\n    if pin not in ${head}:\n        missed = pin\nprint(missed)`, right);
      },
      // The same job with for and with while.
      () => {
        const a = pick([0, 1, 1, 2]), k = rand(4, 7), lt = Math.random() < 0.5, last = lt ? k - 1 : k;
        const right = `for n in range(${a}, ${last + 1}):`;
        return checked(mc(`Which line does the same as this while loop?${py(`n = ${a}\nwhile n ${lt ? "<" : "<="} ${k}:\n    print(n)\n    n = n + 1`)}`, right, shuffle([`for n in range(${a}, ${last}):`, `for n in range(${a}, ${last + 2}):`, `for n in range(${last + 1}, ${a}):`]),
          `The while loop prints ${a} to ${last}, because ${ic(`${k} ${lt ? "<" : "<="} ${k}`)} is ${TF(!lt)}. ${ic("range")} leaves out its second number, so that one has to be ${last + 1}.`),
          `n = ${a}\nwhile n ${lt ? "<" : "<="} ${k}:\n    print(n)\n    n = n + 1`, Array.from({ length: last - a + 1 }, (_, i) => a + i).join("\n"), { also: [{ code: `${right}\n    print(n)`, out: Array.from({ length: last - a + 1 }, (_, i) => a + i).join("\n") }] });
      },
      // A lock that never locks: which line is to blame?
      () => {
        const pin = pin4(), head = (a) => [a, 'entered = ""', `while entered != "${pin}":`], body = ['    entered = input("PIN: ")', "    tries = tries + 1", "    if tries == 3:", "        break"];
        const good = lines(...head("tries = 0"), ...body), [src, n, others, lead, why, now] = pick([
          [lines('entered = ""', `while entered != "${pin}":`, "    tries = 0", ...body), 3, [5, 6], "It never does", "Line 3 is inside the loop, so tries goes back to 0 every time around and never gets past 1. It belongs above the loop.", 5],
          [lines(...head("tries = 0"), body[0], "    tries = 1", body[2], body[3]), 5, [1, 6], "It never does", `Line 5 puts a 1 in tries every time. To count up, it has to be ${ic("tries + 1")}.`, 5],
          [lines(...head("tries = 0"), body[0], body[1], "    if tries > 3:", body[3]), 6, [1, 5], "It gives up after 4", `With ${ic("> 3")} the break has to wait until tries is 4. For 3 wrong PINs it has to be ${ic("== 3")} or ${ic(">= 3")}.`, 4]
        ]);
        const typed = [1, 2, 3, 4].map(() => other(pin, pin4)).concat(pin), count = (code) => code.replace('input("PIN: ")', 'input("PIN: ")\n    asked = asked + 1');
        return trace(`This should give up after 3 wrong PINs. ${lead}. Which line is wrong?`, numbered(src), `Line ${n}`, others.map((l) => `Line ${l}`), why, { code: `asked = 0\n${count(src)}\nprint(asked)`, out: now, inputs: typed, also: [{ code: `asked = 0\n${count(good)}\nprint(asked)`, out: "3", inputs: typed }] });
      },
      // Adding up waits that double.
      () => {
        const n = rand(4, 7), total = 2 ** n - 1;
        return trace(`The wait doubles after every wrong PIN. How many seconds is that in all, after ${n} of them?`, `wait = 1\ntotal = 0\nfor i in range(${n}):\n    total = total + wait\n    wait = wait * 2\nprint(total)`, total, near(total, 2 ** n, 2 ** (n - 1), (n * (n + 1)) / 2, 2 ** (n + 1) - 1),
          `It adds ${Array.from({ length: n }, (_, i) => 2 ** i).join(" + ")}, and that's ${total}. wait itself is at ${2 ** n} by the end, but that one never gets added. After 20 wrong PINs you'd have waited 12 days.`);
      },
      // More digits, or fewer tries?
      () => {
        const r = pick([5, 10, 20, 60, 100]), slow = 10000 / r, h = (v) => (v > 48 ? `about ${num(Math.round(v / 24))} days` : `about ${num(Math.round(v))} hours`);
        const A = `4 digits, ${r} tries an hour`, B = "6 digits, a try every second", C = "4 digits, a try every second", win = slow > 1e6 / 3600;
        return checked(mc("Somebody stands at a keypad and tries every PIN. Which keypad keeps them busy the longest? An hour has 3,600 seconds.", win ? A : B, [win ? B : A, C],
          `10,000 PINs at ${r} an hour take ${num(Math.round(slow))} hours, ${h(slow)}. A million at one a second take ${h(1e6 / 3600)}, and 10,000 at one a second less than 3 hours. ${win ? "A limit on tries can beat two more digits." : "With that many tries an hour, two more digits win."}`),
          `a = 10 ** 4 / ${r}\nb = 10 ** 6 / 3600\nc = 10 ** 4 / 3600\nprint(${win ? "a > b and b > c" : "b > a and a > c"})`, "True");
      }
    ],

    // ===== Week 3: going through text, positions, ord, chr, upper, isalpha, isdigit =====
    strings: [
      // Which side does the new letter go on?
      () => {
        const w = pick(B.words.filter((x) => x.length === 4)), front = Math.random() < 0.55, rev = w.split("").reverse().join("");
        return trace("What does this print?", `out = ""\nfor ch in "${w}":\n    out = ${front ? "ch + out" : "out + ch"}\nprint(out)`, front ? rev : w, shuffle([front ? w : rev, front ? w[0] : w[3], front ? w[3] : w[0]]),
          front ? "Every new letter goes in front of what's there already, so the first one ends up last."
            : "Every new letter goes behind what's there already, so the word is built again in the same order.");
      },
      // Positions start at 0, so the last one is len - 1.
      () => {
        const w = pick(DISTINCT), n = w.length, i = rand(1, 3);
        return [
          () => trace("What happens here?", `word = "${w}"\nprint(word[len(word)])`, "It stops with an IndexError", [`It prints ${w[n - 1]}`, `It prints ${w[0]}`],
            `${w} has ${n} letters at positions 0 to ${n - 1}. There's nothing at position ${n}. The last letter is ${ic("word[len(word) - 1]")}.`, { error: "IndexError" }),
          () => trace("What does this print?", `word = "${w}"\nprint(word[${i}] + word[len(word) - 1])`, w[i] + w[n - 1], shuffle([w[i - 1] + w[n - 1], w[i] + w[n - 2], w[i - 1] + w[n - 2]]),
            `Positions start at 0, so word[${i}] is letter number ${i + 1}, ${w[i]}. len(word) is ${n}, so the last position is ${n - 1}, and that's ${w[n - 1]}.`)
        ][rnd(4) ? 1 : 0]();
      },
      // Keep only the characters that pass a check.
      () => {
        const up = shuffle("KQMZTRB".split("")), dig = shuffle("23579".split("")), text = pick([`${up[0]}${dig[0]}-${up[1]}${dig[1]}`, `${dig[0]}${up[0]}-${dig[1]}${up[1]}`, `${up[0]}${up[1]}-${dig[0]}${dig[1]}`, `${dig[0]}-${up[0]}${dig[1]}${up[1]}`, `${up[0]}-${dig[0]}${up[1]}-${dig[1]}`]);
        const keep = [["ch.isalpha()", /[A-Z]/, "letters"], ["ch.isdigit()", /\d/, "digits"], ["not ch.isalpha()", /[^A-Z]/, "things that aren't letters, so the digits and the dash"], ["not ch.isdigit()", /\D/, "things that aren't digits, so the letters and the dash"]], out = (k) => text.split("").filter((c) => k[1].test(c)).join(""), k = pick(keep);
        return trace("What does this print?", `out = ""\nfor ch in "${text}":\n    if ${k[0]}:\n        out = out + ch\nprint(out)`, out(k), shuffle(keep).map(out),
          `This only keeps the ${k[2]}. They go on the end one by one, so they stay in the same order.`);
      },
      // Counting: spaces and digits aren't letters.
      () => {
        const text = pick(["Hi 5!", "Gate 7 now", "Room 12 at 5", "Go: bay 3", "Key #42", "Meet at 9!", "Deck 4, row 2", "Bus 61, 8 pm"]), chars = text.split(""), v = pick(["not ch.isalpha()", "ch.isdigit()", "ch.isalpha()"]);
        const n = (re) => chars.filter((c) => re.test(c)).length, all = { "not ch.isalpha()": n(/[^A-Za-z]/), "ch.isdigit()": n(/\d/), "ch.isalpha()": n(/[A-Za-z]/) };
        return trace("What does this print?", `count = 0\nfor ch in "${text}":\n    if ${v}:\n        count = count + 1\nprint(count)`, all[v], near(all[v], ...Object.values(all), chars.length, n(/[^A-Za-z ]/), 0),
          { "not ch.isalpha()": `It counts everything that isn't a letter: digits, spaces and signs. That's ${all[v]} of the ${chars.length} characters.`, "ch.isdigit()": `It counts the digits one by one, so ${text.match(/\d+/)[0].length > 1 ? `${text.match(/\d+/)[0]} counts as two` : "every digit counts once"}. That's ${all[v]}.`, "ch.isalpha()": `It only counts letters. Spaces, digits and signs don't pass the check, so it's ${all[v]} of the ${chars.length} characters.` }[v]);
      },
      // ord() and chr(): from a letter to its number and back.
      () => {
        const s = rand(2, 24), L = letter(s), k = rand(2, 9);
        return pick([
          () => trace(`ord("A") is 65. What does this print?`, `print(ord("${L}") - ord("A"))`, s, near(s, s + 1, s - 1, 65 + s),
            `ord("${L}") is ${65 + s}, and ${65 + s} - 65 is ${s}. ${L} is letter number ${s + 1}, but A is at 0, so ${L} is at ${s}.`),
          () => trace(`ord("A") is 65. What does this print?`, `print(chr(ord("A") + ${k}))`, letter(k), shuffle([letter(k - 1), letter(k + 1), String(65 + k)]),
            `65 + ${k} is ${65 + k}, and chr() turns that back into a letter. ${k} steps from A is ${letter(k)}: the first step takes you to B.`),
          () => trace("What does this print?", `print(chr(ord("${letter(s - 1)}") + 2))`, letter(s + 1), shuffle([letter(s), letter(s - 1) + "2", letter(s + 2 > 25 ? s - 2 : s + 2)]),
            `ord() gives the number of ${letter(s - 1)}, + 2 goes two further, and chr() turns it back into a letter: ${letter(s)}, then ${letter(s + 1)}.`)
        ])();
      },
      // A note with a word hidden in every second letter.
      () => {
        const w = pick(B.words.filter((x) => x.length === 4)), fill = shuffle("XQZVWJKG".split("")).slice(0, 4).join(""), note = w.split("").map((c, i) => c + fill[i]).join(""), odd = Math.random() < 0.4, text = odd ? w.split("").map((c, i) => fill[i] + c).join("") : note, flip = Math.random() < 0.25;
        const even = text.split("").filter((_, i) => i % 2 === 0).join(""), rest = text.split("").filter((_, i) => i % 2).join(""), want = odd !== flip ? 1 : 0;
        return trace("What does this print?", `note = "${text}"\nout = ""\nfor i in range(len(note)):\n    if i % 2 == ${want}:\n        out = out + note[i]\nprint(out)`, want ? rest : even, shuffle([want ? even : rest, text.slice(0, 4), text.slice(4)]),
          `i % 2 is ${want} for the positions ${want ? "1, 3, 5 and 7" : "0, 2, 4 and 6"}. Position 0 is the first letter, so you get the ${want ? "second, fourth, sixth and eighth" : "first, third, fifth and seventh"}.`);
      },
      // What exactly gets added every time around?
      () => {
        const w = pick(B.words.filter((x) => x.length <= 4)), all = [w.split("").join("-") + "-", w + "-", `${w[w.length - 1]}-`, w.split("").join("-")];
        const [line, right, why] = pick([
          ['out = out + ch + "-"', all[0], "Every time around adds one letter and a dash, the last time too. So there's a dash at the end."],
          ['out = ch + "-"', all[2], `${ic("out")} isn't on the right side of the =, so every letter throws away the one before. Only the last one is left.`],
          ["out = out + ch + ch", w.split("").map((c) => c + c).join(""), "Every letter gets added twice before the loop moves on to the next one. It isn't the whole word twice."]
        ]);
        return trace("What does this print?", `out = ""\nfor ch in "${w}":\n    ${line}\nprint(out)`, right, line.endsWith("ch + ch") ? shuffle([w + w, w, w[w.length - 1].repeat(2)]) : shuffle(all.filter((x) => x !== right)), why);
      },
      // Turning letters into numbers and adding them up.
      () => {
        const w = pick(["CAB", "BAD", "ACE", "FED", "BEG", "DAB", "FAD", "AGE", "HAD", "CAFE"]), right = w.split("").reduce((t, c) => t + spot(c), 0);
        return trace(`A is at 0, B at 1, C at 2. What does this print?`, `total = 0\nfor ch in "${w}":\n    total = total + ord(ch) - ord("A")\nprint(total)`, right, near(right, right + w.length, right + 65 * w.length, spot(w[w.length - 1]), w.length),
          `${w.split("").map((c) => `${c} is ${spot(c)}`).join(", ")}, and that's ${right} together. If you start with A as 1, you get ${right + w.length}.`);
      },
      // How many digits are right and in the right place?
      () => {
        const ds = shuffle("0123456789".split("")), pin = ds.slice(0, 4), g = pick([[0, 2, 1, 3], [0, 1, 3, 9], [1, 0, 2, 9], [0, 9, 8, 2], [3, 1, 2, 0], [9, 1, 0, 8], [0, 1, 9, 2]]), guess = g.map((i) => (i < 4 ? pin[i] : ds[i - 2]));
        const same = guess.filter((c, i) => c === pin[i]).length, any = guess.filter((c) => pin.includes(c)).length;
        return trace("What does this print?", `pin = "${pin.join("")}"\nguess = "${guess.join("")}"\nsame = 0\nfor i in range(4):\n    if guess[i] == pin[i]:\n        same = same + 1\nprint(same)`, same, near(same, any, 4 - same, same + 1, same - 1, 4),
          `It compares position by position. ${same === 1 ? "Only 1 digit is" : `${same} digits are`} right and in the right place${any > same ? `, even though ${any} of them are somewhere in the PIN` : ""}. A lock that tells you this gives its PIN away: you'd need 40 tries at most.`);
      },
      // First one found, then out. What's left in the counter?
      () => {
        const text = pick(["room 7 bay 3", "gate 12", "box 4 row 9", "door 8b", "locker 31", "key 5 of 6"]), i = text.search(/\d/), digits = text.replace(/\D/g, "").length, stop = Math.random() < 0.65;
        return stop
          ? trace("What does this print?", `spot = 0\nfor ch in "${text}":\n    if ch.isdigit():\n        break\n    spot = spot + 1\nprint(spot)`, i, near(i, i + 1, Number(text[i]), text.length, digits, i - 1),
            `The loop counts characters until it meets the first digit, and ${ic("break")} gets out before that one is counted. So spot is ${i}, the position of the ${text[i]}, counting from 0.`)
          : trace("What does this print?", `spot = 0\nfor ch in "${text}":\n    if ch.isdigit():\n        spot = spot + 1\nprint(spot)`, digits, near(digits, i, text.length, Number(text[i]), digits - 1),
            `There's no break, so it goes through all ${text.length} characters, and spot only goes up for a digit. There ${digits === 1 ? "is 1" : `are ${digits}`} of those.`);
      },
      // Which codename gets past a check that only looks at one letter?
      () => {
        const w = pick(["falcon", "otter", "maple", "raven"]), d = rand(2, 9), end = Math.random() < 0.5, mid = `${w.slice(0, 3)}${d}${w.slice(3)}`;
        const bad = pick([end ? `${d}${w}` : `${w}${d}`, mid]), fine = [end ? `${w}${d}` : `${d}${w}`, w];
        return checked(mc(`This should say whether a codename has a digit in it. Which one gets the wrong answer?${py(`${end ? "ch = name[len(name) - 1]" : "ch = name[0]"}\nif ch.isdigit():\n    print("Has a digit")\nelse:\n    print("No digit")`)}`, bad, shuffle(fine),
          `It only looks at the ${end ? "last" : "first"} character. ${bad} has its digit somewhere else, so this says No digit. To be sure, go through all of them with a ${ic("for")}.`),
          [bad, ...fine].map((n) => `name = "${n}"\nprint(${end ? "name[len(name) - 1]" : "name[0]"}.isdigit())`).join("\n"), [bad, ...fine].map((n) => TF(/\d/.test(end ? n[n.length - 1] : n[0]))).join("\n"));
      },
      // A black bar: stars for the letters, everything else stays.
      () => {
        const text = pick(["MEET AT 9", "BAY 7", "CODE 42 OK", "GATE 3, NOW", "PIN IS 81"]), star = text.replace(/[A-Z]/g, "*"), flip = Math.random() < 0.4, want = flip ? text.replace(/\d/g, "#") : star, ch = flip ? "#" : "*";
        const two = shuffle([[`out = "${ch}"`, "throws away everything so far"], [`ch = "${ch}"`, "changes ch, and out never hears about it"], [`out = ch + "${ch}"`, "throws away everything so far"], [`out = out + ch + "${ch}"`, `leaves the ${flip ? "digit" : "letter"} in, so you can still read it`]]).slice(0, 2);
        return gap(`This should print ${ic(want)}. What goes in the gap?`, `out = ""\nfor ch in "${text}":\n    if ch.${flip ? "isdigit" : "isalpha"}():\n        ____\n    else:\n        out = out + ch\nprint(out)`, `out = out + "${ch}"`, two.map((w) => w[0]), want,
          `${ic("out")} has to keep what it has and get one more ${ch}. ${two.map(([l, does]) => `${ic(l)} ${does}.`).join(" ")}`);
      }
    ],
    caesar: [
      // Lock a word by hand, with a letter that goes past Z.
      () => {
        const w = pick(WRAPPERS), top = Math.max(...w.split("").map(spot)), k = rand(Math.max(3, 26 - top), 8);
        return checked(mc(`Lock ${ic(w)} with a Caesar key of ${k}.`, shift(w, k), shuffle([shift(w, -k), shift(w, k - 1), shift(w, k + 1)]),
          `Every letter goes ${k} steps forward, and after Z comes A: ${w.split("").map((c) => `${c} to ${shift(c, k)}`).join(", ")}.`), `${PY_CAESAR}print(caesar("${w}", ${k}))`, shift(w, k));
      },
      // Unlock one by hand.
      () => {
        const k = rand(3, 7), draw = () => shuffle([letter(rand(26 - k, 25)), letter(rand(0, 25)), letter(rand(0, 25))]).join(""), all = (w) => [w, shift(w, k), shift(w, 2 * k), shift(w, 1), shift(w, -1)];
        let code = draw();
        while (!plain(...all(code))) code = draw();
        const c = shift(code, k);
        return checked(mc(`A 3-letter door code was locked with key ${k} and came out as ${ic(c)}. What's the code?`, code, shuffle([shift(c, k), shift(c, 1 - k), shift(c, -k - 1)]),
          `To unlock it, go ${k} steps back, and before A comes Z: ${c.split("").map((x) => `${x} to ${shift(x, -k)}`).join(", ")}.`), `${PY_CAESAR}print(caesar("${c}", -${k}), caesar("${code}", ${k}))`, `${code} ${c}`);
      },
      // (spot + key) % 26, past either end.
      () => {
        const neg = Math.random() < 0.4, s = neg ? rand(0, 4) : rand(18, 25), k = neg ? -(s + rand(1, 6)) : 26 - s + rand(0, 5), right = (((s + k) % 26) + 26) % 26;
        return trace("What does this print?", `spot = ${s}\nkey = ${k}\nprint((spot + key) % 26)`, right, neg ? shuffle([s + k, -(s + k), right + 1 > 25 ? right - 1 : right + 1]) : near(right, s + k, s + k - 25, right - 1, right - 2, 25),
          neg ? `${s} - ${-k} is ${s + k}. % 26 always lands between 0 and 25, so it counts back from 26: 26 - ${-(s + k)} = ${right}. That's how unlocking gets from ${letter(s)} back to ${letter(right)}.`
            : `${s} + ${k} is ${s + k}, and the alphabet ends at 25. % 26 takes off one full round: ${s + k} - 26 = ${right}.`);
      },
      // Which letter shows that % 26 is missing?
      () => {
        const k = rand(2, 6), bad = letter(rand(26 - k, 25)), edge = letter(25 - k), early = letter(rand(0, 10));
        return checked(mc(`Somebody forgot the % 26. With key = ${k}, which letter shows it?${py("new = chr(ord(ch) + key)")}`, bad, shuffle([edge, early]),
          `${bad} plus ${k} goes past Z and turns into a symbol. ${edge} lands right on Z and ${early} is nowhere near it, so both of those look fine.`),
          `key = ${k}\nfor ch in "${bad}${edge}${early}":\n    new = chr(ord(ch) + key)\n    print(new.isalpha())`, "False\nTrue\nTrue");
      },
      // A key over 26 is a small key in disguise.
      () => {
        const K = other([52, 78], () => rand(27, 90)), r = K % 26, q = Math.floor(K / 26);
        return checked(mc(`Somebody thinks a big key is safer and picks ${K}. Which key from 1 to 25 does exactly the same?`, r, near(r, ...[K % 25, K - 25, 26 - r, r + 1, r - 1].filter((v) => v >= 1 && v <= 25)),
          `After 26 steps every letter is back where it started. ${K} is ${q === 1 ? "one full round" : `${q} full rounds`} and then ${r} more, so ${K} % 26 is the real key. There are only 25 of them, however big the number.`),
          `${PY_CAESAR}abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"\nfor key in range(1, 26):\n    if caesar(abc, key) == caesar(abc, ${K}):\n        print(key)`, r);
      },
      // The key that undoes a key.
      () => {
        const k = pick([3, 4, 5, 6, 7, 8, 9, 10, 11, 15, 17, 19, 21, 22]);
        return checked(mc(`A note was locked with key ${k}. Your program can only go forward. Which key from 1 to 25 brings the note back?`, 26 - k, near(26 - k, k, 25 - k, 27 - k),
          `${k} steps and then ${26 - k} more make 26, one full round, and every letter is back. It's the same as going ${k} back.`),
          `${PY_CAESAR}abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"\nfor key in range(1, 26):\n    if caesar(caesar(abc, ${k}), key) == abc:\n        print(key, -${k} % 26)`, `${26 - k} ${26 - k}`);
      },
      // How much work is trying every key?
      () => {
        const w = pick(DISTINCT.concat(["VAULTS", "KEYPAD", "GATE"])), n = w.length;
        return trace("This tries every key on one word. What does it print?", `count = 0\nfor key in range(1, 26):\n    for ch in "${w}":\n        count = count + 1\nprint(count)`, 25 * n, near(25 * n, 26 * n, 25 + n, 24 * n, 25 * 26),
          `range(1, 26) gives the keys 1 to 25. For every key, the loop inside goes through all ${n} letters, so it's 25 * ${n} = ${25 * n}. A computer does that in no time at all.`);
      },
      // Only letters move.
      () => {
        const w = pick(["BAY", "GATE", "DOOR", "ROOM", "DECK", "LAB"]), d = rand(2, 6), k = rand(1, 3), enc = shift(w, k);
        return checked(mc(`A Caesar program moves letters and leaves everything else alone. What does it make of ${ic(`${w} ${d}`)} with key ${k}?`, `${enc} ${d}`, shuffle([`${enc} ${d + k}`, `${enc}${d}`, `${shift(w, -k)} ${d}`]),
          `${w} turns into ${enc}. The space and the ${d} aren't letters, so they stay where they are. That helps whoever wants to crack it: they can see how long the words are.`), `${PY_CAESAR}print(caesar("${w} ${d}", ${k}))`, `${enc} ${d}`);
      },
      // One word you're sure of gives away the key.
      () => {
        const [crib, note] = pick([["THE", "You think the first word is THE."], ["HELLO", "People start a note with HELLO."], ["DEAR", "It's written to somebody, so you guess DEAR."], ["MEET", "You're sure the first word is MEET."]]), k = rand(2, 12), c = shift(crib, k);
        return checked(mc(`A locked note starts with ${ic(c)}. ${note} What's the key?`, k, near(k, 26 - k, k + 1, k - 1),
          `Count from ${crib[0]} to ${c[0]}: ${k} steps. Check it with the next letter: ${crib[1]} to ${c[1]} is ${k} too. ${26 - k} is the way back. One word you can guess is enough to open the whole note.`),
          `${PY_CAESAR}for key in range(1, 26):\n    if caesar("${crib}", key) == "${c}":\n        print(key)`, k);
      },
      // The same letter always turns into the same letter.
      () => {
        const TWIN = "a double letter in the middle and the same letter at both ends", DOUBLE = "a double letter in the middle and two different ends";
        const [w, looks, ...rest] = pick([["NOON", TWIN, "MEET", "GATE"], ["PEEP", TWIN, "FREE", "MOON"], ["DOOR", DOUBLE, "NOON", "LAMP"], ["KEEP", DOUBLE, "OTTO", "BOAT"], ["BALL", "a double letter at the end", "MEET", "FISH"], ["LEVEL", "the same letter at both ends, and the second and fourth match too", "GREEN", "HOTEL"], ["SEVEN", "the same letter in second and fourth place", "HELLO", "MANGO"]]), k = rand(3, 20), c = shift(w, k);
        return checked(mc(`One word of a locked note is ${ic(c)}. You don't have the key yet. Which word can it be?`, w, rest,
          `Caesar turns the same letter into the same letter every time. ${c} has ${looks}, and only ${w} looks like that.`),
          `${PY_CAESAR}for word in ${quoted([w, ...rest])}:\n    fits = False\n    for key in range(1, 26):\n        if caesar(word, key) == "${c}":\n            fits = True\n    print(fits)`, "True\nFalse\nFalse");
      },
      // One row of a table is wrong.
      () => {
        const k = rand(4, 9), late = letter(rand(26 - k, 25)), early = letter(rand(1, 24 - k)), edge = letter(pick([0, 25 - k])), off = Math.random() < 0.6, bad = off ? late : early, fake = off ? letter((spot(late) + k + 1) % 26) : letter(spot(early) + k - 1);
        const rows = [[late, off ? fake : shift(late, k)], [early, off ? shift(early, k) : fake], [edge, shift(edge, k)]].sort((a, b) => (a[0] < b[0] ? -1 : 1));
        return checked(mc(`The key is ${k}. One row is wrong. Which one?${table(["Letter", "Locked"], rows)}`, `The row with ${bad}`, rows.map((r) => r[0]).filter((l) => l !== bad).map((l) => `The row with ${l}`),
          off ? `After Z comes A, and that's a step like any other. ${k} steps from ${late} is ${shift(late, k)}, so ${fake} is one too far.`
            : `${k} steps from ${early} is ${shift(early, k)}. You get ${fake} if you count ${early} itself as step 1.`),
          `${PY_CAESAR}${rows.map(([a, b]) => `print(caesar("${a}", ${k}) == "${b}")`).join("\n")}`, rows.map(([a]) => TF(a !== bad)).join("\n"));
      },
      // Locking it twice doesn't help.
      () => {
        const a = rand(4, 20), b = other([a, 26 - a], () => rand(5, 21)), r = (a + b) % 26;
        if (Math.random() < 0.4) return checked(mc(`A note gets locked with key ${a}, and then the locked note gets locked again with key ${b}. How many keys do you have to try at most to read it?`, "25", shuffle(["625", "50", "650"]),
          `${a} steps and then ${b} more are ${a + b} steps, and that's one single shift again. So it's still one of 25 keys. Doing a weak lock twice doesn't make it strong.`),
          `${PY_CAESAR}abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"\nseen = {}\nfor a in range(1, 26):\n    for b in range(1, 26):\n        seen[caesar(caesar(abc, a), b)] = True\nprint(len(seen) - 1)`, 25);
        return checked(mc(`A note gets locked with key ${a}, and then the locked note gets locked again with key ${b}. Which single key does the same?`, r, shuffle([a + b > 25 ? a + b - 25 : a + b + 1, Math.abs(b - a), (a * b) % 26, r + 1, r + 2, r - 1].filter((v) => v !== r && v > 0 && v < 26)),
          `${a} + ${b} is ${a + b}${a + b > 25 ? `, and % 26 leaves ${r}` : ""}. Two shifts are one bigger shift, so locking it twice doesn't make it any harder to crack.`),
          `${PY_CAESAR}abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"\nfor key in range(1, 26):\n    if caesar(abc, key) == caesar(caesar(abc, ${a}), ${b}):\n        print(key)`, r);
      },
      // Two of these only look secret.
      () => {
        const w = pick(["MEET", "GATE", "LATE", "HELP", "CAKE", "HIDE", "BOAT"]), k = rand(3, 11), back = w.split("").reverse().join(""), nums = w.split("").map((c) => spot(c) + 1).join("-"), c = shift(w, k);
        return checked(mc("Three notes say the same word. Two of them anybody can read, with no key at all. Which one is really locked?", c, [back, nums],
          `${back} is ${w} backwards, and ${nums} is ${w} with A as 1. Once you know the trick there's no secret left. For ${c} you need the key, and it's ${k}.`),
          `${PY_CAESAR}print(caesar("${c}", -${k}))\nout = ""\nfor ch in "${back}":\n    out = ch + out\nprint(out)\nout = ""\nfor n in "${nums}".split("-"):\n    out = out + chr(int(n) + 64)\nprint(out)`, `${w}\n${w}\n${w}`);
      },
      // What one more bit does to a real key.
      () => {
        const n = pick([8, 16, 40, 56, 64, 128]), k = rand(2, 6);
        return checked(mc(`A real key is made of bits, and ${n} bits make ${pow(2, n)} keys. A new version has ${n + k} bits. How many times as many keys is that?`, `${2 ** k} times`, near(2 ** k, k, 2 * k, k * k, 2 ** (k + 1), 2 ** (k + 2)).map((v) => `${v} times`),
          `Every bit doubles the number of keys. ${k} more bits double it ${k} times: 2 ** ${k} = ${2 ** k}. Caesar has 25 keys, and the locks on real websites use 2 ** 128 or more.`), `print(2 ** ${n + k} // 2 ** ${n}, "times")`, `${2 ** k} times`);
      }
    ],

    // ===== Week 4: def, return, in with a list you're given =====
    functions: [
      // The values go into the names in order.
      () => {
        if (Math.random() < 0.5) {
          const [a, b] = pick([[2, 5], [5, 2], [2, 3], [3, 2], [10, 3], [3, 4], [4, 3], [10, 2], [2, 6]]);
          return trace("What does this print?", `def count(choices, length):\n    return choices ** length\n\nprint(count(${a}, ${b}))`, num(a ** b).replace(/,/g, ""), shuffle([b ** a, a * b]),
            `The values go in by order: choices is ${a} and length is ${b}, so it's ${a} ** ${b} = ${a ** b}. The other way round you'd get ${b} ** ${a} = ${b ** a}.`);
        }
        const [what, a, b] = pick([["4-digit PINs", 10, 4], ["6-digit PINs", 10, 6], ["codes with 5 small letters", 26, 5], ["codes with 3 small letters", 26, 3], ["passwords with 8 small letters", 26, 8]]);
        const two = shuffle([[`count(${b}, ${a})`, `works out ${b} ** ${a}`], [`count(${a} ** ${b})`, "only hands over one value, and the function needs two"], [`count(${a} * ${b})`, "only hands over one value, and the function needs two"]]).slice(0, 2);
        return checked(mc(`Which call tells you how many ${what} there are?${py("def count(choices, length):\n    return choices ** length")}`, `count(${a}, ${b})`, two.map((w) => w[0]),
          `The values go in by order. choices comes first, and every spot has ${a}. length comes second, and that's ${b}. ${two[0][1] === two[1][1] ? "The other two only hand over one value, and the function needs two." : two.map(([l, does]) => `${ic(l)} ${does}.`).join(" ")}`),
          `def count(choices, length):\n    return choices ** length\n\nprint(count(${a}, ${b}) == ${a ** b}, count(${b}, ${a}) == ${a ** b})`, "True False");
      },
      // return hands it back, print only shows it.
      () => {
        const a = rand(2, 9), b = rand(2, 9), ret = Math.random() < 0.45, v = a * b;
        return trace("What does this print?", `def area(w, h):\n    ${ret ? "return w * h" : "print(w * h)"}\n\nx = area(${a}, ${b})\nprint(x)`, ret ? `Only ${v}` : `${v}, then None`, shuffle([`${v}, then None`, `${v}, then ${v}`, `Only ${v}`]),
          ret ? `${ic("return")} hands ${v} back without printing it. x keeps it, and the last line prints it once.`
            : `The function prints ${v}, but it doesn't hand anything back. So x is None, and that's what the last line prints.`,
          { out: ret ? `${v}` : `${v}\nNone` });
      },
      // Nothing inside a def runs until somebody calls it.
      () => {
        const calls = rand(0, 2), after = Math.random() < 0.5, all = calls * (after ? 2 : 1) + 1, body = ["warn(2)", "warn(1)"].slice(0, calls);
        return trace("How many lines does this print?", lines("def warn(n):", '    print("Tries left:", n)', after ? '    print("Careful")' : null, "", 'print("Start")', ...body), all, near(all, all + (after ? 2 : 1), all - 1, calls + 2, calls + 1, calls, after ? 3 : 2, calls + (after ? 4 : 3)),
          calls ? `Start is one line. Every call prints ${after ? "2 more" : "1 more"}, and there${calls === 1 ? "'s 1 call" : " are 2 calls"}. The def itself prints nothing, it only says what warn does.`
            : "Nobody ever calls warn, so nothing inside it runs. Only Start gets printed.",
          { out: lines("Start", ...["Tries left: 2", "Tries left: 1"].slice(0, calls).flatMap((l) => (after ? [l, "Careful"] : [l]))) });
      },
      // A return inside the loop ends everything at the first letter.
      () => {
        const w = pick(["maple", "otter", "river", "lamp"]), d = rand(2, 9), bug = Math.random() < 0.6, text = Math.random() < 0.12 ? "" : pick([`${d}${w}`, `${w}${d}`, `${w}${d}`, w, `${w.slice(0, 2)}${d}${w.slice(2)}`]);
        const has = /\d/.test(text), first = /^\d/.test(text);
        return trace("What does this print?", lines("def has_digit(text):", "    for ch in text:", "        if ch.isdigit():", "            return True", bug ? "        else:" : null, bug ? "            return False" : "    return False", "", `print(has_digit("${text}"))`), bug ? (text === "" ? "None" : TF(first)) : TF(has), shuffle(["True", "False", "None"]),
          bug ? (text === "" ? "There's no text, so the loop never runs and the function gets to its end without a return. Then you get None."
            : `${ic("return")} ends the function right there, and here it returns either way. So it only ever looks at ${ic(text[0])}, and the answer is ${TF(first)}${has && !first ? ", even though there's a digit later" : ""}.`)
            : (has ? `It goes through the letters and returns True as soon as it gets to the ${d}.` : "It goes through all the letters and finds no digit. Only then does it get to the last line, and that returns False."));
      },
      // The call inside goes first.
      () => {
        const x = rand(3, 9), y = rand(2, 4), outer = Math.random() < 0.5;
        return trace("What does this print?", lines("def add(n):", `    return n + ${y}`, "", "def double(n):", "    return n * 2", "", outer ? `print(double(add(${x})))` : `print(add(double(${x})))`),
          outer ? 2 * (x + y) : 2 * x + y, outer ? near(2 * (x + y), 2 * x + y, x + y, (x + y) ** 2, 2 * x * y) : near(2 * x + y, 2 * (x + y), 2 * x * y, 2 * x, x + y),
          outer ? `The call inside goes first. add(${x}) gives back ${x + y}, and double makes that ${2 * (x + y)}.`
            : `The call inside goes first. double(${x}) gives back ${2 * x}, and add makes that ${2 * x + y}.`);
      },
      // A function that answers True or False, used in an if.
      () => {
        const L = 15 + pick([-1, 0, 1]), w = pick(["otter-lamp", "maple-fog", "river-clam"]), pw = `${w}-${"73926481".slice(0, L - w.length - 1)}`, ok = L >= 15;
        return trace("What does this print?", lines("def long_enough(pw):", "    return len(pw) >= 15", "", `pw = "${pw}"`, "if long_enough(pw):", '    print("Fine by itself")', "else:", '    print("Needs a second step")'), ok ? "Fine by itself" : "Needs a second step", shuffle(["Fine by itself", "Needs a second step", ok ? "True" : "False"]),
          `It has ${L} characters, and both dashes count. So the function hands ${TF(ok)} back to the ${ic("if")}. That uses it up, so you never see True or False.`);
      },
      // Called too early, or a function with nothing to hand back.
      () => {
        const n = rand(3, 9), v = pick(["early", "none", "none", "fine"]), says = (x) => `It prints ${x} and nothing else`, dies = `It prints ${2 * n} and then stops`;
        if (v === "early") {
          return trace("What happens when you run this?", lines(`print(double(${n}))`, "", "def double(n):", "    return n * 2"), "It stops with a NameError", [says(2 * n), "It prints None"],
            `Python starts at the top. On line 1 nobody has told it yet what double is, because the ${ic("def")} comes later.`, { error: "NameError", line: 1 });
        }
        const ret = v === "fine";
        return trace("What happens when you run this?", lines("def double(n):", ret ? "    return n * 2" : "    print(n * 2)", "", `x = double(${n})`, "print(x + 1)"), ret ? says(2 * n + 1) : dies, shuffle([says(2 * n + 1), dies, `It prints ${2 * n} and then ${2 * n + 1}`]),
          ret ? `double hands back ${2 * n} without printing it. x keeps it, and the last line prints ${2 * n} + 1.`
            : `The function prints ${2 * n} but hands nothing back, so x is None. ${ic("None + 1")} is a TypeError. It needs ${ic("return")}.`,
          ret ? { out: `${2 * n + 1}` } : { out: `${2 * n}`, error: "TypeError", line: 5 });
      },
      // in only finds an exact match.
      () => {
        const [a, b] = shuffle(COMMON).slice(0, 2), up = Math.random() < 0.5, L = (x) => (up ? x.toUpperCase() : x);
        const [x, y] = pick([[cap(a), `${a}1`], [a, `${a}1`], [`${b}!`, b], [cap(b), b]]), is = (v) => [L("123456"), L(a), L(b)].includes(up ? v.toUpperCase() : v);
        return trace("What does this print?", lines(`common = ["123456", "${L(a)}", "${L(b)}"]`, "", "def is_common(pw):", `    return pw${up ? ".upper()" : ""} in common`, "", `print(is_common("${x}"))`, `print(is_common("${y}"))`), `${TF(is(x))}, then ${TF(is(y))}`, shuffle(["True, then True", "True, then False", "False, then True", "False, then False"]),
          `${ic("in")} only finds something that matches exactly. ${[x, y].map((v) => (is(v) ? `${v} is in there${up && v !== L(v) ? " once it's in capitals" : ""}` : `${v} isn't in there, because of the ${/[!1]$/.test(v) ? `${v.slice(-1)} at the end` : "capital letter"}`)).join(". ")}.`, { out: `${TF(is(x))}\n${TF(is(y))}` });
      },
      // Do two functions do the same job?
      () => {
        const N = pick([8, 10, 12, 15, 15]), [line, tail, right, why, diff] = pick([
          [`    if len(pw) >= ${N}:`, "    return False", "Yes, always", `${ic("a")} works out True or False and hands it back. ${ic("b")} takes the long way round and gets the same answer every time.`, null],
          [`    if len(pw) > ${N}:`, "    return False", `No, not for exactly ${N} characters`, `${ic(`${N} >= ${N}`)} is True and ${ic(`${N} > ${N}`)} is False. For every other length they agree, and that's why nobody notices.`, N],
          [`    if len(pw) >= ${N}:`, null, "No, not for short passwords", `If the password is too short, ${ic("b")} gets to its end without a return, and then you get None. ${ic("a")} says False.`, N - 1]
        ]);
        const a = `def a(pw):\n    return len(pw) >= ${N}`, b = lines("def b(pw):", line, "        return True", tail);
        return checked(mc(`Do ${ic("a")} and ${ic("b")} always give the same answer?${py(`${a}\n\n${b}`)}`, right, shuffle(["Yes, always", `No, not for exactly ${N} characters`, "No, not for short passwords"]), why),
          `${a}\n\n${b}\n\nfor n in range(0, 30):\n    if a("x" * n) != b("x" * n):\n        print(n)`, diff === null ? "" : diff === N ? N : Array.from({ length: N }, (_, i) => i).join("\n"));
      },
      // Which test catches the mistake?
      () => {
        if (Math.random() < 0.5) {
          const m = rand(2, 5), x = rand(1, 59), y = rand(1, 4) * 60 + rand(10, 50), test = (s) => `minutes(${s}) == ${Math.ceil(s / 60)}`, good = [(m - 1) * 60 + x === m * 60 ? 61 : (m - 1) * 60 + x, y === (m - 1) * 60 + x ? y + 1 : y];
          return checked(mc(`This should round up to full minutes, so 61 seconds make 2. All three tests are right. Which one shows the mistake?${py("def minutes(seconds):\n    return seconds // 60 + 1")}`, test(m * 60), good.map(test),
            `${m * 60} seconds are exactly ${m} minutes, and ${m * 60} // 60 + 1 is ${m + 1}. With anything left over the + 1 is right. Try a number that comes out even, and 0 too.`),
            `def minutes(seconds):\n    return seconds // 60 + 1\n\n${[m * 60, ...good].map((s) => `print(${test(s)})`).join("\n")}`, "False\nTrue\nTrue");
        }
        const n = rand(3, 9);
        return checked(mc(`This should multiply a number by itself. All three tests are right. Which one shows the mistake?${py("def square(n):\n    return n * 2")}`, `square(${n}) == ${n * n}`, ["square(2) == 4", "square(0) == 0"],
          `2 * 2 is 4 and 0 * 2 is 0, so those two come out right by luck. ${n} * 2 is ${n * 2}, and it should be ${n * n}. 0 and 2 are bad numbers to test with.`),
          `def square(n):\n    return n * 2\n\nprint(square(${n}) == ${n * n})\nprint(square(2) == 4)\nprint(square(0) == 0)`, "False\nTrue\nTrue");
      },
      // Which line has the mistake?
      () => {
        const text = pick(["a1b2c3", "7x42", "r2d2k9", "90210x"]), all = text.replace(/\D/g, "").length, good = ["def count_digits(text):", "    n = 0", "    for ch in text:", "        if ch.isdigit():", "            n = n + 1", "    return n"], v = pick(["return", "reset", "set"]);
        const src = good.slice(), bad = { return: 6, reset: 3, set: 5 }[v];
        if (v === "return") src[5] = "        return n";
        if (v === "reset") { src[1] = "    for ch in text:"; src[2] = "        n = 0"; }
        if (v === "set") src[4] = "            n = 1";
        let t = 0;
        if (v === "return") t = /\d/.test(text[0]) ? 1 : 0; else if (v === "reset") t = /\d/.test(text[text.length - 1]) ? 1 : 0; else t = 1;
        const call = `\n\nprint(count_digits("${text}"))`;
        return trace(`This should count the digits. For ${ic(text)} it gives ${t}, and it should be ${all}. Which line is wrong?`, numbered(src.join("\n")), `Line ${bad}`, shuffle([2, 3, 4, 5, 6].filter((l) => l !== bad)).map((l) => `Line ${l}`), {
          return: "Line 6 is indented so far that it's part of the loop. The function returns after the very first character. It has to line up with the for on line 3.",
          reset: "Line 3 is inside the loop, so n goes back to 0 for every character. It has to come before the loop.",
          set: `Line 5 puts a 1 in n every time. To count up, it has to be ${ic("n + 1")}.`
        }[v], { code: src.join("\n") + call, out: t, also: [{ code: good.join("\n") + call, out: all }] });
      },
      // The first one that fits, or a word that says there was none.
      () => {
        const a = pick(["room 7 bay 3", "gate 12", "box 4 row 9", "locker 31"]), b = pick(["lobby", "roof", "exit"]), d = a.match(/\d/)[0], last = a.replace(/\D/g, "").slice(-1), swap = Math.random() < 0.4, x = swap ? b : a, y = swap ? a : b, r = (t) => (t === a ? d : "none");
        return trace("What does this print?", lines("def first_digit(text):", "    for ch in text:", "        if ch.isdigit():", "            return ch", '    return "none"', "", `print(first_digit("${x}"))`, `print(first_digit("${y}"))`), `${r(x)}, then ${r(y)}`, shuffle([x === a ? `${last}, then none` : `none, then ${last}`, x === a ? `${d}, then None` : `None, then ${d}`, "none, then none"]),
          `${ic("return")} ends the function at the first digit, so ${a} gives ${d}. In ${b} there's no digit, so the loop runs out and the last line returns the word none.`, { out: `${r(x)}\n${r(y)}` });
      }
    ],
    passwords: [
      // Which line counts them?
      () => {
        const L = rand(6, 12), w = rand(3, 6);
        if (Math.random() < 0.25) {
          return checked(mc(`A password is ${w} words, and each one is picked at random from a list of 7,776 words. Which line counts how many there are?`, `7776 ** ${w}`, shuffle([`7776 * ${w}`, `${w} ** 7776`, `26 ** ${w}`]),
            `Every word has 7,776 choices, and the choices multiply: 7776 ** ${w}. It's the same math as with letters, with whole words in place of them.`), `print(7776 ** ${w} == ${Array(w).fill("7776").join(" * ")})`, "True");
        }
        const [desc, parts] = pick([["a small letter or a digit", [26, 10]], ["a small or a capital letter", [26, 26]], ["a small letter, a capital or a digit", [26, 26, 10]], ["a letter (small or capital), a digit or one of 32 symbols", [52, 10, 32]]]), pool = parts.reduce((a, b) => a + b, 0);
        return checked(mc(`A password has ${L} random characters. Each one is ${desc}. Which line counts how many there are?`, `${pool} ** ${L}`, shuffle([parts.map((p) => `${p} ** ${L}`).join(" + "), `${pool} * ${L}`, `${L} ** ${pool}`]),
          `Every spot can be any of ${parts.join(" + ")} = ${pool}, and the spots multiply: ${pool} ** ${L}. If you add up separate powers, you only count passwords made of one kind.`), `print(${parts.join(" + ")}, ${pool} ** ${L} == ${Array(L).fill(pool).join(" * ")})`, `${pool} True`);
      },
      // More letters, or more kinds of letters?
      () => {
        const n = rand(6, 10), k = pick([2, 3]);
        return pick([
          () => checked(mc(`A password has ${n} random small letters. You add ${k} more. How many times as many passwords are there now?`, `${num(26 ** k)} times`, near(26 ** k, 26 * k, k, 26 ** (k + 1), 52 ** k).map((v) => `${num(v)} times`),
            `Every letter you add multiplies by 26. ${k} of them make ${k === 2 ? "26 * 26" : "26 * 26 * 26"} = ${num(26 ** k)}.`), `print(f"{26 ** ${n + k} // 26 ** ${n}:,} times")`, `${num(26 ** k)} times`),
          () => checked(mc(`A password has ${n} random small letters, 26 choices each. Now capitals are allowed too, so it's 52 each. How many times as many passwords are there?`, `${num(2 ** n)} times`, near(2 ** n, 2, 2 * n, 2 ** (n + 2), 26 ** 2, 52 * n).map((v) => `${num(v)} times`),
            `Every spot has twice as many choices, and there are ${n} spots. 2 times 2 times 2, ${n} times over, is 2 ** ${n} = ${num(2 ** n)}.${n < 10 ? " Two more small letters would get you even more, 676 times." : ""}`), `print(f"{52 ** ${n} // 26 ** ${n}:,} times")`, `${num(2 ** n)} times`)
        ])();
      },
      // From a big number to a time you can picture.
      () => {
        const [pool, len, what] = pick([[26, 8, "8 small letters"], [26, 9, "9 small letters"], [26, 10, "10 small letters"], [26, 11, "11 small letters"], [36, 8, "8 small letters or digits"], [62, 8, "8 letters or digits"], [62, 9, "9 letters or digits"], [10, 12, "12 digits"]]), total = pool ** len, t = total / 1e9;
        return checked(mc(`${cap(what)}, all random, make ${num(total)} passwords. Say a thief has the list and gets a billion guesses a second. How long until every one of them is tried?`, span(t), shuffle([span(t * 1000), span(t / 1000), span(t * 60)].filter((s) => s !== span(t))),
          `Take off 9 digits: ${num(Math.floor(t))} seconds, and that's ${span(t)}. ${pool === 10 ? "One more digit makes it 10 times as long." : `One more character makes it ${pool} times as long.`}`), `print(${pool} ** ${len} // 10 ** 9)`, Math.floor(t));
      },
      // What falls first, what holds out longest?
      () => {
        const a = pick(DRESSED), b = pick(RANDOM8), c = pick(PHRASES), first = Math.random() < 0.5;
        return mc(`A list of passwords leaked. Somebody runs every guess they have against it. Which one ${first ? "do they get first" : "holds out the longest"}?`, first ? a : c, shuffle(first ? [b, c] : [a, b]), first
          ? `${a} is a common password with a few things stuck on, and programs try those before anything else. The others have to be found one guess at a time.`
          : `Four random words make 7776 ** 4, over 3,000 trillion. ${b} is 26 ** 8, about 209 billion. ${a} has capitals and digits and still goes first, because it starts from a common word.`);
      },
      // A checker that only looks at the length.
      () => {
        const a = pick(DRESSED_LONG), b = pick(SYMBOL10), c = pick(PHRASES);
        return checked(mc(`A checker says Strong to anything with 15 characters or more. Which one does it say Strong to, and shouldn't?`, a, shuffle([b, c]),
          `${a} has ${a.length} characters, but it's a common password with digits behind it, and those get tried first. ${c} has earned its Strong. ${b} is too short for this checker.`), [a, b, c].map((p) => `print(len("${p}") >= 15)`).join("\n"), "True\nFalse\nTrue");
      },
      // Which protection works against which attack?
      () => {
        const s = brand(pick(MINE)), [q, right, wrongs, why] = pick([
          [`${s}'s passwords leak, yours too. What keeps a thief out of your other accounts?`, "A different password on every site", ["One very long password for all of them", "Writing a as @ and o as 0"], `They'll try your ${s} password everywhere else, with your email. If it doesn't work anywhere else, one leak stays one leak.`],
          [`Somebody already has the right password for your ${s} account. What can still stop them?`, "A code on your phone", ["A lock after 5 wrong tries", "A password with symbols in it"], "They don't have to guess, so the lock never goes off. The code is one thing they don't have. Never pass it on."],
          [`Somebody sits at the ${s} login page and tries one password after another. What slows them down the most?`, "A lock after 5 wrong tries", ["A slower hash on the password list", "A password manager"], "Without a limit a program can try thousands. The hash only matters once somebody has the list, and your password manager can't stop anyone from typing."],
          ["You need a different random password for 30 sites. How do you do that?", "Let a password manager do it", ["Use one good one and add the site's name", "Change the last digit for every site"], "With a pattern, one leak is enough to work out the others. A password manager makes 30 that have nothing to do with each other, and the only one you have to remember is its own."],
          [`Your ${s} password has 20 random characters. Then ${s} leaks its list, and nobody ever hashed it. How long does yours hold out?`, "Not at all, they can read it", ["Years, even at a billion guesses a second", "Until they get to 20 characters"], "Length only helps when they have to guess. Without a hash the list shows every password the way you typed it. Change it there and everywhere else you use it."],
          [`A list of hashes gets stolen from ${s}. Every account has its own salt. What does the salt stop?`, "Testing one guess on everybody at once", ["Guessing the password of one account, yours too", "Seeing which account a hash belongs to"], "With a salt, every guess has to be hashed again for every single account. But they can still pick yours and guess away, so a weak password falls anyway."]
        ]);
        return mc(q, right, shuffle(wrongs), why);
      },
      // The math is only true for random characters.
      () => {
        const n = pick([10, 11, 12]), rnds = { 10: ["xk4vq9zt2m", "h7wqz3np5c"], 11: ["m9xq4zk7vtc", "r5jw8pn3hqz"], 12: ["vq8n3xzk5jtw", "p4hz9wkc7rmx"] }, words = { 10: ["iloveyou22", "password99", "sunshine12"], 11: ["football123", "password123", "sunshine101"], 12: ["iloveyou2024", "qwertyuiop12", "password1234"] }, ok = Math.random() < 0.5;
        const r = pick(rnds[n]), two = shuffle(words[n]).slice(0, 2), q = ok
          ? mc(`There are ${pow(36, n)} passwords made of ${n} small letters and digits. Which of these really takes about that many guesses?`, r, two, `36 ** ${n} only counts if every character was picked at random. ${two[0]} and ${two[1]} start from something everybody uses, so they go in the first few million guesses.`)
          : mc(`All three have ${n} characters, and ${pow(36, n)} says they're equally good. Which one does that math get wrong?`, two[0], rnds[n], `The math only works if every character was picked at random. ${two[0]} starts from something everybody uses, so programs get to it in the first few million guesses.`);
        return checked(q, `print(${q.options.map((o) => `len("${o}")`).join(", ")})`, `${n} ${n} ${n}`);
      },
      // How many guesses does a login page give away?
      () => {
        const t = pick([3, 5, 10]), m = pick([10, 15, 20, 30]), right = t * (60 / m) * 24;
        return trace(`After ${t} wrong tries a login page makes you wait ${m} minutes. How many guesses is that in a day, at most?`, `tries = ${t}\nminutes = ${m}\nprint(tries * (60 // minutes) * 24)`, num(right).replace(/,/g, ""), shuffle([t * 24, t * (60 / m), t * m * 24, t * 60 * 24].filter((x) => x !== right)),
          `60 // ${m} is ${60 / m}, so you get ${60 / m} rounds of ${t} an hour, and a day has 24 hours. With a stolen list and a fast hash it's about a billion in one second. That's why the list is worth so much.`);
      },
      // A slow hash makes the same job take forever.
      () => {
        const [pool, len, what] = pick([[26, 7, "7 random small letters"], [26, 8, "8 random small letters"], [36, 7, "7 random letters or digits"], [10, 10, "10 random digits"], [26, 9, "9 random small letters"]]), total = pool ** len, slow = total / 8000, fast = total / 1e9;
        return checked(mc(`${cap(what)} make ${num(total)} passwords. A good hash is slow on purpose: say 8,000 guesses a second. How long until every one of them is tried?`, span(slow), shuffle([span(fast), span(slow / 60), span(slow * 24), span(slow * 1000)].filter((x) => x !== span(slow))),
          `${num(total)} // 8000 is ${num(Math.floor(slow))} seconds, and that's ${span(slow)}. With a fast hash it's a billion a second, and the same job takes ${span(fast)}. The password is the same, the site did a better job.`), `print(${pool} ** ${len} // 8000, 10 ** 9 // 8000)`, `${Math.floor(slow)} 125000`);
      },
      // The same hash means the same password, unless there's a salt.
      () => {
        const [a, b, c] = shuffle(CREW), [p, q2] = shuffle(["dragon", "otter-7", "maplefog", "sunshine"]), v = rnd(3);
        if (v === 0) return checked(mc(`A list leaked, and it has no salt. You find out that ${a}'s password is ${p}. Whose password do you know now?${table(["Who", "Hash"], shuffle([[a, toyHash(p)], [b, toyHash(p)], [c, toyHash(q2)]]))}`, `${a}'s and ${b}'s`, shuffle([`Only ${a}'s`, "All three", `${a}'s and ${c}'s`]),
          `${a} and ${b} have the same hash, and the same hash means the same password. With a salt, every account would look different, even with the same password.`), `${PY_HASH}print(toy_hash("${p}"), toy_hash("${q2}"))`, `${toyHash(p)} ${toyHash(q2)}`);
        if (v === 1) return checked(mc(`${a} and ${b} picked the same password without knowing it. On this site every account gets its own salt. What do you see in the leaked list?`, "Two different hashes", ["The same hash twice", "The password, twice"],
          `The salt gets mixed in before the hashing, so the same password comes out different for every account. Nobody can see that ${a} and ${b} have the same one.`), `${PY_HASH}print(toy_hash("x1" + "${p}") == toy_hash("k9" + "${p}"))`, "False");
        const g = shuffle(COMMON).slice(0, 3), hit = g[2];
        return checked(mc(`You have this hash: ${ic(toyHash(hit))}. How do you find the password behind it?`, "Hash lots of guesses and compare", ["Run the hash function backwards", "Look for the key that unlocks it"],
          `A hash only goes one way, and there's no key. But the same password always gives the same hash. So you hash ${g[0]}, ${g[1]}, ${g[2]} and so on, until one matches.`), `${PY_HASH}for guess in ${quoted(g)}:\n    if toy_hash(guess) == "${toyHash(hit)}":\n        print(guess)`, hit);
      },
      // One password in two places.
      () => {
        const names = shuffle(["GameHub", "SchoolMail", "MyBank", "QuickMail"]), [x, y] = shuffle(["otterlamp", "maplefog7", "riverclam", "cometsky8"]), open = names[1], safe = names[2], diff = names[3];
        return mc(`${names[0]}'s passwords leaked. Which of your other accounts can a thief get into right away?${table(["Site", "You log in with"], shuffle([[names[0], x], [open, x], [safe, `${x} + a code`], [diff, y]]))}`, open, shuffle([safe, diff]),
          `${open} has the same password and nothing else in the way. ${safe} has the same one too, but asks for a code the thief doesn't have. ${diff} has its own password. The thief knows ${x} now, so change it on all three.`);
      },
      // What the US standard from 2025 says yes to.
      () => {
        const no = "no second step", yes = "with a second step";
        const good = [[`9 random characters, ${yes}`, "9 characters are enough with a second step"], [`16 small letters, ${no}`, "16 characters are enough by themselves, and they don't need digits or symbols"], [`4 random words, 21 characters, ${no}`, "21 characters are enough by themselves, and nobody has to add symbols"]];
        const bad = [[`12 random characters, ${no}`, "12 characters would need a second step"], [`iloveyou, ${yes}`, "Everybody's list has iloveyou on it, and a second step doesn't change that"], [`R7#k, ${yes}`, "4 characters are too short, symbols or not"], [`Pa$$w0rd, ${no}`, "Pa$$w0rd has 8 characters and no second step, and it's on the lists too"]];
        const pass = Math.random() < 0.6, r = pick(pass ? good : bad), w = shuffle(pass ? bad : good).slice(0, 2);
        return mc(`The US password standard from 2025 says 15 characters, or 8 with a second step, and nothing from the lists of common passwords. Which one ${pass ? "is fine" : "isn't fine"}?`, r[0], w.map((x) => x[0]), `${r[1]}. ${pass ? `${w[0][1]}. ${w[1][1]}.` : "It doesn't ask for capitals, digits or symbols. Long and unusual is what counts."}`);
      },
      // The same rule as code. Which return do you get?
      () => {
        const [a, b] = shuffle(COMMON).slice(0, 2), [pw, step, right, why] = pick([
          [a, true, "Weak", `${a} is in the list, so the function returns Weak right away. It never looks at the length or the second step.`],
          ["otter-lamp", true, "Fine", "It isn't in the list and it has 10 characters, not 15. But 8 are enough with a second step."],
          ["otter-lamp", false, "Too short", "It has 10 characters. That would be enough with a second step, but there isn't one, so it gets to the last line."],
          ["maple-fog-river", false, "Fine", "It isn't in the list and it has exactly 15 characters, and >= counts the 15 too. So the second step doesn't matter."],
          [`${a}1`, true, a.length + 1 >= 8 ? "Fine" : "Too short", `The 1 is enough to get past the list, because ${ic("in")} wants an exact match. ${a.length + 1 >= 8 ? "That's a hole in this checker: the first thing people try after " + a + " is " + a + "1." : `Then it has ${a.length + 1} characters, and that's too short even with a second step.`}`]
        ]);
        return trace("What does this print?", lines(`common = ["123456", "${a}", "${b}"]`, "def rate(pw, second_step):", "    if pw in common:", '        return "Weak"', "    if len(pw) >= 15:", '        return "Fine"', "    if len(pw) >= 8 and second_step:", '        return "Fine"', '    return "Too short"', "", `print(rate("${pw}", ${TF(step)}))`), right, shuffle(["Weak", "Fine", "Too short"]), why);
      }
    ],

    // ===== Week 5: lists, split, dictionaries =====
    lists: [
      // append puts it at the end, -1 is the last one.
      () => {
        const l = shuffle(FLAGS).slice(0, 4), x = l.pop();
        return trace("What does this print?", `flags = ${quoted(l)}\nflags.append("${x}")\nprint(len(flags), flags[-1])`, `4 ${x}`, shuffle([`3 ${l[2]}`, `4 ${l[2]}`, `4 ${l[0]}`, `3 ${x}`]),
          `append puts "${x}" at the end, so there are 4 now. flags[-1] is the last one in the list, and that's the new one.`);
      },
      // The last position is len - 1.
      () => {
        const n = rand(3, 4), codes = shuffle([17, 23, 38, 41, 56, 62, 74, 89]).slice(0, n), v = pick(["over", "last", "mid"]), i = { over: `len(codes)`, last: "len(codes) - 1", mid: "len(codes) - 2" }[v], right = { over: null, last: codes[n - 1], mid: codes[n - 2] }[v];
        return trace("What happens when you run this?", `codes = ${quoted(codes)}\nprint(codes[${i}])`, right === null ? "It stops with an IndexError" : `It prints ${right}`, shuffle(["It stops with an IndexError", `It prints ${codes[n - 1]}`, `It prints ${codes[n - 2]}`, n > 3 ? `It prints ${codes[n - 3]}` : "It stops with an IndexError"]),
          right === null ? `There are ${n} numbers, at positions 0 to ${n - 1}. Position ${n} doesn't exist. The last one is at ${ic("len(codes) - 1")}.`
            : `There are ${n} numbers, at positions 0 to ${n - 1}. ${n} - ${v === "last" ? 1 : 2} is ${v === "last" ? n - 1 : n - 2}, and that's where the ${right} is.`,
          right === null ? { error: "IndexError" } : { out: String(right) });
      },
      // Get the site out of a link.
      () => {
        const s = pick(SITES), e = pick(EVIL.filter((x) => x.length < 20)), link = Math.random() < 0.6 ? `https://${s}.${e}/${pick(["login", "reset"])}` : `https://${pick(["help", "my", "accounts"])}.${s}/${pick(PAGES)}`, host = link.split("/")[2], parts = host.split(".");
        return trace("What does this print?", `link = "${link}"\nhost = link.split("/")[2]\nparts = host.split(".")\nprint(parts[-2] + "." + parts[-1])`, lastTwo(link), shuffle([`${parts[0]}.${parts[1]}`, host, parts.slice(-3).join(".")].filter((x) => x !== lastTwo(link))),
          `host is ${host}. Cut at the dots, its last two parts are ${parts[parts.length - 2]} and ${parts[parts.length - 1]}. For most addresses that's the site you'd land on.`);
      },
      // split("/") leaves an empty piece between the two slashes.
      () => {
        const s = pick(SITES), path = shuffle(PAGES).slice(0, rand(1, 2)), link = `https://${s}/${path.join("/")}`, n = 3 + path.length;
        return trace("What does this print?", `link = "${link}"\npieces = link.split("/")\nprint(len(pieces), pieces[2])`, `${n} ${s}`, shuffle([`${n - 1} ${s}`, `${n - 1} ${path[0]}`, `${n} ${path[0]}`]),
          `The pieces are ${andList([ic("https:"), "an empty one", ...[s, ...path].map(ic)])}. Between the two slashes there's nothing, and split still counts that as a piece. So the address is at position 2.`);
      },
      // A list of dictionaries: first the position, then the name.
      () => {
        const senders = shuffle(["coach@schoolmail.example", "win@gamehub-g1fts.example", "news@gamehub.example", "alerts@mybank.example"]).slice(0, 2), v = pick(["ok", "ok", "index", "key"]), i = rand(0, 1);
        const head = lines("inbox = [", `    {"from": "${senders[0]}"},`, `    {"from": "${senders[1]}"},`, "]"), lead = "What happens when you run this?";
        if (v === "ok") return trace(lead, lines(head, `print(inbox[${i}]["from"])`), `It prints ${senders[i]}`, shuffle([`It prints ${senders[1 - i]}`, "It stops with an IndexError", "It stops with a KeyError"]),
          `Read it from left to right. inbox[${i}] is the ${i ? "second" : "first"} message, because positions start at 0, and ["from"] looks up who sent it.`, { out: senders[i] });
        return v === "index"
          ? trace(lead, lines(head, 'print(inbox[2]["from"])'), "It stops with an IndexError", ["It stops with a KeyError", `It prints ${senders[1]}`], 'There are 2 messages, at positions 0 and 1. Nothing is at position 2, so it never gets as far as "from".', { error: "IndexError" })
          : trace(lead, lines(head, `print(inbox[${i}]["sender"])`), "It stops with a KeyError", ["It stops with an IndexError", `It prints ${senders[i]}`], `inbox[${i}] is there, but it has no "sender" in it. Here it's called "from", and Python doesn't guess what you mean.`, { error: "KeyError" });
      },
      // How many are at least that much?
      () => {
        const t = rand(1, 3);
        let l, c, strict;
        do { l = Array.from({ length: rand(4, 6) }, () => rand(0, 4)); c = l.filter((n) => n >= t).length; strict = l.filter((n) => n > t).length; } while (!l.includes(t) || new Set([c, strict, l.length - c]).size < 3);
        const more = Math.random() < 0.5, right = more ? strict : c;
        return trace("These are the wrong tries on each account last night. What does this print?", `tries = [${l.join(", ")}]\ncount = 0\nfor n in tries:\n    if n ${more ? ">" : ">="} ${t}:\n        count = count + 1\nprint(count)`, right, shuffle([c, strict, l.length - c, l.reduce((a, b) => a + b, 0)].filter((x) => x !== right)),
          `It goes up by 1 for every number that's ${more ? `over ${t}, and ${t} itself doesn't count` : `${t} or more, and ${t} itself counts too`}. That's ${right} of the ${l.length}. It counts accounts, it doesn't add up the tries.`);
      },
      // split(" ") and in: how many words are on the list?
      () => {
        const text = pick(["verify your account now", "your prize is waiting", "act now or lose access", "practice moved to five", "urgent verify your login now", "new levels on saturday", "claim your prize now", "Now or never verify it"]), words = text.split(" "), keys = ["now", "urgent", "verify", "prize"], found = words.filter((w) => keys.includes(w)), hits = found.length;
        return trace("What does this print?", `text = "${text}"\nhits = 0\nfor word in text.split(" "):\n    if word in ["now", "urgent", "verify", "prize"]:\n        hits = hits + 1\nprint(hits)`, hits, shuffle([hits + 1, hits ? hits - 1 : words.length, words.length].concat(hits === 4 ? [] : [4])),
          `split(" ") cuts it into ${words.length} words. ${hits ? `${andList(found)} ${hits === 1 ? "is" : "are"} on the list, so hits ends at ${hits}.` : "None of them is on the list, so hits stays at 0."}${text.startsWith("Now") ? " Now with a capital N doesn't count, because the check wants an exact match." : ""}`);
      },
      // The real name somewhere in the link proves nothing.
      () => {
        const s = pick(SITES), e = pick(EVIL), bad = pick([fakeLink.sub(s, e), fakeLink.path(s, e)]), typo = Math.random() < 0.4 ? fakeLink.hyphen(s) : `https://login.${s.split(".")[0]}-secure-verify.example/${pick(PAGES)}`, none = `https://${e}/${pick(PAGES)}`;
        return trace("Three fake links. Which one does this check call fine?", `if "${s}" in link:\n    print("Fine")\nelse:\n    print("Fake")`, bad, shuffle([typo, none]),
          `It only asks whether ${s} shows up anywhere in the link, and anybody can write it ${bad.split("/")[2] === e ? "after the slash" : "in front of their own address"}. Compare the last two parts of the address with == to catch it.`,
          { code: [bad, typo, none].map((l) => `link = "${l}"\nprint("${s}" in link)`).join("\n"), out: "True\nFalse\nFalse" });
      },
      // Adding up only some of them.
      () => {
        const t = pick([10, 20, 30]), l = shuffle([t, t + 5 * rand(1, 4), t - 5, 5 * rand(5, 12) + t, pick([1, 2, 3])]).slice(0, 5), some = l.filter((n) => n >= t), sum = (a) => a.reduce((x, y) => x + y, 0), less = Math.random() < 0.3, used = less ? l.filter((n) => n < t) : some;
        return trace("What does this print?", `wins = [${l.join(", ")}]\ntotal = 0\nfor n in wins:\n    if n ${less ? "<" : ">="} ${t}:\n        total = total + n\nprint(total)`, sum(used), shuffle([sum(l), sum(less ? l.filter((n) => n <= t) : l.filter((n) => n > t)), used.length, used[used.length - 1]].filter((x) => x !== sum(used))),
          `Only ${andList(used.map(String))} pass${used.length === 1 ? "es" : ""} the check, and ${used.length === 1 ? "that's all" : `together that's ${sum(used)}`}. ${less ? `${t} isn't under ${t}, so it's left out.` : `>= ${t} lets ${t} itself in too.`}`);
      },
      // The biggest so far, and a start that spoils it.
      () => {
        const v = rnd(3);
        if (v === 0) {
          const top = rand(31, 39), rest = shuffle([rand(2, 9), rand(11, 19), rand(21, 29)]), l = [...shuffle([top, rest[0], rest[1]]), rest[2]], last = Math.random() < 0.4;
          return trace("What does this print?", `tries = [${l.join(", ")}]\nmost = 0\nfor n in tries:\n    if n > most:\n        most = n\n${last ? "print(n)" : "print(most)"}`, last ? l[3] : top, shuffle([top, l[3], l[0], l.indexOf(top)].filter((x) => x !== (last ? l[3] : top))),
            last ? `most is the biggest, ${top}, but this prints n. After a for loop, n is still the last one it had, and that's ${l[3]}.`
              : `most only changes when a bigger number comes along. In the end it's ${top}, the biggest one, wherever it is in the list.`);
        }
        const big = v === 1, lists = big ? [[-rand(2, 9), -rand(11, 19), -1], [rand(2, 9), -rand(2, 9), rand(11, 19), -rand(11, 19)], [0, rand(3, 9)]] : [[rand(120, 180), rand(200, 400), rand(105, 119)], [rand(120, 180), rand(20, 90), rand(200, 400), rand(105, 119)], [rand(40, 99), rand(10, 39)]], show = lists.map((l) => quoted(l));
        return checked(mc(`This should find the ${big ? "highest temperature" : "fastest time"}. Which list gets a wrong answer?${py(big ? "highest = 0\nfor n in numbers:\n    if n > highest:\n        highest = n\nprint(highest)" : "fastest = 100\nfor n in numbers:\n    if n < fastest:\n        fastest = n\nprint(fastest)")}`, show[0], shuffle(show.slice(1)),
          big ? `All of those are under 0, so none of them ever beats the 0 it starts with, and it prints 0. Start with the first number in the list, numbers[0], and it always works.`
            : `All of those are over 100, so none of them ever beats the 100 it starts with, and it prints 100. Start with the first number in the list, numbers[0], and it always works.`),
          show.map((l) => `numbers = ${l}\nbest = ${big ? 0 : 100}\nfor n in numbers:\n    if n ${big ? ">" : "<"} best:\n        best = n\nprint(best == ${big ? "max" : "min"}(numbers))`).join("\n"), "False\nTrue\nTrue");
      },
      // Who has the most? The name has to be saved in the same place as the number.
      () => {
        const who = shuffle(CREW.map((n) => n.toLowerCase())).slice(0, 3), ns = shuffle([rand(2, 5), rand(6, 9), rand(11, 19)]), bug = Math.random() < 0.4, top = who[ns.indexOf(Math.max(...ns))], last = who[2], right = bug ? last : top;
        return trace("What does this print?", lines("log = [", ...who.map((w, i) => `    {"who": "${w}", "tries": ${ns[i]}},`), "]", "most = 0", "for row in log:", '    if row["tries"] > most:', '        most = row["tries"]', `${bug ? "    " : "        "}name = row["who"]`, "print(name)"), right, shuffle(who.filter((w) => w !== right)),
          bug ? `The line that saves the name isn't part of the ${ic("if")}, so it runs for every row. In the end name is ${last}, the last one in the list${top === last ? "" : `, and not ${top}`}.`
            : `Name and number get saved together, and only when somebody beats the most so far. ${cap(top)} has ${Math.max(...ns)}, and nobody beats that.`);
      },
      // First match with break, last match without.
      () => {
        const long = shuffle(["priya", "tomas", "marta"]), short = shuffle(["dez", "lou", "cole", "hana"]), l = [short[0], long[0], short[1], long[1], ...(Math.random() < 0.5 ? [short[2]] : [])], stop = Math.random() < 0.5, right = stop ? long[0] : long[1];
        return trace("What does this print?", lines(`names = ${quoted(l)}`, "for name in names:", "    if len(name) > 4:", "        found = name", stop ? "        break" : null, "print(found)"), right, shuffle([stop ? long[1] : long[0], l[0], l[l.length - 1]].filter((x) => x !== right)),
          stop ? `${long[0]} is the first name with more than 4 letters, and ${ic("break")} gets out right there. ${long[1]} never gets looked at.`
            : `There's no break, so it goes on. ${long[0]} gets saved first and then ${long[1]} writes over it. You end up with the last match. With a break you'd get the first.`);
      },
      // Keep only some of them.
      () => {
        const t = pick([8, 15]), ls = [shuffle([t, t - 1, t + rand(1, 5), rand(3, 6)]), shuffle([t, t - 2, t + rand(1, 5), t - 1])], l = pick(ls), v = pick([">=", ">", "<"]), keep = { ">=": l.filter((n) => n >= t), ">": l.filter((n) => n > t), "<": l.filter((n) => n < t) };
        return trace("What does this print?", `lengths = [${l.join(", ")}]\nkeep = []\nfor n in lengths:\n    if n ${v} ${t}:\n        keep.append(n)\nprint(keep)`, shown(keep[v]), shuffle([...Object.keys(keep).filter((k) => k !== v).map((k) => shown(keep[k])), shown(keep[v].slice(-1)), shown(l.filter((n) => n <= t))].filter((x) => x !== shown(keep[v]))),
          { ">=": `Everything that's ${t} or more gets added to the new list, and ${t} itself counts.`, ">": `Everything over ${t} gets added to the new list. ${t} itself isn't over ${t}.`, "<": `Everything under ${t} gets added to the new list. ${t} itself isn't under ${t}.` }[v] + " The order stays the same.");
      },
      // Counting with a dictionary.
      () => {
        const [a, b, c] = shuffle(["dez", "cole", "hana", "lou"]), k = rand(2, 3), l = shuffle([...Array(k).fill(a), b, c, ...(Math.random() < 0.5 ? [b] : [])]), bug = Math.random() < 0.4;
        const src = [`log = ${quoted(l)}`, "count = {}", "for name in log:", "    if name in count:", "        count[name] = count[name] + 1", "    else:", `        count[name] = ${bug ? 0 : 1}`, `print(count["${a}"])`];
        return bug
          ? trace(`${cap(a)} is in this log ${k} times, and it prints ${k - 1}. Which line is wrong?`, numbered(src.join("\n")), "Line 7", shuffle(["Line 2", "Line 4", "Line 5"]), `The first time a name comes up, line 7 puts a 0 there, so that first time never gets counted. It has to be 1.`, { code: src.join("\n"), out: k - 1 })
          : trace("What does this print?", src.join("\n"), k, shuffle([l.length, k - 1, k + 1, 1].filter((x) => x !== k)), `count keeps one number for every name. The first time ${a} comes up it's set to 1, and every time after that it goes up by 1. ${cap(a)} is in the log ${k} times.`);
      },
      // Reading a few lines of a log.
      () => {
        const [a, b] = shuffle(["cole", "hana", "lou", "priya"]), at = (m) => `02:${String(m).padStart(2, "0")}`, m = rand(10, 40), rows = [[m, a, "wrong"], [m + 1, b, "ok"], [m + 2, a, "wrong"], [m + 5, a, "ok"]], v = rnd(3), log = lines("log = [", ...rows.map(([t, w, r]) => `    "${at(t)} ${w} ${r}",`), "]");
        return [
          () => trace("What does this print?", lines(log, "for line in log:", '    parts = line.split(" ")', '    if parts[2] == "wrong":', "        last = parts[0]", "print(last)"), at(m + 2), shuffle([at(m), at(m + 5), a]),
            `parts[0] is the time. It gets saved for every wrong line, and each one writes over the one before. So you get the time of the last wrong try, ${at(m + 2)}.`),
          () => trace("What does this print?", lines(log, "for line in log:", '    parts = line.split(" ")', '    if parts[2] == "ok":', "        print(parts[1])", "        break"), b, shuffle([a, at(m + 1), `${b} and ${a}`]),
            `parts[1] is the name, and it only prints for a line that says ok. The first of those is ${b}'s, and ${ic("break")} stops the loop right after it.`),
          () => trace("What does this print?", lines(log, "count = 0", "for line in log:", '    parts = line.split(" ")', `    if parts[1] == "${a}":`, "        count = count + 1", "print(count)"), 3, shuffle([2, 4, 1]),
            `It counts every line with ${a} in it, wrong or ok, and there are 3. To count only the wrong ones, it would have to look at parts[2] as well.`)
        ][v]();
      },
      // Looking for the fastest: which line spoils it?
      () => {
        const low = rand(31, 39), more = [rand(41, 49), rand(51, 59)], l = pick([[more[0], low, more[1]], [more[1], low, more[0]], [more[0], more[1], low]]), lo = low, good = [`times = [${l.join(", ")}]`, "fastest = times[0]", "for t in times:", "    if t < fastest:", "        fastest = t", "print(fastest)"];
        const [line, text, why, now] = pick([
          [2, "fastest = 0", `No time is under 0, so nothing ever beats it. Start with a real time, ${ic("times[0]")}.`, 0],
          [4, "    if t > fastest:", `With ${ic(">")} the slower time wins every round, so you end up with the slowest. It has to be ${ic("<")}.`, Math.max(...l)],
          [5, "        t = fastest", `It's the wrong way round. This changes t and leaves fastest alone. It has to be ${ic("fastest = t")}.`, l[0]]
        ]);
        const src = good.slice(); src[line - 1] = text;
        return trace(`This should print the fastest time, ${lo}. It prints ${now}. Which line is wrong?`, numbered(src.join("\n")), `Line ${line}`, [2, 4, 5].filter((x) => x !== line).map((x) => `Line ${x}`), why, { code: src.join("\n"), out: now, also: [{ code: good.join("\n"), out: lo }] });
      }
    ],
    phishing: [
      // Whose site is it? Read the address from the right.
      () => {
        const s = pick(SITES), e = pick(EVIL), name = brand(s), [link, tail] = pick([
          [fakeLink.sub(s, e), `Whoever owns ${e} can put any name in front of it, ${s} too.`],
          [fakeLink.path(s, e), `${s} comes after the slash, so it's only the name of a page on somebody else's site.`],
          [fakeLink.hyphen(s), `A dash doesn't cut a name in two. That's one name, and anybody could have bought it.`],
          [`https://${e.split(".")[0]}.${s}/${pick(PAGES)}`, `The ${ic(e.split(".")[0])} in front looks odd, but only ${name} can put something in front of ${s}.`],
          [`https://${s}/${e.split(".")[0]}/${pick(PAGES)}`, `The ${ic(e.split(".")[0])} behind the slash is only the name of a page there.`]
        ]), right = lastTwo(link), host = link.split("/")[2];
        const wrong = right === s ? e : s, both = host === right && !link.includes(wrong) ? [] : [link.indexOf(s) < link.indexOf(e) ? `${s} first, then ${e}` : `${e} first, then ${s}`];
        return checked(mc(`Where does this link take you? ${ic(link)}`, right, [wrong, pick(["You can't tell without opening it", ...both, ...both])],
          `${host === right ? `Between the // and the next slash it says ${right}.` : `Look between the // and the next slash, and read it from the right: ${right}.`} ${tail}`), `${PY_SITE}print(site_of("${link}"))`, right);
      },
      // One real link among fakes.
      () => {
        const s = pick(SITES), e = pick(EVIL), real = realLink(s), kinds = shuffle(["sub", "hyphen", "path"]).slice(0, 2), host = real.split("/")[2];
        const q = mc(`Which link really goes to <strong>${esc(s)}</strong>?`, real, kinds.map((k) => fakeLink[k](s, e)),
          `Look between the // and the next slash and read it from the right. Only one of them ends in ${s}. ${host === s ? "The others use the name somewhere else, where anybody can write it." : `The ${ic(host.split(".")[0])} in front is fine, because only the owner can add that.`}`);
        return checked(q, `${PY_SITE}for link in ${JSON.stringify(q.options)}:\n    print(site_of(link) == "${s}")`, q.options.map((_, i) => TF(i === q.answer)).join("\n"));
      },
      // What does this message want?
      () => {
        const m = pick(B.messages.filter((x) => x.wants));
        return mc(`What does this message want from you?${msg(m)}`, WANTS_TEXT[m.wants], shuffle(Object.keys(WANTS_TEXT).filter((k) => k !== m.wants)).map((k) => WANTS_TEXT[k]), m.why);
      },
      // What gives it away?
      () => {
        const m = pick(B.messages.filter((x) => x.flag));
        return mc(`One thing is wrong with this message. What is it?${msg(m)}`, FLAG_TEXT[m.flag], shuffle(Object.keys(FLAG_TEXT).filter((k) => k !== m.flag)).map((k) => FLAG_TEXT[k]), m.why);
      },
      // What do you do now?
      () => {
        const s = pick(MINE), name = brand(s), e = pick(EVIL), [q, right, wrongs, why] = pick([
          [`An email says somebody logged in to your ${name} account from a new phone. There's a link to check. It could be true. How do you find out?`, `Open ${name} yourself and look there`, ["Open the link and see if the page looks right", "Answer and ask if it's really them"],
            `If you go there the way you always do, you end up on the real ${name}. A fake page can look perfect, and a fake sender will say yes.`],
          [`A friend's account sends you "is this you in this video?" and a link. There's no rush and no spelling mistake. What do you do?`, "Ask them about it some other way", ["Open it, because nothing's wrong with it", "Open it, because you know who sent it"],
            "If somebody got into their account, the message really does come from it. Call them, or ask when you see them."],
          [`You typed your ${name} password into a page. Then you see that the address ends in ${e}. What comes first?`, `Change it on the real ${name}, then tell an adult`, ["Close the page and never open it again", "Wait a few days and see if anything's wrong"],
            `Whoever made that page has your password now, and closing it doesn't take it back. Change it everywhere else you use it too, or they'll try it there.`],
          [`A login code for ${name} shows up on your phone. You didn't try to log in. What do you do?`, "Keep the code and change your password", ["Ignore it, they sent it by mistake", "Send it to whoever asks for it"],
            "Somebody is trying to get in, and they may have your password already. The code is the one thing they don't have, so don't give it to anyone."],
          ["A parent gets a text: their bank card is blocked, call this number. Which number should they call?", "The one on the back of the card", ["The one in the text", "The one the text came from"],
            "Anybody can put a number in a text, and the person who picks up will sound like a bank. The number on the card is the bank's own."],
          [`Your password manager always fills in your ${name} password. You open a link, and this time it doesn't. What does that tell you?`, `This probably isn't ${name}`, ["You should type it in yourself", "It's time for a longer password"],
            `It only fills in a password on the address it was saved for. You might miss one wrong letter in an address. It doesn't.`],
          [`You opened a link in a strange message. The page wanted a password, so you closed it and didn't type anything. What now?`, "Tell an adult, and don't go back to it", ["Change the password on every site you use", "Type in a wrong password to see what happens"],
            "They only get what you type, and you typed nothing. Say which message it was, so nobody else at home falls for it. If a file came down with it, don't open that."],
          [`Somebody calls and says they're from ${name}. They need the code that came to your phone a second ago. Your screen shows ${name}'s real number. What do you do?`, "Hang up and keep the code to yourself", ["Read it out, because the number is right", "Read out half of it, to be careful"],
            `The number on the screen can be faked. And nobody who works at ${name} needs your code: with it, they'd be logging in as you.`]
        ]);
        return mc(q, right, shuffle(wrongs), why);
      },
      // A sender's address works like a link.
      () => {
        const s = pick(SITES), n = s.split(".")[0], e = pick(EVIL), box = pick(["help", "support", "news", "alerts"]), right = pick([`${box}@${s}`, `${box}@mail.${s}`, `no-reply@${box}.mail.${s}`, `${box}-team@accounts.${s}`]);
        const fakes = shuffle([`${box}@${n}${n.slice(-1)}.example`, `${box}@${n}-${box}.example`, `${s}@${e}`, `${n}.${box}@quickmail.example`, `${box}@${s}.${e}`]);
        const q = mc(`Which address belongs to <strong>${esc(s)}</strong>?`, right, fakes, `Look behind the @ and read it from the right, like a link. Only ${right} ends in ${s}. Even then, somebody can fake the sender, so for anything important go to the site yourself.`);
        return checked(q, `for sender in ${JSON.stringify(q.options)}:\n    parts = sender.split("@")[1].split(".")\n    print(parts[-2] + "." + parts[-1] == "${s}")`, q.options.map((_, i) => TF(i === q.answer)).join("\n"));
      },
      // The header of an email: who it says it's from, where an answer goes, where the link goes.
      () => {
        const s = pick(SITES), n = s.split(".")[0], name = brand(s), e = pick(EVIL), box = pick(["help", "support", "alerts"]), free = `${n}.${box}@quickmail.example`, far = `${box}@${s}.${e}`;
        const ok = { From: `${name} <${box}@${s}>`, "Reply-To": `${box}@${s}`, Link: `https://${s}/${pick(PAGES)}` }, bad = { From: `${name} <${pick([free, far])}>`, "Reply-To": pick([free, far]), Link: pick([fakeLink.sub(s, e), fakeLink.hyphen(s), fakeLink.path(s, e)]) };
        if (Math.random() < 0.35) {
          const trick = Math.random() < 0.7, to = trick ? bad["Reply-To"] : `${box}@mail.${s}`;
          return checked(mc(`You press Reply on this email. Who gets your answer?${table(["Line", "What it says"], [["From", ok.From], ["Reply-To", to]])}`, to, shuffle([`${box}@${s}`, "Both of them", `Whoever runs ${s}`]),
            trick ? `Reply-To says where answers go, and From is only what the sender typed there. Anybody can fake the From line. A real email from ${name} wouldn't want its answers at ${lastTwo("//" + to.split("@")[1])}.` : `Reply-To says where answers go. This one still ends in ${s}, so that's fine. Companies often use a second address for answers.`),
            `header = {"From": "${ok.From}", "Reply-To": "${to}"}\nprint(header["Reply-To"])`, to);
        }
        const k = pick(Object.keys(bad)), rows = Object.keys(ok).map((x) => [x, x === k ? bad[x] : ok[x]]), at = (x) => lastTwo("//" + (x === "Link" ? bad.Link.split("/")[2] : bad[x].split("@")[1].replace(">", "")));
        return checked(mc(`Three lines from an email. One of them shows that ${name} didn't send it. Which one?${table(["Line", "What it says"], rows)}`, k, Object.keys(ok).filter((x) => x !== k), {
          From: `Look behind the @ and read it from the right. It's ${at("From")}, and ${name} uses ${s}. The name in front of the address can be anything.`,
          "Reply-To": `Your answer would go to ${at("Reply-To")}, and not to ${s}. The From line looks right because anybody can fake it.`,
          Link: `The link goes to ${at("Link")}. The other two look right, but anybody can fake a From line, so the link is what counts here.`
        }[k]), `${rows.map(([, v]) => `host = "${v}".replace("https://", "").split("/")[0].split("@")[-1].replace(">", "")\nparts = host.split(".")\nprint(parts[-2] + "." + parts[-1] == "${s}")`).join("\n")}`, rows.map(([x]) => TF(x !== k)).join("\n"));
      },
      // Why it pays off even if nearly everybody is careful.
      () => {
        const r = pick([50, 100, 200, 500]), N = pick([2000, 5000, 10000, 20000, 50000]), right = N / r;
        return checked(mc(`A fake login page goes out to ${num(N)} people. Say 1 in ${r} of them types a password. How many passwords is that?`, num(right), near(right, r, right * 10, right / 10, N - right, r / 10).map(num),
          `${num(N)} / ${r} = ${num(right)}. ${num(N - right)} people didn't fall for it, and it still paid off. Sending one more email costs next to nothing.`), `print(f"{${N} // ${r}:,}", ${N} % ${r})`, `${num(right)} 0`);
      },
      // Which protection works against which trick?
      () => {
        const name = brand(pick(MINE)), [q, right, wrongs, why] = pick([
          [`You typed your ${name} password and the 6-digit code into a fake page. It passed both on to the real site within seconds. What would have stopped that?`, "A passkey instead of a password", ["A longer password", "A code by email instead"],
            "You can type a code into any page, so a fake page can ask for it too. A passkey only works on the address it was made for, and there's nothing to type."],
          [`Your ${name} password leaked. Nobody has talked to you or sent you anything. What still keeps them out?`, "A second step on your phone", ["A lock after 5 wrong tries", "A password with more symbols"],
            "They have the right password, so they only need one try, and the symbols leaked with it. The second step is on your phone, and they don't have that."],
          [`A fake page has your ${name} password. You use the same one for your email. What's the bigger problem?`, "Your email, it can reset everything else", [`${name}, that's where the page was from`, "Neither, if you close the page"],
            `With your email somebody can press "forgot password" on all your other sites. Change that one right away, and give it a password you use nowhere else.`],
          [`A friend's real account writes: "I typed your number by mistake, send me the code you got." It's a login code for ${name}. What does it open?`, "Your account", ["Your friend's account", "Nothing, codes run out after a minute"],
            "A code that comes to your phone is for your account. Somebody is in your friend's account already and wants yours next. Tell your friend some other way."]
        ]);
        return mc(q, right, shuffle(wrongs), why);
      },
      // Where else do you have to change it?
      () => {
        const names = shuffle(["GameHub", "SchoolMail", "MyBank"]), [x, y] = shuffle(["otter-lamp-42", "maple-fog-17", "river-clam-9", "comet-sky-88"]), v = rnd(3);
        const rows = { 0: [[names[0], x], [names[1], x], [names[2], y]], 1: [[names[0], x], [names[1], y], [names[2], y]], 2: [[names[0], x], [names[1], x], [names[2], x]] }[v], right = [`${names[0]} and ${names[1]}`, `Only ${names[0]}`, "All three"][v];
        return mc(`You typed your ${names[0]} password into a fake page. Where do you have to change it?${table(["Site", "Password"], shuffle(rows))}`, right, shuffle([`${names[0]} and ${names[1]}`, `Only ${names[0]}`, "All three", `${names[0]} and ${names[2]}`].filter((o) => o !== right)), [
          `They have ${x} now, and they'll try it everywhere. It opens ${names[1]} too. ${names[2]} has its own password, so nothing happens there.`,
          `They only have ${x}, and you don't use it anywhere else. That's what different passwords are for. ${names[1]} and ${names[2]} share one, so change that some time soon too.`,
          `They have ${x} now, and it opens all three. Changing it on ${names[0]} alone leaves the other two wide open.`][v]);
      },
      // What a mail filter catches, misses and gets wrong.
      () => {
        const caught = rand(30, 48), wrong = rand(2, 7), missed = other(wrong, () => rand(2, 9)), stop = caught + wrong, v = rnd(3);
        const [ask, right, wrongs, why] = [
          ["How many phishing emails were there in all?", caught + missed, [stop + missed, caught, stop, caught - missed], `It caught ${caught} and missed ${missed}, so there were ${caught + missed}. The other ${wrong} it stopped were real emails that somebody is waiting for.`],
          ["How many real emails did it stop by mistake?", wrong, [missed, wrong + missed, stop - missed, wrong - 1], `It stopped ${stop}, and ${caught} of those were phishing. ${stop} - ${caught} = ${wrong} were real. If you make the filter stricter, this number goes up.`],
          ["How many times was the filter wrong?", wrong + missed, [missed, wrong, stop - missed, stop + missed], `Two kinds of mistakes: ${missed} phishing emails got through, and ${stop} - ${caught} = ${wrong} real ones got stopped. Together that's ${wrong + missed}.`]
        ][v];
        return checked(mc(`A filter stopped ${stop} emails, and ${caught} of them were phishing. ${missed} more phishing emails got through. ${ask}`, right, near(right, ...wrongs), why), `stopped = ${stop}\ncaught = ${caught}\nmissed = ${missed}\nprint(${["caught + missed", "stopped - caught", "stopped - caught + missed"][v]})`, right);
      },
      // Where the "last two parts" rule goes wrong: endings with two parts.
      () => {
        const n = pick(["pinwheel", "gamehub", "mybank", "schoolmail"]), sub = pick(["shop", "my", "help"]);
        return Math.random() < 0.5
          ? trace(`Some countries use endings with two parts. Say ${ic(".co.example")} is one of them. What does this print?`, `host = "${sub}.${n}.co.example"\nparts = host.split(".")\nprint(parts[-2] + "." + parts[-1])`, "co.example", shuffle([`${n}.co.example`, `${sub}.${n}`, "example"]),
            `The last two parts are only the ending here, and every site in that country has the same one. You need the last three: ${n}.co.example. Browsers keep a long list of endings like that.`)
          : checked(mc(`Some countries use endings with two parts. Say ${ic(".co.example")} is one of them. Who owns ${ic(`login.${n}.co.example`)}?`, `Whoever bought ${n}.co.example`, shuffle(["Whoever bought co.example", `Whoever bought login.${n}`, "Nobody, that isn't an address"]),
            `The ending is .co.example, and the name right in front of it is the one you buy. Reading only the last two parts would give you co.example, and that's no site at all.`), `parts = "login.${n}.co.example".split(".")\nprint(parts[-3] + "." + parts[-2] + "." + parts[-1])`, `${n}.co.example`);
      },
      // Where the "last two parts" rule goes wrong: many people on one address.
      () => {
        const s = pick(SITES.concat("pinwheel.example")), n = s.split(".")[0], name = n === "pinwheel" ? "Pinwheel Arcade" : brand(s), v = Math.random() < 0.5;
        return mc(v ? `Anybody can sign up at clip-share.example and gets a page like ${ic("yourname.clip-share.example")}. Who made the page at ${ic(`${n}.clip-share.example`)}?` : `Anybody can sign up at quickmail.example. You get an email from ${ic(`${n}.help@quickmail.example`)}. Who wrote it?`,
          v ? `Somebody who signed up as ${n}` : `Somebody who signed up as ${n}.help`, shuffle(v ? [`${name}, because its name comes first`, "The people who run clip-share"] : [`${name}, because its name comes first`, "The people who run quickmail"]),
          v ? `The last two parts only tell you it's on clip-share.example. They don't tell you who wrote the page, and ${n} is only a name somebody picked.`
            : `Behind the @ it says quickmail.example, so it's a free mailbox. What's in front of the @ is only a name somebody picked. ${name} would write from ${s}.`);
      }
    ],

    // ===== Week 6: reading errors, checking what was typed, testing =====
    debug: [
      // Which error?
      () => {
        const n = rand(2, 9), [good, typo] = pick([["tries", "trys"], ["count", "cuont"], ["total", "totl"], ["digits", "digit"]]), codes = shuffle([17, 23, 38, 41, 56, 62]).slice(0, 3);
        const [code, type, others, why, more] = pick([
          [`${good} = ${n}\nprint(${typo} + 1)`, "NameError", ["TypeError", "ValueError"], `It's called ${good}. ${typo} is a typo, and Python doesn't know that name.`, {}],
          [`digits = ${n}\nprint("Digits: " + digits)`, "TypeError", ["ValueError", "NameError"], "+ can't join text and a number. Put str() around digits, or use a comma.", {}],
          [`answer = "${pick(["ten", "3.5", "4 digits", "1,000"])}"\nprint(int(answer) * 2)`, "ValueError", ["TypeError", "NameError"], "int() is made for text, so the type is fine. But this text isn't a whole number written in digits.", {}],
          [`codes = [${codes.join(", ")}]\nprint(codes[3])`, "IndexError", ["KeyError", "ValueError"], "Three numbers sit at positions 0, 1 and 2. There's nothing at position 3.", {}],
          ['msg = {"from": "coach@schoolmail.example"}\nprint(msg["sender"])', "KeyError", ["IndexError", "NameError"], 'This dictionary only has "from" in it. Ask for a name that isn\'t there and you get a KeyError.', {}],
          [lines("def double(n):", "    print(n * 2)", "", `print(double(${n}) + 1)`), "TypeError", ["NameError", "ValueError"], `double prints ${2 * n} but hands nothing back, so you get None. None + 1 doesn't work.`, { out: `${2 * n}` }]
        ]);
        return trace("This program stops. Which error do you get?", code, type, shuffle(others), why, Object.assign({ error: type }, more));
      },
      // The line in the error is where it stopped, and that isn't always where the mistake is.
      () => {
        const d = rand(3, 6), bug = pick(["sent", "sent", "typo", "call", "join"]);
        const src = ["def pin_count(digits):", bug === "typo" ? "    return 10 ** digit" : "    return 10 ** digits", "",
          bug === "call" ? `total = pin_cout(${d})` : bug === "sent" ? `total = pin_count("${d}")` : `total = pin_count(${d})`, bug === "join" ? 'print("PINs: " + total)' : 'print("PINs: " + str(total))'];
        const [said, fix, error, line, why] = {
          sent: ["TypeError on line 2", 4, "TypeError", 2, `It stopped on line 2, and line 2 is fine. Line 4 sends in "${d}" with quotes, so digits is text, and Python can't do 10 ** text. Take the quotes off on line 4.`],
          typo: ["NameError on line 2: name 'digit' is not defined", 2, "NameError", 2, "Line 2 says digit, and line 1 calls it digits."],
          call: ["NameError on line 4: name 'pin_cout' is not defined", 4, "NameError", 4, "The error names pin_cout, and that's right there on line 4. The function is called pin_count."],
          join: ["TypeError on line 5", 5, "TypeError", 5, "Line 5 joins text and total, and total is a number. It needs str(total), or a comma."]
        }[bug];
        return trace(`Python says: ${esc(said)}. Which line do you fix?`, numbered(src.join("\n")), `Line ${fix}`, shuffle([2, 4, 5].filter((l) => l !== fix)).map((l) => `Line ${l}`), why, { code: src.join("\n"), error, line });
      },
      // Check first, then turn it into a number.
      () => {
        const d = rand(3, 40), [typed, right, wrongs, why] = pick([
          [String(d), String(d * 2), [`${d}${d}`, "Digits only"], `It's all digits, so the check passes. int() makes it a number, and ${d} * 2 is ${d * 2}.`],
          ["007", "14", ["007007", "Digits only"], "It's all digits, so the check passes. int() turns 007 into 7, and 7 * 2 is 14."],
          [pick(["ten", "x9", "4 tries"]), "Digits only", ["The same text twice", "A ValueError"], "Something in there isn't a digit, so the check fails and int() never sees it. That's what the check is for."],
          [`-${d}`, "Digits only", [String(-d * 2), "A ValueError"], "The minus isn't a digit, so .isdigit() says False. If you want to allow minus numbers, this check is too strict."],
          [`${rand(2, 9)}.5`, "Digits only", ["A ValueError", "A decimal"], "The dot isn't a digit, so .isdigit() says False. int() never sees it, so there's no error."],
          ["", "Digits only", ["0", "A ValueError"], `With nothing typed, .isdigit() says False, because it needs at least one digit. So ${ic("else")} runs.`]
        ]);
        return trace(`You type ${listed([typed])}. What do you get?`, 'answer = input("Digits: ")\nif answer.isdigit():\n    print(int(answer) * 2)\nelse:\n    print("Digits only")', right, shuffle(wrongs), why, { inputs: [typed] });
      },
      // An if checks once, a while keeps checking.
      () => {
        const kw = pick(["if", "while"]), bad = shuffle(["ten", "four", "3.5", "x9", "abc"]), g = rand(2, 8), g2 = other(g, () => rand(2, 8)), two = Math.random() < 0.65, typed = two ? [bad[0], bad[1], String(g)] : [bad[0], String(g), String(g2)];
        const code = `answer = input("Digits: ")\n${kw} not answer.isdigit():\n    answer = input("Digits: ")\nprint(int(answer) + 1)`, lead = `You type ${listed(typed)}. How does it end?`;
        if (!two) return trace(lead, code, `It prints ${g + 1}`, shuffle([`It prints ${g2 + 1}`, "It stops with a ValueError", `It prints ${g}1`]), `${bad[0]} fails the check, so it asks again and gets ${g}. That one's fine, so it goes on and never asks for a third one.`, { inputs: typed, out: `${g + 1}` });
        return kw === "if"
          ? trace(lead, code, "It stops with a ValueError", [`It prints ${g + 1}`, `It prints ${g}1`], `An ${ic("if")} only checks once. ${bad[0]} fails, it asks again, and then ${bad[1]} goes straight into int() with nobody looking at it. It needs ${ic("while")}.`, { inputs: typed, error: "ValueError" })
          : trace(lead, code, `It prints ${g + 1}`, ["It stops with a ValueError", `It prints ${g}1`], `A ${ic("while")} checks again after every answer. ${bad[0]} and ${bad[1]} both fail, so it keeps asking until it gets ${g}.`, { inputs: typed, out: `${g + 1}` });
      },
      // Which test shows that % 26 is missing?
      () => {
        const pool = ["CAB", "DIG", "FOG", "HEN", "JAM", "LOG", "MAP", "NET", "PEG", "RIM", "TOP", "SUN", "WAX", "VAN", "YAK", "ZIP", "TOY", "WEB"], top = (w) => Math.max(...w.split("").map(spot));
        const a = pick(pool.filter((w) => top(w) >= 19)), ka = rand(Math.max(2, 26 - top(a)), 9), b = pick(pool.filter((w) => w !== a && top(w) >= 16 && top(w) <= 23)), kb = 25 - top(b), c = pick(pool.filter((w) => top(w) <= 15)), kc = rand(1, 5);
        const test = (w, k) => `caesar("${w}", ${k}) == "${shift(w, k)}"`, tests = [test(a, ka), test(b, kb), test(c, kc)];
        return checked(mc("Somebody's caesar(text, key) forgot the % 26. All three tests are right. Which one prints False?", tests[0], shuffle(tests.slice(1)),
          `You only see it when a letter goes past Z, and ${a.split("").find((l) => spot(l) + ka > 25)} plus ${ka} does. In ${b} the last letter lands right on Z, and ${c} doesn't get near it. Pick tests that go over the edge.`),
          `def caesar(text, key):\n    out = ""\n    for ch in text:\n        out = out + chr(ord(ch) + key)\n    return out\n\n${tests.map((t) => `print(${t})`).join("\n")}`, "False\nTrue\nTrue");
      },
      // Three ways to get has_digit wrong, and a different test catches each of them.
      () => {
        const w = pick(["maple", "otter", "river", "lamp", "comet"]), d = rand(2, 9), end = `${w}${d}`, mid = `${w.slice(0, 2)}${d}${w.slice(2)}`, start = `${d}${w}`;
        const [fn, bad, fine, why] = pick([
          [lines("def has_digit(text):", "    for ch in text:", "        if ch.isdigit():", "            return True", "        else:", "            return False"), pick([end, mid]), [start, w], `It returns something at the very first character, digit or not. ${start} and ${w} come out right by luck. You need a digit further back to see it.`],
          [lines("def has_digit(text):", "    for ch in text:", "        if ch.isdigit():", "            return True"), w, shuffle([end, mid, start]).slice(0, 2), `With a digit in the text it's fine. Without one it gets to its end and never returns anything, so you get None. None isn't False.`],
          [lines("def has_digit(text):", "    last = text[len(text) - 1]", "    return text[0].isdigit() or last.isdigit()"), mid, shuffle([end, start, w]).slice(0, 2), `It looks at the first character and the last one, and never at the ones in between. Only ${mid} has its digit there.`]
        ]), test = (t) => `has_digit("${t}") == ${TF(/\d/.test(t))}`, tests = [bad, ...fine].map(test);
        return checked(mc(`This one has a mistake. All three tests are right. Which one prints False?${py(fn)}`, tests[0], shuffle(tests.slice(1)), why), `${fn}\n\n${tests.map((t) => `print(${t})`).join("\n")}`, "False\nTrue\nTrue");
      },
      // A test that passes by luck.
      () => {
        const d = rand(3, 5), [expr, right, why] = pick([
          ["10 ** digits", "True, then True", `10 ** 1 is 10 and 10 ** ${d} is ${num(10 ** d)}, so both tests pass.`],
          ["10 * digits", "True, then False", `10 * 1 is 10, so the first test passes by luck. 10 * ${d} is ${10 * d}, and there are ${num(10 ** d)} PINs. One test isn't enough, and 1 is a bad number to pick.`],
          ["digits ** 10", "False, then False", `1 ** 10 is 1, and it should be 10. ${d} ** 10 is ${num(d ** 10)}, and it should be ${num(10 ** d)}. The two numbers are the wrong way round.`]
        ]);
        return trace("What do these two tests print?", lines("def pin_count(digits):", `    return ${expr}`, "", "print(pin_count(1) == 10)", `print(pin_count(${d}) == ${10 ** d})`), right, shuffle(["True, then True", "True, then False", "False, then False"]), why, { out: right.replace(", then ", "\n") });
      },
      // A menu that only knows one way to write q.
      () => {
        const up = Math.random() < 0.5, typed = shuffle(["1", "2", "3"]).slice(0, rand(1, 2)).concat("q");
        if (Math.random() < 0.5) typed.push(pick(["1", "2"]));
        typed.push("Q");
        const low = typed.indexOf("q") + 1, big = typed.length, right = up ? low : big;
        return trace(`You type ${listed(typed)}. What does it print at the end?`, `choice = ""\ncount = 0\nwhile choice != "Q":\n    choice = input("Pick one: ")${up ? ".upper()" : ""}\n    count = count + 1\nprint(count)`, right, near(right, up ? big : low, right - 1, right + 1, typed.length + 1),
          up ? `.upper() makes the small q a big one, so answer ${low} gets you out. That time around still counts, so it's ${low}.`
            : `"q" and "Q" aren't equal, so the small one doesn't get you out. It goes on until the big one, answer ${big}. Put .upper() behind the input and both work.`,
          { inputs: typed });
      },
      // Which input stops the program?
      () => {
        const n = rand(2, 9), who = pick(CREW), [code, bad, ok, why, type] = pick([
          ['seats = int(input("Seats: "))\nprint(100 // seats)', "0", ["200", `-${n}`, "1"], "You can't divide by 0, so this stops with a ZeroDivisionError. 200 gives 0, and a minus number works too, even if it makes no sense for seats.", "ZeroDivisionError"],
          ['name = input("First and last name: ")\nparts = name.split(" ")\nprint(parts[1])', who, [`${who} Lee`, `${who} van Dam`, `${who} ${n}`], `${who} has no space in it, so parts has one piece, and there's nothing at position 1. That's an IndexError. Plenty of people type only one name.`, "IndexError"],
          ['name = input("Codename: ")\nprint(name[0].upper())', "", [String(n), "a", "?!"], "With nothing typed there's no first letter, so name[0] is an IndexError. Everything else has one, and .upper() leaves digits and signs as they are.", "IndexError"],
          ['row = input("Row: ")\nif row != "":\n    print(int(row) + 1)', `${n}a`, ["", String(n * 10), "007"], `The check only stops an empty answer. ${n}a gets through to int() and that's a ValueError. Check with .isdigit() and it can't happen.`, "ValueError"]
        ]), show = (t) => (t === "" ? "Nothing, only Enter" : t), two = shuffle(ok).slice(0, 2);
        return trace("Which answer stops this program with an error?", code, show(bad), two.map(show), why, { inputs: [bad], error: type, out: "", also: two.map((t) => ({ code: `${code}\nprint("end")`, ends: "end", inputs: [t] })) });
      },
      // Code from an AI gets the same test as anybody's code.
      () => {
        const d = rand(1000, 9999), s = String(d), [body, bad, ok, why] = pick([
          ["return len(pin) == 4", pick([`${s.slice(0, 2)}a${s[3]}`, `${s.slice(0, 2)}.${s[3]}`, "four"]), [s, s + "7", s.slice(0, 3)], `It only counts characters and never looks whether they're digits. You'd need ${ic("pin.isdigit()")} as well.`],
          ["return pin.isdigit()", pick([s + "7", s.slice(0, 3), s[0]]), [s, `${s.slice(0, 2)}a${s[3]}`, "0042"], `It only checks that they're all digits and never counts them. You'd need ${ic("len(pin) == 4")} as well.`],
          ["return pin.isdigit() and len(pin) <= 4", s.slice(0, pick([1, 2, 3])), [s, s + "7", `${s.slice(0, 2)}a${s[3]}`], `With ${ic("<= 4")} it says yes to anything up to 4 digits. It has to be ${ic("== 4")}.`],
          ["return pin.isdigit() or len(pin) == 4", pick([s + "77", "abcd", s.slice(0, 2)]), [s, "0042", "abc"], `With ${ic("or")}, one of the two is enough: all digits, or 4 characters. It has to be ${ic("and")}.`]
        ]);
        const two = shuffle(ok).slice(0, 2), real = (p) => /^\d{4}$/.test(p);
        return checked(mc(`You asked an AI for a function that says True for a PIN with exactly 4 digits. Which PIN gets the wrong answer?${py(`def good_pin(pin):\n    ${body}`)}`, bad, two, `${why} Test code from an AI the way you'd test your own: with the odd cases.`),
          `def good_pin(pin):\n    ${body}\n\n${[bad, ...two].map((p) => `print(good_pin("${p}") == ${TF(real(p))})`).join("\n")}`, "False\nTrue\nTrue");
      },
      // Two versions of the same function: where do they part?
      () => {
        const n = rand(3, 9), N = pick([8, 15]), [a, b, bad, ok, why, arg] = pick([
          ["return n * 2", "return n ** 2", n, [0, 2], `0 and 2 give the same either way: 2 * 2 and 2 ** 2 are both 4. With ${n} it's ${n * 2} against ${n * n}. 0 and 2 are bad numbers to test with.`, (v) => v],
          [`return n >= ${N}`, `return n > ${N}`, N, [N + 1, N - 1, 0, 30], `${ic(`${N} >= ${N}`)} is True and ${ic(`${N} > ${N}`)} is False. Everywhere else they agree, so test the number in the rule itself.`, (v) => v],
          ["return n // 10", "return n / 10", 10 * n + 5, [10 * n, 10 * n - 10, 10 * n + 10, 200], `// drops what's left over and / keeps it: ${n} against ${n}.5. When it comes out even, the two are equal: ${n * 10} gives ${n} and ${n}.0.`, (v) => v]
        ]), others = near(bad, ...ok);
        return checked(mc(`You made the function shorter, and now you have two versions. Which number shows that they don't do the same?${py(`def old(n):\n    ${a}\n\ndef new(n):\n    ${b}`)}`, arg(bad), others, why), `def old(n):\n    ${a}\n\ndef new(n):\n    ${b}\n\n${[bad, ...others].map((v) => `print(old(${v}) == new(${v}))`).join("\n")}`, "False\nTrue\nTrue");
      },
      // Which change fixes it, and doesn't only hide it?
      () => {
        const n = rand(3, 9), two = (w) => shuffle(w).slice(0, 2), ask = (lead, code, right, w, why) => mc(`${lead} Which change fixes it?${py(numbered(code))}`, right, w.map((x) => x[0]), `${why} ${w.map((x) => x[1]).join(" ")}`);
        const fails = (line) => `try:\n    ${line}\nexcept TypeError:\n    print("TypeError")`; // what a change that doesn't help still ends in
        return pick([
          () => {
            const w = shuffle([pick([["Line 5: print(int(x) + 1)", `${ic("int(x)")} stops too, because there's no number in None.`, "print(int(x) + 1)"], [`Line 4: x = int(double(${n}))`, `${ic(`int(double(${n}))`)} gets the same None, so it stops too.`, `x = int(double(${n}))`]]), pick([["Line 5: print(str(x) + 1)", `${ic("str(x) + 1")} is text plus a number, and that's a TypeError again.`, "print(str(x) + 1)"], ["Line 5: print(x)", `${ic("print(x)")} only hides it: the error is gone, and now it says None.`, "print(x)"]])]), def = (line) => `def double(n):\n    ${line}\n\nx = double(${n})\n`;
            return checked(ask("This stops with a TypeError on line 5.", `${def("print(n * 2)")}print(x + 1)`, "Line 2: return n * 2", w, `The error is on line 5 and the reason is on line 2. double prints ${2 * n} and hands nothing back, so x is None.`),
              `${def("return n * 2")}print(x + 1)`, 2 * n + 1, { also: w.map((x) => ({ code: def("print(n * 2)") + fails(x[2]), ends: x[2] === "print(x)" ? "None" : "TypeError" })) });
          },
          () => {
            const w = shuffle([['Line 2: if tries > "3":', `With ${ic('> "3"')} there's no error, but Python goes by the first character, so "10" counts as less than "3".`, 'print("10" > "3")', "False"], pick([["Line 2: if str(tries) > 3:", `${ic("str(tries)")} is still text, so you get the same error.`, fails(`print(str("${n}") > 3)`), "TypeError"], ['Line 1: str(input("Tries: "))', "str() changes nothing, because input() gives you text already.", fails(`print("${n}" > 3)`), "TypeError"]])]);
            return checked(ask(`You type ${n}, and this stops with a TypeError on line 2.`, 'tries = input("Tries: ")\nif tries > 3:\n    print("Locked")\nelse:\n    print("Go on")', 'Line 1: int(input("Tries: "))', w, "input() gives you text, and Python can't say whether text is bigger than 3."),
              `tries = int("${n}")\nif tries > 3:\n    print("Locked")\nelse:\n    print("Go on")`, n > 3 ? "Locked" : "Go on", { also: w.map((x) => ({ code: x[2], out: x[3] })) });
          },
          () => {
            const w = two([["Line 3: if entered = pin:", `One = saves something, so ${ic("if entered = pin:")} is a SyntaxError.`], ["Line 3: if entered != pin:", `With ${ic("!=")} it opens for every wrong PIN as well.`], ['Line 2: entered = str(input("PIN: "))', "str() changes nothing, because input() gives you text already."], ['Line 6: print("Open")', "With Open on line 6 it opens for everybody, right PIN or not."]]);
            return checked(ask("The PIN is right, and this still says Wrong.", `pin = ${n}042\nentered = input("PIN: ")\nif entered == pin:\n    print("Open")\nelse:\n    print("Wrong")`, `Line 1: pin = "${n}042"`, w, "entered is text and pin is a number, so they're never equal. Make the PIN text too."),
              `pin = "${n}042"\nentered = "${n}042"\nprint(entered == pin, entered == ${n}042, str(entered) == ${n}042, "1111" != ${n}042)`, "True False False True");
          }
        ])();
      },
      // A print in the middle shows what's going on.
      () => {
        const l = [rand(3, 9), rand(2, 8), rand(4, 9)], run = (f) => { let t = 0; const o = []; l.forEach((x) => { t = f(t, x); o.push(t); }); return o; }, sum = run((t, x) => t + x);
        const [code, seen, right, why] = pick([
          [["total = 0", `for n in [${l.join(", ")}]:`, "    total = n", "    print(total)"], l, "total gets replaced, not added to", `You see ${l.join(", ")}, the numbers themselves. So every new one writes over the last. It should be ${ic("total = total + n")}.`],
          [["total = 1", `for n in [${l.join(", ")}]:`, "    total = total + n", "    print(total)"], sum.map((x) => x + 1), "total starts at the wrong number", `The first one is ${l[0]}, and total is at ${l[0] + 1} already. It's 1 too much from the start, so total didn't begin at 0.`],
          [["total = 0", `for n in [${l.slice(0, 2).join(", ")}]:`, "    total = total + n", "    print(total)"], sum.slice(0, 2), "The loop stops too early", `${sum[0]} and ${sum[1]} are right, but there should be three lines. The ${l[2]} never gets added.`]
        ]);
        return checked(mc(`This should add up ${l.join(", ")}, and the result is wrong. So you put a print(total) inside the loop. You see ${ic(seen.join(", "))}. What's going on?`, right, shuffle(["total gets replaced, not added to", "total starts at the wrong number", "The loop stops too early"]), why), code.join("\n"), seen.join("\n"));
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
            <p>${tries <= GOAL + 1 ? "Close to a perfect run." : "A question you miss comes back later, so you get another try at it."}</p>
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

  return { run, GOAL, make, GEN, py };
})();
