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
  // No edge fade: the samples are a few short lines.
  const py = (code) => `<figure class="code-block drl-pre my-3 border-brand-navy bg-brand-navy text-base font-normal text-white"><pre class="[mask-image:none]"><code>${(window.SWEditor && SWEditor.highlight ? SWEditor.highlight(code) : esc(code)).split("\n").map((line) => `<span>${line}</span>`).join("\n")}</code></pre></figure>`;
  // Inline code (shadcn typography's inline code).
  const CODE = "drl-code rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-base font-semibold break-all [font-variant-ligatures:none]";
  // A message to judge: Basecoat's Item (basecoatui.com/components/item, the "muted" variant; the component Home
  // uses for its rows): the sender as the title, the words as the description, shown in full at reading size.
  const msg = (m) => `<article class="item drl-msg my-3" data-variant="muted"><section><h3 class="text-base">${esc(m.from)}</h3><p class="line-clamp-none text-base text-foreground">${esc(m.text)}</p></section></article>`;
  const shiftWord = (w, k) => w.replace(/[A-Z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 65 + k + 26) % 26) + 65));

  const GEN = {
    printinput: [
      () => { const a = pick(B.names), b = pick(B.things); return mc(`What does this print?${py(`print("${a}" + "${b}")`)}`, a + b, [`${a} ${b}`, `${a}+${b}`, "An error"], "+ glues two pieces of text together with nothing in between. Add a space yourself if you want one."); },
      () => { const x = 2 + rnd(7), y = 2 + rnd(7); return mc(`What does this print?${py(`print("${x} + ${y}")`)}`, `${x} + ${y}`, [x + y, "An error"], "The quotes make it text, so Python prints it exactly as written. No math happens."); },
      () => { const x = 2 + rnd(7), y = 2 + rnd(7); return mc(`What does this print?${py(`print(${x} + ${y})`)}`, x + y, [`${x} + ${y}`, `${x}${y}`], "No quotes, so these are numbers and Python adds them."); },
      () => { const n = 10 + rnd(5); return mc(`The user types ${n}. What is in the variable age?${py(`age = input("How old are you? ")`)}`, `The text "${n}"`, [`The number ${n}`, `The text "How old are you?"`], "input() always gives back text, even when someone types digits. Use int() to make it a number."); },
      () => mc(`What is wrong with this line?${py(`print(Hello)`)}`, "Hello needs quotes around it", ["print should have a capital P", "Nothing is wrong"], "Without quotes, Python thinks Hello is a variable name and can't find it."),
      () => mc("What does input() do?", "Shows a question and waits for the user to type", ["Prints text on the screen", "Repeats code"], "input() listens. print() talks.")
    ],
    variables: [
      () => { const x = 2 + rnd(8), y = 2 + rnd(8); return mc(`What does this print?${py(`a = ${x}\nb = ${y}\na = a + b\nprint(a)`)}`, x + y, [x, y, `${x}${y}`], `a starts as ${x}. Then a + b is ${x + y}, and that goes back into a.`); },
      () => { const x = 2 + rnd(6); return mc(`What does this print?${py(`x = ${x}\nx = x + 1\nx = x * 2\nprint(x)`)}`, (x + 1) * 2, [x * 2 + 1, x, x + 3], `Go line by line: ${x}, then ${x + 1}, then ${(x + 1) * 2}.`); },
      () => { const n = pick(B.names); return mc(`What does this print?${py(`name = "${n}"\nprint("name")`)}`, "name", [n, "An error"], "The quotes mean \"print this exact text\". To print what's in the variable, write print(name)."); },
      () => { const n = pick(B.names); return mc(`What does this print?${py(`name = "${n}"\nprint(name)`)}`, n, ["name", "An error"], "No quotes, so Python looks inside the variable called name."); },
      () => { const d = 2 + rnd(7); return mc(`What does this print?${py(`print("${d}" + "${d}")`)}`, `${d}${d}`, [d + d, "An error"], "Both are strings (text in quotes), so + glues them together. It doesn't add."); },
      () => { const d = 2 + rnd(7); return mc(`The user types ${d}. What does this print?${py(`n = int(input("Number: "))\nprint(n + n)`)}`, d + d, [`${d}${d}`, "An error"], "int() turns the typed text into a number, so + adds."); },
      () => { const d = 2 + rnd(7); return mc(`What happens here?${py(`age = ${d + 9}\nprint("Age: " + age)`)}`, "A TypeError: you can't join text and a number", [`Age: ${d + 9}`, `Age: age`], "Use str(age) to turn the number into text first, or print(\"Age:\", age)."); },
      () => { const k = 3 + rnd(4); return mc(`How many different ${k}-digit PINs are there?${py(`print(10 ** ${k})`)}`, 10 ** k, [10 * k, 10 ** (k - 1)], `Each digit has 10 choices, so it's 10 to the power of ${k}.`); },
      () => { const a = pick(B.names), b = pick(B.names.filter((x) => x !== a)); return mc(`What does this print?${py(`agent = "${a}"\nagent = "${b}"\nprint(agent)`)}`, b, [a, a + b], "A variable holds one value. Putting in a new one replaces the old one."); }
    ],
    conditionals: [
      () => { const secret = 5 + rnd(10), g = 1 + rnd(18); const out = g === secret ? "Correct" : g < secret ? "Too low" : "Too high"; return mc(`What does this print?${py(`secret = ${secret}\nguess = ${g}\nif guess == secret:\n    print("Correct")\nelif guess < secret:\n    print("Too low")\nelse:\n    print("Too high")`)}`, out, ["Correct", "Too low", "Too high"], `Is ${g} equal to ${secret}? ${g === secret ? "Yes." : `No. Is ${g} less than ${secret}? ${g < secret ? "Yes." : "No, so else runs."}`}`); },
      () => { const age = 9 + rnd(8); return mc(`What does this print?${py(`age = ${age}\nif age >= 13:\n    print("Access granted")\nelse:\n    print("Access denied")`)}`, age >= 13 ? "Access granted" : "Access denied", ["Access granted", "Access denied", "Nothing"], `>= means "greater than or equal to". Is ${age} at least 13? ${age >= 13 ? "Yes" : "No"}.`); },
      () => mc("Which line checks whether guess is equal to secret?", "if guess == secret:", ["if guess = secret:", "if guess equals secret:"], "Two equals signs compare. One equals sign puts a value into a variable."),
      () => { const age = 9 + rnd(8), ok = Math.random() < 0.5; const r = age >= 13 && ok; return mc(`What does this print?${py(`age = ${age}\nhas_code = ${ok ? "True" : "False"}\nif age >= 13 and has_code:\n    print("Granted")\nelse:\n    print("Denied")`)}`, r ? "Granted" : "Denied", ["Granted", "Denied", "An error"], `and needs both to be true. age >= 13 is ${age >= 13 ? "true" : "false"} and has_code is ${ok ? "true" : "false"}.`); },
      () => { const t = 2 + rnd(5), right = Math.random() < 0.4; const loops = !right && t < 5; return mc(`The guess is ${right ? "correct" : "wrong"} and tries is ${t}. Does this loop run again?${py(`while guess != secret and tries < 5:`)}`, loops ? "Yes" : "No", ["Yes", "No"], `guess != secret is ${right ? "false" : "true"} and tries < 5 is ${t < 5 ? "true" : "false"}. and needs both.`); },
      () => { const a = Math.random() < 0.5, b2 = Math.random() < 0.5; return mc(`What does this print?${py(`is_admin = ${a ? "True" : "False"}\nis_leader = ${b2 ? "True" : "False"}\nif is_admin or is_leader:\n    print("Open")\nelse:\n    print("Closed")`)}`, a || b2 ? "Open" : "Closed", ["Open", "Closed"], "or needs at least one of them to be true."); },
      () => mc(`What is missing from this line?${py(`if tries > 3\n    print("Locked out")`)}`, "A colon at the end of the if line", ["A second equals sign", "Quotes around tries"], "if, elif, else, while, for and def lines all end with a colon."),
      () => { const t = 1 + rnd(5); return mc(`What does this print?${py(`tries = ${t}\nif tries > 3:\n    print("Locked out")\nprint("Done")`)}`, t > 3 ? "Locked out, then Done" : "Done", ["Locked out, then Done", "Done", "Locked out"], `Done is not indented, so it always prints. Locked out only prints when tries is more than 3.`); }
    ],
    loops: [
      () => { const k = 3 + rnd(4); return mc(`How many times does this print Hi?${py(`n = ${k}\nwhile n > 0:\n    print("Hi")\n    n = n - 1`)}`, k, [k - 1, k + 1, "Forever"], `n counts down from ${k} to 1, then the check n > 0 is false. That's ${k} times.`); },
      () => mc(`What happens when you run this?${py(`n = 3\nwhile n > 0:\n    print(n)`)}`, "It prints 3 forever", ["It prints 3 2 1", "It prints 3 once"], "Nothing inside the loop changes n, so the check stays true. That's an infinite loop."),
      () => { const k = 3 + rnd(3); const sum = (k * (k + 1)) / 2; return mc(`What does this print?${py(`total = 0\nn = 1\nwhile n <= ${k}:\n    total = total + n\n    n = n + 1\nprint(total)`)}`, sum, [k, sum + k + 1, sum - 1], `It adds 1 + 2 + ... + ${k}, which is ${sum}.`); },
      () => mc("What makes a while loop stop?", "Its check becomes false", ["It runs out of lines", "It always stops after 10 times"], "A while loop keeps going as long as its check is true."),
      () => mc("Trying every possible code until one works is called...", "A brute-force attack", ["Phishing", "Debugging"], "Brute force means guessing everything. Lockouts and long passwords stop it.")
    ],
    strings: [
      () => { const w = pick(B.words); return mc(`What does this print?${py(`print(len("${w}"))`)}`, w.length, [w.length - 1, w.length + 1], `len() counts the characters. ${w} has ${w.length}.`); },
      () => { const w = pick(B.words.filter((x) => x.length >= 4)), i = rnd(3); return mc(`What does this print?${py(`word = "${w}"\nprint(word[${i}])`)}`, w[i], [w[i + 1], w[i === 0 ? 2 : i - 1]], `Counting starts at 0, so word[${i}] is letter number ${i + 1}: ${w[i]}.`); },
      () => { const w = pick(B.words); return mc(`How many times does the loop run?${py(`for letter in "${w}":\n    print(letter)`)}`, w.length, [1, 26], `A for loop runs once for every letter. ${w} has ${w.length} letters.`); },
      () => { const w = pick(["BANANA", "MISSISSIPPI", "LETTER", "COFFEE", "BALLOON"]), ch = pick([...new Set(w.split(""))]); const c = w.split("").filter((x) => x === ch).length; return mc(`What does this print?${py(`count = 0\nfor letter in "${w}":\n    if letter == "${ch}":\n        count = count + 1\nprint(count)`)}`, c, [c + 1, c === 1 ? 2 : c - 1, w.length], `The loop checks every letter and counts the ${ch}s. There ${c === 1 ? "is 1" : "are " + c}.`); },
      () => { const w = pick(B.names).toLowerCase(); return mc(`What does this print?${py(`print("${w}".upper())`)}`, w.toUpperCase(), [w, w[0].toUpperCase() + w.slice(1)], ".upper() gives back the text in capital letters."); }
    ],
    caesar: [
      () => { const w = pick(B.words), k = 1 + rnd(4), c = shiftWord(w, k); const same = B.words.filter((x) => x.length === w.length && x !== w); return mc(`Crack it! The key is ${k}. <span class="${CODE}">${c}</span> Shift each letter back ${k}.`, w, shuffle(same).slice(0, 2).concat([shiftWord(w, 1)]), `${c.split("").map((ch, i) => `${ch}→${w[i]}`).join(", ")}. The word is ${w}.`); },
      () => { const w = pick(B.words), k = 1 + rnd(3); return mc(`Encrypt <span class="${CODE}">${w}</span> with a key of ${k}. (Move each letter forward ${k}.)`, shiftWord(w, k), [shiftWord(w, -k), shiftWord(w, k + 1)], `${w.split("").map((ch) => `${ch}→${shiftWord(ch, k)}`).join(", ")}.`); },
      () => { const spot = 22 + rnd(4), k = 3 + rnd(4); return mc(`A letter is at spot ${spot} and the key is ${k}. What is the new spot?${py(`new_spot = (${spot} + ${k}) % 26`)}`, (spot + k) % 26, [spot + k, (spot + k) % 26 + 1, 26], `${spot} + ${k} = ${spot + k}, which is past 25. % 26 wraps it around to ${(spot + k) % 26}.`); },
      () => mc("You encrypted a message with key 5. Which key decrypts it?", "-5", ["5", "26"], "Decrypting shifts the letters back the other way."),
      () => mc("Why is a Caesar cipher easy to crack?", "There are only 25 keys, so you can try them all", ["It uses capital letters", "Nobody knows about it"], "Only 25 shifts. Real encryption has far too many keys to try."),
      () => { const n = 3 + rnd(4); return mc(`How many times does print run in total?${py(`for key in range(1, 4):\n    for letter in "${"ABCDEFG".slice(0, n)}":\n        print(key, letter)`)}`, 3 * n, [3 + n, n, 3], `The outer loop runs 3 times (1, 2, 3). Each time, the inner loop runs ${n} times. 3 × ${n} = ${3 * n}.`); },
      () => mc("In a cipher, what is the key?", "The secret number that scrambles and unscrambles the message", ["The scrambled message", "The first letter"], "Plaintext is the real message, ciphertext is the scrambled one, and the key turns one into the other.")
    ],
    functions: [
      () => { const k = 3 + rnd(9); return mc(`What does this print?${py(`def double(n):\n    return n * 2\n\nprint(double(${k}))`)}`, k * 2, [k, k + 2, "Nothing"], `double(${k}) sends back ${k} × 2.`); },
      () => { const n = pick(B.names); return mc(`What does this print?${py(`def greet(name):\n    print("Hi " + name)`)}`, "Nothing", [`Hi ${n}`, "Hi name"], "The function is defined but never called. Add a line like greet(\"Fox\") to run it."); },
      () => { const x = 2 + rnd(6), y = 2 + rnd(6); return mc(`What is in the variable total?${py(`def add(a, b):\n    return a + b\n\ntotal = add(${x}, ${y})`)}`, x + y, [`${x}${y}`, "Nothing"], `return sends ${x + y} back, and it gets saved in total.`); },
      () => mc(`In this line, what is password?${py(`def score_password(password):`)}`, "A parameter: the value the function is given", ["The function's name", "A list"], "The names in the brackets are the inputs the function needs."),
      () => mc("What is the difference between print and return?", "print shows a value; return sends it back to the code that called the function", ["They are the same", "return shows a value; print saves it"], "Use return when the rest of your program needs the answer.")
    ],
    passwords: [
      () => { const strong = pick(["pickle-rocket-ocean-lamp", "purple-taco-volcano-kite", "giraffe-pancake-moon-sofa", "snowy-banjo-lemon-kite"]); return mc("Which password is the strongest?", strong, shuffle(["jordan2012", "password1", "abc123", "Tg7!x", "soccer", "iloveyou"]), "Length matters most. A long passphrase of random words is very hard to guess."); },
      () => mc("How many different 4-digit PINs are there?", "10,000", ["100", "1,000,000"], "0000 to 9999 is 10,000. A computer can try them all almost instantly."),
      () => mc("A password uses only lowercase letters. What happens to the number of possible passwords when you add one more letter?", "It gets 26 times bigger", ["It goes up by 26", "It doubles"], "Every extra character multiplies the total by the number of choices. That's why length matters most."),
      () => mc("Should you use the same password for every site?", "No, use a different one for each", ["Yes, so it's easy to remember", "Only for games"], "If one site leaks it, attackers try it everywhere else."),
      () => { const w = pick(["fluffy2016", "minecraft", "123456", "qwerty", "password1"]); return mc(`Why is "${w}" a weak password?`, "It's short or common, so it's on an attacker's first-guess list", ["It has too many letters", "It's too hard to type"], "Attackers try common words, names, years and keyboard patterns first."); },
      () => mc("What does two-step login add?", "A second proof, like a code, so a stolen password isn't enough", ["A longer password", "A second username"], "Even if someone gets your password, they still can't get in."),
      () => mc("You built a password checker. What should you type into it?", "Made-up passwords only", ["Your real password", "A friend's password"], "A real password belongs only on the site it's for.")
    ],
    lists: [
      () => { const l = shuffle(B.things).slice(0, 4), i = rnd(4); return mc(`What does this print?${py(`flags = ${JSON.stringify(l)}\nprint(flags[${i}])`)}`, l[i], l.filter((_, j) => j !== i), `Counting starts at 0, so flags[${i}] is item number ${i + 1}.`); },
      () => { const k = 3 + rnd(3), l = shuffle(B.things).slice(0, k); return mc(`What does this print?${py(`flags = ${JSON.stringify(l)}\nprint(len(flags))`)}`, k, [k - 1, k + 1], `len() counts the items in the list. There are ${k}.`); },
      () => { const k = 3 + rnd(3); return mc(`How many times does this loop run?${py(`for i in range(${k}):\n    print(i)`)}`, k, [k - 1, k + 1], `range(${k}) gives 0 up to ${k - 1}. That's ${k} numbers.`); },
      () => { const k = 3 + rnd(3); return mc(`What is the last number this prints?${py(`for i in range(${k}):\n    print(i)`)}`, k - 1, [k, k + 1], `range(${k}) starts at 0 and stops before ${k}.`); },
      () => { const l = shuffle(B.things).slice(0, 3); return mc(`What happens here?${py(`flags = ${JSON.stringify(l)}\nprint(flags[3])`)}`, "An IndexError", [l[2], l[0]], "The list has items 0, 1 and 2. There is no item 3."); },
      () => mc("Two lists line up: messages and answers. Which answer goes with messages[2]?", "answers[2]", ["answers[3]", "answers[0]"], "Lists that are kept in the same order share the same position numbers.")
    ],
    phishing: [
      () => { const m = pick(B.messages); return mc(`${msg(m)} Real or fake?`, m.fake ? "Fake" : "Real", [m.fake ? "Real" : "Fake"], m.fake ? `Fake. Red flag: ${m.flag.toLowerCase()}.` : "Real. It's from someone you know and doesn't ask for anything private."); },
      () => { const m = pick(B.messages.filter((x) => x.fake)); const other = shuffle(B.messages.filter((x) => x.fake && x.flag !== m.flag)).map((x) => x.flag); return mc(`${msg(m)} What's the biggest red flag?`, m.flag, other.concat(["It uses capital letters"]), `Red flag: ${m.flag.toLowerCase()}.`); },
      () => mc("You get a message with a red flag. What do you do?", "Don't click. Go to the real site yourself and tell an adult", ["Click to see what happens", "Reply and ask if it's real"], "Never use the link in the message. Type the real address yourself."),
      () => { const [site, real, fakes] = pick(B.links); return mc(`Which link really goes to <strong>${esc(site)}</strong>?`, real, shuffle(fakes), `The real site is the two parts just before the first single slash. Only ${real} has ${site} there.`); },
      () => { const [site, , fakes] = pick(B.links); const f = fakes[0]; const actual = f.replace(/^https:\/\//, "").split("/")[0].split(".").slice(-2).join("."); return mc(`Where does this link really go? <span class="${CODE}">${esc(f)}</span>`, actual, [site, "It's impossible to tell"], `Read the two parts before the first single slash: ${actual}. The ${site} at the front is bait.`); },
      () => mc("Why is phishing so common?", "Tricking a person is easier than breaking a password", ["It needs a very fast computer", "It only works on old phones"], "Most stolen accounts were handed over by someone who was tricked."),
      () => mc("Someone asks you to send them a login code that was texted to you. What is it?", "A phishing trick: never share login codes", ["A normal request from support", "A way to earn rewards"], "Nobody real needs your login code. It's the second lock on your account.")
    ],
    debug: [
      () => { const [code, type, why] = pick([
        ['score = 10\nprint(scroe)', "NameError", "scroe is a typo. Python doesn't know that name."],
        ['if score > 5\n    print("Win")', "SyntaxError", "The if line is missing its colon."],
        ['age = "12"\nprint(age + 1)', "TypeError", "You can't add text and a number. Use int(age) first."],
        ['n = int("cat")', "ValueError", "int() only works on digits, and cat isn't a number."],
        ['flags = ["rush", "prize"]\nprint(flags[5])', "IndexError", "The list only has items 0 and 1."]
      ]); return mc(`Which error does this code cause?${py(code)}`, type, ["NameError", "SyntaxError", "TypeError", "ValueError", "IndexError"].filter((x) => x !== type), why); },
      () => mc("Your program shows an error on line 9. What should you do first?", "Read the error, then look at line 9 and the line above it", ["Delete everything and start over", "Run it again and hope"], "The error names the type and the line. The real mistake is often one line up."),
      () => { const bug = 1 + rnd(3); const lines = ['guess = int(input("Guess: "))', 'if guess == 7:', '    print("Correct")']; const broken = lines.slice(); broken[bug - 1] = [ 'guess = int(input("Guess: ")', 'if guess == 7', '    print("Correct)' ][bug - 1]; return mc(`One line has a bug. Which one?${py(broken.map((l, i) => `${i + 1}  ${l}`).join("\n"))}`, `Line ${bug}`, [1, 2, 3].filter((x) => x !== bug).map((x) => `Line ${x}`), ["Line 1 is missing a closing bracket.", "Line 2 is missing its colon.", "Line 3 is missing a closing quote."][bug - 1]); },
      () => mc("What is the best way to test a program?", "Try unexpected inputs, like letters where numbers go", ["Only type the inputs you know work", "Never run it twice"], "Test like an attacker. Every crash you find first is one your users never see."),
      () => { const v = pick(["banana", "12", "7", "ten", "3.5", ""]); const ok = /^[0-9]+$/.test(v); return mc(`The user types ${v === "" ? "nothing and presses Enter" : `"${v}"`}. What does this print?${py(`answer = input("Key: ")\nif answer.isdigit():\n    print("OK")\nelse:\n    print("Not a number")`)}`, ok ? "OK" : "Not a number", ["OK", "Not a number", "It crashes"], `.isdigit() is only true when every character is a digit. Checking first is called input validation.`); },
      () => mc(`This prints Welcome only once at the very end. Why?${py(`for i in range(3):\n    print("Hi")\nprint("Welcome")`)}`, "print(\"Welcome\") is not indented, so it's outside the loop", ["range(3) only runs once", "Welcome is spelled wrong"], "Only indented lines belong to the loop.")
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
          <div class="drl-q text-lg font-semibold leading-7 [overflow-wrap:anywhere]" id="dq-${tries}">${cur.q}</div>
          <div role="radiogroup" aria-labelledby="dq-${tries}" class="drl-opts grid gap-3">${cur.options.map((o, i) => `
            <label for="drl-${tries}-${i}" class="drl-opt" data-i="${i}">
              <span class="field" data-orientation="horizontal">
                <kbd class="kbd" aria-hidden="true">${i + 1}</kbd>
                <span class="flex-1 text-base font-medium [overflow-wrap:anywhere]" id="drl-${tries}-${i}-t">${esc(o)}</span>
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
          <h2 class="drl-fb-title">${ok ? pick(["Yes!", "Nice!", "You got it!", "Correct!"]) : "Not quite."}</h2>
          <section><p>${cur.why}${ok ? "" : " This kind of question will come back so you can try again."}</p></section></div>
        <button type="button" class="btn" id="dn"${quiet()}>${done ? "Finish" : "Next question"}${lu("arrow-right")}</button>`;
      const nb = fb.querySelector("#dn");
      nb.focus();
      nb.addEventListener("click", () => {
        if (!done) return next();
        card.innerHTML = `<header><h2 class="drl-done outline-none" tabindex="-1">Drill complete!</h2><p>${GOAL} right in ${tries} tries.</p></header>
          <section class="drl-done grid gap-1 text-base">
            <p>Most in a row: ${best}.</p>
            <p>${tries <= GOAL + 1 ? "That's almost perfect!" : "Every miss you fixed made your brain stronger."}</p>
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
