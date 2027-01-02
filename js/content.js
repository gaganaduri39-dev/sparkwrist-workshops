/*
 * SparkWrist Workshops: ALL editable content lives in this one file.
 * Lessons, activities, quizzes, leader plans, FAQ, team and placeholders.
 * Change text here; you never need to touch the layout code.
 *
 * Anything in [square brackets] is a placeholder we haven't decided yet.
 * The site highlights placeholders so they're easy to find.
 */
window.SPARK = {
  // Set to "assets/logo.svg" to use an image logo instead of the built-in wordmark.
  logoImage: "",

  // The slogan: shown in the yellow band and at the bottom of every page.
  slogan: "Bring 3 canned goods. Learn to code.",

  /* How it works now: the workshops are free. Each student brings 3 canned goods and gets a wristband for the workshops.
     Always say "canned goods", never just "food", so nobody brings food that spoils.
     Fill these in when the team decides. They are used all over the site. */
  foodItems: "3",                            // how many canned goods each student brings
  foodBank: "MESA Outreach",     // where everything we collect goes
  wristbandPhrase: "[new wristband phrase]", // the words printed on the wristband
  // The one-line pitch. {items} and {bank} are filled in from the two lines above.
  pitch: "Free Python and cybersecurity workshops for 6th to 8th graders. Bring {items} canned goods to get a wristband. Every can goes to {bank}.",

  school: "Bridgeland High School",
  email: "gaganaduri835@gmail.com",
  formLink: "https://docs.google.com/forms/d/1lolNH5h-trfcTCoqVz2n1O2Wsu75f9EmmeFj5FKlsZE/viewform", // permission slip form

  // The class code (students) and leader code are NOT in this file, because this file is public.
  // They live on the server. Leaders see them in the leader hub under Class.

  // Date of the Week 1 session (YYYY-MM-DD). Used to show "this week" and dates.
  // Leave empty until it's decided.
  startDate: "",

  /* Skills each student earns. "can" is the line on their stamp and skills card.
     A drilled skill is learned after 3 of the last 4 drill answers are right. */
  skills: {
    printinput: { name: "Print and input", can: "I can use print(), input() and f-strings, and read an error message to find the bug.", week: 1 },
    variables: { name: "Variables and types", can: "I can store text and numbers in variables, convert between them with int() and str(), and do math with **, // and %.", week: 1 },
    conditionals: { name: "If / else", can: "I can use if, elif and else in the right order, and combine checks with and, or and not.", week: 2 },
    loops: { name: "While loops", can: "I can use a while loop with a counter, stop it with break or a lockout, and explain why halving a search beats guessing in order.", week: 2 },
    strings: { name: "Strings and for loops", can: "I can loop through text one character at a time and build a new string with ord(), chr() and tests like .isalpha().", week: 3 },
    caesar: { name: "Caesar cipher", can: "I can encrypt and decrypt with a Caesar cipher using % 26, and crack one by trying all 25 keys.", week: 3 },
    functions: { name: "Functions", can: "I can write a function with def, parameters and return, and use the value it returns.", week: 4 },
    passwords: { name: "Strong passwords", can: "I can estimate how many guesses a password takes as pool ** length, and explain why length, password managers and two-step login matter.", week: 4 },
    lists: { name: "Lists", can: "I can keep records in lists and dictionaries, loop through them, and take text apart with split().", week: 5 },
    phishing: { name: "Spot the phish", can: "I can spot the red flags in a phishing message, read which site a link really leads to, and say what to do next.", week: 5 },
    debug: { name: "Debugging", can: "I can read an error message, follow it into a function, check what the user typed, and test my code with edge cases.", week: 6 },
    explain: { name: "Show and tell", can: "I can explain how my program works and how I found and fixed a bug in it.", week: 6, noDrill: true }
  },

  // Where our lessons come from, shown to leaders and in the README.
  // We follow the same big ideas as these free curricula; we don't copy their materials.
  sources: [
    "2026 CSTA PK-12 Computer Science Standards, mostly middle school. Each week's standards are listed on its run sheet.",
    "The official Python tutorial at docs.python.org, for how the language works",
    "CISA's Secure Our World tips: strong passwords, password managers, two-step login and recognizing phishing",
    "Google's Be Internet Awesome and Common Sense Education digital citizenship lessons for middle school"
  ],

  /* Word banks the drills pull random questions from. Add more any time. */
  drillBank: {
    // Words the string and cipher questions use. Capitals, no spaces. At least four of them need exactly 4 letters.
    words: ["CAT", "DOG", "SUN", "BUG", "KEY", "CODE", "SAFE", "LOCK", "STAR", "FISH", "BAND", "LOOP", "BYTE", "HACK"],
    names: ["Fox", "Taco", "Nova", "Pixel", "Comet", "Blaze"],
    things: ["rush", "prize", "threat", "link", "typo", "login", "gift", "alert"],

    // Made-up sites for the questions about links: [the real site, a real link, fake links]
    links: [
      ["gamehub.example", "https://gamehub.example/login", ["https://gamehub.example.login-check.example/", "https://gamehub-login.example/account", "https://login-check.example/gamehub.example"]],
      ["mybank.example", "https://mybank.example/signin", ["https://mybank.example.secure-verify.example/", "https://mybank-login.example/signin", "https://secure-verify.example/mybank.example"]],
      ["schoolmail.example", "https://schoolmail.example/inbox", ["https://schoolmail.example.reset-now.example/", "https://sch00lmai1.example/inbox", "https://reset-now.example/schoolmail.example"]]
    ],

    // What a word means, in one line.
    vocab: [
      ["Variable", "A name for a value, like color = \"blue\". Save something else under it and the old value is gone"],
      ["String", "Text in quotes, like \"hello\". \"42\" is a string too"],
      ["Function", "Code with a name that you can run whenever you need it. You make one with def"],
      ["Parameter", "The name inside the brackets of a def line, like text in def shout(text). It gets its value when somebody calls the function"],
      ["Argument", "The value you hand a function when you call it, like \"hi\" in shout(\"hi\")"],
      ["Loop", "Code that repeats. A while loop goes on as long as its check is true. A for loop takes things one at a time"],
      ["List", "Many values in order under one name, in square brackets. The first one is at position 0"],
      ["Dictionary", "Values you look up by name instead of by position, like msg[\"sender\"]"],
      ["Indentation", "The 4 spaces at the start of a line. They show Python which lines belong to an if, a loop or a function"],
      ["Bug", "A mistake in a program"],
      ["Debugging", "Finding out why a program does the wrong thing, and fixing it"],
      ["Cipher", "A way to lock a message by changing its letters. You need the key to read it"],
      ["Key", "The secret that locks and unlocks a message, like the 3 in a Caesar cipher"],
      ["Encryption", "Turning a message into something only people with the key can read"],
      ["Encoding", "Writing something in another form, like A as 1. No key needed, so it hides nothing"],
      ["Hash", "A short code worked out from a password. The same password always gives the same one, and there's no way back"],
      ["Salt", "Extra random characters every account gets before hashing, so two people with the same password have different hashes"],
      ["Brute force", "Trying every possible PIN, password or key until one works"],
      ["Phishing", "A fake message that wants your password, a code, money or a click"],
      ["Two-step login", "A second check after the password, so a stolen password isn't enough"],
      ["Passkey", "A login that lives on your phone or computer. You can't type it into a fake page"],
      ["Password manager", "An app that makes a different random password for every site and remembers them for you"]
    ],

    // Messages for the phishing questions. Every one has exactly one of these two:
    //   flag   one thing that gives it away: "rush" (it rushes or scares you), "asks" (it asks for a password or a code),
    //          "sender" (the address is wrong), "link" (the link goes somewhere else). Only one of them may be true.
    //   wants  what it's after: "password", "code", "money", "facts" (things about you), "open" (a file), "nothing" (it's only news)
    // and why, which is shown after the answer.
    messages: [
      { from: "GameHub <news@gamehub.example>", text: "We're closing your account in 30 minutes. Open the app now if you want to keep it.", flag: "rush", why: "It gives you 30 minutes and a threat. Somebody in a hurry doesn't check, and that's what the clock is for." },
      { from: "Pinwheel Arcade <hello@pinwheel.example>", text: "Last chance. Your 5,000 tickets are gone at midnight unless you answer this now.", flag: "rush", why: "The address is the arcade's own. What's wrong is the clock: answer now or lose everything." },
      { from: "SchoolMail <help@schoolmail.example>", text: "Somebody used your account in another country. Act in the next 10 minutes or you'll lose all your mail.", flag: "rush", why: "Ten minutes, and everything's gone. A real warning gives you time to go and look for yourself." },
      { from: "MyBank <alerts@mybank.example>", text: "We're updating our records this week. Please answer with the password you use now.", flag: "asks", why: "There's no rush and the address looks right. It still wants your password, and no real company asks for that in a message." },
      { from: "Mika, in the group chat", text: "Typed your number by mistake, sorry. Can you send me the 6-digit code you got?", flag: "asks", why: "That code is for logging in to your account. Whoever has Mika's account needs it to get into yours." },
      { from: "GameHub Support <help@gamehub.example>", text: "Thanks for writing to us. Send us your login code and we'll sort it out for you.", flag: "asks", why: "A login code is for the login page and nobody else. People who really work there can help you without it." },
      { from: "SchoolMail Help <help@sch00lmai1.example>", text: "We changed a few settings in your mailbox. You don't have to do anything.", flag: "sender", why: "Look at the address again: sch00lmai1 has two zeros and a 1 in it. The message is calm on purpose." },
      { from: "GameHub <news@gamehub-g1fts.example>", text: "The new levels are out. You'll find them in the app.", flag: "sender", why: "gamehub-g1fts.example isn't gamehub.example. It's a different address that anybody could have bought." },
      { from: "MyBank <alerts@mybank.example.secure-verify.example>", text: "Your statement for this month is in the app.", flag: "sender", why: "Read the address from the right. It ends in secure-verify.example, and the mybank.example in front is only there to fool you." },
      { from: "GameHub <news@gamehub.example>", text: "New levels are out. Have a look: https://gamehub.example.clip-share.example/levels", flag: "link", why: "Read the link from the right, up to the first single slash. It ends in clip-share.example, so that's where you'd land." },
      { from: "Coach R., by text", text: "Team photos are up: https://schoolmail.example.reset-now.example/photos", flag: "link", why: "The link starts with schoolmail.example and ends in reset-now.example. The end is what counts." },
      { from: "Pinwheel Arcade <hello@pinwheel.example>", text: "Here's how many tickets you have left: https://claim-coins.example/pinwheel.example", flag: "link", why: "pinwheel.example comes after the slash, so it's only the name of a page. The site is claim-coins.example." },

      { from: "MyBank <alerts@mybank.example.secure-verify.example>", text: "Did you send $480 to somebody? If not, log in here to stop it: https://mybank.example.secure-verify.example/stop", wants: "password", why: "There's no $480. The page behind that link looks like the bank's login, and what you type goes to whoever made it." },
      { from: "SchoolMail <help@sch00lmai1.example>", text: "Your mailbox is 98% full. Sign in to get more room: https://sch00lmai1.example/more", wants: "password", why: "It sounds like boring office stuff, and that's the trick. Signing in on that page gives them your password." },
      { from: "GameHub Support <help@gamehub-login.example>", text: "Somebody is trying to get into your account. To stop them, send us the 6 digits we just texted you.", wants: "code", why: "They're the ones trying to get in. They already have your password, and the 6 digits are the last thing they need." },
      { from: "Mika, from a new number", text: "My phone's dead so I had them text my login to you. What's the number it says?", wants: "code", why: "A login code that lands on your phone is for your account. Nobody else ever needs it." },
      { from: "Marta Quill <marta.quill@quickmail.example>", text: "I'm in a meeting and can't talk. Buy four $50 gift cards and text me the numbers on the back.", wants: "money", why: "A gift card number is as good as cash, and once it's spent nobody gets it back. Anybody can sign up at quickmail.example with a boss's name." },
      { from: "Parcel Desk <parcel@claim-coins.example>", text: "We have a box for you. There's $1.99 left to pay before we can bring it.", wants: "money", why: "It's such a small amount that people pay without thinking, and then the card number is gone too." },
      { from: "GameHub Giveaway <win@gamehub-g1fts.example>", text: "You're in the draw for a new console. We only need your full name, your birthday and your first pet.", wants: "facts", why: "There's no console. With your name, your birthday and your pet, somebody can pretend to be you when a site asks who you are." },
      { from: "Quiz of the day <quiz@clip-share.example>", text: "Find out your gamer name. It's your first pet plus the street you grew up on. Tell us yours.", wants: "facts", why: "Some sites ask for your first pet or your first street when you forget a password. It looks like a game, and it's a form that collects the answers." },
      { from: "Billing <bill@claim-coins.example>", text: "Thanks for your order of $212. The bill is in the file, open it to see what you bought.", wants: "open", why: "You didn't order anything, so you want to know what it is. That's how they get you to open the file, and the file is the attack." },
      { from: "Dez Okafor <dez.okafor@quickmail.example>", text: "New schedule for next week is in the file. Turn on editing when it asks you.", wants: "open", why: "The part about turning on editing is the giveaway. A file from outside opens locked for a reason. Unlocking it can let the code inside it run." },
      { from: "SchoolMail <help@schoolmail.example>", text: "Mail will be slow on Saturday morning while we work on it. It'll be back to normal by noon.", wants: "nothing", why: "No link, no file, no question and no rush. It tells you something and that's it." },
      { from: "Pinwheel Arcade <hello@pinwheel.example>", text: "We're closed on Monday. Your tickets stay good, so use them any time after that.", wants: "nothing", why: "It doesn't ask for anything and the address is right. Not every message is an attack." }
    ]
  },

  session: {
    when: "Every Monday and Tuesday. Drop-off 3:10 PM (middle school lets out at 3:05 PM), pick-up 4:05 PM.",
    where: "Room 2008, Bridgeland High School",
    minutes: "55",
    runs: "Through the end of the school year. It may continue over the summer and next year.",
    ratio: "Mr. Thomas Mosley (FBLA adviser) and Mr. Rayvan Watson (computer science teacher)"
  },

  /* XP and levels on the learning site. XP is worked out from what a student has finished:
     each task done, each skill learned, and each finished week (piece). Change names or numbers here. */
  xp: { task: 40, skill: 50, piece: 100 },
  levels: [
    { at: 0, name: "Rookie" },
    { at: 200, name: "Explorer" },
    { at: 500, name: "Coder" },
    { at: 900, name: "Debugger" },
    { at: 1300, name: "Code Breaker" },
    { at: 1800, name: "Defender" },
    { at: 2300, name: "Spark Legend" }
  ],

  /* Sparky: the workshop helper robot (bottom-right button on every page).
     With ANTHROPIC_API_KEY set on the server, Sparky answers with Claude.
     Without it, Sparky still answers from the help topics below. */
  sparky: {
    name: "Sparky",
    // Every question goes to the AI on our server (sparky-server.js). These are the only lines Sparky has of his own.
    hello: "Hi, I'm Sparky. Ask me about Python, an error you're stuck on, or this week's lesson.",
    privacy: "Never type your real name, address, phone number, school or passwords here.",
    stuck: "I'm not sure about that one. Ask a leader.",
    personal: "That looks like personal information. Don't share a real name, address, phone number, email or password online, including with me. Ask again without it.",
    // How the site works. The AI is given these as facts so its answers match the site. They are never shown word for word.
    facts: [
      "Logging in: the nickname has to be spelled the way it was made, and Caps Lock has to be off. A leader can reset a forgotten password from the Class page.",
      "Making an account needs the class code, which is written on the board in the workshop room. Students pick a made-up nickname, never a real name.",
      "In the editor, Tab types 4 spaces. Lines inside an if, a loop or a function need 4 spaces at the start and must line up.",
      "The red box under the editor names the kind of error and the line number. Run, Stop and Start over are the editor's buttons. A program is stopped after 15 seconds.",
      "Turning in a project: open that week's Project task, press Check my code, write a short note, then press Turn in. A leader grades it out of 4, and the score and feedback show on that same page. It can be fixed and turned in again.",
      "Work saves to the student's account, so they can log in from any laptop, at the workshop or at home. Refreshing the page does not lose code.",
      "Each week has 5 tasks: Step by step, Code lab, Drill, Quiz and Project. The Home page shows where the student left off.",
      "The code lab has 8 short problems and a case with evidence files. Solving any 4 problems and getting 3 of the case's 5 questions right finishes it. In Week 5 the practice inbox comes first. In Week 6, planning the talk and solving 2 problems finishes it, and the case is extra.",
      "Under a problem, the table shows what goes in, what should come out, and what their own code gave. Hints open one at a time.",
      "The quiz has 3 questions and passing is 2 right. Sparky never gives quiz answers. The Step by step lesson for that week covers them.",
      "Finishing a week's code lab, drill and quiz marks that week Finished on the Home page. Finishing every week earns the certificate.",
      "The Playground is a blank editor for trying any Python.",
      "Laptop trouble: Ctrl and + makes the page bigger, Ctrl and - smaller, Ctrl and 0 resets (Cmd on a Mac). For Wi-Fi, a dead battery or a frozen laptop, ask a leader."
    ]
  },

  home: {
    title: "Learn to code. Stay safe online.",
    note: "Run by Gagan Aduri, Krishay Kondapalli and Woody Liu, students at Bridgeland High School. Supervised by Mr. Thomas Mosley (FBLA adviser) and Mr. Rayvan Watson (computer science teacher).",

    // The strip that moves under the homepage hero: [icon, words]. Icon names are the ones in js/icons.js.
    strip: [
      ["python", "Python"], ["cube", "Variables"], ["keyboard", "Input and print"], ["branch", "If and else"], ["loop", "Loops"],
      ["gears", "Functions"], ["list", "Lists"], ["bug", "Debugging"], ["secret", "Codenames"], ["key", "Brute force"],
      ["padlock", "Caesar cipher"], ["shield", "Strong passwords"], ["fish", "Phishing"], ["phone", "Two-step login"], ["trophy", "Showcase Day"]
    ],
    // The animation beside "How it works". From LottieFiles, used under the Lottie Simple License.
    // "programing" by Radio Televisión Dominicana: https://lottiefiles.com/animations/programing-gktu2hCZMj
    lottie: { file: "assets/lottie/programming.json" },
    // The editor on the homepage. Visitors press Run and type answers, with no account. Each program is one taught in that week.
    tryIt: {
      title: "Try it. This is real Python.",
      lead: "This is the editor students use every week. Pick a program, press Run and type an answer. Then change a line and run it again.",
      programs: [
        { week: 1, name: "Codename", file: "codename.py", tip: "Change the 2 on line 5 to another number, then run it again.",
          code: `# Ask, remember, answer.
name = input("Pick a codename: ")
lucky = int(input("Lucky number? "))

print("Welcome, agent " + name + str(lucky * 2))
print("Your codename has", len(name), "letters.")
` },
        { week: 2, name: "Vault lockout", file: "vault.py", tip: "The code is on line 2. Guess wrong three times to get locked out.",
          code: `# Three tries to open the vault.
secret = 7
tries = 3

while tries > 0:
    guess = int(input("Guess the code (1 to 9): "))
    if guess == secret:
        print("Vault open!")
        tries = 0
    else:
        tries = tries - 1
        print("Wrong. Tries left:", tries)
        if tries == 0:
            print("Locked out!")
` },
        { week: 3, name: "Secret code", file: "cipher.py", tip: "Change the key on line 3, then send the result to a friend.",
          code: `# Caesar cipher: shift every letter by the key.
message = input("Message: ").upper()
key = 3

secret = ""
for letter in message:
    if letter.isalpha():
        spot = (ord(letter) - 65 + key) % 26
        secret += chr(spot + 65)
    else:
        secret += letter

print("Secret:", secret)
` },
        { week: 4, name: "Password math", file: "passwords.py", tip: "Change 8 to 9 on line 2. One more letter makes it 26 times harder to guess.",
          code: `# Why a long password beats a short one.
short = 26 ** 8
long = 26 ** 16

print("8 lowercase letters:", short, "possible passwords")
print("16 lowercase letters:", long, "possible passwords")
print("The long one is", long // short, "times harder to guess")
` }
      ]
    },
    // The weeks shown as cards on the homepage. Each card shows a few lines from that week and what they print,
    // or (mail) one email from the Week 5 practice inbox.
    featured: [
      { n: 1, file: "codename.py", code: `name = input("Pick a codename: ")
print("Welcome, agent " + name)`, out: "Pick a codename: Fox\nWelcome, agent Fox" },
      { n: 3, file: "cipher.py", code: `spot = alphabet.find(letter)
new_spot = (spot + key) % 26
secret = secret + alphabet[new_spot]`, out: "Secret: PHHW DW QRRQ" },
      { n: 5, mail: { from: "GameHub Security", subject: "Someone signed in to your account", says: "https://gamehub.example/reset", goes: ["gamehub.example.", "login-check.example"] } }
    ],
    // A screen recording of the learning site in use (made with a test account), shown in the "What is it?" section.
    reel: { video: "assets/site-reel.mp4", webm: "assets/site-reel.webm", poster: "assets/site-reel.jpg", caption: "A real recording of the learning site: a student's map, a Week 3 program being typed and run, and the Week 5 practice inbox.",
      alt: "Screen recording of the learning site. A student opens their map, types a Caesar cipher program and runs it, then reports a fake email in the practice inbox." },

    // "What is it?" Three short points under the recording.
    aboutTitle: "What is SparkWrist Workshops?",
    about: "SparkWrist Workshops is our FBLA Event Planning project. High schoolers teach 6th to 8th graders Python and cybersecurity in free after-school workshops, every Monday and Tuesday through the end of the school year. This site is where students log in, write their code and turn in their projects.",
    rows: [
      { ic: "laptop", title: "Write real Python", text: "Students type real Python, the language used by engineers and security teams. It runs right in the browser, so there's nothing to install. No experience needed." },
      { ic: "padlock", title: "Build security tools", text: "Every project is a security tool: a cipher machine, a password strength checker, and a phishing quiz they write themselves." },
      { ic: "clipboard", title: "Turn in projects, get feedback", text: "Each week ends with a project. Leaders grade it and write feedback. Finish all six projects to earn a certificate." }
    ],

    pathTitle: "The projects, one at a time",
    pathLead: "Pick a week to see what students learn, what they build, and what they take home.",

    // The learning site. The pictures are real screenshots of it (assets/).
    appTitle: "Students log in and learn by doing",
    appLead: "Every student gets an account with a made-up nickname. Here's what they see.",
    app: [
      { tab: "Their map", text: "Students see every week and the tasks in each one, earn XP for what they finish, and move from Rookie to Spark Legend.", img: "assets/app-dashboard.jpg", alt: "The student's map: a welcome block with their level and Sparky the robot, then six islands, one for each week." },
      { tab: "Code editor", text: "Students write Python and press Run. Errors come with a plain-English hint, and every problem checks itself.", img: "assets/app-lesson.jpg", alt: "The Playground: a Python editor with a Caesar cipher program, a Run button, and the program's output underneath." },
      { tab: "Projects", text: "Each week's project is turned in on the site. Leaders grade it with a rubric and write feedback the student can read.", img: "assets/app-activity.jpg", alt: "A leader grading a project: the student's code and its output on the left, a four-point rubric and a feedback box on the right." }
    ],

    sparky: {
      title: "Meet Sparky, the workshop helper robot",
      text: "Stuck on an error? Laptop acting up? Students can ask Sparky anytime. Sparky explains things in plain words, gives hints but never the finished answer, and reminds students to keep personal info private.",
      asks: ["What's a variable?", "My code has an error", "Help with this week"]
    }
  },

  // What we teach, spelled out. Shown on the homepage under "What is it?".
  teach: {
    title: "What we teach",
    lead: "6 projects: real Python, plus how to stay safe online, ending with Showcase Day.",
    tracks: [
      {
        when: "The language",
        title: "Python",
        text: "Python is a typed coding language used by engineers and security teams around the world. Students write it in an editor on this site and press Run. It works in any web browser, with nothing to install and no outside account.",
        demo: "python",
        points: [
          ["print, input and variables", "making a program show, ask and remember, and reading its error messages"],
          ["Types and arithmetic", "why text and numbers are different, converting with int() and str(), and math with powers and remainders"],
          ["if, elif, else, and, or, not", "making a program decide, and testing the cases where one branch hands over to the next"],
          ["while loops", "repeating with a counter, stopping early with break, and why halving a search is fast"],
          ["for loops and strings", "going through text one character at a time with ord(), chr() and % 26"],
          ["Functions", "writing your own with def, parameters and return"],
          ["Lists and dictionaries", "keeping many records, looping through them, and taking text apart with split()"],
          ["Testing and debugging", "putting tools behind a menu, checking what the user typed, and testing edge cases"]
        ],
        make: "six working programs, each one turned in and graded."
      },
      {
        when: "The theme",
        title: "Cybersecurity",
        text: "Every project teaches a security idea. No hacking tools, and students never type a real password. They learn how attacks work so they know how to stay safe.",
        demo: "cipher",
        points: [
          ["Counting the possibilities", "how many PINs or passwords exist, and how long trying them all would take at a speed we assume"],
          ["Brute force and lockouts", "why a 4-digit PIN falls in under a second with unlimited tries, and what a lockout changes"],
          ["Encryption", "writing a Caesar cipher, cracking it by trying all 25 keys, and why real encryption depends on a huge number of keys"],
          ["Password strength", "why length counts for more than symbols, and why common passwords fall first"],
          ["Protecting an account", "a different password for each account, password managers, passphrases and two-step login"],
          ["Phishing", "the red flags, how to read which site a link really leads to, and what to do when one reaches you"],
          ["Checking input", "why a program should check what someone types before it trusts it"]
        ],
        make: "a codename generator, a vault game, a cipher machine, a password checker and a phishing quiz."
      }
    ],
    finish: { when: "Week 6", title: "Showcase Day", text: "Students put their tools behind one menu, a security toolkit, and present it to parents. Finish all six projects to take home a certificate." },
    note: "New to coding? That's expected. Week 1 starts from zero, and Python is the language most schools use for a first typed language."
  },

  // How it works: the six stops on the path, in order. "ic" names an icon in js/icons.js.
  steps: [
    { ic: "can", title: "Bring {items} canned goods", text: "Every can goes to MESA Outreach." },
    { ic: "band", title: "Get your wristband", text: "It gets them into the workshops." },
    { ic: "people", title: "Make an account", text: "A made-up nickname. No email." },
    { ic: "laptop", title: "Write Python every week", text: "Right on this site, in the browser." },
    { ic: "check", title: "Turn in six projects", text: "Leaders grade each one." },
    { ic: "trophy", title: "Showcase Day", text: "Present to parents, take home a certificate." }
  ],
  howLead: "Free for every student. Bring {items} canned goods to get a wristband.",

  /* Where the food goes. */
  food: {
    title: "Where the food goes",
    line: "Every can goes to {bank}.",
    flow: [["{items}", "Canned goods from each student"], ["1", "Wristband"], ["6", "Free workshops"]],
    // Real numbers only. Leave null until we have them, and the placeholders below show instead.
// The food drive goal. The total comes from the server (GET /api/cans): every student logs the canned goods
    // they handed in, up to {items} each. js/site.js draws the tracker on the home and food drive pages.
    goal: 90,
    bring: ["Canned soup", "Canned vegetables", "Canned fruit", "Canned beans", "Canned tuna or chicken"],
    dontBring: "Glass jars, expired or opened food, homemade food."
  },

  parents: {
    safety: [
      "There's always adult supervision: Mr. Thomas Mosley, our FBLA adviser, and Mr. Rayvan Watson, a computer science teacher.",
      "At pick-up, students wait inside and a teacher walks each one out to the parent's car. No one waits outside.",
      "Students stay in the room the whole session and are only picked up by a parent or someone listed on the permission slip."
    ],
    // Privacy, in plain words. Scoped to the student account (the Sign up form does ask a parent for a first name and email).
    privacy: [
      "Students log in with a made-up nickname. Their account never shows a real name.",
      "The student account never asks for an email, school, age or photo.",
      "Only the workshop leaders can see a student's code and progress."
    ],
    bring: ["{items} canned goods at the first workshop, to get a wristband", "The wristband, every workshop after that", "A laptop or Chromebook if they have one (not required)", "A water bottle"],
    contact: "Questions? Email us at [email]."
  },

  team: [
    // avatar: a robot from DiceBear's "Bottts" set, drawn by Pablo Stanley (free for personal and commercial use).
    // To use a real photo, add photo: "assets/your-file.jpg" to that person and it replaces the robot.
    { name: "Gagan Aduri", role: "Workshop leader", avatar: "assets/team-gagan.svg" },
    { name: "Krishay Kondapalli", role: "Workshop leader", avatar: "assets/team-krishay.svg" },
    { name: "Woody Liu", role: "Workshop leader", avatar: "assets/team-woody.svg" }
  ],

  faq: [
    { q: "What coding language do students learn?", a: "Python. It's a real, typed language used by engineers and security teams, and it's the most common first typed language in schools. Students write it right on this site." },
    { q: "Do students need any coding experience?", a: "No. Week 1 starts from zero. Students who already code get stretch goals on every project." },
    { q: "Do they need a laptop?", a: "It helps, but it's not required. Any laptop or Chromebook with a web browser works." },
    { q: "Do they need to install anything or make another account?", a: "No. Python runs inside this site. The only account is their workshop account, which uses a made-up nickname." },
    { q: "Does it cost anything?", a: "No. The workshops are free. Each student brings {items} canned goods to get a wristband. Every can goes to {bank}." },
    { q: "Where do the canned goods go?", a: "Every can goes to {bank}." },
    { q: "What if my student misses a week?", a: "That's fine. They can log in at home and do that week's lesson, code lab and project on their own." },
    { q: "Is it safe?", a: "Yes. There's always adult supervision (Mr. Thomas Mosley, our FBLA adviser, and Mr. Rayvan Watson, a computer science teacher). Student accounts never use real names, and only workshop leaders can see their work." },
    { q: "How long do the workshops run?", a: "Through the end of the school year, and they may continue over the summer and next year. Students work through 6 projects, ending with Showcase Day." },
    { q: "How long is each session?", a: "55 minutes, every Monday and Tuesday in Room 2008 at Bridgeland High School. Drop-off is at 3:10 PM (middle school lets out at 3:05 PM) and pick-up is at 4:05 PM." }
  ],

  /* For the leaders, every week: what to say when it goes off script, and how to run the room. Shown next to the script
     on the run sheet (js/hub.js). lines = [when it happens, what to say or do]. */
  leading: {
    lines: [
      ["A wrong answer", "\"Okay, 23. Who got something else?\" Don't say it's wrong yet."],
      ["A right answer", "\"Yep. How'd you know?\""],
      ["Everybody says the same thing", "\"Nobody disagrees? Okay. Run it.\""],
      ["Nobody answers", "Count to five in your head. Then \"Tell the person next to you.\" Then ask one person by name."],
      ["Nobody knows, and neither do you", "\"Let's run it and find out.\""],
      ["You typed something wrong on the projector", "\"That's not what I wanted. Somebody read me the line number.\""],
      ["Somebody's stuck", "\"What did you want it to do? What did it do?\" One hint, then walk away. Come back in two minutes."],
      ["Somebody's annoyed", "\"Yeah, that one's annoying.\""],
      ["Somebody finished early", "\"Go help the table behind you. Don't touch their keyboard.\""],
      ["Too loud", "\"Hands off the keyboards for one minute.\" Then wait. Don't talk over them."],
      ["Almost out of time", "\"Three minutes. Get it to run, even if it's not finished.\""]
    ],
    cards: [
      {
        title: "While they work",
        sub: "One of you teaches. The others walk.",
        items: [
          "Everybody gets two sticky notes. Blue on the lid means done, yellow means help.",
          "Walk the same way around the room every time. Right step? Have they run it? Any red message that's been there for over a minute?",
          "Their hands stay on the keyboard. Yours never do.",
          "Their neighbor helps first, then a yellow note, then you."
        ]
      },
      {
        title: "Too slow or too fast",
        items: [
          "Move on when about 8 out of 10 screens show the right thing. The ones walking help the rest.",
          "Behind? Do only the first two lines of Your turn. Skip the explaining, never the guessing and the running. Say it out loud: \"We're skipping the next one. Nobody's missing anything.\"",
          "Start the project on time. Starting it badly beats never starting it.",
          "Ahead? \"Now break it, and then fix it.\" Or the lines under If you're ahead. Don't add a new topic."
        ]
      },
      {
        title: "Before the first workshop",
        sub: "Twenty minutes, all of you together.",
        items: [
          "Each of you runs one step out loud. The others do exactly what you say, even when it's silly. You'll hear which words don't work.",
          "Afterwards, one thing that was good and one thing to fix.",
          "Do the practice problems and the case yourself. You'll get stuck in the same places they will."
        ]
      }
    ]
  },

  /* The six weeks. Each one has:
       lesson       the longer explanations, folded under "Read more" in the steps. h, p (a list of paragraphs; words in
                    `backticks` show as code) and code (a small example)
       walkthrough  the step-by-step class. Students see big (a sentence or two), code (an example they can run), do (what
                    everybody does), more (for anyone who is ahead) and lesson: N (that explanation). go: opens a task.
                    Leaders also see min (about how long), script (say, ask, do, note), look (what the screens show), stuck
                    (one question to ask) and answer. js/hub.js draws them.
       activity     the code lab. Its problems and cases are in js/labs/w1.js to js/labs/w6.js
       quiz         3 questions, 2 right to pass
       task         the project students turn in. "checks" run automatically; "rubric" is what leaders grade (1 point each).
       plan         the run sheet for leaders */
  weeks: [
    {
      n: 1,
      title: "Hello, Python",
      icon: "terminal",
      skills: [
        "printinput",
        "variables"
      ],
      standards: [
        "MS-PRO-VD-16 Use variables of multiple data types to store, access, and manipulate data within a program",
        "MS-PRO-TR-19 Use systematic strategies to test, refine, and document changes to a computing technology to meet the intended purpose"
      ],
      learn: "How to print, save values in variables, ask for input and do math in Python, how to read an error, and how to count every PIN or password somebody would have to try.",
      do: "Solve short code problems, work out whose name is under a black bar, then build a codename generator.",
      takeHome: "A codename generator you wrote yourself, and the math behind why a longer password is harder to guess.",
      lesson: [
        {
          h: "How a Python program runs",
          p: [
            "Python starts at the top and does one line at a time. `print()` shows something in the output.",
            "Words go in quotes. Anything in quotes gets printed exactly as it is, so `print(\"2 + 3\")` shows 2 + 3. Without quotes Python works it out, so `print(2 + 3)` shows 5.",
            "You can print several things at once with commas between them, and Python puts a space in between. Everything after a `#` is a note for people. Python skips it."
          ],
          code: "print(\"PINs:\", 10 ** 4)   # PINs: 10000"
        },
        {
          h: "Variables",
          p: [
            "A variable is a name you give a value so you can use it again. `codename = \"falcon\"` saves falcon under the name codename. One `=` means save, so read it as codename gets falcon.",
            "Text is called a string. A whole number is an int. They act differently: `\"ab\" * 3` is ababab and `3 * 3` is 9. `+` adds numbers and glues strings together.",
            "To change a variable you have to save something into it again. `lives - 1` works out a number and drops it. `lives = lives - 1` keeps it. Capital letters count, so `Lives` is a different name."
          ]
        },
        {
          h: "Math in Python",
          p: [
            "`+`, `-` and `*` work the way you expect. `/` divides and always gives a decimal, so `17 / 5` is 3.4.",
            "`//` divides and keeps only the whole part: `17 // 5` is 3. `%` keeps only what is left over: `17 % 5` is 2. You'll use those two as a pair all year.",
            "`**` is to the power of. `2 ** 10` is 2 times itself ten times, 1024. Powers go first, then times and divide, then plus and minus. Brackets change the order."
          ]
        },
        {
          h: "input() and int()",
          p: [
            "`input(\"Codename: \")` shows the question, waits, and gives you back what was typed. It always gives you text, even if somebody types 4.",
            "`int()` turns text into a whole number. `str()` turns a number into text. `int()` only takes digits, so the word four stops the program with a ValueError.",
            "Only turn something into a number if you're going to do math with it. A PIN like 0042 should stay text, or the zeros disappear."
          ],
          code: "digits = int(input(\"How many digits? \"))"
        },
        {
          h: "f-strings and word tools",
          p: [
            "Put an `f` in front of the quotes and Python fills in whatever is inside the curly brackets.",
            "`len(word)` counts the characters, spaces too. `word.upper()` gives you a copy in capitals and `word.title()` a copy with a capital on every word. They don't change the word itself. To keep the new one, save it: `word = word.title()`.",
            "`:,` inside the curly brackets puts commas in a big number."
          ],
          code: "word = \"falcon\"\nprint(f\"{word} has {len(word)} letters\")\nprint(f\"{26 ** 6:,}\")   # 308,915,776"
        },
        {
          h: "Reading an error",
          p: [
            "An error tells you what kind it is, which line, and a short reason. Start with the line number.",
            "SyntaxError: Python couldn't read the code. Usually a missing quote, bracket or colon, and sometimes the mistake is one line higher than it says.",
            "NameError: a name it doesn't know. Look for a typo or a capital letter. TypeError: you mixed things that don't mix, like a word plus a number. ValueError: the right kind of thing, but one it can't use, like `int(\"four\")`.",
            "Fix one, run it again, read the next one."
          ]
        },
        {
          h: "Counting every password",
          p: [
            "If every spot has the same number of choices, you multiply. A 4-digit PIN has 10 choices, four times over: `10 ** 4`, so 10,000 PINs. Eight small letters are `26 ** 8`, about 209 billion.",
            "Trying every one of them is called brute force. Every character you add makes that job bigger: one more small letter and it takes 26 times as long.",
            "To get a time, divide by a speed. We use a billion guesses a second. That's a fair guess for a fast computer going through a stolen list. A login page that locks you out is a lot slower.",
            "Only try this on your own programs and made-up passwords. Getting into somebody else's account is against the law."
          ]
        }
      ],
      walkthrough: [
        {
          title: "Four lines",
          min: 2,
          big: "Four lines of Python. What does each one print?",
          code: "print(\"2 + 3\")\nprint(2 + 3)\nprint(\"2\" + \"3\")\nprint(2 * 3 ** 2)",
          do: [
            "Write down what you think each line prints. Guess if you have to.",
            "Compare with the person next to you. Don't press Run yet."
          ],
          script: [
            [
              "say",
              "Hey, I'm ___, and that's ___. You're writing Python today. By the end you'll have a program that makes up codenames."
            ],
            [
              "say",
              "Four lines up here. Don't run them yet. Write down what you think each one prints."
            ],
            [
              "do",
              "Give them a minute. Anyone still logging in can join in late."
            ],
            [
              "ask",
              "Hands up if you think line 3 is 5. Okay, hands up for 23.",
              "Both, about half and half. Don't tell them who's right."
            ]
          ],
          look: "Four guesses on paper, from everybody.",
          stuck: "What do you think the quotes are for?",
          answer: "2 + 3, then 5, then 23, then 18."
        },
        {
          title: "Run it and see",
          min: 1,
          big: "Now run it. Which ones did you get?",
          lesson: 0,
          code: "print(\"2 + 3\")\nprint(2 + 3)\nprint(\"2\" + \"3\")\nprint(2 * 3 ** 2)",
          do: [
            "Run it and check your guesses.",
            "Change line 3 so it prints 5."
          ],
          more: [
            "Change line 4 so it prints 36.",
            "What does `print(\"2\" * 3)` do? Guess first, then try it."
          ],
          script: [
            [
              "say",
              "Okay, run it."
            ],
            [
              "ask",
              "Lines 2 and 3 both add a 2 and a 3. Why'd you get 5 and then 23?",
              "The quotes. It's words. It just put them together."
            ],
            [
              "say",
              "Make line 3 say 5. There's more than one way."
            ]
          ],
          look: "Line 3 prints 5.",
          stuck: "What does line 3 have that line 2 doesn't?",
          answer: [
            "Line 3: take the quotes off, or put each one in int(): `print(int(\"2\") + int(\"3\"))`.",
            "Line 4: `print((2 * 3) ** 2)`. Powers go first, so it needs brackets."
          ]
        },
        {
          title: "Names for things",
          min: 2,
          big: "Two of these lines say times 2. What do they print?",
          lesson: 1,
          code: "codename = \"falcon\"\nlives = 3\nprint(codename * 2)\nprint(lives * 2)\nlives = lives - 1\nprint(codename, lives)",
          do: [
            "Guess lines 3, 4 and 6. Then run it.",
            "Change falcon to a codename of your own and run it again."
          ],
          more: [
            "Print your codename ten times with one line.",
            "Make a second variable and print both names on one line."
          ],
          script: [
            [
              "say",
              "Line 1. You read it as codename gets falcon."
            ],
            [
              "ask",
              "So look at line 3. What's codename times 2? Tell the person next to you.",
              "falconfalcon. Somebody will say an error."
            ],
            [
              "ask",
              "And line 4, lives times 2?",
              "6."
            ],
            [
              "say",
              "Run it."
            ],
            [
              "ask",
              "They both said times 2. So why'd you get such different stuff?",
              "One's a word and one's a number."
            ],
            [
              "note",
              "A word is called a string and a whole number is an int. Use those names once somebody else has said it in their own words."
            ]
          ],
          look: "falconfalcon, 6, then the name and a 2.",
          stuck: "What's in lives after line 5?",
          answer: "falconfalcon, 6, falcon 2. Ten times on one line: `print(codename * 10)`."
        },
        {
          title: "Break it on purpose",
          min: 2,
          big: "This one works. Break it, and read what Python tells you.",
          lesson: 5,
          code: "codename = \"falcon\"\ndigits = 4\nprint(\"Agent\", codename)\nprint(\"Possible PINs:\", 10 ** digits)",
          do: [
            "Delete the second quote on line 1 and run it. Which line does Python name?",
            "Fix it. Now spell codename wrong on line 3 and run it."
          ],
          more: [
            "Write Print with a capital P on line 4.",
            "Break it in a way nobody else has."
          ],
          script: [
            [
              "say",
              "This one works, so break it. Take out the second quote on line 1 and run it."
            ],
            [
              "ask",
              "What line does it say?",
              "Line 1."
            ],
            [
              "say",
              "Put the quote back. Now spell codename wrong on line 3."
            ],
            [
              "ask",
              "What's it complaining about this time?",
              "It doesn't know that name."
            ],
            [
              "say",
              "You'll get these all day. I still do. Look at the line number first."
            ]
          ],
          look: "A message under the code with a line number in it.",
          stuck: "Which line does it say? What's on that line?",
          answer: [
            "No quote: SyntaxError on line 1, and nothing ran at all.",
            "Wrong spelling: NameError on line 3. Capital P: NameError on line 4, after Agent falcon got printed."
          ]
        },
        {
          title: "How many games?",
          min: 2,
          big: "A game takes 5 minutes and you have 17. How many full games is that, and how many minutes are left?",
          lesson: 2,
          code: "print(17 / 5)\nprint(17 // 5)\nprint(17 % 5)\nprint(2 ** 10)",
          do: [
            "Run it. Which line is the games, and which is the minutes left over?",
            "Now a game takes 6 minutes. Work it out in your head, then change the code and check."
          ],
          more: [
            "Add a line that prints how many 4-digit PINs there are.",
            "What does `20 % 5` give you? Why?"
          ],
          script: [
            [
              "ask",
              "A game takes 5 minutes and you've got 17. How many full games? How many minutes left over?",
              "3, and 2."
            ],
            [
              "say",
              "Lines 2 and 3 do those two things. Which one's which? Run it and check."
            ],
            [
              "ask",
              "Okay, what do you think the two stars do on line 4?",
              "Times? 20? Let them be wrong, then ask for 2 to the 3rd."
            ],
            [
              "note",
              "It's 2 to the 10th. If nobody has it, get them to change the 10 to a 2, then a 3, and look for the pattern."
            ]
          ],
          look: "3.4, 3, 2 and 1024.",
          stuck: "How many 5s fit in 17? What's left?",
          answer: [
            "3 games and 2 minutes left. With 6-minute games it's 2 games and 5 minutes.",
            "4-digit PINs: `print(10 ** 4)`. `20 % 5` is 0, because nothing is left over."
          ]
        },
        {
          title: "Double 4 is 44?",
          min: 1,
          big: "Run this and type 4. It says double 4 is 44. Why?",
          code: "digits = input(\"How many digits in the PIN? \")\nprint(\"Double that:\", digits * 2)",
          do: [
            "Run it and type 4.",
            "Work out why it says 44. Don't fix it yet."
          ],
          more: [
            "Add `print(type(digits))` at the bottom. What does it tell you?"
          ],
          script: [
            [
              "say",
              "Run this one and type 4."
            ],
            [
              "ask",
              "It says double 4 is 44. What happened?",
              "It's text. It did the falconfalcon thing."
            ],
            [
              "note",
              "Nobody has it? Ask what falcon times 2 gave them. Wait for a student to say it, because the next step tells them."
            ]
          ],
          look: "Double that: 44",
          stuck: "What did codename times 2 do?",
          answer: "input() always gives back text. Text times 2 is the same text twice."
        },
        {
          title: "Fix the 44",
          min: 2,
          big: "`int()` turns text into a whole number. Put it around the input on line 1.",
          lesson: 3,
          code: "digits = input(\"How many digits in the PIN? \")\nprint(\"Double that:\", digits * 2)",
          do: [
            "Fix line 1 so that 4 gives you 8.",
            "Add a line that prints 10 to the power of digits. Try it with 4, then with 6."
          ],
          more: [
            "Type the word four and read the error.",
            "Make it ask for a second number and print both added together."
          ],
          script: [
            [
              "say",
              "There's a thing called int that turns text into a number. Put it around the whole input on line 1."
            ],
            [
              "do",
              "Type it slowly on the projector. They watch first, then they type."
            ],
            [
              "ask",
              "Type 4. Who's got something that isn't 8?",
              "A hand or two. It's nearly always the bracket at the end."
            ],
            [
              "say",
              "Add a line that prints 10 to the power of digits. Try it with 4, then 6."
            ],
            [
              "ask",
              "Two more digits. How many more PINs did that get you?",
              "A hundred times as many."
            ]
          ],
          look: "8, then 10000.",
          stuck: "Count the brackets on line 1. How many open? How many close?",
          answer: [
            "`digits = int(input(\"How many digits in the PIN? \"))`",
            "`print(10 ** digits)` gives 10000 for 4 and 1000000 for 6. The word four gives a ValueError."
          ]
        },
        {
          title: "Words with holes in them",
          min: 2,
          big: "Line 2 puts the word in capitals. So what does line 3 print?",
          lesson: 4,
          code: "word = \"falcon\"\nprint(word.upper())\nprint(word)\nprint(f\"{word} has {len(word)} letters\")\nprint(f\"{26 ** len(word):,} passwords that long\")",
          do: [
            "Vote on line 3, then run it.",
            "Delete the f on line 4 and run it again. What was the f doing?"
          ],
          more: [
            "Change `.upper()` to `.title()` and try it on two words, like red fox.",
            "Take the `:,` out of line 5. What did it do?"
          ],
          script: [
            [
              "ask",
              "Line 2 puts it in all caps. So what's line 3 going to print? Hands up for caps. Hands up for normal.",
              "Caps, most of them."
            ],
            [
              "say",
              "Run it."
            ],
            [
              "ask",
              "So did line 2 change the word?",
              "No. It made a copy."
            ],
            [
              "say",
              "Now delete the f on line 4 and run it again. What was the f doing?"
            ],
            [
              "note",
              "It fills in the curly brackets. If a student's output ever shows {word}, the f is missing."
            ]
          ],
          look: "FALCON, then falcon.",
          stuck: "What does line 4 print now? What did it print before?",
          answer: "FALCON, falcon, falcon has 6 letters, 308,915,776 passwords that long. To keep the capitals you'd save them: `word = word.upper()`."
        },
        {
          title: "How long would it last?",
          min: 2,
          big: "Somebody tries every password made of small letters, a billion of them a second. How long until they've tried them all?",
          lesson: 6,
          code: "length = int(input(\"Password length: \"))\ntotal = 26 ** length\nseconds = total // 10 ** 9   # a billion a second\nprint(f\"{total:,} passwords\")\nprint(f\"{seconds:,} seconds to try them all\")\nprint(f\"{seconds // 86400:,} days\")",
          do: [
            "Run it with 8, then with 12.",
            "How many times longer does one more letter make it? Check with two runs."
          ],
          more: [
            "Run it with 16 and turn the days into years.",
            "Why does it say 0 seconds for 4 letters?"
          ],
          script: [
            [
              "say",
              "Say somebody's trying to get in by guessing every password there is. A billion guesses a second."
            ],
            [
              "ask",
              "Eight small letters. How long till they've tried them all? Give me a guess.",
              "A year. A minute. Never. Take three and say them back."
            ],
            [
              "say",
              "Run it with 8. Then 12."
            ],
            [
              "ask",
              "What'd you get for 12?",
              "1,104 days. That's three years."
            ],
            [
              "say",
              "One rule in here. We only break into stuff we made. Getting into somebody else's account is illegal. Even your friend's. Even as a joke."
            ],
            [
              "note",
              "That's the only time you say the whole rule. From now on it's one short line a week."
            ]
          ],
          look: "208 seconds for 8 letters, 1,104 days for 12.",
          stuck: "What did 8 give you? So what happens with 9?",
          answer: [
            "One more letter takes 26 times as long.",
            "16 letters: 504,730,820 days, about 1.4 million years. 4 letters is less than one second, and // drops the rest."
          ]
        },
        {
          title: "Practice problems",
          min: 11,
          big: "Eight short problems. Solve any four, and a case opens up after that.",
          do: [
            "Open the code lab and start with problem 1.",
            "Press Run as often as you like. When it looks right, press Check my code.",
            "Stuck for two minutes? Open a hint or put your yellow note up."
          ],
          more: [
            "Problems 7 and 8 are the hard ones."
          ],
          go: "activity",
          script: [
            [
              "say",
              "Open the code lab. There's eight problems and you need four."
            ],
            [
              "say",
              "The table shows what goes in and what should come out. Get every row right and you're done with that one."
            ],
            [
              "do",
              "Walk the same way around the room every time. Stop at any red message that's been there for more than a minute."
            ],
            [
              "ask",
              "What did you want it to do? What did it do?",
              "Half the time they fix it while they're explaining it to you."
            ]
          ],
          look: "Most of the room has three or four green ticks after ten minutes.",
          stuck: "Which row is wrong? What did it want?",
          answer: "All eight solutions are in the answer key on your run sheet."
        },
        {
          title: "The 2 a.m. copy",
          min: 7,
          big: "Somebody copied everything off an arcade's computer at two in the morning. You get the report, the staff list and the door log.",
          do: [
            "Open the Case tab in the code lab.",
            "Read the report first. Then answer the questions from the top.",
            "Three right answers finish it."
          ],
          more: [
            "Get all five. Then explain to a leader how you know."
          ],
          go: "activity",
          script: [
            [
              "say",
              "Hands off the keyboards for a second."
            ],
            [
              "say",
              "Somebody copied everything off an arcade's computer at 2 in the morning. The report's got the name blacked out. You're going to work out who it was."
            ],
            [
              "say",
              "Open the Case tab. Do it with the person next to you."
            ],
            [
              "do",
              "Two minutes before the end, stop everybody."
            ],
            [
              "ask",
              "Who is it? And how do you know?",
              "A name. Keep asking how they know until somebody mentions the door log and the length of the bar."
            ]
          ],
          look: "Three answers ticked, and two people arguing about a name.",
          stuck: "How long is the black bar?",
          answer: "The answers are in the answer key on your run sheet, so they don't end up on the projector."
        },
        {
          title: "Project: codename generator",
          min: 8,
          big: "Two made-up words and a number go in. An agent file comes out.",
          do: [
            "Open the Project task and read all five steps.",
            "Do step 1 and run it before you start step 2.",
            "Press Check my code, write your note, then press Turn in."
          ],
          go: "takehome",
          script: [
            [
              "say",
              "You're making a codename generator. Two words and a number go in, and it prints an agent file."
            ],
            [
              "say",
              "Read all five steps first. Then do step 1 and run it before you touch step 2."
            ],
            [
              "ask",
              "If I type 32, the agent number should be 24. Where does the 24 come from?",
              "32 times 32 is 1024, and you keep the end."
            ],
            [
              "note",
              "1024 on the screen means the % is missing. Anybody who isn't done finishes at home."
            ]
          ],
          look: "Three questions, then an agent file.",
          stuck: "Read me the step you're on. What's the first thing it asks for?",
          answer: "One finished version is in the answer key on your run sheet."
        },
        {
          title: "Quiz and wrap-up",
          min: 4,
          big: "Three questions. You need two.",
          do: [
            "Open the Quiz task.",
            "Check that your project says Turned in.",
            "The Drill is for home: eight right answers and you're done."
          ],
          go: "quiz",
          script: [
            [
              "say",
              "Three questions, and you need two. Use paper if you want."
            ],
            [
              "do",
              "With three minutes left: \"Get your project to run, even if it's not finished.\""
            ],
            [
              "ask",
              "What did Python do today that you didn't expect?",
              "44. Everybody says 44."
            ],
            [
              "say",
              "Next time we break into a vault. We build it ourselves, so it's allowed."
            ],
            [
              "note",
              "Show them where the Drill is. It's for home."
            ]
          ],
          look: "Turned in, next to the project.",
          stuck: "What would it print if you ran it?",
          answer: "The quiz answers are on your run sheet."
        }
      ],
      activity: {
        type: "practice",
        title: "Code lab"
      },
      quiz: [
        {
          q: "What does this print?",
          code: "pin = \"0042\"\nprint(int(pin) + 1)",
          options: [
            "0043",
            "43",
            "00421"
          ],
          answer: 1,
          why: "int() makes it the number 42, and numbers don't keep zeros in front. Then it adds 1. You'd get 00421 by gluing text together, and 0043 isn't something a number can be."
        },
        {
          q: "You're locked out for 135 seconds. What does print(135 // 60, 135 % 60) show?",
          options: [
            "2 15",
            "2 25",
            "2.25 15"
          ],
          answer: 0,
          why: "60 fits into 135 twice, and 15 is left over. 2.25 is what one slash gives you. A quarter of a minute is 15 seconds, so 2 25 is a mix-up of the two."
        },
        {
          q: "A door keypad has 6 buttons and its code is 4 presses long. Buttons can repeat. How many codes are there?",
          options: [
            "24",
            "4,096",
            "1,296"
          ],
          answer: 2,
          why: "Every press has 6 choices, so it's 6 times 6 times 6 times 6: 6 ** 4 is 1,296. 24 is 6 times 4, which is way too few. 4,096 is 4 ** 6, the wrong way round."
        }
      ],
      task: {
        title: "Codename generator",
        prompt: "Ask for two made-up words and a number, then print an agent file: a codename, an agent number you work out with math, and two facts about the codename.",
        steps: [
          "Ask three questions with input(), in this order: a made-up word, a second made-up word, and a number from 1 to 999.",
          "Build the codename: both words with a capital at the start and a space between them, saved in one variable. midnight and falcon make Midnight Falcon, even if someone types MIDNIGHT.",
          "Work out the agent number. Turn the number into an int, square it with **, then keep the last three digits with %. Test it with 32. That's 1024 squared out, so the agent number is 24.",
          "Print the agent file with f-strings, one fact on each line: the codename, the agent number, the codename in capitals, and how many characters the codename has.",
          "Finish the comment at the top so it says what the program does. Add another one above your agent number line that says how the math works."
        ],
        stretch: [
          "Add a call sign like MF-024: the first letter of each word, a dash, and the agent number with three digits. word[0] gives you the first character, and :03d inside an f-string fills a number up with zeros.",
          "What if someone types a space before or after a word? .strip() takes spaces off both ends. Where does it have to go so the character count is still right?",
          "Two different numbers can give the same agent number. Try 1 and 999. Find another pair, then work out the rule and write it in a comment."
        ],
        starter: "# Codename generator\n# (Say here what your program does.)\n\nprint(\"--- CODENAME GENERATOR ---\")\nword1 = input(\"A made-up word: \")\n\n# 1. Ask for a second made-up word, then a\n#    number from 1 to 999.\n\n# 2. Build the codename: both words in\n#    title case, with a space between.\n\n# 3. Agent number: square the number, then\n#    keep the last three digits.\n#    Test: 32 should give 24.\n\n# 4. Print the agent file with f-strings, one\n#    fact per line: codename, agent number,\n#    codename in capitals, how many characters.\n",
        checks: [
          {
            say: "Asks three questions with input()",
            src: "(input\\s*\\([\\s\\S]*){3}"
          },
          {
            say: "Prints with at least one f-string",
            src: "\\bf[\"']"
          },
          {
            say: "Runs with no errors",
            inputs: [
              "midnight",
              "falcon",
              "47"
            ],
            ends: true
          },
          {
            say: "Builds the codename in title case: Midnight Falcon",
            inputs: [
              "midnight",
              "falcon",
              "47"
            ],
            out: "Midnight\\W{0,3}Falcon",
            flags: ""
          },
          {
            say: "Also prints the codename in capitals",
            inputs: [
              "midnight",
              "falcon",
              "47"
            ],
            out: "MIDNIGHT\\W{0,3}FALCON",
            flags: ""
          },
          {
            say: "Counts the characters: Midnight Falcon has 15",
            inputs: [
              "midnight",
              "falcon",
              "47"
            ],
            out: "(?<!\\d)15(?!\\d)"
          },
          {
            say: "47 gives agent number 209, because 47 ** 2 is 2209",
            inputs: [
              "midnight",
              "falcon",
              "47"
            ],
            out: "(?<!\\d)209(?!\\d)"
          },
          {
            say: "32 gives agent number 24, because 32 ** 2 is 1024",
            inputs: [
              "red",
              "fox",
              "32"
            ],
            out: "(?<!\\d)0?24(?!\\d)"
          },
          {
            say: "Fixes the capitals when someone types SILVER: Silver Wolf",
            inputs: [
              "SILVER",
              "wolf",
              "5"
            ],
            out: "Silver\\W{0,3}Wolf",
            flags: ""
          },
          {
            say: "5 gives agent number 25",
            inputs: [
              "SILVER",
              "wolf",
              "5"
            ],
            out: "(?<!\\d)0?25(?!\\d)"
          }
        ],
        rubric: [
          "It runs with no errors and asks its three questions in order: two made-up words, then a number.",
          "The codename is built with .title(), saved in a variable, and printed in title case, in capitals and with its character count.",
          "The agent number uses int(), ** and %, and is right for a test number (32 gives 24).",
          "The agent file is printed with f-strings, the comments say what the program does, and the note explains one line of the code in the student's own words."
        ]
      },
      plan: {
        materials: [
          "Laptops (one each, or one for two)",
          "A projector showing Teach mode, and your phone for the script",
          "The class code on the board",
          "Paper and pencils, and blue and yellow sticky notes"
        ],
        steps: [
          {
            min: 5,
            what: "Canned goods and wristbands"
          },
          {
            min: 4,
            what: "Everybody makes an account with a nickname and logs in"
          },
          {
            min: 16,
            what: "Steps 1 to 9: guess it, run it, change it. Running late? Do only the first two lines of Your turn."
          },
          {
            min: 11,
            what: "Practice problems in the code lab. Four out of eight is enough."
          },
          {
            min: 7,
            what: "The case: The 2 a.m. copy, in pairs"
          },
          {
            min: 8,
            what: "Project: codename generator. Start it here, finish it at home."
          },
          {
            min: 4,
            what: "Quiz and wrap-up. The drill is for home."
          }
        ]
      }
    },
    {
      n: 2,
      title: "Crack the Vault",
      icon: "key",
      skills: [
        "conditionals",
        "loops"
      ],
      standards: [
        "MS-PRO-RD-17 Analyze the roles of iteration, selection, variables, and procedures in a segment of code",
        "MS-SYS-SE-33 Evaluate common types of cyber attacks and preventions"
      ],
      learn: "How a program makes a choice with if, elif and else, how to join two checks with and, or and not, how while and for repeat things, and why cutting a search in half beats guessing in order.",
      do: "Try every 4-digit PIN in under a second, find the hole in a keypad that never locks, then build a vault that gives you seven tries.",
      takeHome: "A vault game you wrote yourself, and the math behind why a short PIN needs a lock that stops you after a few tries.",
      lesson: [
        {
          h: "if, else and comparing",
          p: [
            "`if` checks something. If it's true, Python runs the lines under it. If it isn't, Python runs the lines under `else`. Both end in a colon, and the lines under them start with four spaces.",
            "`==` checks if two things are the same and `!=` checks if they're different. `<` is less than and `>` is more than. With `<=` and `>=` the number itself counts too, so `8 > 8` is False and `8 >= 8` is True.",
            "One `=` saves a value. Two of them compare. If you use one in an if, Python stops and tells you.",
            "Text never equals a number. `\"7\" == 7` is False, and you don't even get an error. `input()` gives you text, so put the PIN you're comparing it with in quotes."
          ],
          code: "entered = input(\"PIN: \")\nif entered == \"4821\":\n    print(\"Open\")\nelse:\n    print(\"Wrong PIN\")"
        },
        {
          h: "elif: the first true one wins",
          p: [
            "Use `elif` when there are more than two ways it can go. Python starts at the top, runs the first part that's true and skips the rest.",
            "So the order matters. A password with 20 characters has more than 8, too. If the test for 8 comes first, the test for 15 never gets a turn. Put the hardest one to pass at the top.",
            "You don't get an error for this. You have to test it, and the best numbers to test are the ones where the answer changes: 7 and 8, 14 and 15.",
            "Those numbers are real. The US standard from 2025 wants 15 characters or more when the password is the only lock, and at least 8 when there's a second step, like a code from an app."
          ],
          code: "length = 20\nif length >= 15:\n    print(\"Strong on its own\")\nelif length >= 8:\n    print(\"Needs a second step\")\nelse:\n    print(\"Too short\")"
        },
        {
          h: "and, or, not",
          p: [
            "`and` is true when both sides are true. `or` is true when at least one side is. `not` turns it around, so `not True` is False.",
            "Write the whole question on both sides. `hour < 6 or hour > 21` works. `hour < 6 or > 21` is an error. `pin == \"1111\" or \"2222\"` is worse: it runs, and it's true for every PIN there is.",
            "An if can sit inside another if. Python only gets to the inside one when the outside one is true. Its lines start with eight spaces."
          ],
          code: "hour = 2\nuser = \"dez\"\nif hour < 6:\n    if user == \"dez\":\n        print(\"OK, that's the backup\")\n    else:\n        print(\"ALERT\")\nelse:\n    print(\"OK\")"
        },
        {
          h: "while: until something changes",
          p: [
            "`while` runs the lines under it again and again, as long as its question stays true. It asks again before every round.",
            "Something in the loop has to change, or it never ends. If your program freezes, press Stop and look for the line that should change something. `guess + 1` works out a number and drops it. `guess = guess + 1` keeps it.",
            "Trying every PIN in order is called brute force. There are 10,000 PINs with 4 digits, and a program gets through all of them in less than a second.",
            "`random.randint(0, 9999)` picks a whole number for you, and both 0 and 9999 can come up. Put `import random` at the top of the program first."
          ],
          code: "guess = 0\nwhile guess != 42:\n    guess = guess + 1\nprint(guess)   # 42"
        },
        {
          h: "for and range",
          p: [
            "`for n in range(6, 17):` runs the lines under it once for every number from 6 to 16. It stops before the second number.",
            "Give it one number and it starts at 0. `range(5)` is 0, 1, 2, 3, 4, and that's five rounds. To go through every 4-digit PIN you need `range(10000)`. With `range(9999)` you never get to 9999.",
            "To count something, start a count at 0 above the loop, add 1 to it inside an if, and print it after the loop.",
            "Use `for` when you know how many rounds there are. Use `while` when you're waiting for something to happen."
          ],
          code: "count = 0\nfor n in range(100):\n    if n % 7 == 0:\n        count = count + 1\nprint(count)   # 15"
        },
        {
          h: "A lock that stops you",
          p: [
            "A short PIN falls in under a second if a program can try as often as it likes. With three tries it's a different story: 3 guesses at 10,000 PINs, so the chance is 3 in 10,000.",
            "`break` leaves the loop right there. Python goes on with the first line after the loop.",
            "When the loop is over, look at what was typed. The number of tries can't tell you who got in. It's 3 after a right PIN on the last try, and it's 3 after three wrong ones.",
            "Phones stop you after a few tries too. Six digits are still a lot better than four, and 1234 and 2580 are some of the first things anybody tries."
          ]
        },
        {
          h: "Cutting it in half",
          p: [
            "Always guess the middle. Higher or lower then gets rid of half of what's left: 100 numbers turn into 50, then 25, 12, 6, 3 and 1. After 7 guesses there's nothing left.",
            "Twice as many numbers only costs you one more guess. 1,000 numbers take 10 guesses and a million take 20.",
            "Powers of 2 tell you the same thing. `2 ** 7` is 128, and that's the first one that's bigger than 100.",
            "So a good lock never gives you a hint. If a keypad said higher or lower, any 4-digit PIN would fall in 14 guesses."
          ]
        }
      ],
      walkthrough: [
        {
          title: "How few guesses?",
          min: 3,
          big: "Pick a number from 1 to 100. The person next to you guesses, and you only say higher or lower. How many guesses does it take?",
          do: [
            "Play it twice, so you both get to guess. Count the guesses.",
            "Then agree on a number. How many guesses are always enough, even if you're unlucky?"
          ],
          more: [
            "How many would you need for 1 to 1,000?"
          ],
          script: [
            [
              "say",
              "Hey, welcome back. Laptops shut for now. Pick a number from 1 to 100 and keep it to yourself."
            ],
            [
              "say",
              "The person next to you guesses. All you say is higher or lower. Count the guesses, then swap."
            ],
            [
              "do",
              "Give them two minutes. Anybody who comes in late joins a pair."
            ],
            [
              "ask",
              "Okay. Say you get really unlucky. How many guesses till you've got it for sure?",
              "50, 10, 7. Write three or four on the board and don't say who's right."
            ],
            [
              "note",
              "It's 7. Step 9 shows them, so leave the numbers on the board until then."
            ]
          ],
          look: "Nothing yet. Three or four numbers on the board.",
          stuck: "How many numbers did your first guess get rid of?",
          answer: "7, if you always guess the middle of what's left. For 1 to 1,000 it's 10."
        },
        {
          title: "Open or wrong?",
          min: 2,
          big: "4821 opens this door. If you take the quotes off line 1 and type the same PIN, does it still open?",
          lesson: 0,
          code: "pin = \"4821\"\nentered = input(\"PIN: \")\n\nif entered == pin:\n    print(\"Open\")\nelse:\n    print(\"Wrong PIN\")",
          do: [
            "Run it with 4821, then with a wrong PIN.",
            "Take the quotes off line 1. Guess what 4821 does now, then try it.",
            "Put them back. Use one `=` on line 4 and read what Python says."
          ],
          more: [
            "Change `==` to `!=`. Who gets in now?"
          ],
          script: [
            [
              "say",
              "Line 4 asks if two things are the same. For that you need two equals signs."
            ],
            [
              "say",
              "Run it with 4821, then with something wrong."
            ],
            [
              "ask",
              "Now take the quotes off line 1. Same PIN. Hands up if you think it still opens.",
              "Most of the room."
            ],
            [
              "say",
              "Try it."
            ],
            [
              "ask",
              "Why won't it open?",
              "Line 1's a number now, and what you type is text. It's the 44 thing again."
            ],
            [
              "note",
              "One equals sign where there should be two is the mistake you'll see most today. Python names the line when it happens."
            ]
          ],
          look: "Open, then Wrong PIN for the same four digits.",
          stuck: "What does input give you, text or a number?",
          answer: [
            "Without the quotes line 1 is a number. What you type is text, and text never equals a number.",
            "One `=` on line 4: Python says that line stores a value, and nothing runs.",
            "With `!=` everybody gets in except the person with the right PIN."
          ]
        },
        {
          title: "Is 20 strong?",
          min: 2,
          big: "15 characters or more is strong on its own. From 8 to 14 you need a second step, like a code from an app. What does this say about 20?",
          lesson: 1,
          code: "length = 20\n\nif length >= 8:\n    print(\"Needs a second step\")\nelif length >= 15:\n    print(\"Strong on its own\")\nelse:\n    print(\"Too short\")",
          do: [
            "Say what you think it prints. Then run it.",
            "Does that match the rule? If it doesn't, fix the code.",
            "Try it with 20, then 10, then 5."
          ],
          more: [
            "Once it works, change elif to if. What does 20 print now?"
          ],
          script: [
            [
              "say",
              "If a password's the only lock, it should have 15 characters. This one's got 20."
            ],
            [
              "ask",
              "So what's it going to say?",
              "Strong."
            ],
            [
              "say",
              "Run it."
            ],
            [
              "ask",
              "No error, and it's still wrong. What's going on? Figure it out with the person next to you.",
              "It stops at line 3. 20's more than 8, so that one runs and the rest gets skipped."
            ],
            [
              "say",
              "Fix it. Try 20 first, then 10, then 5."
            ],
            [
              "note",
              "15 and 8 come from the US standard. 8 is the least, and only with a second step, like a code from an app."
            ]
          ],
          look: "Strong on its own, for 20.",
          stuck: "Is 20 more than 8?",
          answer: [
            "Python runs the first part that's true and skips the rest. The test for 15 has to come first: `if length >= 15:`, then `elif length >= 8:`.",
            "With a second if, 20 prints both lines, because both tests get asked."
          ]
        },
        {
          title: "Test every length",
          min: 2,
          big: "Line 1 runs the same test for one length after another. It says 6 and 17. What's the last length you'll see?",
          lesson: 4,
          code: "for length in range(6, 17):\n    if length >= 15:\n        print(length, \"strong on its own\")\n    elif length >= 8:\n        print(length, \"needs a second step\")\n    else:\n        print(length, \"too short\")",
          do: [
            "Guess the last number. Then run it.",
            "You only get four tests to prove this is right. Write down the four lengths you'd pick.",
            "On line 1, change `range(6, 17)` to `range(20)`. Where does it start now?"
          ],
          more: [
            "Change one `>=` to `>`. Which line of the output is different?"
          ],
          script: [
            [
              "ask",
              "Line 1 says 6 and 17. What's the last number it's going to print? Tell the person next to you.",
              "17, nearly everybody. It's 16."
            ],
            [
              "say",
              "Run it."
            ],
            [
              "ask",
              "Say you only get four tests to check this thing. Which four lengths do you pick?",
              "Random ones at first. Ask them where the answer changes. You want 7 and 8, then 14 and 15."
            ],
            [
              "note",
              "It stops before the second number. With only one number in the brackets it starts at 0."
            ]
          ],
          look: "A list that goes from 6 to 16.",
          stuck: "Where in the list does the answer change?",
          answer: [
            "16. It stops before the second number. `range(20)` goes from 0 to 19.",
            "7, 8, 14 and 15. That's where the answer changes, so that's where a wrong `>` shows up."
          ]
        },
        {
          title: "Does 4821 open it?",
          min: 2,
          big: "4821 is the right PIN. You type 4821. Does this door open?",
          lesson: 2,
          code: "pin = \"4821\"\nwrong = 3\nentered = input(\"PIN: \")\n\nif entered == pin and wrong < 3:\n    print(\"Open\")\nelse:\n    print(\"Still locked\")",
          do: [
            "Vote first. Then run it and type 4821.",
            "Make wrong 0 and change `and` to `or`. Now try any PIN you like.",
            "Put `and` back and write `not` in front of `wrong < 3`. What does 4821 do now?"
          ],
          more: [
            "Take `not` out again and swap lines 6 and 8. Make it right with `not` and one pair of brackets.",
            "Make it say Locked after 3 wrong ones and Wrong PIN when only the PIN is bad. You can put an if inside an if."
          ],
          script: [
            [
              "ask",
              "4821's the right PIN. If I type it in, does it open? Hands up for yes.",
              "Most of them. Ask for the no hands too."
            ],
            [
              "say",
              "Okay, try it."
            ],
            [
              "ask",
              "Right PIN, and we're still locked out. Why?",
              "It's broken. Ask them what's on line 2."
            ],
            [
              "ask",
              "Now make line 2 zero, and change \"and\" to \"or\". Which PINs work?",
              "All of them. You can press Enter with nothing typed and you're in."
            ],
            [
              "ask",
              "Change it back to \"and\", and put \"not\" in front of \"wrong\". What does 4821 do?",
              "Still locked, with zero wrong ones. \"not\" turned the question around."
            ]
          ],
          look: "Still locked, then Open for anything, then Still locked again.",
          stuck: "Line 2 says 3. Is 3 less than 3?",
          answer: [
            "`and` needs both sides to be true. wrong is 3, and 3 isn't less than 3.",
            "With `or` one side is enough, and with wrong at 0 that side is always true.",
            "`not` turns `wrong < 3` around. With 0 wrong ones it's False now, so even the right PIN stays locked out.",
            "Swapped: `if not (entered == pin and wrong < 3):`. An if inside an if: `if wrong < 3:` outside, `if entered == pin:` inside, and an else for each."
          ]
        },
        {
          title: "Brute force a PIN",
          min: 2,
          big: "The computer picks a PIN and keeps it to itself. Then it tries 0, 1, 2 and so on until it gets it. How long will that take?",
          lesson: 3,
          code: "import random\n\nsecret = random.randint(0, 9999)\nguess = 0\nwhile guess != secret:\n    guess = guess + 1\n\nprint(\"The PIN was\", guess)\nprint(\"Tries:\", guess + 1)",
          do: [
            "Guess how many seconds. Then run it a few times.",
            "Change line 3 to `secret = 9999`. That's the worst it can get. How long does it take?"
          ],
          more: [
            "Put two more 9s on line 3, so it's a 6-digit PIN. Does that save it?",
            "Why does line 9 say plus 1?"
          ],
          script: [
            [
              "say",
              "This one picks a PIN and doesn't tell us. Then it tries 0, 1, 2, all the way up until it gets it."
            ],
            [
              "ask",
              "There's ten thousand of them. How long's that going to take? Somebody give me a guess.",
              "An hour. A minute. Take three and say them back."
            ],
            [
              "say",
              "Same rule as always, only stuff we made. Run it."
            ],
            [
              "ask",
              "So how good is a 4-digit PIN?",
              "Not very. Somebody might say it depends on the lock. Tell them to hang on to that."
            ]
          ],
          look: "The PIN was, and a number. It's there right away.",
          stuck: "What does line 6 do to guess?",
          answer: [
            "Less than a second, even for 9999. That's 10,000 tries.",
            "Plus 1 because the first guess is 0, and that's a try too.",
            "A 6-digit PIN is up to a million tries, and it still falls in a few seconds. Two more digits don't help much if nobody stops you."
          ]
        },
        {
          title: "It never stops",
          min: 1,
          big: "Nearly the same program, and this one freezes. One line is different. Which one?",
          code: "import random\n\nsecret = random.randint(0, 9999)\nguess = 0\nwhile guess != secret:\n    guess + 1\n\nprint(\"The PIN was\", guess)",
          do: [
            "Run it. Press Stop when you've seen enough.",
            "Find the line, fix it and run it again."
          ],
          more: [
            "Before you fix it, put `print(guess)` inside the loop. What do you see?"
          ],
          script: [
            [
              "say",
              "This one freezes on purpose. Run it, and hit Stop when you've seen enough."
            ],
            [
              "ask",
              "It's nearly the same program. What did I change?",
              "Line 6. It adds 1 and doesn't save it."
            ],
            [
              "ask",
              "So what's guess the whole time?",
              "0. It keeps asking if 0 is right."
            ],
            [
              "say",
              "Fix it and run it again."
            ]
          ],
          look: "Nothing until they press Stop. After 15 seconds the page stops it for them.",
          stuck: "Line 6 adds 1. Where does it save the answer?",
          answer: "`guess = guess + 1`. Without the = Python works out the number and drops it, so guess stays 0 and the loop never ends."
        },
        {
          title: "Three tries, then locked",
          min: 3,
          big: "Three tries and the loop is over. When it ends, how can you tell if somebody got in?",
          lesson: 5,
          code: "pin = \"4821\"\ntries = 0\nwhile tries < 3:\n    entered = input(\"PIN: \")\n    tries = tries + 1\n    if entered == pin:\n        break\n\nprint(\"Tries:\", tries)",
          do: [
            "Get it wrong three times. Then run it again and get it right on the last try.",
            "Add an if at the bottom that prints Open or Locked. It has to be right both times."
          ],
          more: [
            "Delete lines 6 and 7, then type the right PIN first. What was `break` doing for you?",
            "How many tries would give somebody a 1 in 100 chance?"
          ],
          script: [
            [
              "say",
              "Now you only get three tries. Get them all wrong. Then run it again and get it right on the last one."
            ],
            [
              "ask",
              "It said 3 both times. So how do you know if they got in?",
              "You look at what they typed."
            ],
            [
              "say",
              "Put an if at the bottom that says Open or Locked. It has to be right both times."
            ],
            [
              "ask",
              "Somebody who doesn't know the PIN gets three tries. What are their chances?",
              "3 in 10,000. You'll hear 1 in 3 as well. Ask how many PINs there are."
            ]
          ],
          look: "Tries: 3, and then Open or Locked under it.",
          stuck: "What's in entered when the loop is over?",
          answer: [
            "`if entered == pin:` prints Open, and `else:` prints Locked. If you check tries, a right PIN on the last try gets called Locked.",
            "Without break it keeps asking, even after the right PIN.",
            "100 tries out of 10,000 is 1 in 100."
          ]
        },
        {
          title: "Cut it in half",
          min: 2,
          big: "Back to 1 to 100. Guess the middle every time and half of what's left is gone. So how many guesses is that?",
          lesson: 6,
          code: "left = 100\nguesses = 0\nwhile left > 0:\n    left = left // 2\n    guesses = guesses + 1\n    print(\"Guess\", guesses, \"leaves\", left)",
          do: [
            "Run it. Which number on the board was right?",
            "Change 100 to 1000000. Guess how many it takes, then run it."
          ],
          more: [
            "How many guesses would a 4-digit PIN take if the keypad said higher or lower?"
          ],
          script: [
            [
              "say",
              "Back to your numbers on the board. You guess the middle every time, so half of what's left is gone."
            ],
            [
              "ask",
              "Run it. Who was right?",
              "Whoever said 7."
            ],
            [
              "ask",
              "So how many for a million? Guess before you run it.",
              "70,000. 500. It's 20."
            ],
            [
              "ask",
              "Okay, so why does a real keypad only ever say wrong?",
              "Higher or lower would give it away. You'd be in after 14 guesses."
            ]
          ],
          look: "Guess 7 leaves 0. For a million it's guess 20.",
          stuck: "100 numbers and you guess 50. How many can it still be?",
          answer: [
            "7 for 100, 20 for a million. Twice as many numbers is only one more guess.",
            "10,000 PINs take 14."
          ]
        },
        {
          title: "Practice problems",
          min: 11,
          big: "Eight short problems. Solve any four, then do the case.",
          do: [
            "Open the code lab and start with problem 1.",
            "Press Run as often as you like. When it looks right, press Check my code.",
            "Stuck for two minutes? Open a hint or put your yellow note up."
          ],
          more: [
            "5 and 6 look different from the others. 7 and 8 are the hard ones."
          ],
          go: "activity",
          script: [
            [
              "say",
              "Open the code lab. There's eight problems and you need four. Then there's a case."
            ],
            [
              "say",
              "If something's red, read that sentence before you change anything. It says which row went wrong and what came out."
            ],
            [
              "do",
              "Walk the same way around the room every time. Stop at any red message that's been there for more than a minute."
            ],
            [
              "ask",
              "Read me the line you think is wrong. What does it do?",
              "They often hear the mistake while they're reading it to you."
            ]
          ],
          look: "Three or four green check marks after ten minutes.",
          stuck: "What should that row print, and what did yours print?",
          answer: "All eight solutions are in the answer key on your run sheet."
        },
        {
          title: "The keypad that never locks",
          min: 7,
          big: "On Saturday night somebody typed wrong PIN after wrong PIN at the arcade's office door. It never locked them out, and then they got in.",
          do: [
            "Open the Case tab in the code lab.",
            "Start at question 1. When you get to the keypad's code, read it to each other, one line at a time.",
            "Three right answers finish it."
          ],
          more: [
            "Get all five. Then tell a leader how you'd fix the keypad."
          ],
          go: "activity",
          script: [
            [
              "say",
              "Hands off the keyboards for a second."
            ],
            [
              "say",
              "Saturday night, somebody stood at the arcade's office door and typed wrong PIN after wrong PIN. It never locked them out. Then they got in."
            ],
            [
              "ask",
              "What's a keypad supposed to do after a few wrong ones?",
              "Lock. Beep. Make you wait."
            ],
            [
              "say",
              "You've got this one's code, and a log of every key they pressed. Open the Case tab and do it in pairs."
            ],
            [
              "do",
              "Two minutes before the end, stop everybody."
            ],
            [
              "ask",
              "What's wrong with that keypad? And who was it?",
              "A line number, then a name. Keep asking how they know."
            ]
          ],
          look: "Three answers checked off, and somebody scrolling through the log.",
          stuck: "What does that line do to the count?",
          answer: "The answers are in the answer key on your run sheet, so they don't end up on the projector."
        },
        {
          title: "Project: crack the vault",
          min: 10,
          big: "Build a vault that picks a secret number and locks after seven wrong guesses.",
          do: [
            "Open the Project task and read all the steps.",
            "Do step 1 and run it before you start step 2.",
            "Press Check my code, write your note, then press Turn in."
          ],
          go: "takehome",
          script: [
            [
              "say",
              "Now you build the vault. It picks a secret number, and you get seven tries to crack it."
            ],
            [
              "say",
              "Read all the steps first. Then do step 1 and run it before you touch step 2."
            ],
            [
              "ask",
              "If I get it right on try 7, is that cracked or locked?",
              "Both. It's cracked, so the end has to look at the guess. tries says 7 either way."
            ],
            [
              "note",
              "Get them to test with vault size 1. The code has to be 1, so they know what should happen. Anybody who isn't done finishes at home."
            ]
          ],
          look: "Too high, Too low, then cracked or locked.",
          stuck: "Read me your while line. When should it stop?",
          answer: "One finished version is in the answer key on your run sheet."
        },
        {
          title: "Quiz and wrap-up",
          min: 4,
          big: "Three questions. You need two.",
          do: [
            "Open the Quiz task.",
            "Check that your project says Turned in.",
            "The Drill is for home: eight right answers and you're done."
          ],
          go: "quiz",
          script: [
            [
              "say",
              "Quiz time. You need two out of three, and paper's allowed."
            ],
            [
              "do",
              "With three minutes left: \"Get your vault to run, even if it's not finished.\""
            ],
            [
              "ask",
              "So when's a 4-digit PIN okay, and when isn't it?",
              "It's okay if the lock stops you after a few tries. It's bad if somebody can keep going."
            ],
            [
              "say",
              "Next time there's four notes by the copier that nobody can read. You're going to read them."
            ],
            [
              "note",
              "Show them where the Drill is. It's for home."
            ]
          ],
          look: "Turned in, next to the project.",
          stuck: "What's in wait and total after the first time around?",
          answer: "The quiz answers are on your run sheet."
        }
      ],
      activity: {
        type: "practice",
        title: "Code lab"
      },
      quiz: [
        {
          q: "This password is long, but it's on the list of common ones. What does the code print?",
          code: "length = 16\ncommon = True\nif length >= 15 and not common:\n    print(\"Strong on its own\")\nelif common:\n    print(\"Pick another one\")\nelse:\n    print(\"Needs a second step\")",
          options: [
            "Pick another one",
            "Strong on its own",
            "Needs a second step"
          ],
          answer: 0,
          why: "16 is long enough, but the first if also wants it to be not common, and it is common. So Python goes on to the elif, and that one's true. You get Strong if you only look at the length. The else only runs when nothing above it was true."
        },
        {
          q: "After every wrong PIN you have to wait twice as long as before. What does this print?",
          code: "wait = 1\ntotal = 0\nwhile wait < 10:\n    total = total + wait\n    wait = wait * 2\nprint(total)",
          options: [
            "7",
            "16",
            "15"
          ],
          answer: 2,
          why: "total gets 1, then 2, then 4, then 8. That's 15. Now wait is 16, so the loop stops. 16 is what's in wait at the end, and 7 is what you get if you stop before the 8."
        },
        {
          q: "A keypad has a 4-digit PIN. After every 3 wrong ones it locks for a minute, and then you can go on. About how long does it take to try all 10,000?",
          options: [
            "About 3 hours",
            "A bit more than 2 days",
            "About 7 days"
          ],
          answer: 1,
          why: "10,000 PINs in groups of 3 is about 3,333 waits of a minute each. That's 55 hours, so a bit more than 2 days. 7 days is a minute for every single PIN. 3 hours is one PIN a second with no waiting at all."
        }
      ],
      task: {
        title: "Crack the vault",
        prompt: "Build a vault that picks a secret number. You guess, it says Too low or Too high, and after 7 wrong guesses it locks. Then play it, and find out if the lock really keeps you out.",
        steps: [
          "The starter asks how big the vault is and saves it in top. Under it, pick the secret code with random.randint(1, top).",
          "Write a loop that keeps going while the guess is wrong and there are tries left. Each time around, ask for a guess, turn it into a number with int(), and add 1 to tries.",
          "After a wrong guess, print Too low or Too high and how many tries are left.",
          "After the loop, say how it ended. If they got it, print a line with the word cracked and the number of tries. If they didn't, print a line with the word locked and the secret code. Use those two words only there, because the checks look for them.",
          "Test it with vault size 1, because then the code has to be 1. Get it right on the first try, then on the 7th try, then not at all.",
          "Play a vault of 100 and always guess the middle. In your note, say if 7 tries keeps somebody out of a vault that size, and why."
        ],
        stretch: [
          "When the game is over, print how many guesses would always have been enough for a vault that size. The loop from the step called Cut it in half can count that for you. For 100 it's 7.",
          "What's the biggest vault that 7 tries always beats? Work it out, test it with your game, and put the number and your reason in a comment.",
          "Warmer or colder: from the second guess on, also say if this guess is closer than the last one. abs(guess - secret) tells you how far off a guess is."
        ],
        starter: "# Crack the vault\nimport random\n\nmax_tries = 7\ntop = int(input(\"How big is the vault? \"))\n\n# 1. Pick the secret code, from 1 to top.\n\ntries = 0\nguess = 0\nprint(f\"The code is from 1 to {top}.\")\nprint(f\"You get {max_tries} tries.\")\n\n# 2. Loop while the guess is wrong\n#    and there are tries left. Each time:\n#    ask for a guess and count the try.\n#    Wrong? Say Too low or Too high,\n#    and how many tries are left.\n\n# 3. After the loop, how did it end?\n#    Got it: cracked, and the tries used.\n#    Didn't: locked, and the secret code.\n",
        checks: [
          {
            say: "Picks the secret code with random.randint",
            src: "randint\\s*\\("
          },
          {
            say: "Vault size 1, guess 1: cracked on the first try, with no hint printed",
            inputs: [
              "1",
              "1"
            ],
            out: "cracked",
            notOut: "too\\s+(low|high)|locked",
            ends: true
          },
          {
            say: "Guess 5 gets Too high, guess 0 gets Too low, then 1 cracks it",
            inputs: [
              "1",
              "5",
              "0",
              "1"
            ],
            out: "too\\s+high[\\s\\S]*too\\s+low[\\s\\S]*cracked"
          },
          {
            say: "Counts the tries: that win took 3",
            inputs: [
              "1",
              "5",
              "0",
              "1"
            ],
            out: "cracked[^\\n]*(\\n[^\\n]*)?\\b3\\b|\\b3\\b[^\\n]*cracked"
          },
          {
            say: "After the first miss it shows 6 tries left",
            inputs: [
              "1",
              "5",
              "1"
            ],
            out: "\\b6\\b"
          },
          {
            say: "The right code on the 7th try still wins",
            inputs: [
              "1",
              "5",
              "5",
              "5",
              "5",
              "5",
              "5",
              "1"
            ],
            out: "cracked",
            notOut: "locked"
          },
          {
            say: "Seven misses: locked, and it stops taking guesses",
            inputs: [
              "1",
              "5",
              "5",
              "5",
              "5",
              "5",
              "5",
              "5",
              "1"
            ],
            out: "locked",
            notOut: "cracked"
          },
          {
            say: "A lockout reveals the code (with vault size 1 it has to be 1)",
            inputs: [
              "1",
              "5",
              "5",
              "5",
              "5",
              "5",
              "5",
              "5",
              "1"
            ],
            out: "locked[^\\n]*(\\n[^\\n]*){0,2}\\b1\\b|\\b1\\b[^\\n]*locked"
          }
        ],
        rubric: [
          "It runs with no errors, asks for the vault size, picks a random code and takes guesses.",
          "After every wrong guess it says Too low or Too high, whichever is right, and how many tries are left.",
          "It stops after a right guess or after 7 tries and prints the right ending, even when the 7th try is the right one.",
          "The note explains why always guessing the middle beats a vault of 100 in 7 tries, or the program has a stretch goal that works."
        ]
      },
      plan: {
        materials: [
          "Laptops (one each, or one for two)",
          "A projector showing Teach mode, and your phone for the script",
          "The class code on the board, with room next to it for the guesses in step 1",
          "Paper and pencils, and blue and yellow sticky notes"
        ],
        steps: [
          {
            min: 4,
            what: "Wristbands at the door. Everybody logs in, then shuts the laptop for step 1."
          },
          {
            min: 19,
            what: "Steps 1 to 9: guess it, run it, change it. Running late? Do only the first two lines of Your turn."
          },
          {
            min: 11,
            what: "Practice problems in the code lab. Four out of eight is enough."
          },
          {
            min: 7,
            what: "The case: The keypad that never locks, in pairs"
          },
          {
            min: 10,
            what: "Project: crack the vault. Start it here, finish it at home."
          },
          {
            min: 4,
            what: "Quiz and wrap-up. The drill is for home."
          }
        ]
      }
    },
    {
      n: 3,
      title: "Secret Codes",
      icon: "padlock",
      skills: [
        "strings",
        "caesar"
      ],
      standards: [
        "MS-ALG-PS-03 Verify the accuracy of an algorithm for given inputs",
        "HS-SYS-SE-31 Identify different types of cybersecurity and physical security measures and the trade-offs for users, data, and devices"
      ],
      learn: "How to go through text one letter at a time, turn letters into numbers with ord() and chr(), wrap around with % 26, and why a cipher with 25 keys falls in a second.",
      do: "Crack a locked message without the key, read four strange notes from an arcade, then build a cipher machine that works on real text.",
      takeHome: "A Caesar cipher machine you wrote yourself, and the reason real encryption has 2 ** 128 keys in place of 25.",
      lesson: [
        {
          h: "Plaintext, ciphertext, key",
          p: [
            "Plaintext is a message you can read. Ciphertext is what it looks like once it's locked. The key is the secret that locks it and opens it again. Locking is called encrypting. Opening is called decrypting.",
            "In a Caesar cipher the key is a number, and every letter moves that many places down the alphabet. With key 3, A turns into D. It's named after Julius Caesar, and a Roman writer says he used a 3.",
            "Without the key there are two ways in. Guess a word that has to be in there, like THE. Or try every key until one of them gives you English."
          ]
        },
        {
          h: "Going through text",
          p: [
            "Every character in a text has a position, and the first one is 0. `word[0]` is the first letter and `len(word)` is how many there are, so the last one is at `len(word) - 1`. Go one further and you get an IndexError.",
            "`for ch in word:` runs the lines under it once for every character. If you need the position too, use `for i in range(len(word)):` and get the letter with `word[i]`.",
            "To build a new text, start with an empty one and add a character every time around. `built + ch` puts it at the end. `ch + built` puts it in front, so the word comes out backwards."
          ],
          code: "word = \"FALCON\"\nbuilt = \"\"\nfor ch in word:\n    built = ch + built\nprint(built)   # NOCLAF"
        },
        {
          h: "ord() and chr()",
          p: [
            "A computer keeps every character as a number. `ord(\"A\")` is 65, and `chr(65)` is A. Capitals go from 65 to 90, small letters from 97 to 122, and the character 7 is number 55.",
            "For a cipher you want A to be 0. `ord(ch) - ord(\"A\")` does that, so A is 0, B is 1 and Z is 25. In here we call that number the spot. `chr(spot + ord(\"A\"))` turns it back into a letter.",
            "Letters from other alphabets have numbers too, all of them above 127. A few look exactly like ours. To a computer they're different letters."
          ]
        },
        {
          h: "Shift, then wrap with % 26",
          p: [
            "To move a letter, turn it into its spot, add the key and turn it back. Y is spot 24. Add 3 and you're at 27, and there is no spot 27.",
            "`% 26` keeps what's left over once all the 26s are out. 27 leaves 1, and that's B. The adding needs brackets, `(spot + key) % 26`, because Python does `%` before `+`.",
            "A minus key goes backwards, and `%` still gives you a number from 0 to 25. Key 29 is once around plus 3, so it does the same as key 3. To undo key 3 you use -3, or 26 minus 3, which is 23."
          ]
        },
        {
          h: "What kind of character is it?",
          p: [
            "`ch.isalpha()` is True for a letter and `ch.isdigit()` is True for a digit. `ch.isupper()` and `ch.islower()` tell capitals and small letters apart.",
            "A cipher should only move letters. Spaces, digits and commas go into the result the way they are. Small letters move like capitals do, but you measure them from `ord(\"a\")`.",
            "Skip that check and two different characters can land on the same letter. In step 7 the i and the 5 both turn into P. Once that happens nobody can tell what the message was, and that includes the person who wrote it."
          ]
        },
        {
          h: "Why Caesar is weak",
          p: [
            "Only 25 keys do anything. A loop inside a loop tries all of them in under a second, and you look for the line that reads like English. That's a brute-force attack.",
            "The letters give it away too. Every E turns into the same letter, so in a long message the letter that shows up most was probably an E. Find that one letter and you have the key."
          ]
        },
        {
          h: "Encryption with enough keys",
          p: [
            "On almost every site your browser encrypts what it sends, and the way it does that isn't a secret. The method used most is called AES, and anybody can read how it works. What protects you is a key that nobody can find by trying.",
            "There are at least `2 ** 128` of those keys, and that number has 39 digits. At a billion tries a second you'd need about 780 billion times as long as the universe has been around.",
            "Writing a message in numbers, in 0s and 1s or backwards isn't encryption. There's no key, so anybody who knows the trick can read it.",
            "Nobody can try that many keys, so people go around them. They guess a weak password, or they trick somebody into typing it on a fake page."
          ]
        }
      ],
      walkthrough: [
        {
          title: "Crack it on paper",
          min: 4,
          big: "WKH NHB LV WKUHH. Somebody moved every letter the same number of places down the alphabet. What does it say?",
          lesson: 0,
          do: [
            "Write it on paper and work out what it says. Nobody gets the key.",
            "Write down how many places the letters moved."
          ],
          more: [
            "Lock two words of your own with a different number. Swap with the person next to you."
          ],
          script: [
            [
              "say",
              "Hey, welcome back. Pencils out. Every letter in this message got moved the same number of places down the alphabet."
            ],
            [
              "do",
              "Write the alphabet across the board with 0 to 25 under it. Leave it up the whole time."
            ],
            [
              "ask",
              "Which word would you start with?",
              "WKH, because it's short. Or the last one, because it ends in HH."
            ],
            [
              "do",
              "Give them two minutes. Whoever gets it whispers it to you."
            ],
            [
              "ask",
              "Okay, what's it say? How'd you get in?",
              "THE KEY IS THREE. They guessed that WKH is THE, or they tried going back 1, then 2, then 3."
            ],
            [
              "note",
              "Both ways in come back today. The locked text is called ciphertext and the number is the key. Use those names once they've cracked it."
            ]
          ],
          look: "THE KEY IS THREE on paper, with a 3 next to it.",
          stuck: "What three-letter word do a lot of sentences start with?",
          answer: "THE KEY IS THREE. Every letter moved 3 places, so you go 3 back."
        },
        {
          title: "Count from 0",
          min: 1,
          big: "FALCON has six letters. Which one is number 5?",
          lesson: 1,
          code: "word = \"FALCON\"\nprint(word[0])\nprint(len(word))\nfor i in range(len(word)):\n    print(i, word[i])\nprint(word[5])",
          do: [
            "Guess what line 6 prints, then run it.",
            "Put a 6 in line 6 and run it again. What does Python say?"
          ],
          more: [
            "What does `word[-1]` give you? Try -2 as well."
          ],
          script: [
            [
              "ask",
              "Line 6 wants letter number 5. Hands up if you think that's the O. Hands up for N.",
              "O, most of them."
            ],
            [
              "say",
              "Run it."
            ],
            [
              "ask",
              "Now put a 6 there and run it. There's six letters, so why'd it break?",
              "It starts counting at 0, so the last one's 5."
            ]
          ],
          look: "N at the bottom, then an IndexError.",
          stuck: "What number is next to the F?",
          answer: [
            "Line 6 prints N. The positions go from 0 to 5.",
            "With a 6 you get an IndexError, because there is no letter 6. `word[-1]` is the last letter, N, and `word[-2]` is O."
          ]
        },
        {
          title: "One letter at a time",
          min: 2,
          big: "This takes a word apart and builds a new one out of it. What's the last thing it prints?",
          lesson: 1,
          code: "word = \"FALCON\"\nbuilt = \"\"\nfor ch in word:\n    built = ch + built\n    print(ch, built)",
          do: [
            "Guess the last thing it prints, then run it.",
            "Turn line 4 around so it says `built + ch`. What changes?"
          ],
          more: [
            "Make it put a dash after every letter.",
            "Move line 5 all the way to the left. What do you get now?"
          ],
          script: [
            [
              "say",
              "Line 2 is an empty word. Every time around, one more letter goes in."
            ],
            [
              "ask",
              "So what's it say at the very end? Read line 4 before you answer.",
              "FALCON. Then somebody sees that the new letter goes in front."
            ],
            [
              "say",
              "Run it. Then flip line 4 so the letter goes on the end."
            ],
            [
              "ask",
              "What'd you get?",
              "FALCON again."
            ],
            [
              "note",
              "Every program today works like this one. Start empty, add one letter at a time."
            ]
          ],
          look: "N NOCLAF, then N FALCON.",
          stuck: "After the F, where does the A go?",
          answer: [
            "`ch + built` puts the new letter in front, so you get NOCLAF. `built + ch` puts it at the end, so you get FALCON.",
            "Dashes: `built = built + ch + \"-\"`. With line 5 on the left it prints once, after the loop is done."
          ]
        },
        {
          title: "Every letter is a number",
          min: 2,
          big: "A is 65. What do the other lines print?",
          lesson: 2,
          code: "print(ord(\"A\"))\nprint(ord(\"Z\"))\nprint(ord(\"a\"))\nprint(ord(\"7\"))\nprint(chr(67))\nprint(ord(\"C\") - ord(\"A\"))",
          do: [
            "Line 1 prints 65. Write down a guess for the other five, then run it.",
            "Change the last line so it tells you how far Z is from A."
          ],
          more: [
            "Try `chr(1046)` and a few numbers near it. What alphabet is that?"
          ],
          script: [
            [
              "ask",
              "Every letter's got a number in the computer. A is 65. So what's B? What's Z?",
              "66. Z takes some finger counting. It's 90."
            ],
            [
              "ask",
              "What about the 7 on line 4? Hands up if you think it prints 7.",
              "Nearly everybody."
            ],
            [
              "say",
              "Run it."
            ],
            [
              "ask",
              "Why'd it say 55?",
              "It's in quotes, so it's a character, and it's got its own number."
            ],
            [
              "say",
              "Last line. C minus A is 2. Make it do Z minus A."
            ]
          ],
          look: "65, 90, 97, 55, C, 2. Then 25 for Z.",
          stuck: "Which letter do you have to change on line 6?",
          answer: [
            "65, 90, 97, 55, C and 2.",
            "`print(ord(\"Z\") - ord(\"A\"))` gives 25. `chr(1046)` is a Russian letter, and so are the ones around it."
          ]
        },
        {
          title: "Three places past Y",
          min: 2,
          big: "This moves a letter three places. A gives you D. What should Y give you?",
          lesson: 3,
          code: "letter = \"A\"\nspot = ord(letter) - ord(\"A\")\nnew = spot + 3\nprint(letter, \"->\", chr(new + ord(\"A\")))",
          do: [
            "Say what Y should turn into. Then put a Y on line 1 and run it.",
            "Find the line that goes wrong. Don't fix it yet."
          ],
          more: [
            "Three letters break it. Which three?"
          ],
          script: [
            [
              "ask",
              "Go three letters past Y. Where do you end up?",
              "B. You go Z, A, B. Some of them will say you can't."
            ],
            [
              "say",
              "Put a Y on line 1 and run it."
            ],
            [
              "ask",
              "What's it say?",
              "A backslash."
            ],
            [
              "ask",
              "So which line messed up? Tell the person next to you.",
              "Line 3. It goes past the end and never comes back."
            ],
            [
              "note",
              "Y is 24, so new is 27, and the letters stop at 25. Don't tell them the fix. It's in the next step."
            ]
          ],
          look: "A backslash where the B should be.",
          stuck: "What's new when the letter is Y?",
          answer: "Y is spot 24, and 24 plus 3 is 27. The letters stop at 25, so you get whatever sign comes after Z. X, Y and Z all break."
        },
        {
          title: "Back around to A",
          min: 2,
          big: "`% 26` keeps what's left over when you take 26 out. What's left of 27?",
          lesson: 3,
          code: "letter = \"Y\"\nkey = 3\nspot = ord(letter) - ord(\"A\")\nnew = (spot + key) % 26\nprint(letter, \"->\", chr(new + ord(\"A\")))",
          do: [
            "Run it with Y. Then make the key -3 and try it on B.",
            "Guess what key 29 does to Y, then check."
          ],
          more: [
            "Find a key that undoes key 3 and isn't a minus number."
          ],
          script: [
            [
              "ask",
              "Line 4's got the percent sign from week 1 on it. Take 26 out of 27. What's left?",
              "1, and that's the B."
            ],
            [
              "say",
              "Run it. Then make the key minus 3 and try it on B."
            ],
            [
              "ask",
              "What's key 29 going to do to Y?",
              "An error. Something weird. It's B again."
            ],
            [
              "ask",
              "Try it. Why's that the same as 3?",
              "You go once around and then 3 more."
            ],
            [
              "note",
              "So only 25 keys do anything. They need that in step 8."
            ]
          ],
          look: "Y -> B, then B -> Y.",
          stuck: "What's 29 minus 26?",
          answer: [
            "27 leaves 1, so Y turns into B. Key -3 turns the B back into Y.",
            "Key 29 is once around plus 3, so Y gives B again. Key 23 undoes key 3, because 3 plus 23 is 26."
          ]
        },
        {
          title: "Feed it real text",
          min: 3,
          big: "Moved one place, Hi 5! should come out as Ij 5! How many of the five characters come out right?",
          lesson: 4,
          code: "message = \"Hi 5!\"\nout = \"\"\nfor ch in message:\n    spot = (ord(ch) - ord(\"A\") + 1) % 26\n    ch = chr(spot + ord(\"A\"))\n    out = out + ch\nprint(out)",
          do: [
            "Run it. Which two characters turned into the same letter?",
            "Type `if ch.isupper():` above line 4, then push lines 4 and 5 in under it.",
            "Swap `isupper` for `isdigit`. What moves now?"
          ],
          more: [
            "Try `isalpha`. One letter still comes out wrong. Why?"
          ],
          script: [
            [
              "say",
              "This code thinks everything's a capital letter. We're giving it Hi, a space, a 5 and an exclamation point."
            ],
            [
              "ask",
              "How many of those five come out right? Hold up fingers.",
              "All over the place. It's one, the H."
            ],
            [
              "ask",
              "Run it. Two of them turned into the same letter. Which two?",
              "The i and the 5. They're both P."
            ],
            [
              "ask",
              "So I send you that message and you see a P. What did I type?",
              "Nobody can know. Wait until one of them says that."
            ],
            [
              "say",
              "So only move the capitals. Put an if above line 4 and push lines 4 and 5 in."
            ]
          ],
          look: "IPUPV, then Ii 5!",
          stuck: "Which lines should only run for a capital?",
          answer: [
            "Only the H comes out right: IPUPV. The i and the 5 are both P, so nobody can turn it back.",
            "With isupper you get Ii 5! With isdigit you get Hi P! because only the 5 moves.",
            "With isalpha you get IP 5! The i is measured from the capital A, so it lands on P. Small letters need `ord(\"a\")`, and they'll do that in the project."
          ]
        },
        {
          title: "Try every key",
          min: 2,
          big: "Nobody gave us the key for this one, but there are only 25 to try.",
          lesson: 5,
          code: "secret = \"KYVIV RIV FECP KNVEKP WZMV BVPJ\"\nfor key in range(1, 26):\n    guess = \"\"\n    for ch in secret:\n        if ch.isalpha():\n            spot = (ord(ch) - ord(\"A\") - key) % 26\n            ch = chr(spot + ord(\"A\"))\n        guess = guess + ch\n    print(key, guess)",
          do: [
            "Run it and find the line you can read. What's the key?",
            "Put WKH NHB LV WKUHH on line 1 and run it again."
          ],
          more: [
            "Did somebody hand you two locked words in step 1? Crack those.",
            "Which letter shows up most in the locked message? What was it before?"
          ],
          script: [
            [
              "say",
              "Same rule as always, only stuff we made. I'm not telling you the key for this one."
            ],
            [
              "ask",
              "On paper that took you a couple of minutes. How long's this going to take?",
              "A minute. A second. Take a few guesses."
            ],
            [
              "say",
              "Run it and look for the line you can read."
            ],
            [
              "ask",
              "What key was it?",
              "17."
            ],
            [
              "ask",
              "Say you wanted this cipher to be harder to break. What would you change?",
              "More keys. A different key for every letter. Both are good answers."
            ]
          ],
          look: "17 THERE ARE ONLY TWENTY FIVE KEYS",
          stuck: "Which of these lines can you read?",
          answer: [
            "Key 17 gives THERE ARE ONLY TWENTY FIVE KEYS. The message from step 1 opens with key 3.",
            "V shows up most, six times. Every one of them was an E."
          ]
        },
        {
          title: "How many keys is enough?",
          min: 2,
          big: "The encryption in your browser has `2 ** 128` keys, or more. How many digits does that number have?",
          lesson: 6,
          code: "keys = 2 ** 128\nprint(keys)\nprint(len(str(keys)), \"digits\")\nseconds = keys // 10 ** 9     # a billion a second\nyears = seconds // 31536000   # seconds in a year\nprint(f\"{years:,} years\")",
          do: [
            "Guess how many digits it has, then run it.",
            "Put 25 on line 1, for Caesar. How many years is it now?"
          ],
          more: [
            "Which is the smallest power of 2 that takes at least a year?"
          ],
          script: [
            [
              "ask",
              "Two times two times two, 128 times. How many digits do you think that number has?",
              "10. 50. 128. It's 39."
            ],
            [
              "say",
              "Run it and look at the bottom line."
            ],
            [
              "ask",
              "So nobody's trying all those keys. If you still wanted in, what would you go after?",
              "The password. The person. Somebody's phone."
            ],
            [
              "note",
              "That's the next two weeks. If somebody asks, the universe is about 14 billion years old. A billion tries a second is our own guess."
            ]
          ],
          look: "39 digits, and a number of years nobody can read out loud.",
          stuck: "What's line 3 counting?",
          answer: [
            "39 digits, and 10,790,283,070,806,014,188,970 years.",
            "25 keys take 0 years, because it's over in less than a second. `2 ** 55` is the first one that takes a whole year."
          ]
        },
        {
          title: "Practice problems",
          min: 11,
          big: "Eight problems about text. Solve any four and the case opens.",
          do: [
            "Open the code lab and start with problem 1.",
            "Before you press Check my code, try your code with the second row of the table. Change line 1 and run it.",
            "Stuck for two minutes? Open a hint or put your yellow note up."
          ],
          more: [
            "In problem 8 you crack a message because you know one word in it."
          ],
          go: "activity",
          script: [
            [
              "say",
              "Code lab. There's eight problems, and any four will do."
            ],
            [
              "say",
              "Before you hit check, put the second row of the table in yourself and run it. That's where these usually break."
            ],
            [
              "do",
              "Walk the same loop around the room. Stop at anybody who hasn't typed for a minute."
            ],
            [
              "ask",
              "Pretend you're Python. What do you do with the first letter?",
              "They talk it through, and a lot of them hear the mistake."
            ]
          ],
          look: "Three or four green ticks on most screens after ten minutes.",
          stuck: "What's in that variable after the first time around?",
          answer: "All eight solutions are in the answer key on your run sheet."
        },
        {
          title: "Four notes",
          min: 7,
          big: "Four notes turned up next to the copier at Pinwheel Arcade. One of them starts with STOP.",
          do: [
            "Open the Case tab in the code lab and read all four notes.",
            "Answer the questions from the top. For note D, copy your code from step 8 over.",
            "Three right answers finish it."
          ],
          more: [
            "Questions 4 and 5 are about a link that only looks right. Get those too."
          ],
          go: "activity",
          script: [
            [
              "do",
              "Get everybody's hands off the keyboards and wait until it's quiet."
            ],
            [
              "say",
              "Somebody left four notes by the copier at the arcade, and one of them says stop. Marta runs the place and thinks it's a break-in."
            ],
            [
              "say",
              "Open the Case tab and work with the person next to you."
            ],
            [
              "do",
              "Two minutes before the end, stop everybody."
            ],
            [
              "ask",
              "Which of the four notes was really locked?",
              "Only D. You can read the other three if you know the trick."
            ],
            [
              "ask",
              "So what are you going to tell Marta?",
              "That nobody's breaking in. Somebody will want to tell Marta about the cake."
            ]
          ],
          look: "Three answers ticked, and somebody laughing about a cake.",
          stuck: "What do you get if you read note A from the end?",
          answer: "The answers are in the answer key on your run sheet, so they don't end up on the projector."
        },
        {
          title: "Project: Caesar cipher machine",
          min: 8,
          big: "A message and a key go in. The locked message comes out, and so does the key that opens it again.",
          do: [
            "Open the Project task and read all five steps.",
            "Get the capitals to work and run it. Then do the small letters.",
            "Press Check my code, write your note, then press Turn in."
          ],
          go: "takehome",
          script: [
            [
              "say",
              "You're building the machine now. Read all five steps, then get the capitals to work before you touch anything else."
            ],
            [
              "ask",
              "I lock a message with 3. How do I get it back?",
              "Minus 3. Or 23, if somebody's quick."
            ],
            [
              "note",
              "Weird signs in the result mean the percent 26 is missing. Anybody who isn't done finishes at home."
            ]
          ],
          look: "Khoor, Zruog! for Hello, World! with key 3.",
          stuck: "What should your program do with a space?",
          answer: "One finished version is in the answer key on your run sheet."
        },
        {
          title: "Quiz and wrap-up",
          min: 4,
          big: "Three questions. You need two.",
          do: [
            "Open the Quiz task. Do it on paper first if that helps.",
            "Check that your project says Turned in.",
            "The Drill is for home: eight right answers and you're done."
          ],
          go: "quiz",
          script: [
            [
              "say",
              "Quiz time. Three questions, and two right is enough."
            ],
            [
              "do",
              "With three minutes left: \"Get your project to run, even if it's not finished.\""
            ],
            [
              "ask",
              "What took you longer today, building the cipher or breaking it?",
              "Building it, by a lot."
            ],
            [
              "say",
              "Next time it's passwords. You'll write something that tells you how long one would last."
            ],
            [
              "note",
              "Show them where the Drill is. It's for home."
            ]
          ],
          look: "Turned in, next to the project.",
          stuck: "What does the loop do the first time around?",
          answer: "The quiz answers are on your run sheet."
        }
      ],
      activity: {
        type: "practice",
        title: "Code lab"
      },
      quiz: [
        {
          q: "What does this print?",
          code: "word = \"KEY\"\nfor ch in word:\n    out = \"\"\n    out = out + ch\nprint(out)",
          options: [
            "KEY",
            "Y",
            "YEK"
          ],
          answer: 1,
          why: "Line 3 empties out again before every letter, so only the last one is left. You'd get KEY with line 3 above the for. For YEK the new letter would have to go in front."
        },
        {
          q: "A cipher is missing its % 26. Somebody tested it with key 3 and one word, and it looked fine. Which word was it?",
          options: [
            "PIZZA",
            "CRYPT",
            "HELLO"
          ],
          answer: 2,
          why: "With key 3 only X, Y and Z run past the end, and HELLO has none of those. PIZZA has two Zs and CRYPT has a Y, so both of them would have shown the mistake. Pick a test that can go wrong."
        },
        {
          q: "You lock a message with key 10. Then you lock the result again with key 20. Somebody tries every key. How many tries do they need at most?",
          options: [
            "25",
            "30",
            "625"
          ],
          answer: 0,
          why: "10 places and then 20 more is 30 places, and that's the same as key 4. It's still one Caesar key, so 25 tries cover it. 30 is the two keys added up. 625 is 25 times 25, as if the second lock made it harder. It doesn't."
        }
      ],
      task: {
        title: "Caesar cipher machine",
        prompt: "Ask for a message and a key and print the locked message. Capitals, small letters, spaces and punctuation all have to come out right. Under it, print the key that opens it again.",
        steps: [
          "Run the starter with Hello and 3. It asks both questions and prints an empty result. Your code goes in between.",
          "Go through the message one character at a time. Move every capital by the key, measured from ord(\"A\"), and wrap it with % 26. XYZ with key 3 gives ABC.",
          "Do the same for small letters, measured from ord(\"a\"). Put everything else into the result the way it is. Hello, World! with key 3 gives Khoor, Zruog!",
          "Print the key that undoes this one, as a number from 0 to 25. For key 3 that's 23, and for key 26 it's 0.",
          "Put your result back in with the minus key and check that you get your message back. Then try keys 26 and 29, and write in your note what they did and why."
        ],
        stretch: [
          "Add a crack mode. If the key is 0, print all 25 versions of the message with the key in front of each one.",
          "Let the program pick the right key by itself. Count E, T, A and O in every version and keep the one with the most.",
          "Use a word as the key. With CAB the first letter moves 2, the second 0, the third 1, and then it starts over. How many five-letter words would somebody have to try if any five letters count?"
        ],
        starter: "# Caesar cipher machine\n# Locks any message with any key.\n# A negative key unlocks it again.\n\nmessage = input(\"Message: \")\nkey = int(input(\"Key (negative to unlock): \"))\n\nresult = \"\"\n\n# 1. Go through message, one character\n#    at a time.\n# 2. Capital: move it by key, measured from\n#    ord(\"A\"). Wrap around with % 26.\n# 3. Small letter: the same, from ord(\"a\").\n# 4. Anything else stays the way it is.\n#    Everything ends up in result, moved\n#    or not.\n\nprint(\"Result:\", result)\n\n# 5. Print the key that undoes this one,\n#    from 0 to 25.\n",
        checks: [
          {
            say: "Capitals and lowercase both shift: Hello with key 3 becomes Khoor",
            inputs: [
              "Hello",
              "3"
            ],
            out: "Khoor",
            flags: ""
          },
          {
            say: "Wraps around in both cases: Xyz with key 3 becomes Abc",
            inputs: [
              "Xyz",
              "3"
            ],
            out: "Abc",
            flags: ""
          },
          {
            say: "Leaves spaces, digits and punctuation alone: Room 12, 4pm! with key 1 becomes Sppn 12, 4qn!",
            inputs: [
              "Room 12, 4pm!",
              "1"
            ],
            out: "Sppn\\s+12,\\s+4qn!",
            flags: ""
          },
          {
            say: "A negative key decrypts: Khoor, Zruog! with key -3 becomes Hello, World!",
            inputs: [
              "Khoor, Zruog!",
              "-3"
            ],
            out: "Hello,\\s+World!",
            flags: ""
          },
          {
            say: "Keys bigger than 26 work: Zebra with key 53 becomes Afcsb",
            inputs: [
              "Zebra",
              "53"
            ],
            out: "Afcsb",
            flags: ""
          },
          {
            say: "Prints the undo key: 23 for key 3",
            inputs: [
              "Hello",
              "3"
            ],
            out: "(^|\\D)23(\\D|$)"
          },
          {
            say: "The undo key is always 0 to 25: for key -3 it is 3",
            inputs: [
              "Khoor, Zruog!",
              "-3"
            ],
            out: "(^|[^\\d-])3(\\D|$)"
          },
          {
            say: "Key 26 is a full lap: Hello comes back as Hello, and the undo key is 0",
            inputs: [
              "Hello",
              "26"
            ],
            out: "^(?=[\\s\\S]*Hello)(?=[\\s\\S]*(^|\\D)0(\\D|$))",
            flags: ""
          }
        ],
        rubric: [
          "It runs with any message and any whole-number key, minus numbers and numbers above 26 too.",
          "Capitals and small letters both move and wrap around, so Xyz with key 3 comes out as Abc.",
          "Spaces, digits and punctuation stay the way they were, a minus key opens the message again, and the undo key is right.",
          "The note explains what keys 26 and 29 do, or why 25 keys aren't enough."
        ]
      },
      plan: {
        materials: [
          "Laptops (one each, or one for two)",
          "A projector showing Teach mode, and your phone for the script",
          "The alphabet on the board, with 0 to 25 under it",
          "Paper and pencils, and blue and yellow sticky notes"
        ],
        steps: [
          {
            min: 5,
            what: "Canned goods, wristbands and logging in"
          },
          {
            min: 20,
            what: "Steps 1 to 9: guess it, run it, change it. Running late? Do only the first two lines of Your turn."
          },
          {
            min: 11,
            what: "Practice problems in the code lab. Four out of eight is enough."
          },
          {
            min: 7,
            what: "The case: Four notes, in pairs"
          },
          {
            min: 8,
            what: "Project: Caesar cipher machine. Start it here, finish it at home."
          },
          {
            min: 4,
            what: "Quiz and wrap-up. The drill is for home."
          }
        ]
      }
    },
    {
      n: 4,
      title: "Password Checker",
      icon: "shield",
      skills: [
        "functions",
        "passwords"
      ],
      standards: [
        "MS-PRO-PD-12 Use a procedure to structure code for clarity and reusability",
        "MS-SYS-SE-33 Evaluate common types of cyber attacks and preventions"
      ],
      learn: "How to write your own functions, what return does that print doesn't, how stolen passwords get cracked, and what makes a password last.",
      do: "Solve short code problems, crack the passwords that leaked from a made-up arcade, then build a password strength checker.",
      takeHome: "A password strength checker you wrote yourself, to try on made-up passwords at home.",
      lesson: [
        {
          h: "Counting guesses",
          p: [
            "To count every password somebody could try, you need two numbers: how many characters there are to pick from, and how many spots you fill. The first one is called the pool.",
            "Small letters only is a pool of 26. Small letters and digits is 36. Everything on a keyboard except the space is 94.",
            "The total is `pool ** length`. A bigger pool helps. More length helps a lot more, because every extra character multiplies the whole thing again.",
            "This only works for random characters. If it's a word, a name or a row of keys, nobody has to try every combination to get it."
          ],
          code: "print(94 ** 8)    # 8 of anything\nprint(26 ** 14)   # 14 small letters"
        },
        {
          h: "Making a function",
          p: [
            "`def` turns your own lines into a new command. Python doesn't run them when it gets to the `def`. It saves them under that name and runs them when you call it, like `badge(\"fox\", 2)`.",
            "The names in the brackets of the `def` are parameters. The values you hand over when you call it are arguments. They go in by position: first value, first name.",
            "The lines inside start 4 spaces in. The `def` has to come before the first call, or you get a NameError.",
            "A variable you make inside a function only exists in there. To get something out, hand it back with `return`."
          ],
          code: "def badge(codename, level):\n    print(f\"{codename} is level {level}\")\n\nbadge(\"fox\", 2)   # fox is level 2"
        },
        {
          h: "return and print",
          p: [
            "`print` shows something to the person at the screen. `return` hands a value back to the line that called the function, so the program can keep using it.",
            "A function without a `return` hands back `None`, which is Python's word for nothing. Do math with a None and you get a TypeError. The line with the math is usually fine. Look in the function for the missing `return`.",
            "`return` also ends the function. Nothing after it runs."
          ],
          code: "def half(n):\n    return n // 2\n\nprint(half(10) + 1)   # 6"
        },
        {
          h: "Functions that say True or False",
          p: [
            "Lots of functions answer one question: is there a digit in here, is this long enough. They give back `True` or `False`, and you can put them straight into an if, like `if has_digit(word):`.",
            "Say you're looking for a digit. One is enough for a yes, so `return True` can sit inside the loop. For a no you have to look at everything first, so `return False` goes after the loop, lined up with the `for`.",
            "A comparison is already True or False, so you can hand it back as it is: `return len(word) >= 15`.",
            "For one character there's `isdigit()`, `isalpha()`, `islower()` and `isupper()`. `isalnum()` is True for a letter or a digit, so `not ch.isalnum()` finds the symbols."
          ]
        },
        {
          h: "What attackers try first",
          p: [
            "Nobody starts at aaaaaaaa. They start with passwords that leaked from other sites, most used ones first. Then they try the same words dressed up: a capital at the front, a digit or a ! at the end, @ for a.",
            "So `Password123` goes in the first few seconds, whatever the math says. The math only counts when nobody can predict it.",
            "`in` checks if something is there. In a list it has to match a whole item, like `\"dragon\" in common`. In a text it finds a piece, so `\"dragon\" in \"dragon99\"` is True. Capitals count, so check a copy in small letters: `password.lower()`.",
            "`for word in common:` goes through a list one item at a time. You'll make your own lists next week."
          ]
        },
        {
          h: "What a hash is",
          p: [
            "A good site doesn't keep your password. It keeps a hash, a short code worked out from it. The same password always gives the same hash, and there's no way to turn a hash back.",
            "When you log in, the site hashes what you typed and compares. Somebody who steals the list can do that too, one guess after another, and nothing locks them out.",
            "Good sites make that slow. Every account gets its own salt, some random text that's hashed along with the password, so the same password never looks the same twice. And the hash itself is slow on purpose.",
            "Our billion guesses a second is for a fast hash, the wrong kind for passwords. With a slow one it's thousands. `toy_hash` is fast and has no salt. It's a toy, so don't use it for anything real."
          ]
        },
        {
          h: "What keeps an account safe",
          p: [
            "Use a different password everywhere. When one site leaks yours, people try it on other sites too. A password manager makes them up and remembers them for you.",
            "For one you have to remember, take five or six words picked by dice or a computer. Five from a list of 7,776 last about 900 years at a billion guesses a second. Words you think of yourself aren't random.",
            "Turn on two-step login, and do your email first, because that's where your other accounts send the reset link. Then a stolen password isn't enough. A fake page can still ask you for the code, and so can a person on the phone. Week 5 is about that.",
            "The US government's standard for logins says 15 characters or more when a password is the only lock, 8 with a second step. It doesn't ask for symbols, and you only change it after a leak. Never type a real one into a password checker, yours included."
          ]
        }
      ],
      walkthrough: [
        {
          title: "Eight or fourteen?",
          min: 3,
          big: "A is 8 characters and can be anything on the keyboard. B is 14 small letters. Which one's harder to guess?",
          lesson: 0,
          code: "a = \"t#9Kq!2x\"        # a pool of 94: any key\nb = \"qhzrmwkvuxpjty\"  # a pool of 26: small letters\n\nprint(f\"A: {94 ** len(a):,} guesses\")\nprint(f\"B: {26 ** len(b):,} guesses\")",
          do: [
            "Vote for A or B before you run it.",
            "Run it. Then add a line that prints how many times bigger the winner's number is."
          ],
          more: [
            "At a billion guesses a second, how many days does A last? How many years does B?",
            "How short can you make B before A beats it?"
          ],
          script: [
            [
              "ask",
              "Two passwords, both random. Which one's harder to guess? Hands up for A. Okay, hands up for B.",
              "Mostly A, because of all the weird characters."
            ],
            [
              "say",
              "Run it."
            ],
            [
              "ask",
              "B wins, and it's not close. What's B got that A doesn't?",
              "It's longer. Ask what one more letter does to the number."
            ],
            [
              "say",
              "So how many times bigger is it? Add a line that works it out."
            ],
            [
              "note",
              "The pool is how many characters there are to pick from. 94 is everything on a keyboard except the space. B comes out about 10,000 times bigger."
            ]
          ],
          look: "A third line that says about 10,000.",
          stuck: "How do you find out how many times 5 fits in 20?",
          answer: [
            "`print(26 ** 14 // 94 ** 8)` gives 10582.",
            "A lasts 70 days: `94 ** 8 // 10 ** 9 // 86400`. B lasts 2,045 years.",
            "12 small letters still beat A. 11 don't."
          ]
        },
        {
          title: "Make your own command",
          min: 3,
          big: "Lines 1 to 3 make a function, a command of your own called `badge`. What's the very first thing this prints?",
          lesson: 1,
          code: "def badge(codename, level):\n    tag = codename.upper()\n    print(f\"[{tag}] level {level}\")\n\nprint(\"start\")\nbadge(\"fox\", 2)\nbadge(\"otter\", 5)\nprint(\"end\")",
          do: [
            "Say what comes out first. Then run it.",
            "Swap the two values on line 6, so the 2 comes first. Run it and read the error.",
            "Put it back. Add one more badge at the bottom."
          ],
          more: [
            "Delete lines 6 and 7 and run it. What happened to lines 2 and 3?",
            "Give `badge` a third value, like a team, and print that too."
          ],
          script: [
            [
              "ask",
              "Lines 1 to 3 make a function called badge. So what's the first thing this prints?",
              "FOX, mostly. One or two say start."
            ],
            [
              "say",
              "Run it. Then swap the two values on line 6, so the 2 comes first."
            ],
            [
              "ask",
              "It stops. What's in codename now?",
              "The 2. You can't put a 2 in capitals."
            ],
            [
              "say",
              "Put it back and add a badge of your own at the bottom."
            ],
            [
              "note",
              "Python only saves lines 1 to 3. They run when line 6 calls badge. The names on line 1 are parameters, the values on line 6 are arguments, and they go in by position."
            ]
          ],
          look: "start, two badges, end, and a badge of their own.",
          stuck: "The first value in the brackets goes into which name?",
          answer: [
            "start comes first. Nothing inside the def runs until line 6 calls it.",
            "After the swap codename is 2, and a number has no `.upper()`.",
            "With lines 6 and 7 gone you get start and end. Nobody called badge, so lines 2 and 3 never ran."
          ]
        },
        {
          title: "What's in b?",
          min: 2,
          big: "These two functions do the same math. What does line 9 print?",
          lesson: 2,
          code: "def guesses(pool, length):\n    return pool ** length\n\ndef guesses_loud(pool, length):\n    print(pool ** length)\n\na = guesses(10, 4)\nb = guesses_loud(10, 4)\nprint(a, b)",
          do: [
            "Write down everything you think it prints. Then run it.",
            "Change one word so line 9 prints 10000 10000."
          ],
          more: [
            "Write a third function that does both: it shows the number and hands it back."
          ],
          script: [
            [
              "ask",
              "Two functions, same math, one word's different. Hands up if you think line 9 prints 10,000 twice.",
              "Nearly everybody."
            ],
            [
              "say",
              "Run it."
            ],
            [
              "ask",
              "Where'd that None come from?",
              "It's b. If nobody has it, ask what line 8 got back."
            ],
            [
              "say",
              "Change one word so line 9 says 10,000 twice."
            ],
            [
              "note",
              "None is Python's word for nothing. If they're still lost: print tells the person, return tells the program."
            ]
          ],
          look: "First 10000 and then 10000 None. After the fix, one line: 10000 10000.",
          stuck: "What does line 5 do with the number once it has it?",
          answer: [
            "Line 5: return where it says print. Now line 8 shows nothing and b has the 10000.",
            "Both: `print(pool ** length)` and under it `return pool ** length`. It has to be in that order, because return ends the function."
          ]
        },
        {
          title: "Line 6 looks fine",
          min: 3,
          big: "It stops on line 6, and there's nothing wrong with line 6. Where's the real mistake?",
          lesson: 2,
          code: "def guesses(pool, length):\n    print(pool ** length)\n\ntotal = guesses(10, 4)\nprint(\"One PIN:\", total)\nprint(\"Two PINs in a row:\", total * total)",
          do: [
            "Run it and read the error. Then find the line that's really wrong and fix that one.",
            "Write a function `half(n)` that hands back half of n. Print `half(guesses(10, 4))`."
          ],
          more: [
            "Get a quarter of 10,000 with `half` and nothing else.",
            "You find the right PIN about halfway through, on average. So how many tries is that for 6 digits?"
          ],
          script: [
            [
              "say",
              "Run this one. It's going to stop."
            ],
            [
              "ask",
              "It says line 6. Read line 6 to me. What's wrong with it?",
              "Nothing. It's fine."
            ],
            [
              "ask",
              "So what's in total?",
              "None. It's on the screen, one line up."
            ],
            [
              "say",
              "Find the line that's really wrong and fix that one. Then write a function called half."
            ],
            [
              "note",
              "The error names the line where Python got stuck. With a None, the mistake is nearly always up in the function."
            ]
          ],
          look: "100000000 on the last line, then 5000.",
          stuck: "What did line 4 get back?",
          answer: [
            "Line 2 needs return where it says print.",
            "`def half(n):` and under it `return n // 2`. `half(guesses(10, 4))` is 5000.",
            "A quarter: `half(half(guesses(10, 4)))` is 2500. Six digits: `half(guesses(10, 6))` is 500000."
          ]
        },
        {
          title: "One of these is wrong",
          min: 3,
          big: "`has_digit` should say True when there's a digit in the text. Both of these have a 7. Which one does it get wrong, and why?",
          lesson: 3,
          code: "def has_digit(text):\n    for ch in text:\n        if ch.isdigit():\n            return True\n        else:\n            return False\n\nprint(has_digit(\"7maple\"))\nprint(has_digit(\"maple7\"))",
          do: [
            "Run it. How many letters of maple7 did it look at?",
            "Fix it so you get True twice. Then check that maple gives you False."
          ],
          more: [
            "What does `has_digit(\"\")` give you? What should it give you?",
            "Write `long_enough(text)`: True for 15 characters or more. You don't need an if."
          ],
          script: [
            [
              "say",
              "Both of these have a 7 in them. Run it."
            ],
            [
              "ask",
              "So why'd it miss the second one?",
              "It only looked at the m."
            ],
            [
              "ask",
              "You're looking for a number and you hit an m. Can you say no yet?",
              "No. There's five more to look at."
            ],
            [
              "say",
              "So when can you say no? Fix it, and try it on maple too."
            ],
            [
              "note",
              "return ends the function on the spot. One digit is enough for a yes. A no has to wait for the end of the loop, so it lines up with the for."
            ]
          ],
          look: "True, True, and False for maple.",
          stuck: "It's looking at the m. Which line runs next?",
          answer: [
            "It looked at one letter. Take out the else, and put `return False` after the loop, lined up with the for.",
            "An empty text gives None before the fix, because the loop never starts. After the fix it's False.",
            "`return len(text) >= 15`"
          ]
        },
        {
          title: "What they try first",
          min: 3,
          big: "Attackers go down a list of passwords people really use, so dragon is gone right away. What about Dragon?",
          lesson: 4,
          code: "common = [\"123456\", \"password\", \"qwerty\", \"dragon\"]\n\ndef is_common(password):\n    return password in common\n\nprint(is_common(\"dragon\"))\nprint(is_common(\"Dragon\"))\nprint(\"Password123:\")\nprint(f\"{62 ** 11:,} guesses by the math\")",
          do: [
            "Run it. Why does Dragon get past?",
            "Fix line 4 with `.lower()`. It's `.upper()` the other way around.",
            "Print `\"dragon\" in \"dragon99\"`. What does `in` do with a text?"
          ],
          more: [
            "`for word in common:` goes through the list. Print every word with its length."
          ],
          script: [
            [
              "say",
              "Nobody starts guessing at four A's. They've got a list of passwords people really use, and they go down it."
            ],
            [
              "ask",
              "Our list's got four. Run it. Why'd Dragon get past?",
              "The capital D."
            ],
            [
              "say",
              "Fix line 4 so it catches that one too."
            ],
            [
              "ask",
              "Look at the last line. By the math, Password123 is as good as 14 random letters. Would it last that long?",
              "No, it's on every list. Somebody still says yes."
            ],
            [
              "note",
              "52 quintillion, about the same as B in step 1. The math only counts when nobody can predict it."
            ]
          ],
          look: "True and False. After the fix, True and True.",
          stuck: "Is there a Dragon with a big D on the list?",
          answer: [
            "Line 4: `return password.lower() in common`",
            "`\"dragon\" in \"dragon99\"` is True. In a text, `in` looks for a piece. In a list it wants the whole item.",
            "`for word in common:` and under it `print(word, len(word))`"
          ]
        },
        {
          title: "All they got was hashes",
          min: 3,
          big: "A good site saves a hash of your password, and a hash only goes one way. Somebody stole this one: `52a3f557`. What was the password?",
          lesson: 5,
          code: "def toy_hash(text):\n    h = 5381\n    for ch in text:\n        h = (h * 33 + ord(ch)) % 4294967291\n    return f\"{h * 1103515245 % 4294967291:08x}\"\n\nfor word in [\"123456\", \"qwerty\", \"dragon\"]:\n    print(toy_hash(word), word)",
          do: [
            "Run it. Which word has the stolen hash?",
            "Change dragon to dragoN. How much of its hash is still the same?",
            "Change it back. Then put an if in the loop, so it only prints the word that matches."
          ],
          more: [
            "You can't run it backwards. Which sign on line 4 throws something away?"
          ],
          script: [
            [
              "say",
              "A good site doesn't save your password. It saves a hash, and you can't turn a hash back."
            ],
            [
              "ask",
              "So somebody steals this one. How could they still find the password?",
              "Nothing at first. Then somebody says you hash your guesses and look for a match."
            ],
            [
              "say",
              "Run it. Which word is it?"
            ],
            [
              "ask",
              "How many guesses did you get before it locked you out?",
              "It never did. You're not at the login page."
            ],
            [
              "note",
              "This one's a toy. Real ones for passwords are slow on purpose, and every account gets its own salt. The billion guesses a second is our number for a fast hash, the wrong kind for passwords. With a good one it's thousands."
            ]
          ],
          look: "52a3f557 next to dragon. At the end, the word dragon and nothing else.",
          stuck: "Read me the stolen hash. Which line has it?",
          answer: [
            "dragon. With a capital N it's 19da278f, and nothing is the same. A hash never tells you that you're close.",
            "`if toy_hash(word) == \"52a3f557\":` and under it `print(word)`.",
            "The `%`. It keeps what's left over and drops the rest, so lots of texts end up at the same number.",
            "If somebody asks: `:08x` on line 5 writes the number with 8 characters, 0 to 9 and a to f."
          ]
        },
        {
          title: "How long for three words?",
          min: 2,
          big: "mapleriverfog has 13 letters, and it's three ordinary words. How long does it last: minutes, days or years?",
          lesson: 6,
          code: "words = 3\ntotal = 7776 ** words   # a list of 7,776 words\nseconds = total // 10 ** 9\n\nprint(f\"{total:,} guesses\")\nprint(f\"{seconds // 60:,} minutes\")\nprint(f\"{seconds // 86400 // 365:,} years\")",
          do: [
            "Guess first. Then run it.",
            "Change line 1 until it lasts more than 100 years."
          ],
          more: [
            "Which takes more guesses: 4 random words or 10 random small letters?"
          ],
          script: [
            [
              "ask",
              "mapleriverfog. Thirteen letters. Minutes, days or years?",
              "Years. It's longer than the ones before."
            ],
            [
              "say",
              "Run it."
            ],
            [
              "ask",
              "Seven minutes. What are they guessing, if it's that fast?",
              "Whole words."
            ],
            [
              "say",
              "Change line 1 until it lasts more than a hundred years."
            ],
            [
              "ask",
              "Say a site leaks one of your passwords. Which of your other accounts are in trouble?",
              "All the ones with the same password."
            ],
            [
              "note",
              "So a different one everywhere, and a password manager to remember them. Two-step login goes on your email first, because that's where the reset links go."
            ]
          ],
          look: "Five words and 901 years.",
          stuck: "One word is 7,776 guesses. What are two words?",
          answer: [
            "3 words last 7 minutes, 4 words 42 days, 5 words 901 years.",
            "4 words: `7776 ** 4` is about 26 times more than `26 ** 10`.",
            "The words have to be picked by dice or a computer. 7,776 is how many ways five dice can land."
          ]
        },
        {
          title: "Practice problems",
          min: 10,
          big: "Eight short problems. Four of them get you to the case.",
          do: [
            "Open the code lab and start with problem 1.",
            "The checker calls your function and looks at what comes back. Printing it doesn't count.",
            "Stuck for two minutes? Open a hint or put your yellow note up."
          ],
          more: [
            "Problem 8 is the check from the US government's standard for logins."
          ],
          go: "activity",
          script: [
            [
              "say",
              "Open the code lab. Four problems out of the eight, then there's a case."
            ],
            [
              "say",
              "This week it calls your function and looks at what comes back. If you only print it, it doesn't count."
            ],
            [
              "do",
              "Walk the same way around the room every time. Look for None in the table."
            ],
            [
              "ask",
              "Yours says None. What did your function hand back?",
              "Nothing. It printed it."
            ]
          ],
          look: "Three or four green ticks on most screens after ten minutes.",
          stuck: "What did your function hand back?",
          answer: "All eight solutions are in the answer key on your run sheet."
        },
        {
          title: "The list that leaked",
          min: 8,
          big: "Somebody posted the logins from the arcade's prize counter. Seven staff, 240 players, and all of it hashed. Whose password can you find?",
          do: [
            "Open the Case tab in the code lab.",
            "Start with staff.txt. You don't need code for question 1.",
            "Three right answers finish it."
          ],
          more: [
            "Get all five. Number 5 is why real sites use salt."
          ],
          go: "activity",
          script: [
            [
              "say",
              "Okay, stop for a second and look up here."
            ],
            [
              "say",
              "Somebody posted the arcade's logins online. They're all hashed. You've got to find the bad passwords before somebody else does."
            ],
            [
              "say",
              "Same rule as always, only stuff we made. Open the Case tab and do it with the person next to you."
            ],
            [
              "do",
              "Two minutes before the end, stop everybody."
            ],
            [
              "ask",
              "Two people have the same hash. What do you know about their passwords, and what don't you know?",
              "It's the same one. Nobody can say what it is."
            ]
          ],
          look: "Three answers ticked, and a loop that goes through common.txt.",
          stuck: "You've got Hana's hash. What could you compare it with?",
          answer: "The answers are in the answer key on your run sheet, so they don't end up on the projector."
        },
        {
          title: "Project: password checker",
          min: 7,
          big: "Somebody types a made-up password. Your program counts the guesses, catches the common ones and rates it.",
          do: [
            "Open the Project task and read the starter once before you change anything.",
            "Do step 1 and run it with maple7. The pool should be 36.",
            "Press Check my code, write your note, then press Turn in."
          ],
          go: "takehome",
          script: [
            [
              "say",
              "Most of this one's already there. You've got four functions to fill in."
            ],
            [
              "say",
              "Do the first one and run it with maple7. Make your passwords up. Don't type a real one, even to see what it says."
            ],
            [
              "ask",
              "It should say 36. Where's the 36 come from?",
              "26 for the letters, 10 for the 7."
            ],
            [
              "note",
              "Still 10? They used elif. mapleriverfog comes out Strong at the end, and that's on purpose: their note says why it's wrong. Anybody who isn't done finishes at home."
            ]
          ],
          look: "A pool of 36, and later 2,176,782,336 guesses for maple7.",
          stuck: "Which kinds of character are in maple7?",
          answer: "One finished version is in the answer key on your run sheet."
        },
        {
          title: "Quiz and wrap-up",
          min: 4,
          big: "Three questions. You need two.",
          do: [
            "Open the Quiz task.",
            "Check that your project says Turned in.",
            "The Drill is for home: eight right answers and you're done."
          ],
          go: "quiz",
          script: [
            [
              "say",
              "Three questions, and you need two. You can take it again if you miss."
            ],
            [
              "do",
              "With three minutes left, tell them to turn in what they've got, finished or not."
            ],
            [
              "ask",
              "Somebody uses mapleriverfog for everything. What do you tell them?",
              "It's only three words, and it's the same one everywhere."
            ],
            [
              "say",
              "Next week nobody guesses anything. They send you a message and ask for your password."
            ],
            [
              "note",
              "For home: find out if two-step login is on for your email. Nobody has to report back. The Drill's for home too."
            ]
          ],
          look: "Turned in, next to the project.",
          stuck: "What comes back from that function?",
          answer: "The quiz answers are on your run sheet."
        }
      ],
      activity: {
        type: "practice",
        title: "Code lab"
      },
      quiz: [
        {
          q: "What does this print?",
          code: "def first_digit(text):\n    for ch in text:\n        if ch.isdigit():\n            return ch\n\nprint(first_digit(\"ab7c9\") * 2)",
          options: [
            "79",
            "14",
            "77"
          ],
          answer: 2,
          why: "return ends the function at the first digit, so it hands back the 7 and never gets to the 9. That 7 is still text, so times 2 puts it there twice. With a real number you'd get 14. You'd only get 79 if the function collected every digit."
        },
        {
          q: "This should print 6. It prints 3 and then stops with a TypeError. What fixes it?",
          code: "def triple(n):\n    print(n * 3)\n\nprint(triple(1) + 3)",
          options: [
            "Add a line under line 2 with only the word return",
            "On line 2, write return where it says print",
            "On line 4, put int() around triple(1)"
          ],
          answer: 1,
          why: "triple(1) shows the 3 but hands back None, and you can't add 3 to None. With return n * 3 it hands back the 3. A return on its own still gives None, and int() can't make a number out of None."
        },
        {
          q: "Somebody stole a list of hashes. They can make a billion guesses a second, and they have a week. Which password is still safe?",
          options: [
            "qwertyuiopasdfghjkl, 19 characters",
            "hzkqwmtrvxbjnp, 14 random small letters",
            "P@ssw0rd!2, all four kinds of character"
          ],
          answer: 1,
          why: "14 random small letters are 26 ** 14 guesses, about 2,000 years. The one with 19 characters goes straight along the keyboard, so it's on the lists too. P@ssw0rd!2 is one of the most common passwords dressed up, and attackers try those in the first minute."
        }
      ],
      task: {
        title: "Password strength checker",
        prompt: "Somebody types a made-up password. Your program counts how many guesses it would take, catches the common ones, rates it, and gives one line of advice.",
        steps: [
          "Finish pool_size, the number of characters there are to pick from. A digit adds 10, and that one's done. A small letter adds 26, a capital adds 26 and a symbol adds 32. A password can have more than one kind. maple7 should give 36.",
          "Finish guesses_needed: the pool to the power of the length. maple7 should give 2,176,782,336.",
          "Finish is_common. It's True when any word from the list is anywhere in the password, and capitals don't count. Dragon99! is common, because there's still a dragon in it.",
          "Finish rating. Common is Weak. Under 10 ** 14 guesses is Weak, 10 ** 18 or more is Strong, and everything in between is OK. At a billion guesses a second, those two lines are about a day and about 32 years.",
          "Print the report. Use the labels Guesses: and Rating: so the checks can find them. Then print one line of advice that fits. Under 15 characters, that could be to make it longer or only use it with two-step login.",
          "Test it with five made-up passwords. Make one of them only digits, and one of them nothing at all. Then try mapleriverfog. The math says Strong, and that's wrong. Write why in your note."
        ],
        stretch: [
          "Print how long it would last at a billion guesses a second. Use a unit that fits: seconds, days or years.",
          "Add a word mode. If there are dashes in it, count the words (dashes plus 1) and work out 7776 ** words. Use the smaller of your two numbers, because that's the attack somebody would pick.",
          "copper-fjord-dragon-mosaic-lantern comes out Weak now, because there's a dragon in it. Is that fair? Change your rule so a common word only counts when it's most of the password."
        ],
        starter: "# Password strength checker\n# Made-up passwords only. Never a real one.\n\ncommon = [\"123456\", \"password\", \"qwerty\",\n          \"dragon\", \"iloveyou\", \"monkey\",\n          \"letmein\", \"abc123\", \"111111\",\n          \"football\", \"sunshine\", \"welcome\"]\n\ndef has_digit(password):\n    for ch in password:\n        if ch.isdigit():\n            return True\n    return False\n\ndef has_lower(password):\n    for ch in password:\n        if ch.islower():\n            return True\n    return False\n\ndef has_upper(password):\n    for ch in password:\n        if ch.isupper():\n            return True\n    return False\n\ndef has_symbol(password):\n    for ch in password:\n        if not ch.isalnum():\n            return True\n    return False\n\ndef pool_size(password):\n    # 1. A digit adds 10. That one's done.\n    #    Small letter: 26. Capital: 26.\n    #    Symbol: 32.\n    pool = 0\n    if has_digit(password):\n        pool = pool + 10\n    return pool\n\ndef guesses_needed(password):\n    # 2. Pool to the power of the length.\n    return 0\n\ndef is_common(password):\n    # 3. True if any word from the list is\n    #    somewhere in the password.\n    #    Capitals don't count.\n    return False\n\ndef rating(password):\n    # 4. Hand back \"Weak\", \"OK\" or \"Strong\".\n    #    Common: Weak, whatever the math is.\n    #    Under 10 ** 14 guesses: Weak.\n    #    10 ** 18 or more: Strong.\n    #    In between: OK.\n    return \"?\"\n\npassword = input(\"A made-up password: \")\nprint(\"Pool:\", pool_size(password))\n\n# 5. Print the report. Use these two labels:\n#    Guesses:\n#    Rating:\n#    Then one line of advice that fits.\n",
        checks: [
          {
            say: "maple7: a pool of 36 and 6 characters, so 2,176,782,336 guesses. Weak",
            inputs: [
              "maple7"
            ],
            out: "(?=[\\s\\S]*2,?176,?782,?336)(?=[\\s\\S]*rating\\W*weak)"
          },
          {
            say: "7391: only digits is a pool of 10, so 10,000 guesses. Weak",
            inputs: [
              "7391"
            ],
            out: "(?=[\\s\\S]*\\b10,?000\\b)(?=[\\s\\S]*rating\\W*weak)"
          },
          {
            say: "m@ple7X: all four kinds, a pool of 94, but only 7 characters. Under 10 ** 14, so Weak",
            inputs: [
              "m@ple7X"
            ],
            out: "(?=[\\s\\S]*64,?847,?759,?419,?264)(?=[\\s\\S]*rating\\W*weak)"
          },
          {
            say: "qhzrmwkvux: 10 random small letters are 141,167,095,653,376 guesses, over 10 ** 14. OK",
            inputs: [
              "qhzrmwkvux"
            ],
            out: "(?=[\\s\\S]*141,?167,?095,?653,?376)(?=[\\s\\S]*rating\\W*ok\\b)"
          },
          {
            say: "m@ple7Xq2: 94 ** 9 guesses is a lot, but it's under 10 ** 18. OK",
            inputs: [
              "m@ple7Xq2"
            ],
            out: "(?=[\\s\\S]*572,?994,?802,?228,?616,?704)(?=[\\s\\S]*rating\\W*ok\\b)"
          },
          {
            say: "qhzrmwkvuxpjt: 13 random small letters, 26 ** 13, over 10 ** 18. Strong",
            inputs: [
              "qhzrmwkvuxpjt"
            ],
            out: "(?=[\\s\\S]*2,?481,?152,?873,?203,?736,?576)(?=[\\s\\S]*rating\\W*strong)"
          },
          {
            say: "QHZRMWKVUXPJTY: only capitals is a pool of 26 too, and there are 14 of them. Strong",
            inputs: [
              "QHZRMWKVUXPJTY"
            ],
            out: "(?=[\\s\\S]*64,?509,?974,?703,?297,?150,?976)(?=[\\s\\S]*rating\\W*strong)"
          },
          {
            say: "Password123: there's a common word in it, so Weak whatever the math says",
            inputs: [
              "Password123"
            ],
            out: "rating\\W*weak",
            notOut: "rating\\W*(ok|strong)"
          },
          {
            say: "Password1!: a symbol at the end doesn't help. Weak",
            inputs: [
              "Password1!"
            ],
            out: "rating\\W*weak",
            notOut: "rating\\W*(ok|strong)"
          },
          {
            say: "qwerty123: 36 ** 9 guesses would be OK by the math, but there's a qwerty in it. Weak",
            inputs: [
              "qwerty123"
            ],
            out: "rating\\W*weak",
            notOut: "rating\\W*(ok|strong)"
          },
          {
            say: "qwertyuiopasdf: 14 small letters, and it starts with qwerty. Weak",
            inputs: [
              "qwertyuiopasdf"
            ],
            out: "rating\\W*weak",
            notOut: "rating\\W*(ok|strong)"
          },
          {
            say: "Typing nothing doesn't crash it",
            inputs: [
              ""
            ],
            ends: true
          }
        ],
        rubric: [
          "It runs with no errors for anything typed, including nothing at all.",
          "pool_size and guesses_needed give the right numbers: maple7 is a pool of 36 and 2,176,782,336 guesses.",
          "The rating is right in all three bands, and anything with a common word in it is Weak, dressed up or not.",
          "The advice fits the password that was typed, and the note says in the student's own words why mapleriverfog is weaker than its rating."
        ]
      },
      plan: {
        materials: [
          "Laptops (one each, or one for two)",
          "A projector showing Teach mode, and your phone for the script",
          "Paper and pencils, and blue and yellow sticky notes"
        ],
        steps: [
          {
            min: 4,
            what: "Canned goods, wristbands, and everybody logs in"
          },
          {
            min: 22,
            what: "Steps 1 to 8: guess it, run it, change it. Running late? Do only the first two lines of Your turn."
          },
          {
            min: 10,
            what: "Practice problems in the code lab. Four out of eight is enough."
          },
          {
            min: 8,
            what: "The case: The list that leaked, in pairs"
          },
          {
            min: 7,
            what: "Project: password strength checker. Start it here, finish it at home."
          },
          {
            min: 4,
            what: "Quiz and wrap-up. The drill is for home."
          }
        ]
      }
    },
    {
      n: 5,
      title: "Spot the Phish",
      icon: "bug",
      skills: [
        "lists",
        "phishing"
      ],
      standards: [
        "MS-SYS-SE-33 Evaluate common types of cyber attacks and preventions",
        "HS-PRO-VD-16 Create a program that uses appropriate data structures to store, access, and manipulate data"
      ],
      learn: "How phishing gets past people, how to read where a link really goes, and how lists, split() and dictionaries let a program go through a whole inbox.",
      do: "Sort a practice inbox, solve short code problems, find out who fell for a fake email at a made-up arcade, then build a phishing quiz.",
      takeHome: "A phishing quiz with messages you wrote yourself, to try on your family.",
      tabs: {
        activity: "Inbox and code lab"
      },
      lesson: [
        {
          h: "How phishing works",
          p: [
            "Phishing is a message that pretends to come from somebody you trust: a game, your school, a friend. It wants one thing from you, like a password typed into a fake page or a code from your phone.",
            "Attackers use it because guessing is slow. A long password can take thousands of years to guess. One message goes to a hundred thousand people at once. Nearly all of them can ignore it and it still pays.",
            "The things to look for are called red flags. It rushes you, scares you, or offers you a prize. It wants a password or a code, and real services don't ask you to send those in a message. The address it came from is a little off, or the link goes somewhere else than it says.",
            "One red flag is enough to stop and check. No red flags doesn't prove it's real. Careful fakes are calm and spelled right, real people make typos, and a stolen account writes to you under a name you know."
          ]
        },
        {
          h: "Reading a web address",
          p: [
            "Addresses in here end in .example so nobody lands on a real site. Read it like .com.",
            "Go from the two slashes to the next single slash. That part is called the host. Look at its last two parts. In `https://mail.gamehub.example/reset` they're `gamehub.example`, and that's the site you end up on.",
            "The owner of a site can put any word in front of it. So `gamehub.example.login-check.example` belongs to whoever owns `login-check.example`. Anything after the slash is only the name of a page.",
            "The rule has two holes. Some countries have endings with two parts, like .co.uk, and there you need the last three. And on some sites lots of people share one address, with their own word in front. There the last two parts tell you who runs the site, but you still don't know who made the page."
          ]
        },
        {
          h: "When one reaches you",
          p: [
            "Don't use the link and don't answer. If it could be real, open the site the way you always do, in the app or from your own bookmark, and look there. If it's from a person, ask them some other way, because whoever is in their account reads that chat too.",
            "Report it. Most mail and chat apps have a button for that. Then tell an adult, even if all you did was look.",
            "Already typed your password in? Change it on the real site right away, and everywhere else you used the same one. Changing one of them doesn't help the others.",
            "Two-step login helps, because then a password isn't enough. But a fake page can ask for the code too, and so can somebody who says it went to you by mistake. A passkey is the strongest: you can't type one in, so a fake page has nothing to ask for."
          ]
        },
        {
          h: "Lists",
          p: [
            "A list keeps several values in order, inside square brackets. Counting starts at 0, so `sites[0]` is the first one. `sites[-1]` is the last one, no matter how long the list is.",
            "`len(sites)` counts them, `sites.append(x)` puts x on the end, and `x in sites` is True or False. In a list, `in` only finds a whole item. In a text it finds any piece.",
            "Ask for a number that isn't there and you get an IndexError. If there are five things in the list, the last one is number 4."
          ],
          code: "sites = [\"gamehub.example\", \"mybank.example\"]\nsites.append(\"schoolmail.example\")\nprint(len(sites), sites[-1])\n# 3 schoolmail.example"
        },
        {
          h: "One answer from a list",
          p: [
            "Most questions about a list work the same way. Make a variable before the loop, change it in the loop, use it after the loop.",
            "For a total, start at 0 and add every item. For the biggest, compare every item with the best one so far. To keep only some of them, start with an empty list, `[]`, and `append` the ones you want.",
            "For the first one that fits, stop as soon as you've got it: `break` gets you out of a loop, `return` out of a whole function.",
            "If your answer is always about the last item, look where you made the variable. In the loop, it starts over every time. Python also has `sum()`, `max()` and `min()`, but you'll need the loop for every question they can't answer."
          ],
          code: "biggest = 0\nfor n in [4, 9, 2]:\n    if n > biggest:\n        biggest = n\nprint(biggest)   # 9"
        },
        {
          h: "split() takes text apart",
          p: [
            "`\"a/b/c\".split(\"/\")` cuts the text at every slash and gives you a list, `['a', 'b', 'c']`. With nothing in the brackets, `split()` cuts at the spaces.",
            "Cut a link at the slashes and the host is number 2. Number 0 is `https:`, and number 1 is empty, because there's nothing between the two slashes. Cut the host at the dots and the last two pieces are the site. You get them with -2 and -1, however many there are.",
            "An email address comes apart at the @. What's behind it is the site it says it came from. The name in front can be anything, so `gamehub@quickmail.example` isn't GameHub. It's somebody who signed up at quickmail.example, and anybody can do that.",
            "For text that people type in: `.strip()` takes the spaces off both ends and `.lower()` gives you small letters. `.endswith()` checks the end of a text. Careful with that one, because `free-gamehub.example` also ends with gamehub.example."
          ],
          code: "sender = \"gamehub@quickmail.example\"\nprint(sender.split(\"@\")[1])   # quickmail.example"
        },
        {
          h: "Dictionaries",
          p: [
            "A dictionary keeps values under names, and those names are called keys: `email = {\"from\": \"Coach\", \"flags\": 0}`. You get a value back with its key, like `email[\"from\"]`.",
            "One dictionary is one thing, like one email. Put several of them in a list and you've got an inbox. Read `inbox[1][\"from\"]` from the left: email number 1, then who it's from.",
            "A KeyError means there's no key with that name. It's nearly always a spelling mistake. And it has nothing to do with the key from week 3, the one that opens a secret message."
          ],
          code: "inbox = [{\"from\": \"Coach\", \"flags\": 0}]\ninbox.append({\"from\": \"Jay\", \"flags\": 2})\nprint(inbox[1][\"from\"])   # Jay"
        }
      ],
      walkthrough: [
        {
          title: "What does it want?",
          min: 2,
          big: "A friend's real account: \"is this you in this clip??\" and a link. A minute later, GameHub: your account closes in 10 minutes, log in to keep it. What does each one want you to do?",
          lesson: 0,
          do: [
            "Write down what each message wants you to do.",
            "Next to it, write what makes you want to do it right away."
          ],
          more: [
            "Your friend's account says it's really them. How do you find out without using that chat?"
          ],
          script: [
            [
              "say",
              "Two messages, a minute apart. The first one's from your friend's real account. Write down what each one wants from you."
            ],
            [
              "do",
              "Give them a minute. Anybody still logging in can start here, it's only paper."
            ],
            [
              "ask",
              "What do they want you to do?",
              "Click. Both of them."
            ],
            [
              "ask",
              "And what makes you want to?",
              "You want to see the clip. You don't want to lose your account."
            ],
            [
              "ask",
              "It's your friend's real account, though. So how can it be fake?",
              "Somebody got into it. If they say they'd ask the friend, ask them where. Whoever's in there reads that chat too."
            ],
            [
              "note",
              "It's called phishing. Use the word once somebody has said what the messages are after."
            ]
          ],
          look: "Two short lines on paper for each message.",
          stuck: "You press the link. What do you see next?",
          answer: [
            "Both want you to open a link and type your password into the page behind it.",
            "The first one works because you're curious. The second one scares you and starts a clock.",
            "Ask your friend in person, or call them. An answer in the same chat could come from anybody."
          ]
        },
        {
          title: "Why they bother",
          min: 2,
          big: "Say somebody sends 100,000 fake messages, and 1 person in 1,000 falls for it. How many passwords do they get?",
          lesson: 0,
          code: "messages = 100000\none_in = 1000\nprint(messages // one_in, \"passwords by asking\")\n\nseconds = 26 ** 14 // 10 ** 9   # 14 small letters\nyears = seconds // 86400 // 365\nprint(f\"{years:,} years to guess one of them\")",
          do: [
            "Work out the first number in your head. Then run it.",
            "Make it 1 in 10,000. How many passwords do they still get?"
          ],
          more: [
            "How rare does it have to be before they get no password at all?"
          ],
          script: [
            [
              "ask",
              "Somebody sends a hundred thousand fake messages. One person in a thousand falls for it. How many passwords do they get?",
              "A hundred. Somebody will say ten."
            ],
            [
              "say",
              "Run it. The second line's how long it takes to guess one of them."
            ],
            [
              "ask",
              "Nearly everybody ignores the message. Why do they keep sending it?",
              "It's still a hundred passwords, and it takes no time at all."
            ],
            [
              "ask",
              "Make it one in ten thousand. Would they still bother?",
              "Ten passwords from one message. Yeah."
            ],
            [
              "note",
              "One in a thousand is made up for this, and the billion guesses a second is our own guess. The longest password in the world doesn't help if you type it into their page."
            ]
          ],
          look: "100 passwords by asking, 2,045 years to guess one of them.",
          stuck: "How many thousands are there in a hundred thousand?",
          answer: [
            "100 passwords, and 10 if it's only 1 in 10,000.",
            "It has to be rarer than 1 in 100,000. Put in 100001 and you get 0."
          ]
        },
        {
          title: "Read the address",
          min: 3,
          big: "Addresses in here end in .example so nobody lands on a real site. Read it like .com. Two of these four links go to GameHub. Which two?",
          lesson: 1,
          code: "a = \"https://gamehub.example/login\"\nb = \"https://gamehub.example.login-check.example/\"\nc = \"https://clip-share.example/gamehub.example\"\nd = \"https://mail.gamehub.example/reset\"\nprint(\"gamehub.example\" in a)\nprint(\"gamehub.example\" in b)\nprint(\"gamehub.example\" in c)\nprint(\"gamehub.example\" in d)",
          do: [
            "Pick your two. Ignore everything after the first single slash, then read the last two parts.",
            "Run it. Which ones does Python get wrong, and why?",
            "Change line 2 so it really goes to GameHub. Use the same words."
          ],
          more: [
            "Write a link with gamehub.example in it twice that goes to clip-share.example."
          ],
          script: [
            [
              "ask",
              "Line 2. Where does that one go? Hands up for GameHub.",
              "Most of them."
            ],
            [
              "ask",
              "Ignore everything after the first single slash. What are the last two parts now?",
              "login-check.example. Cover the rest with your hand if they can't see it."
            ],
            [
              "say",
              "That's where you'd end up. The GameHub part's only there to fool you. Do the other three with your partner, then run it."
            ],
            [
              "ask",
              "It says True four times. What's Python checking?",
              "Only if the words are in there somewhere."
            ],
            [
              "note",
              "Lines 1 and 4 go to GameHub. The owner can put any word in front, so mail is fine. If somebody brings up .co.uk, they're right: some endings have two parts, and then you need the last three."
            ]
          ],
          look: "True four times, and a and d on paper.",
          stuck: "Where's the first single slash?",
          answer: [
            "a and d go to GameHub. b goes to login-check.example and c goes to clip-share.example.",
            "`in` only looks if the text is in there, wherever that is. In step 7 you'll write a better check.",
            "Line 2: `https://login-check.gamehub.example/` or `https://gamehub.example/login-check.example`. Both end up at GameHub.",
            "Twice in one link: `https://gamehub.example.clip-share.example/gamehub.example`"
          ]
        },
        {
          title: "Sort the practice inbox",
          min: 4,
          big: "Eight emails. Which ones are fake? Links in here never open. Point at one, or tap it, and you'll see where it goes.",
          do: [
            "Open Inbox and code lab.",
            "For each email, check who sent it, where the link goes and what it wants. Then report it or keep it.",
            "Stop when all eight are sorted. The code comes later."
          ],
          more: [
            "Which of the real ones looks the most like a fake?"
          ],
          go: "activity",
          script: [
            [
              "say",
              "Open Inbox and code lab. There's eight emails. Report the fakes and keep the real ones."
            ],
            [
              "say",
              "The links in there don't open. Point at one and you'll see where it goes. You've got three minutes."
            ],
            [
              "do",
              "No hints for the first two minutes. Look for anybody who's reporting all of them."
            ],
            [
              "ask",
              "Which real one did you report?",
              "The GameHub one from 11:30, or the library, because it rushes you."
            ],
            [
              "ask",
              "How could you tell that GameHub one's real?",
              "It doesn't want anything. There's no link, and it says to go there the way you always do."
            ]
          ],
          look: "Practice inbox sorted.",
          stuck: "What does this one want you to do?",
          answer: [
            "Fake: GameHub Rewards, GameHub Security from 9:40, Jay, and the SchoolMail Help Desk.",
            "Real: the library, Coach, GameHub from 11:30, and the class website. A deadline or a typo doesn't make it fake."
          ]
        },
        {
          title: "When one reaches you",
          min: 2,
          big: "Ten at night. A message says somebody's in your GameHub account, and there's a link to lock it. What do you do in the next minute?",
          lesson: 2,
          do: [
            "Write down what you'd do, one line.",
            "Swap with your partner and look for the hole in their plan."
          ],
          more: [
            "A login code shows up on your phone and you didn't ask for one. What does that tell you?"
          ],
          script: [
            [
              "say",
              "It's ten at night. A message says somebody's in your account, and there's a link to lock it. Write down what you do next."
            ],
            [
              "do",
              "One minute. Then they swap with their partner."
            ],
            [
              "ask",
              "Say you press the link. What happens?",
              "It's a fake login page. Now somebody really is in your account."
            ],
            [
              "ask",
              "So how do you find out if it's true?",
              "Open the app yourself. Somebody will say write back and ask."
            ],
            [
              "ask",
              "Okay, worse. You already typed your password in. What do you change?",
              "That password. Keep going until somebody says everywhere else you used it."
            ],
            [
              "note",
              "Three things have to come up: leave the link alone, go there the way you always do, tell an adult. If it really happened to somebody in the room, don't ask what the password was."
            ]
          ],
          look: "One line on paper from everybody, and no link in it.",
          stuck: "How do you open GameHub on a normal day?",
          answer: [
            "Leave the link alone and don't answer. Open GameHub the way you always do and look there. Then tell an adult.",
            "Typed it in already? Change it right away, there and everywhere else you used it.",
            "Somebody's trying to log in as you, and they may have your password already. Change it, and don't give the code to anybody."
          ]
        },
        {
          title: "A list of red flags",
          min: 2,
          big: "Red flags from that inbox, in a list. What does line 3 print, hurry or threat?",
          lesson: 3,
          code: "flags = [\"hurry\", \"threat\", \"gift\", \"wants a code\"]\nprint(len(flags))\nprint(flags[1])\nprint(flags[-1])\nprint(\"threat\" in flags)\nprint(\"thr\" in flags)\nflags.append(\"strange address\")\nprint(len(flags), flags[-1])",
          do: [
            "Guess lines 2 to 6. Then run it.",
            "Add `print(flags[5])` at the bottom and read the error. Why isn't there a number 5?"
          ],
          more: [
            "Print every red flag on its own line with a for loop.",
            "Put a number in front of each one, starting at 1."
          ],
          script: [
            [
              "say",
              "These are the red flags from that inbox. They're in a list, like the common passwords last week."
            ],
            [
              "ask",
              "Line 3. Hands up for hurry. Okay, hands up for threat.",
              "Hurry, about half the room."
            ],
            [
              "say",
              "Run it."
            ],
            [
              "ask",
              "Line 5 says True and line 6 says False. What's the difference?",
              "In a list it has to be the whole thing."
            ],
            [
              "ask",
              "There's five in there now. What happens if you ask for number 5?",
              "An error. Counting starts at 0, so the last one's number 4."
            ]
          ],
          look: "4, threat, wants a code, True, False, 5 strange address. Then an IndexError.",
          stuck: "What number does the first one have?",
          answer: [
            "Five things, numbered 0 to 4. Number 5 is one too far.",
            "`for flag in flags:` and under it `print(flag)`",
            "`for i in range(len(flags)):` and under it `print(i + 1, flags[i])`"
          ]
        },
        {
          title: "Take a link apart",
          min: 3,
          big: "This should say where the link really goes. Run it. Is it right?",
          lesson: 5,
          code: "link = \"https://gamehub.example.clip-share.example\"\npieces = link.split(\"/\")\nprint(pieces)\n\nhost = pieces[2]\nparts = host.split(\".\")\nprint(parts)\nprint(\"It goes to\", parts[0] + \".\" + parts[1])",
          do: [
            "Run it and look at the two lists. Why is there an empty piece in the first one?",
            "Fix the last line so it says where you'd really end up.",
            "Now put in `https://mail.gamehub.example/login`. Does your fix still work?"
          ],
          more: [
            "Add `print(host.endswith(\"gamehub.example\"))` and try it on `https://free-gamehub.example/`. What's wrong with that check?"
          ],
          script: [
            [
              "say",
              "Line 2 cuts the link at every slash. Run it and look at the first list."
            ],
            [
              "ask",
              "There's an empty one in there. Where'd that come from?",
              "There's nothing between the two slashes."
            ],
            [
              "ask",
              "The last line says gamehub.example. Is that where you'd end up?",
              "No, that part's the fake. You'd be on clip-share."
            ],
            [
              "say",
              "Fix that line. Then try it on the link with mail in front."
            ],
            [
              "note",
              "Most of them write 2 and 3. That works here and crashes on the mail link, because it's shorter. Let it crash. Minus 2 and minus 1 work for both."
            ]
          ],
          look: "It goes to clip-share.example. With the other link, gamehub.example.",
          stuck: "How did you get the last thing out of a list?",
          answer: [
            "There's nothing between the two slashes, so that piece is empty.",
            "`print(\"It goes to\", parts[-2] + \".\" + parts[-1])`. With 2 and 3 the mail link crashes, because it only has three parts.",
            "`endswith` says True for free-gamehub.example, and that site belongs to somebody else."
          ]
        },
        {
          title: "One answer from a list",
          min: 3,
          big: "Every hour, somebody counted how many fakes got reported. What does the last line print?",
          lesson: 4,
          code: "reports = [2, 3, 41, 0, 40]   # one per hour\nbiggest = 0\nbusy = []\nfor n in reports:\n    if n > biggest:\n        biggest = n\n    if n > 10:\n        busy.append(n)\nprint(biggest, busy)",
          do: [
            "Do it by hand first: what's in `biggest` after each number? Then run it.",
            "Make it print the total too. You should get 86."
          ],
          more: [
            "Move line 2 into the loop, right under the for. Why does it say 40 now?",
            "Print only the first hour over 10 and stop there, with `break`."
          ],
          script: [
            [
              "ask",
              "Do it by hand first. What's in biggest after the 3? And after the 41?",
              "3, then 41."
            ],
            [
              "ask",
              "There's a zero and a 40 to go. What's in it at the end?",
              "Still 41. 40 isn't bigger."
            ],
            [
              "say",
              "Run it. Then make it add them all up too. You should get 86."
            ],
            [
              "ask",
              "Where'd you put the line that sets your total to zero?",
              "Above the loop. In the loop it starts over every time."
            ],
            [
              "note",
              "Nearly every list question works like this: a variable above the loop, a change in it, the answer below it. Python has max() and sum() too. Bring them up once somebody's got the loop."
            ]
          ],
          look: "41 [41, 40], and an 86.",
          stuck: "What should your total be before it's seen any numbers?",
          answer: [
            "`total = 0` above the loop, `total = total + n` in it, `print(total)` below it.",
            "In the loop, `biggest` goes back to 0 every time, so only the last hour counts.",
            "`if n > 10:` and under it `print(n)`, then `break`. It prints 41."
          ]
        },
        {
          title: "One email, one dictionary",
          min: 2,
          big: "Lines 2 and 3 are two emails. What do lines 5 and 6 print?",
          lesson: 6,
          code: "inbox = [\n    {\"from\": \"news@gamehub.example\", \"flags\": 0},\n    {\"from\": \"hi@claim-coins.example\", \"flags\": 4},\n]\nprint(len(inbox))\nprint(inbox[1][\"from\"])\nfor email in inbox:\n    if email[\"flags\"] > 1:\n        print(\"Report\", email[\"from\"])",
          do: [
            "Guess lines 5 and 6. Then run it.",
            "Add a third email with 5 flags: copy line 3, paste it below and change the words."
          ],
          more: [
            "Write form instead of from in line 6 and read the error.",
            "Print only the part after the @ for every email."
          ],
          script: [
            [
              "ask",
              "How many things are in this list? Hands up for 2. Hands up for 4.",
              "2 wins, but not by much. One pair of curly brackets is one thing."
            ],
            [
              "say",
              "Run it."
            ],
            [
              "ask",
              "Line 6 has a 1 and a word in it. What's each one for?",
              "The 1 picks the email. The word picks what you want to know about it."
            ],
            [
              "say",
              "Add a third one with five flags. Copy line 3, and keep the comma."
            ],
            [
              "note",
              "It's called a dictionary, because you look things up by a word. That word's the key. A KeyError is nearly always a spelling mistake."
            ]
          ],
          look: "2, hi@claim-coins.example, and a Report line for every email with more than one flag.",
          stuck: "Where does the first email start, and where does it end?",
          answer: [
            "2, then hi@claim-coins.example.",
            "`{\"from\": \"jay@quickmail.example\", \"flags\": 5},` gives you another Report line.",
            "form is a KeyError. There's no key with that name.",
            "In the loop: `print(email[\"from\"].split(\"@\")[1])`"
          ]
        },
        {
          title: "Practice problems",
          min: 10,
          big: "Eight short problems, right under the inbox. Solve any four and the case opens.",
          do: [
            "Go back to Inbox and code lab and start with problem 1.",
            "Lost? Print the list and look at what's in it.",
            "Stuck for two minutes? Open a hint or put your yellow note up."
          ],
          more: [
            "In problem 6 you don't write any code. You get a fake past somebody else's."
          ],
          go: "activity",
          script: [
            [
              "say",
              "Same place as before. The problems are right under the inbox, and any four of the eight will do."
            ],
            [
              "say",
              "If you get lost, print your list and look at what's really in there."
            ],
            [
              "do",
              "Walk the same way around the room every time. Look for a table with an empty list in it."
            ],
            [
              "ask",
              "What's in your list right before that line?",
              "They don't know, so they print it. Half the time that's the whole fix."
            ]
          ],
          look: "Three or four green ticks on most screens after ten minutes.",
          stuck: "What do you want to have at the end: a number, a word or a list?",
          answer: "All eight solutions are in the answer key on your run sheet."
        },
        {
          title: "The email from the arcade",
          min: 7,
          big: "Everybody at the arcade got an email from Marta: log in again before three. Marta never sent it. Who typed a password in?",
          do: [
            "Open the Case tab and read the email first.",
            "The log has more than 200 lines. Write a loop that only prints the ones you want.",
            "Three right answers finish it."
          ],
          more: [
            "Get all five. Then write one line to the staff: what do they do when the next one comes?",
            "Copy the From address into Python and compare it with `marta@pinwheel.example`. What do you get?"
          ],
          go: "activity",
          script: [
            [
              "do",
              "Get their hands off the keyboards first. Wait until it's quiet."
            ],
            [
              "say",
              "Everybody at the arcade got an email from Marta, and Marta never sent it. Somebody typed a password in. You're finding out who."
            ],
            [
              "say",
              "Two of you on one laptop. Open the Case tab and read the email before you touch anything else."
            ],
            [
              "do",
              "Two minutes before the end, stop everybody."
            ],
            [
              "ask",
              "How'd you find the one who typed something in?",
              "A loop that looks for POST. Somebody scrolled through the whole thing."
            ],
            [
              "ask",
              "And what did that person do right?",
              "They told somebody, fast. Some will say nothing, because they fell for it."
            ]
          ],
          look: "Three answers ticked, and a loop with an if in it.",
          stuck: "What's in the lines you want that isn't in the others?",
          answer: [
            "The answers are in the answer key on your run sheet, so they don't end up on the projector.",
            "Comparing the two addresses gives you False. One letter in the From line comes from another alphabet, like in week 3."
          ]
        },
        {
          title: "Project: phishing quiz game",
          min: 8,
          big: "You write the messages. Somebody else has to say which ones are fake.",
          do: [
            "Open the Project task and run it once before you change anything.",
            "Do step 1: two messages of your own. Run it again.",
            "Press Check my code, write your note, then press Turn in."
          ],
          more: [
            "Swap seats with somebody who's done and try to beat their quiz."
          ],
          go: "takehome",
          script: [
            [
              "say",
              "You write the messages, and somebody else has to guess which ones are fake."
            ],
            [
              "ask",
              "If it's all caps and says YOU WON, nobody's falling for it. What would you actually click on?",
              "Something about a friend, or a game they play. That's the one to write."
            ],
            [
              "say",
              "Same rule as always. It stays in the quiz, so don't send one to anybody, even as a joke."
            ],
            [
              "say",
              "Add two of your own. Copy one that's already there and change the words."
            ],
            [
              "note",
              "Python names a line that looks fine? Look for a missing comma between two messages. Anybody who isn't done finishes at home."
            ]
          ],
          look: "A question after every message, and two of them are new.",
          stuck: "Hold your message next to the one above it. What's different?",
          answer: "One finished version is in the answer key on your run sheet."
        },
        {
          title: "Quiz and wrap-up",
          min: 4,
          big: "Three questions. You need two.",
          do: [
            "Open the Quiz task.",
            "Check that your project says Turned in.",
            "The Drill is for home: eight right answers and you're done."
          ],
          go: "quiz",
          script: [
            [
              "say",
              "Last thing, the quiz. Do the first one by hand before you look at the answers."
            ],
            [
              "do",
              "With three minutes left: \"Get your project to run, even if it's not finished.\""
            ],
            [
              "ask",
              "Who are you trying your quiz on first?",
              "Whoever says they'd never fall for one."
            ],
            [
              "say",
              "Next time's Showcase Day and your families come. Pick the project you want to show them."
            ],
            [
              "note",
              "The Drill's for home. So is telling one person there what to do when a fake message shows up."
            ]
          ],
          look: "Turned in, next to the project.",
          stuck: "What's in the variable after the first time round?",
          answer: "The quiz answers are on your run sheet."
        }
      ],
      activity: {
        type: "practice",
        title: "Code lab",
        pre: "realfake"
      },
      quiz: [
        {
          q: "This should find the shortest wait. What does it print?",
          code: "waits = [14, 6, 9]\nshortest = 0\nfor w in waits:\n    if w < shortest:\n        shortest = w\nprint(shortest)",
          options: [
            "6",
            "14",
            "0"
          ],
          answer: 2,
          why: "shortest starts at 0 and no wait is smaller than 0, so it never changes. 6 is what it should say, and it will if you start with waits[0]. 14 is only the first one it looks at, and 14 isn't smaller than 0 either."
        },
        {
          q: "Which of these opens a page on schoolmail.example?",
          options: [
            "https://forms.schoolmail.example/login-check",
            "https://schoolmail.example.login-check.example/",
            "https://clip-share.example/schoolmail.example"
          ],
          answer: 0,
          why: "Stop at the first single slash and read the last two parts. forms is a word the owner put in front, and login-check is only the name of a page. The second one goes to login-check.example, whatever it starts with. The third one goes to clip-share.example. What comes after the slash doesn't count."
        },
        {
          q: "You typed your password into a fake page. You use the same one for a game. What do you do?",
          options: [
            "Change the first one. The game is a different site.",
            "Change both of them today.",
            "Nothing, if you closed the page fast enough."
          ],
          answer: 1,
          why: "They've got your password now, and they'll try it in other places too. If you only change the first one, the game stays open. Closing the page doesn't help either, because your password was sent the moment you pressed the button."
        }
      ],
      task: {
        title: "Phishing quiz game",
        prompt: "Build a quiz that shows one message at a time and asks: phish or real? You write some of the messages. The program checks every answer, keeps score, says why, and lists what the player got wrong at the end.",
        steps: [
          "Add at least 2 messages of your own, so there are 5 or more. Copy one that's there, brackets and comma too, and change the words. Each one needs text, link, answer and why. No link? Write \"\". Made-up names only, and every address ends in .example.",
          "Clean up the guess, so \" Phish \" and \"REAL\" still count. guess.strip() takes the spaces off both ends, and .lower() makes it small letters. Save what you get back into guess.",
          "If the guess matches msg[\"answer\"], add 1 to score and print Correct. Otherwise print Wrong and append msg to the missed list.",
          "Right or wrong, print the message's why.",
          "After the loop, print the score, like: You got 3 out of 5",
          "If anything is in missed, print Review these: and then the text of each message in it."
        ],
        stretch: [
          "Write a function real_site(link) that gives back the site a link really goes to. After every answer, print it if the message has a link.",
          "A typo shouldn't cost a point. Keep asking until the player types phish or real. Then print the score in percent too: score * 100 // len(messages).",
          "random.shuffle(messages) mixes up the list, so every game is different. Then give every phish a fifth key, flag, for the red flag it uses. At the end, print the ones the player fell for, each one only once."
        ],
        starter: "# Phishing quiz game\n# Every name, site and message is made up.\n\nmessages = [\n    {\n        \"text\": \"GameHub: 3 new levels are out today.\",\n        \"link\": \"https://gamehub.example/news\",\n        \"answer\": \"real\",\n        \"why\": \"It really goes to gamehub.example.\",\n    },\n    {\n        \"text\": \"GameHub: log in by 5 or lose your account.\",\n        \"link\": \"https://gamehub.example.login-check.example/\",\n        \"answer\": \"phish\",\n        \"why\": \"It rushes you to login-check.example.\",\n    },\n    {\n        \"text\": \"hey my code went to your phone, send it?\",\n        \"link\": \"\",\n        \"answer\": \"phish\",\n        \"why\": \"That code opens your account.\",\n    },\n    # 1. Your own go here, 2 or more.\n    #    Same four keys, made-up names,\n    #    addresses that end in .example.\n]\n\nscore = 0\nmissed = []\nprint(\"PHISH OR REAL?\")\n\nfor msg in messages:\n    print()\n    print(msg[\"text\"])\n    if msg[\"link\"] != \"\":\n        print(\"Link:\", msg[\"link\"])\n    guess = input(\"phish or real? \")\n    # 2. Clean up the guess.\n    # 3. Right: 1 more point, print Correct.\n    #    Wrong: print Wrong, append msg\n    #    to missed.\n    # 4. Print the why, right or wrong.\n\n# 5. Print the score, like this:\n#    You got 3 out of 5\n# 6. Anything in missed? Print\n#    Review these: and every text in it.\n",
        checks: [
          {
            say: "Has at least 5 messages and prints the score, like 3 out of 5",
            inputs: [
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish"
            ],
            out: "(?<![\\w./:-])\\d+\\s*(?:out of|/)\\s*([5-9]|[1-9]\\d)\\b"
          },
          {
            say: "Answering phish every time gets some right and some wrong, so answers are really checked",
            inputs: [
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish",
              "phish"
            ],
            out: "(?<![\\w./:-])([1-9]\\d*)\\s*(?:out of|/)\\s*(?!\\1\\b)\\d+"
          },
          {
            say: "Answering real every time also gets some right and some wrong",
            inputs: [
              "real",
              "real",
              "real",
              "real",
              "real",
              "real",
              "real",
              "real",
              "real",
              "real",
              "real",
              "real",
              "real",
              "real",
              "real"
            ],
            out: "(?<![\\w./:-])([1-9]\\d*)\\s*(?:out of|/)\\s*(?!\\1\\b)\\d+"
          },
          {
            say: "Capital letters and extra spaces still count: \"  PHISH \" scores points",
            inputs: [
              "  PHISH ",
              "  PHISH ",
              "  PHISH ",
              "  PHISH ",
              "  PHISH ",
              "  PHISH ",
              "  PHISH ",
              "  PHISH ",
              "  PHISH ",
              "  PHISH ",
              "  PHISH ",
              "  PHISH ",
              "  PHISH ",
              "  PHISH ",
              "  PHISH "
            ],
            out: "(?<![\\w./:-])[1-9]\\d*\\s*(?:out of|/)\\s*\\d+"
          },
          {
            say: "Prints each message's why",
            src: "\\[\\s*[\"']why[\"']\\s*\\]|get\\s*\\(\\s*[\"']why[\"']"
          },
          {
            say: "Adds missed messages to the missed list, and after the score prints the text of each one again",
            src: "missed\\s*\\.\\s*append\\s*\\(|missed\\s*\\+=|missed\\s*=\\s*missed\\s*\\+",
            inputs: [
              "real",
              "real",
              "real",
              "real",
              "real",
              "real",
              "real",
              "real",
              "real",
              "real",
              "real",
              "real",
              "real",
              "real",
              "real"
            ],
            out: "([^\\n]{15})[\\s\\S]*?(?<![\\w./:-])\\d+\\s*(?:out of|/)\\s*\\d+[^\\n]*\\n[\\s\\S]*\\1"
          }
        ],
        rubric: [
          "It runs to the end with no errors, whatever mix of phish and real somebody types.",
          "It has 5 or more messages, phish and real, at least 2 of them the student's own, and every message has all four keys.",
          "It cleans up the guess, checks it against the message, keeps score, prints the why every time, and ends with the score and the missed messages.",
          "The student's own phish is believable, with a look-alike link for example, and its why says what gives it away. No real person, number or site is in it."
        ]
      },
      plan: {
        materials: [
          "Laptops (one each, or one for two)",
          "A projector showing Teach mode, and your phone for the script",
          "Paper and pencils, and blue and yellow sticky notes"
        ],
        steps: [
          {
            min: 3,
            what: "Canned goods, wristbands, and everybody logs in. Put step 1 on the big screen before they come in."
          },
          {
            min: 7,
            what: "Steps 1 to 3: what a message wants, why they send it, where a link goes"
          },
          {
            min: 4,
            what: "Step 4: sort the practice inbox, eight emails"
          },
          {
            min: 2,
            what: "Step 5: what to do when one reaches you. Don't skip it, even if you're running late."
          },
          {
            min: 10,
            what: "Steps 6 to 9: lists, split and dictionaries. Guess it, run it, change it. Running late? Do only the first two lines of Your turn."
          },
          {
            min: 10,
            what: "Practice problems in the code lab. Four out of eight is enough."
          },
          {
            min: 7,
            what: "The case: The email from the arcade, in pairs"
          },
          {
            min: 8,
            what: "Project: phishing quiz game. Start it here, finish it at home."
          },
          {
            min: 4,
            what: "Quiz and wrap-up. The drill is for home."
          }
        ]
      }
    },
    {
      n: 6,
      title: "Showcase Day",
      icon: "star",
      skills: [
        "debug",
        "explain"
      ],
      standards: [
        "MS-PRO-TR-19 Use systematic strategies to test, refine, and document changes to a computing technology to meet the intended purpose",
        "HS-PRO-PD-12 Create a modular program that uses procedures, external libraries, or objects to improve reusability and readability"
      ],
      learn: "How to put several functions behind one menu, how to check what people type before you use it, how to follow an error into a function, and how to test code with code.",
      do: "Build a security toolkit that holds up when somebody types the wrong thing, then show it to your family.",
      takeHome: "A security toolkit you can keep adding tools to, and a certificate once every week is finished.",
      lesson: [
        {
          h: "One menu, many functions",
          p: [
            "A toolkit is a `while` loop. It shows the choices, reads one, and calls the function that goes with it. Then it starts over, until somebody types q.",
            "Every tool is its own function. It takes what it needs and gives back its answer with `return`. The menu does the asking and the printing.",
            "Keep those two jobs apart. Then you can fix or test one tool without touching the others, and use it again in your next program."
          ],
          code: "if choice == \"1\":\n    wait = int(input(\"How many seconds? \"))\n    print(timer(wait))"
        },
        {
          h: "Reading an error",
          p: [
            "An error has three parts: what kind, which line, and a short reason. Start with the line.",
            "If that line is inside a function and looks fine, find the line that called the function. It may have sent in the wrong kind of value. Other editors list every call on the way, and the last one is where it broke.",
            "The ones you'll see most: NameError is a name Python doesn't know, often a typo. TypeError is text and numbers mixed up. ValueError is `int()` getting something that isn't a whole number.",
            "Change one thing, then run it again. If you change three, you won't know which one did it."
          ]
        },
        {
          h: "Check it before you use it",
          p: [
            "`input()` gives you whatever they typed: letters, a minus sign, or nothing at all. `int()` crashes on most of that, so check first.",
            "`answer.isdigit()` is True when there's at least one character and every one of them is a digit. That turns away ten, -50, 2.5 and an empty answer.",
            "All digits can still be a bad number. So check the size too, and check it second. `and` goes from left to right and stops at the first False, so `int()` never gets to see the word ten.",
            "Programmers call this input validation. Plenty of real attacks are somebody typing something the programmer never planned for."
          ],
          code: "if answer.isdigit() and int(answer) <= 25:\n    key = int(answer)"
        },
        {
          h: "Test with code",
          p: [
            "If a function gives back its answer, you can test it in one line. `print(locked(3) == True)` prints True when it works.",
            "Use three kinds of test. A normal one. One right on the edge, like the first number that should lock. And one that should get turned away, like an empty answer.",
            "Bugs sit on the edges. A test that's far away from the edge passes with the bug still in there.",
            "Do the same with code you got from a friend or an AI. \"It worked once\" isn't a test."
          ],
          code: "print(locked(2) == False)\nprint(locked(3) == True)"
        },
        {
          h: "Explaining your code",
          p: [
            "You have two minutes. Start with one sentence about what it does. Then run it, and type something that used to crash it.",
            "Pick one function. Say what goes in, what comes out, and how it gets there.",
            "Finish with one bug you fixed and how you found it. People remember that part.",
            "If you get stuck, run it again and say what you see."
          ]
        },
        {
          h: "Small steps",
          p: [
            "Change one thing, run it, then change the next. If it worked a minute ago and now it doesn't, it's the last thing you touched.",
            "Two tools that work beat five that are half done.",
            "Write the comment above a function first: what goes in, what comes out. Then write the code under it."
          ]
        }
      ],
      walkthrough: [
        {
          title: "What breaks it?",
          min: 4,
          big: "You have 100 coins and you're sending some to a friend. Crash it. Then try to end up with more than 100.",
          code: "coins = 100\namount = int(input(\"Send how many coins? \"))\ncoins = coins - amount\nprint(f\"Sent {amount}. You have {coins} left.\")",
          do: [
            "Read the code. Write down two things you could type that would crash it.",
            "Run it and try them. Then try to end up with more than 100 coins."
          ],
          more: [
            "Send 500. What should a real game say?",
            "Find something with a digit in it that still crashes it."
          ],
          script: [
            [
              "say",
              "Log in and open Week 6. You've got 100 coins, and you're sending some to a friend."
            ],
            [
              "ask",
              "Don't run it yet. What could you type that'd crash it? Write down two.",
              "Letters, or nothing at all. Somebody says a huge number, and that one works."
            ],
            [
              "say",
              "Okay, try them. Then see if you can end up with more than 100 coins."
            ],
            [
              "ask",
              "Anybody rich? What'd you type?",
              "Minus 50. Give it a minute, somebody always gets there."
            ],
            [
              "ask",
              "So which one's worse, the crash or the free coins?",
              "The free coins, because nobody notices."
            ],
            [
              "note",
              "Families get here in about 30 minutes. Put the chairs out and settle who goes first before you start."
            ]
          ],
          look: "Sent -50. You have 150 left.",
          stuck: "What does line 3 do with a minus number?",
          answer: [
            "ten, 2.5, 1,000 and Enter all stop it with a ValueError on line 2. int() can't read any of those.",
            "-50 gives you 150 coins, because 100 minus -50 is 150. And 500 leaves you with -400. Python doesn't mind either one."
          ]
        },
        {
          title: "One menu, many tools",
          min: 3,
          big: "A menu that keeps coming back, and every tool is a function. Why won't it quit with a capital Q?",
          lesson: 0,
          code: "def timer(secs):\n    return f\"{secs // 60} min {secs % 60} sec\"\n\nchoice = \"\"\nwhile choice != \"q\":\n    choice = input(\"1 timer, q quit: \")\n    if choice == \"1\":\n        wait = int(input(\"How many seconds? \"))\n        print(timer(wait))",
          do: [
            "Run it. Pick 1, type 200, then quit with q.",
            "Run it again and type a capital Q. Change line 6 so that quits too."
          ],
          more: [
            "Add choice 2: a function that gets a word and gives back how many letters it has.",
            "Pick 9. What does it do, and what should it do?"
          ],
          script: [
            [
              "say",
              "Your project's going to look like this. The menu keeps coming back, and every tool's a function."
            ],
            [
              "say",
              "Run it, pick 1 and type 200. Then quit with a q."
            ],
            [
              "ask",
              "Now do it again and type a capital Q. What happened?",
              "It asks again. A small q still gets them out."
            ],
            [
              "ask",
              "What could you put on the end of line 6 so a big Q works too?",
              "lower. Somebody says upper, and then line 5 has to change as well."
            ]
          ],
          look: "3 min 20 sec, and then the menu again.",
          stuck: "Is a capital Q the same text as a small q?",
          answer: [
            "Line 6: `choice = input(\"1 timer, q quit: \").lower()`. With `.strip()` in there too, a space by accident doesn't matter.",
            "9 does nothing and says nothing. They fix that in the project."
          ]
        },
        {
          title: "Follow the call",
          min: 2,
          big: "It stops on the first person. Make all three lines work, and change only one line.",
          lesson: 1,
          code: "def report(name, tries):\n    return name + \" had \" + tries + \" wrong tries\"\n\nprint(report(\"dez\", 3))\nprint(report(\"lou\", 12))\nprint(report(\"hana\", 0))",
          do: [
            "Run it. Python names line 2. Which line sent it there?",
            "Don't fix the three calls one by one. Find the one line that fixes them all."
          ],
          more: [
            "When all three work, take the word return off line 2. What gets printed now, and why?"
          ],
          script: [
            [
              "say",
              "Three people, three lines. Run it and see how far you get."
            ],
            [
              "ask",
              "It says line 2. But line 2 doesn't run by itself. Who called it?",
              "Line 4, with dez and a 3."
            ],
            [
              "ask",
              "Say you put quotes around that 3. What happens next?",
              "Line 4 works, and then line 5 stops it."
            ],
            [
              "ask",
              "So you'd be fixing calls all day. Where do you fix it once?",
              "Inside report. Line 2 glues a number onto words."
            ],
            [
              "note",
              "Python names the line where it stopped, and that's inside the function. Line 4 only started it. An f-string on line 2 fixes it, or str() around tries. Running late? Skip this one, week 4 had one like it."
            ]
          ],
          look: "Three lines, one for each person.",
          stuck: "Line 2 is inside a function. Which line calls it first?",
          answer: [
            "A TypeError on line 2. Line 4 called it with the number 3, and you can't glue a number onto text.",
            "Line 2: `return f\"{name} had {tries} wrong tries\"`. Without return it prints None three times."
          ]
        },
        {
          title: "Try to break it again",
          min: 3,
          big: "Line 3 checks what you typed before it does anything. Can you still break it?",
          lesson: 2,
          code: "coins = 100\nanswer = input(\"Send how many coins? \")\nif answer.isdigit():\n    amount = int(answer)\n    coins = coins - amount\n    print(f\"Sent {amount}. You have {coins} left.\")\nelse:\n    print(\"You can't send that.\")",
          do: [
            "Try everything that broke it the first time.",
            "There's one hole left. Find it, then close it on line 3."
          ],
          more: [
            "Turn your new line 3 around so the size comes first. Then type ten. Why does it crash now?",
            "Give 500 its own message, so people know they don't have that many."
          ],
          script: [
            [
              "say",
              "Same coins, but line 3's new. Try to break it. You've got two minutes."
            ],
            [
              "ask",
              "Who got something weird out of it? What'd you type?",
              "500. You're at minus 400 coins, and it didn't say a word."
            ],
            [
              "ask",
              "So what else does line 3 need to check?",
              "If you've even got that many coins. They need an and."
            ],
            [
              "ask",
              "It's kind of annoying, though. You mess up once and it quits. How do you make it keep asking?",
              "A loop, and somebody will say while. Don't write it for them, it's the first thing in the project."
            ]
          ],
          look: "\"You can't send that.\" It says it for ten, and now for 500 too.",
          stuck: "How many coins does line 1 give you?",
          answer: [
            "500 is all digits, so it goes through. Line 3: `if answer.isdigit() and int(answer) <= coins:`",
            "The other way around, `int()` gets the word ten before isdigit can stop it. `and` goes left to right and stops at the first False."
          ]
        },
        {
          title: "Test it with code",
          min: 2,
          big: "Three wrong tries should lock it. The last three lines test that. Which one comes out False?",
          lesson: 3,
          code: "def locked(wrong):\n    return wrong > 3\n\nprint(locked(0) == False)\nprint(locked(9) == True)\nprint(locked(3) == True)",
          do: [
            "Guess which line prints False. Then run it.",
            "Fix line 2 so you get True three times."
          ],
          more: [
            "Add a test for 2 wrong tries. What should come back?",
            "Two of the tests passed with the bug still in there. Why didn't they catch it?"
          ],
          script: [
            [
              "say",
              "Three wrong tries and it should lock. The last three lines check if it does."
            ],
            [
              "ask",
              "One of them's going to say False. Which one?",
              "Line 6. A few say line 5."
            ],
            [
              "say",
              "Run it. Then fix line 2."
            ],
            [
              "ask",
              "Lines 4 and 5 said True the whole time. So why'd they miss the bug?",
              "0 and 9 are nowhere near 3."
            ]
          ],
          look: "True, True, True.",
          stuck: "Is 3 bigger than 3?",
          answer: [
            "True, True, False. Line 2 should be `return wrong >= 3`.",
            "A test for 2: `print(locked(2) == False)`. 2 and 3 are the two that matter, because that's where the answer changes."
          ]
        },
        {
          title: "Project: security toolkit",
          min: 15,
          big: "Your own toolkit: three tools behind one menu, and it keeps going when somebody types nonsense.",
          lesson: 5,
          do: [
            "Open the Project task and run the starter. Pick 1 and type a word for the key.",
            "Do the steps in order, and run it after every change.",
            "Swap seats and try to break each other's. Fix yours, then turn it in."
          ],
          more: [
            "Done early? Open the Code lab. You need two of the eight problems to finish it."
          ],
          go: "takehome",
          script: [
            [
              "say",
              "You've got 15 minutes. It runs already. But type a word where it wants a number and it crashes, same as the coins."
            ],
            [
              "ask",
              "So what should it do when somebody types a word?",
              "Ask again. If they say \"tell them it's wrong\", ask what happens after that."
            ],
            [
              "say",
              "Do the steps in order, and run it after every change. Then you'll know what broke it."
            ],
            [
              "do",
              "Halfway through, stop everybody for ten seconds."
            ],
            [
              "say",
              "Swap seats and try to break each other's. Same rule as always, only stuff we made."
            ],
            [
              "note",
              "Steps 1 and 2 are enough to show. For a quick third tool they can use the timer from before. Way behind? They show an earlier project. Everybody shows something."
            ]
          ],
          look: "A menu with a 3 on it. Type a word for the key and it asks again.",
          stuck: "What did you want it to do, and what did it do instead?",
          answer: "One finished version is in the answer key on your run sheet."
        },
        {
          title: "Plan your talk",
          min: 4,
          big: "Two minutes in front of the families. What are you going to show them?",
          lesson: 4,
          do: [
            "Open the Code lab and go to the Talk tab.",
            "Pick your project and fill in the three boxes, a sentence or two each.",
            "Say it out loud once to the person next to you."
          ],
          more: [
            "Pick the wrong thing you'll type on purpose, and try it once before you go up."
          ],
          go: "activity",
          script: [
            [
              "say",
              "You get two minutes up there, so plan them. Open the code lab and go to the Talk tab."
            ],
            [
              "ask",
              "What are you going to type that used to break it?",
              "Ten, or minus 50, or nothing. Get them to pick one now."
            ],
            [
              "say",
              "Now say the whole thing once to the person next to you. They get to ask you one question."
            ],
            [
              "do",
              "Seat the families while they practice. Get everybody's program open and run once."
            ],
            [
              "note",
              "Two people can go up together, and an earlier project is fine."
            ]
          ],
          look: "Three boxes filled in, and Saved.",
          stuck: "What would you tell somebody at home it does?",
          answer: "No right answer here. A good plan has something to type, one function to explain and one bug."
        },
        {
          title: "Showcase",
          min: 18,
          big: "Two minutes each. Say what it does, run it, and explain one part.",
          do: [
            "Have your program open, and run it once before it's your turn.",
            "Say what it does, run it, then explain one part.",
            "While you're watching, think of one question."
          ],
          script: [
            [
              "say",
              "Hi everybody, thanks for coming. They've been writing Python, and they're going to show you what they built."
            ],
            [
              "say",
              "Everyone gets two minutes, and then you get one question. If you can't think of one, ask what happens if you type the wrong thing."
            ],
            [
              "do",
              "Start with somebody who wants to go first. Start the timer when their screen's up, and hold up a hand at 30 seconds left."
            ],
            [
              "ask",
              "That was ___. Who's got a question for them?",
              "Often it goes quiet. Ask one yourself: \"What took you the longest to get working?\""
            ],
            [
              "say",
              "Okay, next up is ___. Come on up and plug in."
            ],
            [
              "do",
              "Somebody freezes? Don't wait for it to pass. Ask them this."
            ],
            [
              "ask",
              "Can you show us what happens if I type the wrong thing?",
              "Typing. Once their hands are busy, the words come back."
            ],
            [
              "note",
              "It breaks in front of everybody: ask what line it says, and let them read it out. Explaining a bug is a good talk."
            ],
            [
              "note",
              "More than eight people? Run two or three laptops at once and let the families walk around. Only take photos if the family said yes."
            ]
          ],
          look: "Somebody types the wrong thing on purpose, and it keeps going.",
          stuck: "What does it do when you run it?",
          answer: "Nothing to check. Two minutes and one question each."
        },
        {
          title: "Quiz and certificate",
          min: 4,
          big: "Three questions. You need two.",
          do: [
            "Open the Quiz task and go through the code one line at a time.",
            "Check that your project says Turned in.",
            "For home: the last case, two problems in the Code lab, and the Drill."
          ],
          more: [
            "Your certificate is in the menu. It's ready when every week is finished."
          ],
          go: "quiz",
          script: [
            [
              "say",
              "Last quiz. Three questions, and you need two. Use paper if you want."
            ],
            [
              "say",
              "There's one more case in the code lab, and it's for home. Somebody gets into the arcade's computer in the middle of the night, with the right password."
            ],
            [
              "do",
              "Hand out the certificates that are ready, and say every name out loud."
            ],
            [
              "say",
              "Every can you brought in went to MESA Outreach. Thank you for that."
            ],
            [
              "ask",
              "The site stays open, so you can keep going. What's the next tool you're adding?",
              "Anything. Ask one or two of them how it'd work."
            ],
            [
              "note",
              "For the certificate they need the code lab, the drill and the quiz of every week. The showcase ran long? Skip the quiz, they can do it at home."
            ]
          ],
          look: "Turned in, next to the project.",
          stuck: "What's in that variable after the first time around?",
          answer: "The quiz answers are on your run sheet."
        }
      ],
      activity: {
        type: "practice",
        title: "Code lab",
        plan: true
      },
      quiz: [
        {
          q: "Somebody picks 3. What happens?",
          code: "tools = [\"cipher\", \"counter\", \"timer\"]\nanswer = \"3\"\nif answer.isdigit():\n    print(tools[int(answer)])\nelse:\n    print(\"Digits only.\")",
          options: [
            "It prints timer",
            "It prints Digits only.",
            "It stops with an error"
          ],
          answer: 2,
          why: "3 is a digit, so the check lets it through. But a list starts at 0, so the last position is 2 and there's nothing at 3. You'd get timer if you counted from 1. And it would only say Digits only if the check looked at how big the number is, which it doesn't."
        },
        {
          q: "This should count the fails in a log, and it has a bug. Which test comes out False?",
          code: "def fails(log):\n    for word in log:\n        count = 0\n        if word == \"FAIL\":\n            count = count + 1\n    return count",
          options: [
            "fails([\"OK\", \"FAIL\"]) == 1",
            "fails([\"FAIL\", \"FAIL\"]) == 2",
            "fails([\"OK\", \"OK\"]) == 0"
          ],
          answer: 1,
          why: "count goes back to 0 for every word, so it only knows about the last one. Two fails come out as 1. The other two tests are right by luck: one fail at the end gives 1, and no fails give 0."
        },
        {
          q: "You type 2, and the last line stops with a TypeError. Which change fixes it?",
          code: "def left(wrong):\n    return 5 - wrong\n\nanswer = input(\"Wrong tries? \")\nprint(\"Tries left:\", left(answer))",
          options: [
            "Put int() around the input(...)",
            "Write 5 - str(wrong) inside left",
            "Write left(\"2\") in the last line"
          ],
          answer: 0,
          why: "The last line only calls left, and left is fine as long as it gets a number. It gets text, because input() always gives you text. So you fix it where the text comes in. str() makes more text, and \"2\" in quotes is text too."
        }
      ],
      task: {
        title: "Security toolkit",
        prompt: "Put your security tools behind one menu, and make it hold up when somebody types the wrong thing. Only use it on made-up passwords and your own messages.",
        steps: [
          "Fix ask_number. A word or an empty answer crashes it right now. Make it ask again until the answer is all digits, then give it back as an int.",
          "Finish count_guesses. Work out the pool first: digits add 10, small letters 26, capitals 26, and anything else 32. Each kind counts once, no matter how often it shows up. Then return pool ** length. Digits are done. If you finished the project in week 4, you can paste in your functions from there and call them.",
          "Write a third tool of your own. It's a function that gets something and returns an answer. Put it on the menu as choice 3.",
          "When somebody picks something that isn't on the menu, print what they typed and say so, like: banana is not on the menu. Then the menu comes back.",
          "Test it. HELLO with key 3 gives KHOOR. 4821 takes 10,000 guesses, tiger takes 11,881,376, tiger7 takes 2,176,782,336 and Tiger7! takes 64,847,759,419,264. If tiger gives you 656,356,768, its letters are getting counted as symbols too. Use elif, so every character lands in one place.",
          "Put a comment above every function that says what goes in and what comes out."
        ],
        stretch: [
          "Add a cracker. It prints the message with every key from 1 to 25, and you pick out the line that reads like English. caesar already does the work.",
          "Add a choice t that tests your own toolkit. Run at least five lines like caesar(\"XYZ\", 3) == \"ABC\" and print how many came out True.",
          "Make the guess counter say how long it would take at 10 ** 9 guesses a second. That speed is our guess for a stolen list. Print the seconds, and the years when it's more than one."
        ],
        starter: "# Security toolkit: several tools, one menu.\n# Use made-up passwords and messages only.\n\n# In: the question. Out: the answer as an int.\ndef ask_number(prompt):\n    # 1. This crashes if somebody types three,\n    #    or presses Enter. Keep asking until\n    #    the answer is all digits. Then return\n    #    it as an int.\n    return int(input(prompt))\n\n# In: some text and a key.\n# Out: the text, every letter moved by the key.\ndef caesar(text, key):\n    result = \"\"\n    for ch in text:\n        if ch.isupper():\n            spot = (ord(ch) - ord(\"A\") + key) % 26\n            result = result + chr(ord(\"A\") + spot)\n        elif ch.islower():\n            spot = (ord(ch) - ord(\"a\") + key) % 26\n            result = result + chr(ord(\"a\") + spot)\n        else:\n            result = result + ch\n    return result\n\n# In: a made-up password.\n# Out: how many guesses it takes to try\n#      every password like it.\ndef count_guesses(password):\n    # 2. Each kind of character counts once:\n    #    digits add 10, small letters 26,\n    #    capitals 26, anything else 32.\n    #    Digits are done. Do the other three\n    #    the same way and add up all four to\n    #    get the pool. Then return\n    #    pool ** length instead of 0.\n    digit = 0\n    for ch in password:\n        if ch.isdigit():\n            digit = 10\n    return 0\n\n# 3. Your own tool goes here: a function\n#    that returns its answer.\n\n\nchoice = \"\"\nwhile choice != \"q\":\n    print()\n    print(\"--- SECURITY TOOLKIT ---\")\n    print(\"1. Caesar cipher\")\n    print(\"2. Password guess counter\")\n    print(\"q. Quit\")\n    choice = input(\"Pick one: \").strip().lower()\n    if choice == \"1\":\n        text = input(\"Message: \")\n        key = ask_number(\"Key (0 to 25): \")\n        print(\"Result:\", caesar(text, key))\n    elif choice == \"2\":\n        password = input(\"A made-up password: \")\n        total = count_guesses(password)\n        print(f\"Guesses to try them all: {total:,}\")\n    # 3. Add your tool as choice 3, and give\n    #    it a line in the menu above.\n    # 4. Anything else except q: say what they\n    #    typed, and that it's not on the menu.\n\nprint(\"Toolkit closed.\")\n",
        checks: [
          {
            say: "Has at least 4 functions: ask_number, caesar, count_guesses and one of your own",
            src: "(\\bdef\\s+\\w+\\s*\\([\\s\\S]*?){4}"
          },
          {
            say: "Quits cleanly when the user types q",
            inputs: [
              "q"
            ],
            ends: true
          },
          {
            say: "Typing q only quits: it does not also get the not-on-the-menu message",
            inputs: [
              "q"
            ],
            ends: true,
            notOut: "(^|\\n)[\"']?q[\"']?\\s[^\\n]*\\bnot\\b"
          },
          {
            say: "The menu lists a choice 3 for your own tool",
            inputs: [
              "q"
            ],
            out: "\\b3\\b"
          },
          {
            say: "Choice 3 runs your tool, with no error and no not-on-the-menu message (the check answers 7 to every question it asks)",
            inputs: [
              "3",
              "7",
              "7",
              "7",
              "7",
              "7",
              "7"
            ],
            partial: true,
            notOut: "(^|\\n)[\"']?3[\"']?\\s[^\\n]*\\bnot\\b"
          },
          {
            say: "The cipher works from the menu: HELLO with key 3 gives KHOOR",
            inputs: [
              "1",
              "HELLO",
              "3",
              "q"
            ],
            out: "KHOOR",
            ends: true
          },
          {
            say: "A key of three, or just Enter, does not crash it. It asks again until it gets digits",
            inputs: [
              "1",
              "HELLO",
              "three",
              "",
              "3",
              "q"
            ],
            out: "KHOOR",
            ends: true
          },
          {
            say: "4821 is only digits: 10 ** 4 = 10,000 guesses",
            inputs: [
              "2",
              "4821",
              "q"
            ],
            out: "(^|[^\\d,])10,?000(?![\\d,])",
            ends: true
          },
          {
            say: "tiger is only lowercase letters: 26 ** 5 = 11,881,376 guesses",
            inputs: [
              "2",
              "tiger",
              "q"
            ],
            out: "(^|[^\\d,])11,?881,?376(?![\\d,])",
            ends: true
          },
          {
            say: "tiger7 is lowercase letters and a digit, so the pool is 36: 2,176,782,336 guesses",
            inputs: [
              "2",
              "tiger7",
              "q"
            ],
            out: "(^|[^\\d,])2,?176,?782,?336(?![\\d,])",
            ends: true
          },
          {
            say: "Tiger7 adds a capital, so the pool is 62: 56,800,235,584 guesses",
            inputs: [
              "2",
              "Tiger7",
              "q"
            ],
            out: "(^|[^\\d,])56,?800,?235,?584(?![\\d,])",
            ends: true
          },
          {
            say: "Tiger7! has all four kinds, so the pool is 94: 64,847,759,419,264 guesses",
            inputs: [
              "2",
              "Tiger7!",
              "q"
            ],
            out: "(^|[^\\d,])64,?847,?759,?419,?264(?![\\d,])",
            ends: true
          },
          {
            say: "A choice that is not on the menu gets a message that says what was typed (tried: banana, then xyzzy)",
            inputs: [
              "banana",
              "xyzzy",
              "q"
            ],
            out: "banana[\\s\\S]*xyzzy",
            ends: true
          },
          {
            say: "The menu comes back after each tool: two tools in one run, then q",
            inputs: [
              "2",
              "tiger",
              "1",
              "XYZ",
              "3",
              "q"
            ],
            out: "11,?881,?376[\\s\\S]*ABC",
            ends: true
          }
        ],
        rubric: [
          "It runs, the menu comes back after every tool, and q quits.",
          "The wrong thing doesn't break it: a key that isn't a number gets asked for again, and a choice that isn't on the menu gets a clear message.",
          "It has at least three tools that work. Each one is a function that gets something and returns its answer, with a comment above it.",
          "The student presented it and explained one function, or the note explains how one part works and one bug they fixed."
        ]
      },
      plan: {
        materials: [
          "Laptops, with one plugged into the projector for the talks",
          "A timer everyone can see",
          "Printed certificates, or a printer",
          "Chairs for the families, who get here about 30 minutes in",
          "Paper and pencils"
        ],
        steps: [
          {
            min: 4,
            what: "Log in and break the coin program. Settle who goes first."
          },
          {
            min: 10,
            what: "Steps 2 to 5: a menu with tools, an error that points at the wrong line, checking what people type, testing with code"
          },
          {
            min: 15,
            what: "Project: security toolkit. Swap seats halfway and try to break each other's. Turn it in."
          },
          {
            min: 4,
            what: "Plan the talk in the code lab and say it once to a partner. Families sit down."
          },
          {
            min: 18,
            what: "Showcase: two minutes each, one question after each"
          },
          {
            min: 4,
            what: "Quiz, certificates and thank-yous. The last case and the drill are for home."
          }
        ]
      }
    }
  ]
};
