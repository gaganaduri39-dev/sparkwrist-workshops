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
    "CSTA K-12 Computer Science Standards, grades 6 to 8 (Level 2). Each week's standards are listed on its run sheet.",
    "The official Python tutorial at docs.python.org, for how the language works",
    "CISA's Secure Our World tips: strong passwords, password managers, two-step login and recognizing phishing",
    "Google's Be Internet Awesome and Common Sense Education digital citizenship lessons for middle school"
  ],

  /* Word banks the drills pull random questions from. Add more any time. */
  drillBank: {
    words: ["CAT", "DOG", "SUN", "BUG", "KEY", "CODE", "SAFE", "LOCK", "STAR", "FISH", "BAND", "LOOP", "BYTE", "HACK"],
    names: ["Fox", "Taco", "Nova", "Pixel", "Comet", "Blaze"],
    things: ["rush", "prize", "threat", "link", "typo", "login", "gift", "alert"],
    // Made-up sites for "which link is real?" questions: [the real site, a real link, fake links]
    links: [
      ["gamehub.com", "https://gamehub.com/login", ["https://gamehub.com.login-check.net/", "https://gamehub-login.com/account", "https://login-check.net/gamehub.com"]],
      ["mybank.com", "https://mybank.com/signin", ["https://mybank.com.secure-verify.co/", "https://mybank-alerts.com/signin", "https://secure-verify.co/mybank.com"]],
      ["schoolmail.org", "https://schoolmail.org/inbox", ["https://schoolmail.org.reset-now.net/", "https://schoolmail-reset.org/inbox", "https://reset-now.net/schoolmail.org"]]
    ],
    // Sparky uses these to explain a word.
    vocab: [
      ["Variable", "A named box that holds a value, like color = \"blue\""],
      ["String", "Text inside quotes, like \"hello\""],
      ["Function", "A named block of code you can run again and again. You make one with def"],
      ["Parameter", "A value a function is given, listed inside its brackets"],
      ["Loop", "Code that repeats. A while loop repeats until its check is false; a for loop goes through items one at a time"],
      ["List", "One variable that holds many values in order, inside square brackets"],
      ["Indentation", "The 4 spaces at the start of a line that tell Python which lines belong to an if, a loop or a function"],
      ["Bug", "A mistake in a program"],
      ["Debugging", "Finding and fixing mistakes in code"],
      ["Cipher", "A way to scramble a message into a secret code"],
      ["Key", "The secret number or word that scrambles and unscrambles a message"],
      ["Encryption", "Scrambling a message so only someone with the key can read it"],
      ["Brute force", "Trying every possible password or key until one works"],
      ["Phishing", "A fake message that tries to trick you into giving up a password or personal info"],
      ["Two-step login", "A code as well as your password, so a stolen password isn't enough to get in"],
      ["Password manager", "An app that remembers a different strong password for every site"]
    ],
    messages: [
      { from: "Your teacher, on the class website", text: "Reminder: the science project is due Thursday.", fake: false, flag: "" },
      { from: "FreeCoins <win@coins-free.biz>", text: "Type your password in the next 5 minutes to get 5,000 free coins!", fake: true, flag: "It asks for your password" },
      { from: "Grandma", text: "Can't wait to see you Sunday!", fake: false, flag: "" },
      { from: "Security Alert", text: "Your account was hacked! Click here in 2 minutes or lose everything!", fake: true, flag: "It rushes you and scares you" },
      { from: "new_friend_22", text: "Don't tell your parents we're chatting. What school do you go to?", fake: true, flag: "It asks you to keep secrets and share private info" },
      { from: "Your coach", text: "Practice moved to 5:00 today.", fake: false, flag: "" },
      { from: "Prize Center <prizes@phone-winner.co>", text: "You won a FREE phone! Click the link to claim.", fake: true, flag: "A prize that's too good to be true, from a strange address" },
      { from: "GameHub Support <help@gamehub-acc0unt.net>", text: "Your account will be deleted. Log in here to save it.", fake: true, flag: "The sender's address is spelled wrong" },
      { from: "Login code", text: "Hey, I sent my code to your phone by mistake. Can you send it back to me?", fake: true, flag: "It asks for a login code" }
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
        "2-AP-11 Create clearly named variables that represent different data types and perform operations on their values",
        "2-AP-19 Document programs in order to make them easier to follow, test, and debug"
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
              "Next week we break into a vault. We're the ones who build it, so it's allowed."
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
        starter: "# Codename generator: (finish this comment: what does the program do?)\n\nprint(\"--- CODENAME GENERATOR ---\")\nword1 = input(\"A made-up word: \")\n\n# 1. Ask for a second made-up word, then a number from 1 to 999.\n\n# 2. Build the codename: both words in title case, with a space between.\n\n# 3. Agent number: square the number, then keep the last three digits.\n#    Test: 32 should give 24.\n\n# 4. Print the agent file with f-strings, one fact per line:\n#    codename, agent number, codename in capitals, number of characters.\n",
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
        "2-AP-12 Design and iteratively develop programs that combine control structures, including nested loops and compound conditionals",
        "2-NI-05 Explain how physical and digital security measures protect electronic information"
      ],
      learn: "How comparisons, if / elif / else and the words and, or and not let a program decide, how a while loop repeats until something changes, and why halving a search beats guessing one by one.",
      do: "Brute-force a 4-digit PIN in under a second, then build a vault game that fights back with a lockout after 7 tries.",
      takeHome: "A vault game to play at home, and the math behind why a short PIN is only safe behind a lockout.",
      lesson: [
        {
          h: "Comparisons and if / else",
          p: "A comparison is a question with a True or False answer: == (equal), != (not equal), <, >, <= and >=. if runs its indented block only when the answer is True, and else runs when it is False. The if and else lines end with a colon, and the lines they control are indented 4 spaces (the Tab key does that). One = stores a value, two == compare. Text and numbers never match: \"7\" == 7 is False, so use int() on anything from input() before you compare it with a number. A PIN is usually kept as text, because as a number 0420 would become 420."
        },
        {
          h: "elif: the first true branch wins",
          p: "For more than two cases, put elif (short for else if) between if and else. Python tests the conditions from the top, runs the first block whose condition is True, and skips all the rest, even if a later condition is also True. So order matters: test the strictest condition first (>= 12 before >= 8). Then test at the boundary values, like 7, 8, 11 and 12. That is where the bugs are."
        },
        {
          h: "and, or, not, and an if inside an if",
          p: "and is True only when both sides are True. or is True when at least one side is True. not flips True to False and back. An if can sit inside another if, indented 8 spaces: Python only reaches the inner one when the outer one is True. Read a condition aloud as a sentence. If the sentence is wrong, the code is wrong."
        },
        {
          h: "while loops and brute force",
          p: "while repeats its indented block for as long as its condition is True, and it checks the condition before every pass. A counter is a variable that goes up by 1 each pass: tries = tries + 1, or the shorthand tries += 1. Something inside the loop must change so the condition can become False. If nothing does, the loop never ends: press Stop and look for the missing line. Trying every possibility in order is called a brute-force attack. A 4-digit PIN has 10 ** 4 = 10,000 possibilities and a loop gets through them in under a second. The rule for everything in these workshops: only test attacks on your own programs and made-up data. Trying this on someone else's account is illegal and not what we do here."
        },
        {
          h: "Lockouts, break and random",
          p: "Brute force needs unlimited tries, so a lockout counts them. With 3 tries against 10,000 PINs, a blind guesser gets in 3 times in 10,000. There are two ways to stop a loop early: a second condition (while guess != secret and tries < 3), or break, which leaves the loop immediately. After the loop, check what actually happened (was the last guess right?), not just the counter. import random, then random.randint(1, 100), gives a random whole number from 1 to 100 with both ends included."
        },
        {
          h: "Halving the search",
          p: "If every wrong guess gets a higher or lower hint, guess the middle of what is left. Each guess throws away half of the possibilities: 100, 50, 25, 12, 6, 3, 1. So 7 guesses always crack 1 to 100, because 2 ** 7 = 128 is more than 100. 10 guesses cover 1 to 1,000 and 20 cover 1 to 1,000,000. For anyone building a lock, the point is that every hint shrinks the search. A good lock says only that the guess was wrong."
        }
      ],
      walkthrough: [
        {
          title: "Warm-up: how few guesses?",
          kids: "A vault code is a whole number from 1 to 100. After each wrong guess the vault says higher or lower. What is the smallest number of guesses that is guaranteed to work?",
          do: [
            "With a partner, agree on a number of guesses and the strategy behind it. Two minutes.",
            "Test your strategy on the code your leader picked. Every guess gets counted on the board."
          ],
          say: "A vault code is a whole number from 1 to 100. After every wrong guess the vault tells you higher or lower. With a partner, work out the smallest number of guesses that is guaranteed to work whatever the code is, and the strategy that gets you there. Then we test the boldest claims against a code I picked. Remember your number, because a short program settles this later.",
          tip: "Pick 100 as your code: a pair that halves and rounds down needs all 7 guesses to reach it. If a pair gets there in fewer, ask whether the same plan would also have worked if the code were 1. Guaranteed means it works for every code. Write every pair's claim on the board and do not confirm 7 yet; step 8 does that. If a pair says start at 50, ask what the second guess is and why."
        },
        {
          title: "Comparisons and if / else",
          lesson: 0,
          code: "pin = \"4821\"\nentered = input(\"Enter a 4-digit PIN: \")\n\nprint(entered == pin)\nprint(len(entered) == 4)\nprint(pin == 4821)\n\nif entered == pin:\n    print(\"Vault open\")\nelse:\n    print(\"Wrong PIN\")",
          do: [
            "You type 1234. Predict the three True / False lines, then run it and check.",
            "Run it again and type 4821.",
            "Change == to = on the if line and run. Read the error, then fix it."
          ],
          say: "A comparison is a question Python answers with True or False. An if runs its indented block only when the answer is True, and else takes every other case. Two traps catch everybody. One equals sign stores a value and two compare. And the text \"7\" is not the number 7, so anything from input() needs int() before you compare it with a number.",
          tip: "For 1234 the lines are False, True, False. The third is False whatever is typed: pin is the text \"4821\" and 4821 is a number. The single = gives a SyntaxError on line 8; have someone read it aloud. If asked why the PIN is in quotes: as a number, 0420 would turn into 420. Three minutes here, no more."
        },
        {
          title: "elif: find the bug",
          kids: "This password rater has a bug, and it never crashes. What does it print for a length of 16?",
          code: "length = int(input(\"Password length: \"))\n\nif length >= 8:\n    print(\"OK\")\nelif length >= 12:\n    print(\"Strong\")\nelse:\n    print(\"Too short\")",
          do: [
            "Predict what it prints for 16. Then run it.",
            "Work out why Python never gets to the Strong line.",
            "Fix it so 16 prints Strong, 9 prints OK and 5 prints Too short."
          ],
          say: "For more than two cases, put elif, short for else if, between if and else. This program is meant to rate a password by its length: 12 or more is Strong, 8 or more is OK, anything shorter is Too short. Predict what it prints for 16, then run it. The answer is wrong and there is no error, which is the hardest kind of bug to notice. Find out why, then fix it.",
          tip: "16 prints OK. Do not explain why yet. Ask which condition Python tests first, and whether it is True for 16. The fix is to test >= 12 first. Some will write length >= 8 and length < 12 instead. That works too, and the word and gets its own step shortly. Hold the next step until most of the room has a fix, because its card gives the answer away."
        },
        {
          title: "The first true branch wins",
          lesson: 1,
          code: "length = int(input(\"Password length: \"))\n\nif length >= 12:\n    print(\"Strong\")\nelif length >= 8:\n    print(\"OK\")\nelse:\n    print(\"Too short\")",
          do: [
            "Write down what 7, 8, 11 and 12 should print. Then test all four.",
            "Add a fourth rating: 16 or more prints Very strong. Decide where the new branch has to go.",
            "Test 15 and 16."
          ],
          say: "16 printed OK because Python tests the conditions from the top, runs the first block that is True and skips the rest. 16 >= 8 is True, so the Strong test never ran. This is the fixed version, with the strictest test first. Bugs like this sit at the boundaries, the values where one branch hands over to the next, so those are the values to test. Then add a fourth rating without breaking the other three.",
          tip: "7 is Too short, 8 and 11 are OK, 12 is Strong. The new branch has to go first: the top line becomes if length >= 16: and the old if turns into an elif. Put it any lower and 16 still prints Strong. A > typed for >= only shows up at the boundary values, which is why they get tested. Short on time? Do the boundary tests and leave the fourth rating."
        },
        {
          title: "and, or, not",
          lesson: 2,
          code: "pin = \"4821\"\nwrong_tries = 3\nentered = input(\"PIN: \")\n\nprint(entered == pin and wrong_tries < 3)\nprint(entered == pin or wrong_tries < 3)\nprint(not wrong_tries < 3)\n\nif wrong_tries < 3:\n    if entered == pin:\n        print(\"Open\")\n    else:\n        print(\"Wrong PIN\")\nelse:\n    print(\"Locked. Too many wrong tries.\")",
          do: [
            "Type 4821. Predict the three True / False lines and the last line, then run.",
            "Set wrong_tries to 0. Predict again, then test with 4821 and with 1111.",
            "Done early? Get the same behavior with no if inside an if. Use if, elif and else."
          ],
          say: "and is True only when both sides are True. or needs at least one. not flips the answer. You can also put an if inside an if: here the outer one asks whether the keypad is locked, and only if it is not does the inner one look at the PIN. Type the right PIN, 4821, and predict all four lines before you run it.",
          tip: "With 4821 and wrong_tries = 3 the output is False, True, True, Locked. The thing to notice: the lock is tested before the PIN, so the right PIN still loses. If someone gets a prediction wrong, have them read the condition aloud as a sentence. Leave the flat version for the fast ones; it is most of lab challenge 1."
        },
        {
          title: "while: brute force a PIN",
          lesson: 3,
          code: "import random\n\nsecret = random.randint(0, 9999)\nguess = 0\ntries = 1\nwhile guess != secret:\n    guess = guess + 1\n    tries = tries + 1\n\nprint(\"Cracked. The PIN was\", guess)\nprint(\"Tries it took:\", tries)\nprint(\"Possible PINs:\", 10 ** 4)",
          do: [
            "Run it three times. It picks a new random PIN each run. How long does each run take?",
            "Delete the line guess = guess + 1 and run. Nothing comes back. Press Stop, work out why, then put the line back.",
            "Make it a 5-digit PIN: change 9999 to 99999 and 10 ** 4 to 10 ** 5. Run it. How much longer does it take?"
          ],
          say: "A while loop repeats its block as long as its condition is True, and it checks again before every pass. This one is a brute-force attack: start at 0 and try every PIN in order until one matches. Notice that it attacks a PIN the program made up itself: random.randint(0, 9999) picks a whole number from 0 to 9999, with both ends included. The last two sentences on the card are the rule for every workshop, so read them now. Then run it a few times and see how long 10,000 possibilities last.",
          tip: "Everyone should cause one infinite loop on purpose and stop it, so it is not a mystery later. Ask which line makes the condition False in the end; with no line changing guess, it cannot happen. tries starts at 1 because the PIN 0 counts as the first guess, and a result like 42 means the PIN 0042. One more digit is 10 times the work and it still falls in seconds. Do not go past 6 digits: the page stops any program after 15 seconds, and a slow laptop can hit that."
        },
        {
          title: "What a lockout changes",
          lesson: 4,
          code: "pin = \"4821\"\nmax_tries = 3\ntries = 0\n\nwhile tries < max_tries:\n    entered = input(\"PIN: \")\n    tries = tries + 1\n    if entered == pin:\n        print(\"Vault open on try\", tries)\n        break\n    print(\"Wrong. Tries left:\", max_tries - tries)\n\nif entered != pin:\n    print(\"Locked.\")\nprint(f\"A blind guesser gets in {max_tries} times in {10 ** 4:,}\")",
          do: [
            "Get locked out on purpose. Then run it again and get in on try 2.",
            "Predict what prints if the right PIN comes on try 3. Then test it.",
            "Change max_tries to 10 and read the last line. Is that still a safe vault?"
          ],
          say: "Brute force only works with unlimited tries, so the defense is to count them. This keypad stops asking after three. One new word: break leaves the loop immediately, which is how we get out early when the PIN is right. Now the attacker's side: 3 blind guesses against 10 ** 4 PINs get in 3 times in 10,000. That is why phones and bank cards lock, and why a 4-digit PIN is fine behind a lockout and useless without one.",
          tip: "Ask why the last if tests entered != pin and not tries == max_tries. Answer: the right PIN on the final try would be reported as Locked. That exact bug is waiting in lab challenge 2, so do not spell it out twice. The other way to write this loop, with no break, is while entered != pin and tries < max_tries."
        },
        {
          title: "Halving the search",
          lesson: 5,
          code: "secret = 73\nlow = 1\nhigh = 100\ntries = 0\nguess = 0\n\nwhile guess != secret:\n    guess = (low + high) // 2\n    tries = tries + 1\n    print(\"Try\", tries, \"guess\", guess)\n    if guess < secret:\n        low = guess + 1\n    elif guess > secret:\n        high = guess - 1\n\nprint(\"Cracked. Tries used:\", tries)\nprint(\"2 ** 7 =\", 2 ** 7)",
          do: [
            "Run it. Then set secret to the number you think is hardest to find.",
            "Find a secret that takes all 7 tries. Can anyone make it take 8?",
            "Change high to 500 and pick a secret in that range. Predict the worst case first, using powers of 2."
          ],
          say: "Back to the warm-up. This program plays the guesser: it always guesses the middle of what is left, then throws away the half the code cannot be in. 100 possibilities drop to 50, 25, 12, 6, 3, 1, so 7 guesses always work, and 2 ** 7 is 128, which covers it. Here is the part that matters for security. The vault lost because it said higher or lower, and a lock that only says wrong leaves the attacker trying everything.",
          tip: "100 and 2 both take 7 tries and nothing from 1 to 100 takes 8. With high = 500 the worst case is 9, since 2 ** 9 = 512 is the first power of 2 above 500, and a secret of 500 takes all 9. Compare with the claims on the board from the warm-up. If a secret is set above high the loop never finds it, and the page stops the program for printing too much; let it happen once, then ask why."
        },
        {
          title: "Code lab",
          kids: "Three challenges: a door policy, a keypad with three bugs, and how long a code has to be.",
          do: [
            "Open the Code lab.",
            "Test the awkward cases yourself before you press Check my code: exactly 3 failed attempts, the right PIN on the last try.",
            "Stuck for two minutes? Read the hint, then ask."
          ],
          go: "activity",
          say: "Code lab, three challenges. The checks run your program with several inputs, including the awkward ones, so test those yourself first. Challenge 2 is already written and has three bugs. None of them is a syntax error, so Python will not point at them. You have to test it the way someone trying to break it would.",
          tip: "Challenge 1: the Locked test has to come first. Challenge 2: or should be and, the counter must go up before the tries-left line, and the last if should test entered == pin. Challenge 3: the loop runs while choices ** length <= budget, and the equals part matters. Anyone still on challenge 3 when project time starts should move on and finish it at home."
        },
        {
          title: "Project: crack the vault",
          kids: "Build the vault: a random code, Too low / Too high hints, and a lockout after 7 tries. Then try to beat it.",
          do: [
            "Open the Project. Read the three numbered comments before you type anything.",
            "Build one part, run it, then build the next. Vault size 1 is the quick test: the code has to be 1.",
            "Play it at size 100 using halving. Then press Check my code and Turn in."
          ],
          go: "takehome",
          say: "The project is the vault from the warm-up, and you write both the lock and the game. It asks how big the vault is, picks a random code, answers each miss with Too low or Too high, and locks after 7 tries. The numbered comments are the plan: build one part, run it, then the next. Test with vault size 1 first, because then you know the code. When it works, play size 100 with halving and decide whether 7 tries protects anything.",
          tip: "The usual bugs: hint lines not indented inside the loop; else: print(\"Too high\"), which also fires on a correct guess; and deciding win or loss with tries == max_tries, which turns a win on try 7 into a loss. Ask what is true after the loop only if they won. The checks look for the words cracked and locked, so those belong in the two ending lines and nowhere else."
        },
        {
          title: "Drill",
          kids: "Quick practice. Get 8 right. Some questions review last week.",
          do: [
            "Open the Drill.",
            "Trace each piece of code line by line before you pick an answer."
          ],
          go: "drill",
          say: "The drill keeps going until you have 8 right, and a question you miss comes back. Trace the code one line at a time, the way Python does, and do not guess from the shape of it. About a third of the questions are from Week 1.",
          tip: "If time is short, send everyone to the quiz first. The drill works just as well at home."
        },
        {
          title: "Quiz and wrap-up",
          kids: "Three questions, two right to pass. Each one needs you to trace code or work out a number.",
          do: [
            "Open the Quiz. Work on paper if it helps.",
            "Check that your project says Turned in, or finish it at home."
          ],
          go: "quiz",
          say: "Three questions, and each one needs you to trace code or do a calculation, so take your time. Then check that your project says Turned in. If it is not finished, the site works from home. Next week the secret is a message and not a number: we write a cipher, then break it with the brute force you learned today."
        }
      ],
      activity: {
        type: "pylab",
        title: "Code lab: decisions and loops",
        intro: "Three challenges. The checks run your code with several inputs, including edge cases, so test it yourself before you check it.",
        challenges: [
          {
            title: "Door policy",
            prompt: "A keypad knows two things: how many failed attempts there have been, and what was just typed. Print exactly one line. Locked if there are already 3 or more failed attempts, even when the PIN is right. Open if the PIN is right. Otherwise Wrong PIN and how many tries are left before the lock, once this miss is counted.",
            starter: "pin = \"4821\"\nfailed = int(input(\"Failed attempts so far: \"))\nentered = input(\"PIN: \")\n\n# Print exactly one of these lines:\n#   Locked                     3 or more failed attempts already, whatever was typed\n#   Open                       the PIN is right\n#   Wrong PIN. Tries left: N   N = tries left before the lock, after this miss\n",
            hint: "Python runs the first branch that is True, so decide which question has to be asked first. For the tries left: the lock comes at 3 failed attempts, and this miss is one more.",
            checks: [
              {
                say: "Right PIN, no failed attempts: Open",
                inputs: [
                  "0",
                  "4821"
                ],
                out: "open",
                notOut: "locked|wrong"
              },
              {
                say: "Right PIN, but 3 failed attempts already: Locked",
                inputs: [
                  "3",
                  "4821"
                ],
                out: "locked",
                notOut: "open"
              },
              {
                say: "Right PIN with 2 failed attempts: still Open",
                inputs: [
                  "2",
                  "4821"
                ],
                out: "open",
                notOut: "locked|wrong"
              },
              {
                say: "Wrong PIN on the first attempt: Tries left: 2",
                inputs: [
                  "0",
                  "1111"
                ],
                out: "^(?=[\\s\\S]*wrong)(?=[\\s\\S]*\\b2\\b)",
                notOut: "open|locked"
              },
              {
                say: "Wrong PIN with 2 failed attempts: Tries left: 0",
                inputs: [
                  "2",
                  "9999"
                ],
                out: "^(?=[\\s\\S]*wrong)(?=[\\s\\S]*\\b0\\b)",
                notOut: "open|locked"
              },
              {
                say: "Wrong PIN with 5 failed attempts: Locked",
                inputs: [
                  "5",
                  "1111"
                ],
                out: "locked",
                notOut: "open"
              }
            ]
          },
          {
            title: "Fix the keypad",
            prompt: "This keypad should give 3 tries, stop asking as soon as the PIN is right, say how many tries are left after each miss, and finish with Open on try N or Locked. It has 3 bugs. None of them is a syntax error, so Python will not point at them. Test it, find them and fix them.",
            starter: "pin = \"4821\"\nmax_tries = 3\ntries = 0\nentered = \"\"\n\nwhile entered != pin or tries < max_tries:\n    entered = input(\"PIN: \")\n    if entered != pin:\n        print(\"Wrong. Tries left:\", max_tries - tries)\n    tries = tries + 1\n\nif tries < max_tries:\n    print(\"Open on try\", tries)\nelse:\n    print(\"Locked\")\n",
            hint: "One bug is a single word on the while line: read the condition aloud as a sentence. One is two lines in the wrong order. The last one only shows up when the right PIN comes on the final try.",
            checks: [
              {
                say: "Right PIN first time: stops asking and prints Open on try 1",
                inputs: [
                  "4821"
                ],
                out: "open[^\\n]*\\b1\\b",
                notOut: "locked|wrong"
              },
              {
                say: "One miss says Tries left: 2, then it opens on try 2",
                inputs: [
                  "1111",
                  "4821"
                ],
                out: "wrong[^\\n]*\\b2\\b[\\s\\S]*open[^\\n]*\\b2\\b"
              },
              {
                say: "Three misses: Tries left: 0, then Locked, and it stops asking",
                inputs: [
                  "1111",
                  "2222",
                  "3333"
                ],
                out: "wrong[^\\n]*\\b0\\b[\\s\\S]*locked",
                notOut: "open"
              },
              {
                say: "Right PIN on the third try still opens",
                inputs: [
                  "1111",
                  "2222",
                  "4821"
                ],
                out: "open[^\\n]*\\b3\\b",
                notOut: "locked"
              }
            ]
          },
          {
            title: "How long is long enough?",
            prompt: "A code is built from characters, and each character has a fixed number of choices: 10 for digits, 26 for lowercase letters. An attacker can afford a certain number of guesses. Find the shortest length that gives MORE possible codes than the attacker has guesses, then print that length and the number of possible codes. Edge case: with fewer than 2 choices per character no length is ever enough, so print Impossible and do not loop.",
            starter: "choices = int(input(\"Choices per character: \"))\nbudget = int(input(\"Guesses the attacker can afford: \"))\nlength = 1\n\n# If choices is less than 2, print Impossible.\n# Otherwise:\n#   keep adding 1 to length while the number of possible codes\n#   (choices ** length) is NOT more than budget,\n#   then print the length and the number of possible codes.\n",
            hint: "Say the loop condition as a question: is the number of codes still not more than the budget? Test the case where the two are exactly equal. The loop sits inside else, so its block is indented twice.",
            checks: [
              {
                say: "Uses a while loop",
                src: "\\bwhile\\b"
              },
              {
                say: "Digits against 5,000 guesses: length 4 (10,000 codes)",
                inputs: [
                  "10",
                  "5000"
                ],
                out: "^(?=[\\s\\S]*\\b4\\b)(?=[\\s\\S]*\\b10,?000\\b)"
              },
              {
                say: "Edge case: digits against exactly 10,000 guesses needs length 5 (100,000 codes)",
                inputs: [
                  "10",
                  "10000"
                ],
                out: "^(?=[\\s\\S]*\\b5\\b)(?=[\\s\\S]*\\b100,?000\\b)"
              },
              {
                say: "Lowercase letters against 1,000,000 guesses: length 5 (11,881,376 codes)",
                inputs: [
                  "26",
                  "1000000"
                ],
                out: "^(?=[\\s\\S]*\\b5\\b)(?=[\\s\\S]*\\b11,?881,?376\\b)"
              },
              {
                say: "A budget of 5 against digits: length 1 (10 codes), the loop never runs",
                inputs: [
                  "10",
                  "5"
                ],
                out: "^(?=[\\s\\S]*\\b1\\b)(?=[\\s\\S]*\\b10\\b)",
                notOut: "impossible"
              },
              {
                say: "2 choices against 100 guesses: length 7 (128 codes)",
                inputs: [
                  "2",
                  "100"
                ],
                out: "^(?=[\\s\\S]*\\b7\\b)(?=[\\s\\S]*\\b128\\b)",
                notOut: "impossible"
              },
              {
                say: "1 choice per character: prints Impossible and stops",
                inputs: [
                  "1",
                  "50"
                ],
                out: "impossible"
              }
            ]
          }
        ]
      },
      quiz: [
        {
          q: "A loop starts with n = 100 and count = 0. While n > 1, it does n = n // 2 and then count = count + 1. What is count when the loop ends?",
          options: [
            "7",
            "6",
            "50"
          ],
          answer: 1,
          why: "n goes 100, 50, 25, 12, 6, 3, 1. That is 6 halvings, and the loop stops when n reaches 1. 50 is n after one pass, not the count."
        },
        {
          q: "A keypad loop starts with the line while entered != pin or tries < 3: and the player types the right PIN on try 1, so tries is now 1. What happens next?",
          options: [
            "The loop ends, because the PIN is right",
            "Python stops with an error",
            "It asks again, because tries < 3 is still True and or needs only one True side"
          ],
          answer: 2,
          why: "or is True when at least one side is True. entered != pin is now False, but tries < 3 is True, so the loop carries on. The line needs and: keep going only while the PIN is wrong and there are tries left."
        },
        {
          q: "A lock has a 3-digit PIN and locks for good after 5 wrong tries. An attacker guesses blindly, a different PIN each time. What are the chances of getting in?",
          options: [
            "1 in 200",
            "1 in 1,000",
            "Certain, because a loop can try all 1,000 PINs in under a second"
          ],
          answer: 0,
          why: "There are 10 ** 3 = 1,000 PINs and the lockout allows 5 guesses, so the odds are 5 in 1,000, which is 1 in 200. 1 in 1,000 would be the odds with a single guess. Trying all of them only works when nothing limits the tries."
        }
      ],
      task: {
        type: "project",
        title: "Crack the vault",
        prompt: "Build a vault game. The vault picks a secret code, answers each wrong guess with Too low or Too high, and locks after 7 tries. Then find out whether that lockout really protects it.",
        steps: [
          "Ask for the vault size, then pick the secret code with random.randint(1, top).",
          "Loop while the guess is wrong and there are tries left. Each pass: ask for a guess, turn it into a number with int(), and add 1 to tries.",
          "After a miss, print Too low or Too high, and how many tries are left.",
          "After the loop, work out how it ended. A win prints the word cracked and the number of tries. A loss prints the word locked and reveals the code. Use those two words only in those two lines, because the checks look for them.",
          "Test three cases: vault size 1 (the code must be 1), a win on exactly the 7th try, and a lockout.",
          "Play vault size 100 using halving. In your turn-in note, say whether 7 tries protects a vault of 100, and why."
        ],
        stretch: [
          "After the game ends, print the fewest tries that always wins for this vault size: count how many times you can halve top with // before it reaches 0. For 100 it should print 7.",
          "What is the largest vault size that 7 tries always beats? Work it out with powers of 2, test it with your game, and put the number and your reasoning in a comment.",
          "Warmer or colder: from the second guess on, also say whether this guess is closer to the code than the one before. abs(guess - secret) tells you how far off a guess is."
        ],
        starter: "# Crack the vault\nimport random\n\nmax_tries = 7\ntop = int(input(\"Vault size (the largest code it can pick): \"))\n\n# 1. Pick the secret code: a random whole number from 1 to top.\n\ntries = 0\nguess = 0\nprint(f\"Vault armed. The code is a whole number from 1 to {top}. You get {max_tries} tries.\")\n\n# 2. Loop while the guess is wrong AND there are tries left.\n#    Each pass: ask for a guess (as a number) and count the try.\n#    After a miss, print Too low or Too high, and how many tries are left.\n\n# 3. The loop is over. Work out how it ended.\n#    Win:  print a line with the word cracked and the number of tries.\n#    Loss: print a line with the word locked and reveal the code.\n",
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
          "It runs with no errors: it asks for the vault size, picks a random code and takes guesses.",
          "After every miss it prints the correct hint (Too low or Too high) and the number of tries left.",
          "It stops on a win or after 7 tries and prints the right ending for each, including a win on the 7th try.",
          "The turn-in note explains why halving beats a vault of 100 in 7 tries, or the program includes a working stretch goal."
        ]
      },
      plan: {
        materials: [
          "Laptops",
          "Projector showing Teach mode",
          "Whiteboard for the warm-up claims and guess counts"
        ],
        steps: [
          {
            min: 4,
            what: "Warm-up: fewest guesses that always crack a code from 1 to 100. Pairs commit to a number."
          },
          {
            min: 18,
            what: "Teach steps 2 to 8, predict then run: comparisons and if / else, the elif order bug and why the first true branch wins, and / or / not, brute-forcing a PIN, lockout and break, halving the search"
          },
          {
            min: 13,
            what: "Code lab: door policy, fix the keypad, how long is long enough"
          },
          {
            min: 15,
            what: "Project: crack the vault with hints and a 7-try lockout. Turn in (or finish at home)."
          },
          {
            min: 5,
            what: "Quiz and wrap-up. The drill is for anyone who finishes early, and for home."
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
        "2-NI-06 Apply multiple methods of encryption to model the secure transmission of information",
        "2-AP-12 Design and iteratively develop programs that combine control structures, including nested loops and compound conditionals"
      ],
      learn: "How to loop through text, turn letters into numbers with ord() and chr(), wrap around with % 26, and why a cipher with only 25 keys falls to brute force.",
      do: "Crack a coded message without being given the key, then write a cipher machine that encrypts and decrypts real text.",
      takeHome: "A working Caesar cipher machine, and the reason real encryption uses 2 ** 128 keys and not 25.",
      lesson: [
        {
          h: "Plaintext, ciphertext, key",
          p: "A cipher scrambles a message so that only someone with the key can read it. The readable message is the plaintext and the scrambled one is the ciphertext. A Caesar cipher shifts every letter the same number of places along the alphabet, and that number is the key. With key 3, A becomes D and HELLO becomes KHOOR. Julius Caesar is said to have used a shift of 3 for private letters about 2,000 years ago."
        },
        {
          h: "Looping through text",
          p: "A string is a row of characters. for ch in message: runs the indented lines once for each character, and ch holds the current one. message[0] is the first character, because positions start at 0, so the last one is message[len(message) - 1]. To build a new string, start with result = \"\" before the loop and add to it inside: result = result + ch."
        },
        {
          h: "ord() and chr()",
          p: "A computer stores every character as a number. ord(\"A\") is 65, ord(\"B\") is 66, and so on up to ord(\"Z\"), which is 90. Lowercase letters start at ord(\"a\"), which is 97. chr() goes the other way: chr(66) is \"B\". So ord(ch) - ord(\"A\") turns a capital letter into its spot in the alphabet: 0 for A, up to 25 for Z."
        },
        {
          h: "Shift, then wrap with % 26",
          p: "To shift a capital letter, find its spot, add the key, wrap, and turn it back into a letter: new_spot = (spot + key) % 26, then chr(new_spot + ord(\"A\")). % 26 gives the remainder after dividing by 26, so the answer always lands between 0 and 25. Y is spot 24, and (24 + 3) % 26 is 1, which is B. Negative keys work too: (2 - 5) % 26 is 23, so C with key -5 becomes X. So decrypting is just encrypting with the negative key."
        },
        {
          h: "Only shift the letters",
          p: ".isalpha() is True for a letter, .isupper() for a capital and .islower() for a lowercase letter. Spaces, digits and punctuation are not letters, so the cipher copies them across unchanged. Capitals are measured from ord(\"A\") and lowercase letters from ord(\"a\"). Measure from the wrong place and two different characters can turn into the same letter. After that nobody can decrypt the message, even with the key."
        },
        {
          h: "Why Caesar is weak",
          p: "A key of 26 moves every letter all the way around to itself, so only 25 keys change anything. A brute-force attack tries all of them: for key in range(1, 26): counts from 1 to 25 (range stops just before its second number), and a second loop inside it decrypts the whole message with that key. One of the 25 lines will be readable. There is a second leak as well: every E turns into the same letter, so a common word or a double letter shows straight through."
        },
        {
          h: "What real encryption changes",
          p: "Modern ciphers are public. Anyone can read exactly how AES works, and it is one of the standard ciphers behind https. All of the security sits in the key. A 128-bit key means 2 ** 128 possible keys, and every extra bit doubles that count. A good cipher also leaves no patterns in the ciphertext to guess from. Trying every key is not a realistic attack, so attackers go for something easier: a weak password, or a person who can be tricked. Those are the next two weeks."
        }
      ],
      walkthrough: [
        {
          title: "Warm-up: crack it with no key",
          kids: "WKH NHB LV WKUHH. Every letter was shifted by the same amount. What does it say?",
          do: [
            "Work in pairs, on paper. No laptops yet.",
            "Find the message. You have four minutes.",
            "Got it? Keep it quiet and work out the shift number."
          ],
          say: "There is a scrambled message on the board. Every letter was shifted the same number of places along the alphabet, and I am not telling you how many. Work in pairs, on paper, and find out what it says. You have four minutes. If you get it early, keep it to yourselves and work out the shift.",
          tip: "Write WKH NHB LV WKUHH on the board before anyone arrives. After two minutes, give one hint: the first word is the most common three-letter word in English. Answer: THE KEY IS THREE, shift of 3. Ask the first pairs how they got in, and save what they say for the next step."
        },
        {
          title: "How you got in",
          lesson: 0,
          do: [
            "Tell the room how your pair cracked it: guessing a word, or trying shifts?"
          ],
          say: "It says THE KEY IS THREE. Nobody gave you the key and you still got in. Some of you guessed the first word was THE, and some of you tried shifts until one worked. Both are real attacks, and today you write the programs that do them. Three terms first: plaintext is the readable message, ciphertext is the scrambled one, and the key is the shift number.",
          tip: "Keep this under two minutes. Name the two attacks out loud, because they come back: guessing from a pattern is challenge 3 in the code lab, and trying every shift is the brute-force step."
        },
        {
          title: "Loop through text",
          lesson: 1,
          code: "word = \"CIPHER\"\nprint(word[0], word[5], len(word))\n\nbuilt = \"\"\nfor ch in word:\n    built = ch + built\n    print(built)\n",
          do: [
            "Before you run it, write down the first line and the last line it will print.",
            "Press Run. Were you right?",
            "Change ch + built to built + ch. Predict, then run.",
            "Change word[5] to word[6] and run it. Read the error, then put it back."
          ],
          say: "A cipher has to handle a message one character at a time, and a for loop does exactly that. ch is the current character, and the indented lines run once for each one. Square brackets pick out one character by its position, and positions start at 0. Before you press Run, write down the last line this prints. On paper, so you cannot change your story.",
          tip: "The usual wrong prediction for the last line is CIPHER. It prints REHPIC, because each new letter goes on the front. Ask why before you explain it. word[6] is an IndexError: six letters means positions 0 to 5. Point out there is no counter to manage, unlike last week's while loop."
        },
        {
          title: "Characters are numbers",
          lesson: 2,
          code: "print(ord(\"A\"), ord(\"B\"), ord(\"Z\"))\nprint(ord(\"a\"), ord(\" \"), ord(\"7\"))\nprint(chr(72) + chr(73))\n\nletter = \"Y\"\nspot = ord(letter) - ord(\"A\")\nprint(letter, \"is at spot\", spot)\n",
          do: [
            "Predict what line 3 prints. Then press Run.",
            "Change letter to \"Z\", then to \"A\". What are the biggest and smallest spots?",
            "Print a three-letter word using only chr() and numbers."
          ],
          say: "You cannot add 3 to a letter. Try it and Python gives you a TypeError. But every character is stored as a number, and ord tells you which one. chr goes the other way, from a number back to a character. Predict what line 3 prints, then run it and work out what spot is for.",
          tip: "Line 3 prints HI. The idea to land: subtracting ord(\"A\") turns 65 to 90 into 0 to 25, which is what the cipher math needs. Someone will notice that ord(\"7\") is 55 and not 7. Good. The character and the number are different things, same as Week 1."
        },
        {
          title: "Shift one letter: find the bug",
          kids: "Y shifted by 3 should come out as B. This code runs with no error and gets it wrong. Why?",
          code: "letter = \"Y\"\nkey = 3\n\nspot = ord(letter) - ord(\"A\")\nnew_spot = spot + key\nprint(\"spot\", spot, \"moves to spot\", new_spot)\nprint(letter, \"becomes\", chr(new_spot + ord(\"A\")))\n",
          do: [
            "Press Run. What did Y turn into, and why is that not a letter?",
            "Change line 5 so the new spot always lands between 0 and 25. One operator from Week 1 does it.",
            "Test your fix: Y with key 3 has to give B, and A with key 3 still has to give D."
          ],
          say: "This shifts one letter by the key. It runs with no error, and it is wrong. Run it and look at what Y turns into. The fix is a change to one line, and you already know the operator from Week 1.",
          tip: "The fix is new_spot = (spot + key) % 26. If they are stuck, ask what the biggest legal spot is, and what 27 ought to become. Hold the next step until most of the room has B, because its text gives the fix away."
        },
        {
          title: "Shift, then wrap",
          lesson: 3,
          code: "letter = \"B\"\nkey = -3\n\nspot = ord(letter) - ord(\"A\")\nnew_spot = (spot + key) % 26\nprint(\"spot\", spot, \"moves to spot\", new_spot)\nprint(letter, \"becomes\", chr(new_spot + ord(\"A\")))\n",
          do: [
            "Predict what B becomes with key -3. Then press Run.",
            "Set letter to \"Y\" and try key 3, then key 29. Why do both give the same answer?",
            "Encrypt any letter with key 10. Then get it back two ways: with a negative key, and with a positive one."
          ],
          say: "The fix is % 26. It keeps the remainder after dividing by 26, so the new spot always lands between 0 and 25. This is the fixed version, with a negative key. Predict what B becomes, then run it. A negative key shifts backwards, so decrypting is encrypting with the negative key, and it costs no extra code.",
          tip: "B with key -3 gives Y: (1 - 3) % 26 is 24. In Python, % 26 never gives a negative answer, which is why this works. Key 29 is 26 + 3, one full lap and then 3. A letter encrypted with key 10 comes back with key -10 or with key 16. Short on time? Do the first task only."
        },
        {
          title: "Feed it real text",
          kids: "This code treats every character as a capital letter. Which of the five rows come out right?",
          code: "message = \"Hi 5!\"\nkey = 1\nfor ch in message:\n    spot = (ord(ch) - ord(\"A\") + key) % 26\n    new = chr(spot + ord(\"A\"))\n    print(ch, ch.isalpha(), ch.isupper(), \"->\", new)\n",
          do: [
            "Predict which rows will come out right. Then press Run.",
            "Find two different characters that came out as the same letter. What does that do to the person who has to decrypt the message?",
            "Decide what a cipher should do with each kind of character: capital, lowercase, anything else."
          ],
          say: "Real messages have lowercase letters, spaces, digits and punctuation, and this code pushes every one of them through the capital-letter formula. The two middle columns are ch.isalpha(), which is True for any letter, and ch.isupper(), which is True for a capital. Predict which of the five rows come out right, then run it. Then find two different characters that came out as the same letter, and work out what that means for whoever has to decrypt the message.",
          tip: "Only the H row is right. The row that starts with a blank is the space. The i and the 5 both come out as P, so the person decrypting cannot tell which one a P used to be, even with the key. Do not write the fix on the board: choosing between .isupper(), .islower() and everything else is the project. The one thing to say out loud is that lowercase is measured from ord(\"a\")."
        },
        {
          title: "Why Caesar is weak",
          lesson: 5,
          code: "secret = \"SILKV WFITV SVRKJ R JDRCC BVP JGRTV\"\n\nfor key in range(1, 26):\n    guess = \"\"\n    for ch in secret:\n        if ch.isalpha():\n            spot = (ord(ch) - ord(\"A\") - key) % 26\n            guess = guess + chr(spot + ord(\"A\"))\n        else:\n            guess = guess + ch\n    print(key, guess)\n",
          do: [
            "Press Run. Which key gives a line you can read?",
            "Change range(1, 26) to range(1, 4). Predict how many lines print, then run.",
            "The message has 35 characters. With all 25 keys, how many times does the inner loop's body run?"
          ],
          say: "This is the other attack from the warm-up, written as a program. The outer loop goes through every key from 1 to 25, and the inner loop decrypts the whole message with that key. Run it and find the line you can read. One rule, and it applies every week: only run attacks on your own programs and made-up messages. Going after someone else's account or messages is illegal, and it is not what we do here.",
          tip: "This is their first loop inside a loop. Trace key 1 for the first three letters on the board, so they see the inner loop finish before the outer loop moves on. Readable line: key 17. range(1, 4) gives 3 lines. Inner body: 25 x 35 = 875 runs, done in well under a second. Compare 25 keys with the 10 ** 4 PINs from last week."
        },
        {
          title: "Code lab",
          kids: "Three challenges, each one a piece of the cipher: clean up the text, shift one character, recover a key from one guess.",
          do: [
            "Open the Code lab task.",
            "Press Check my code after each challenge.",
            "Stuck? Take one hint, then try again before you take the next."
          ],
          go: "activity",
          say: "Code lab, three challenges. Each one is a piece of the cipher machine, so whatever you write here you will reuse in the project. The checks run your code with several different inputs, so getting one example right is not enough. The hints come one at a time and get more specific. Try again after each one before you take the next.",
          tip: "Challenge 2 matters most for the project. At minute 34 move everyone to the project, wherever they are, and let them come back to challenge 3 afterwards. The usual failure is a missing % 26, which shows up as a symbol where a letter should be. Ask them to test Y with key 3."
        },
        {
          title: "Project: Caesar cipher machine",
          lesson: 4,
          do: [
            "Open the Project task: a cipher machine for any message and any key.",
            "Write the loop. Test it: Hello, World! with key 3 should give Khoor, Zruog!",
            "Decrypt that with key -3, then with the undo key your program printed.",
            "Swap a ciphertext with a neighbor. Give them the key, or make them crack it.",
            "Write your note and press Turn in."
          ],
          go: "takehome",
          say: "The project is the full cipher machine. It takes any message and any key, shifts capitals and lowercase letters separately, and leaves everything else alone. The starter asks the two questions and prints the result. The loop in the middle is yours. When it passes the checks, encrypt something and hand the ciphertext to a neighbor, with or without the key.",
          tip: "Common bugs: adding ch to result where the shifted letter should go, so nothing changes. Calling .upper() on the message, which fails the lowercase check. No else branch, so spaces vanish. For the undo key, ask what number added to their key makes a full lap of 26. A good last test is key 26: the message should come back unchanged."
        },
        {
          title: "Drill",
          kids: "Project turned in with time to spare? The drill is quick questions on loops, positions and shifting. Get 8 right.",
          do: [
            "Open the Drill task.",
            "Get 8 right. Work out each one before you click."
          ],
          go: "drill",
          say: "If your project is turned in and there is still time, open the drill. It is quick questions on loops, positions in a string and shifting letters, and you need 8 right. If you are still on the project, stay on the project. The drill works from home too, and the week only counts as finished once it is done.",
          tip: "This is for fast finishers. Nobody should leave the project half done to start the drill. The app marks the week finished when the code lab, the drill and the quiz are all done, so remind anyone who skips the drill here to do it at home."
        },
        {
          title: "What real encryption changes",
          lesson: 6,
          code: "keys = 2 ** 128\nprint(f\"{keys:,}\")\nprint(len(str(keys)), \"digits\")\n\n# Assumption: the attacker tests a billion keys every second.\nper_second = 10 ** 9\nyears = keys // per_second // (60 * 60 * 24 * 365)\nprint(f\"{years:,} years to try every key\")\n\n# The universe is about 14 billion years old.\nprint(f\"{years // (14 * 10 ** 9):,} times the age of the universe\")\n",
          do: [
            "Predict how many digits 2 ** 128 has. Then press Run.",
            "Change 128 to 256 and run it again.",
            "If trying every key is hopeless, where would an attacker look for an easier way in?"
          ],
          say: "Stop typing for three minutes and look up here. Caesar has 25 keys. AES, one of the standard ciphers behind https, can use a 128-bit key, which means 2 to the power of 128 possible keys. Guess how many digits that number has, then run this. The last lines use the same assumption as Week 1: an attacker who tests a billion keys every second.",
          tip: "39 digits. On average the attacker finds the key halfway through, so halve the years if you like. It does not help. The point to finish on: the method is public and the key space is the defense, so real attackers go around it, through weak passwords and tricking people. That is Weeks 4 and 5. If time is short, run this yourself on the projector."
        },
        {
          title: "Quiz and wrap-up",
          kids: "Three questions. They need working out, not remembering.",
          do: [
            "Open the Quiz task. You need 2 out of 3.",
            "Check that your project says Turned in.",
            "To take home: give someone a ciphertext with no key and time how long they take."
          ],
          go: "quiz",
          say: "Last thing is the quiz. Three questions, and you need two. None of them are definitions, so work them out on paper if that helps. Then check your project says Turned in. If you want something to take home, hand someone a ciphertext with no key and see how long it takes them.",
          tip: "If someone misses two, have them read the note under each question and try again. The quiz allows retries. Projects that are not finished can be turned in from home."
        }
      ],
      activity: {
        type: "pylab",
        title: "Code lab: pieces of a cipher",
        intro: "Three challenges. Each one is a piece of the cipher machine you build in the project. The checks run your code with several different inputs.",
        challenges: [
          {
            title: "Strip it down",
            prompt: "The warm-up message gave itself away through its word lengths. Close that leak: ask for a message, then build a new string that keeps only the letters, all in capitals. Print the new string, then print how many characters were removed. Example: Meet at 9, ok? gives MEETATOK and 6.",
            starter: "message = input(\"Message: \")\nclean = \"\"\n# Loop through message. Keep a character only if it is a letter.\n# Capitals only: \"a\" goes into clean as \"A\".\n\nprint(clean)\n# Then print how many characters were removed.\n",
            hint: "Start with a for loop over message, and decide inside it whether to keep each character. The test for a letter is .isalpha(). Add the capital version of the character to clean, not the character itself. The number removed is the difference between two lengths.",
            checks: [
              {
                say: "meet at noon becomes MEETATNOON, in capitals",
                inputs: [
                  "meet at noon"
                ],
                out: "MEETATNOON",
                flags: ""
              },
              {
                say: "It says 2 characters were removed from meet at noon",
                inputs: [
                  "meet at noon"
                ],
                out: "(^|\\D)2(\\D|$)"
              },
              {
                say: "Digits and punctuation go too: Go, now! 2 exits. becomes GONOWEXITS with 7 removed",
                inputs: [
                  "Go, now! 2 exits."
                ],
                out: "^(?=[\\s\\S]*GONOWEXITS)(?=[\\s\\S]*(^|\\D)7(\\D|$))",
                flags: ""
              },
              {
                say: "Edge case: 1234 has no letters, so 4 are removed and no digits are kept",
                inputs: [
                  "1234"
                ],
                out: "(^|\\D)4(\\D|$)",
                notOut: "1234"
              }
            ]
          },
          {
            title: "Shift one character",
            prompt: "Ask for one character and a key. If the character is a capital letter, print the letter it shifts to. The key can be negative or bigger than 26, so the result has to wrap around. If the character is anything else (a digit, a space, punctuation), print it unchanged.",
            starter: "ch = input(\"One character: \")\nkey = int(input(\"Key (can be negative): \"))\n# Capital letter: find its spot (0 to 25), add the key, wrap, print the new letter.\n# Anything else: print it unchanged.\n",
            hint: "You need two cases: a capital letter, and everything else. ch.isupper() is True for a capital. For a capital, work in spots: ord(ch) - ord(\"A\") gives a number from 0 to 25. Add the key and wrap with % 26, then go back to a letter with chr(). Test Y with key 3 before you press Check.",
            checks: [
              {
                say: "A with key 3 becomes D",
                inputs: [
                  "A",
                  "3"
                ],
                out: "(^|[^A-Za-z])D([^A-Za-z]|$)",
                flags: ""
              },
              {
                say: "Wraps past Z: Y with key 3 becomes B",
                inputs: [
                  "Y",
                  "3"
                ],
                out: "(^|[^A-Za-z])B([^A-Za-z]|$)",
                flags: ""
              },
              {
                say: "A negative key goes backwards: B with key -3 becomes Y",
                inputs: [
                  "B",
                  "-3"
                ],
                out: "(^|[^A-Za-z])Y([^A-Za-z]|$)",
                flags: ""
              },
              {
                say: "A big key wraps too: D with key 100 becomes Z",
                inputs: [
                  "D",
                  "100"
                ],
                out: "(^|[^A-Za-z])Z([^A-Za-z]|$)",
                flags: ""
              },
              {
                say: "Not a letter: 5 with key 9 is printed unchanged",
                inputs: [
                  "5",
                  "9"
                ],
                out: "(^|\\D)5(\\D|$)",
                notOut: "(^|[^a-z])X([^a-z]|$)"
              }
            ]
          },
          {
            title: "Recover the key",
            prompt: "The variable secret holds a message you intercepted. It starts with a three-letter word, so its first letter is probably T. Ask what the first letter really is, work out the key from that one guess, and decrypt the whole message with it. Print the key (a number from 0 to 25) and the decrypted message. Spaces stay as spaces.",
            starter: "secret = \"ESP DALCP VPJ TD FYOPC ESP XLE\"\nguess = input(\"The first letter is really: \").upper()\n\n# 1. Work out the key: how far is it from guess forward to secret[0]?\n# 2. Loop through secret and shift every letter BACK by the key.\n#    Spaces are copied across unchanged.\n# 3. Print the key, then the decrypted message.\n",
            hint: "Work in spots: how far is it from your guess forward to secret[0]? Subtract one ord() from the other and wrap with % 26. To decrypt, subtract the key from each letter's spot, where encrypting would add it. Spaces are not letters, so test with .isalpha() and copy anything else across unchanged.",
            checks: [
              {
                say: "Guess T: the message decrypts to THE SPARE KEY IS UNDER THE MAT",
                inputs: [
                  "T"
                ],
                out: "THE\\s+SPARE\\s+KEY\\s+IS\\s+UNDER\\s+THE\\s+MAT",
                flags: ""
              },
              {
                say: "Guess T: the key is 11",
                inputs: [
                  "T"
                ],
                out: "(^|\\D)11(\\D|$)"
              },
              {
                say: "Guess A: the key is 4 and the message comes out as AOL ZWHYL RLF PZ BUKLY AOL THA",
                inputs: [
                  "A"
                ],
                out: "^(?=[\\s\\S]*(^|\\D)4(\\D|$))(?=[\\s\\S]*AOL\\s+ZWHYL\\s+RLF\\s+PZ\\s+BUKLY\\s+AOL\\s+THA)",
                flags: ""
              },
              {
                say: "Edge case, guess E: the key is 0 and the message does not change",
                inputs: [
                  "E"
                ],
                out: "^(?=[\\s\\S]*(^|\\D)0(\\D|$))(?=[\\s\\S]*ESP\\s+DALCP\\s+VPJ\\s+TD\\s+FYOPC\\s+ESP\\s+XLE)",
                flags: ""
              }
            ]
          }
        ]
      },
      quiz: [
        {
          q: "out starts as an empty string. Then the loop for ch in \"a1B2\": runs two lines: if ch.isalpha(): and, indented under it, out = ch + out. What is out when the loop ends?",
          options: [
            "aB",
            "Ba",
            "2B1a"
          ],
          answer: 1,
          why: "Only the letters pass the test, and each one goes on the front: a, then Ba. Writing out + ch would give aB. 2B1a is what you get with no if at all."
        },
        {
          q: "A program shifts a capital letter with chr(ord(ch) + key) and nothing else. With key = 3, which test letter shows the bug?",
          options: [
            "A",
            "M",
            "Y"
          ],
          answer: 2,
          why: "ord(\"Y\") + 3 is 92, which is past ord(\"Z\") at 90, so you get a symbol where a letter should be. A and M stay inside the alphabet and hide the bug. Test near the edges, and wrap the spot with % 26."
        },
        {
          q: "Someone tries to make the Caesar cipher stronger by allowing any key from 1 to 1,000,000. How many keys does an attacker need to try, at most?",
          options: [
            "25",
            "1,000,000",
            "26 ** 6"
          ],
          answer: 0,
          why: "Because of % 26, key 27 does exactly what key 1 does. However large the key is, there are only 25 different shifts, so 25 tries still cracks it."
        }
      ],
      task: {
        type: "project",
        title: "Caesar cipher machine",
        prompt: "Build a program that encrypts any message with any key, and decrypts it with the negative key. It has to cope with real text: capitals, lowercase, spaces, digits and punctuation.",
        steps: [
          "Ask for a message and a key. The key is a whole number and can be negative.",
          "Loop through the message one character at a time and build the result.",
          "Shift capital letters by the key, measured from ord(\"A\"), wrapping with % 26.",
          "Shift lowercase letters the same way, measured from ord(\"a\"), so they stay lowercase.",
          "Copy everything else across unchanged: spaces, digits, punctuation.",
          "After the result, print the undo key: the key from 0 to 25 that turns the result back into the message. Key 3 is undone by 23, because 3 + 23 makes a full lap of 26.",
          "Test it: Hello, World! with key 3 gives Khoor, Zruog! and key -3 turns that back. Then try key 26 and key 29. In your note, say what happened and why."
        ],
        stretch: [
          "Crack mode: if the key typed is 0, print the message decrypted with every key from 1 to 25, one per line, each line starting with its key.",
          "Auto-crack: make crack mode choose the answer itself. E, T, A and O are the most common letters in English, so for each key count how many of them the result has, and print only the line with the highest count. Find out how short a message has to be before it fools your program.",
          "Keyword cipher (Vigenere): let the key be a word. If what was typed for the key is all letters, shift the first letter of the message by the keyword's first letter (A is 0, B is 1, and so on), the second by its second letter, and start the keyword again when it runs out. A number key still has to work as before, so call int() only when the key is not a word. Then print how many 5-letter keywords exist: 26 ** 5."
        ],
        starter: "# Caesar cipher machine\n# Encrypts any message with any key. A negative key decrypts.\n\nmessage = input(\"Message: \")\nkey = int(input(\"Key (whole number, negative to decrypt): \"))\n\nresult = \"\"\n# 1. Loop through message one character at a time.\n# 2. Capital letter: shift it, measured from ord(\"A\"), and wrap with % 26.\n# 3. Lowercase letter: same idea, measured from ord(\"a\").\n# 4. Anything else: copy it across unchanged.\n# Every character, shifted or not, has to be added to result.\n\nprint(\"Result:\", result)\n# 5. Print the key that undoes this one, as a number from 0 to 25.\n",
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
          "It runs with no errors for any message and any whole-number key, including negative keys and keys above 26.",
          "Capitals and lowercase letters are both shifted correctly and wrap around: Xyz with key 3 gives Abc.",
          "Spaces, digits and punctuation come through unchanged, the negative key decrypts, and it prints the right undo key (23 for key 3).",
          "The note says, in the student's own words, what keys 26 and 29 do and why, or why 25 keys is too few to keep anything secret."
        ]
      },
      plan: {
        materials: [
          "Laptops",
          "Projector showing Teach mode",
          "WKH NHB LV WKUHH written on the board before students arrive",
          "Scrap paper and pencils for the warm-up and for written predictions"
        ],
        steps: [
          {
            min: 5,
            what: "Warm-up: pairs crack WKH NHB LV WKUHH on paper with no key given"
          },
          {
            min: 17,
            what: "Teach steps 2 to 8: the two attacks, for loops and positions, ord() and chr(), the wrap bug and % 26, what real text does to the formula, and a brute-force attack with a loop inside a loop"
          },
          {
            min: 12,
            what: "Code lab: strip a message down to letters, shift one character, recover a key from one guessed letter. Move everyone on at minute 34"
          },
          {
            min: 14,
            what: "Project: Caesar cipher machine. Swap ciphertexts with a neighbor. Turn in (or finish at home). Drill for anyone who finishes early."
          },
          {
            min: 7,
            what: "Step 12: what real encryption changes (2 ** 128 keys). Then the quiz and wrap-up."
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
        "2-AP-14 Create procedures with parameters to organize code and make it easier to reuse",
        "2-NI-05 Explain how physical and digital security measures protect electronic information"
      ],
      learn: "How to write functions that take parameters and return values, and how to estimate the number of guesses it takes to crack a password.",
      do: "Write the functions for a password checker that measures the search space, catches common passwords and gives a rating.",
      takeHome: "A password strength checker you built, to try on made-up passwords at home.",
      lesson: [
        {
          h: "Counting guesses: pool ** length",
          p: "A brute-force attack tries every possible password. The number of possibilities is pool ** length. The pool is how many different characters each position could be, the number Weeks 1 and 2 called the choices: 10 for digits, 26 for lowercase letters, 52 with capitals, 62 with digits as well, and 94 with the 32 symbols on a standard US keyboard. Each extra character multiplies the total by the pool again, so length counts for more than variety: 26 ** 14 is over 10,000 times bigger than 94 ** 8. To turn guesses into time, divide by a speed. We use 10 ** 9 guesses a second, which is an assumption, not a measurement. The estimate also assumes the characters are random. A password built from a word or a pattern is weaker than this math says."
        },
        {
          h: "def, parameters and calls",
          p: "def name(parameters): creates a function. The indented lines under it are the body, and they only run when the function is called by name. Parameters are variables that the call fills in, in order: with def badge(codename, level), the call badge(\"fox\", 2) sets codename to \"fox\" and level to 2. Give them in the wrong order and Python uses them in the wrong order. A function has to be defined above the line that calls it."
        },
        {
          h: "return hands a value back",
          p: "return ends the function and sends a value back to the line that called it, so you can store it, compare it or do math with it: total = guesses(26, 8). print only puts text on the screen. A function with no return hands back None, and None * 2 is a TypeError. A good habit: functions return, the main program prints."
        },
        {
          h: "Functions that answer True or False",
          p: "A comparison like len(password) >= 12 is already True or False, so a function can return it directly. To ask whether text contains a kind of character, loop over it and return True the moment you find one. return False goes after the loop, not inside it, because you can only say no once you have looked at every character. ch.isdigit(), ch.isupper() and ch.islower() test one character. ch.isalnum() is True for letters and digits, so not ch.isalnum() finds symbols."
        },
        {
          h: "How passwords really get cracked",
          p: "Attackers do not start with brute force. They start with lists of passwords that leaked from other sites, because people keep choosing the same ones: 123456, password, qwerty. Next they try those with capitals and digits added, so Password123 is no better than password. In Python, in asks whether a value is in a list: \"dragon\" in common is True. The match has to be exact, capitals included, so a checker has to compare the lowercase version of the password. A lockout only protects the login page. A well-built site stores only a scrambled form of each password, called a hash. If that file is stolen, the attacker scrambles guesses and compares them on their own computer, as fast as it will go, with no lockout. Reuse is the other shortcut: a password leaked from one site gets tried, with your email, on all the others."
        },
        {
          h: "What actually protects an account",
          p: "Three habits do most of the work. A different password for every account, so one leak stays one leak. A password manager, which makes long random passwords and stores them, so you only memorize one. Two-step login, where the site also asks for a code from your phone, so a stolen password is not enough to get in. For the one you memorize, use a passphrase: several words picked at random, not a sentence you thought of. Word lists for this often have 7,776 words, because 6 ** 5 is 7776 and five dice rolls can pick one. Five words from that list gives 7776 ** 5 possibilities, over 4,000 times more than 8 random characters. And never type a real password into a checker, including one you wrote. Made-up passwords only."
        }
      ],
      walkthrough: [
        {
          title: "Warm-up: which one lasts longer?",
          kids: "A is 8 characters using everything on the keyboard. B is 14 lowercase letters. Which one takes more guesses to crack?",
          code: "# Two made-up passwords. Which one survives a brute-force attack longer?\na = \"t#9Kq!2x\"          # 8 characters, any of the 94 on the keyboard\nb = \"qhzrmwkvuxpjty\"    # 14 characters, lowercase letters only\n\nguesses_a = 94 ** len(a)\nguesses_b = 26 ** len(b)\nprint(f\"A: {guesses_a:,} possible passwords\")\nprint(f\"B: {guesses_b:,} possible passwords\")",
          do: [
            "Do not run it yet. With a partner, pick A or B and agree on a reason.",
            "Vote. Then run it and see who was right."
          ],
          say: "Two made-up passwords. A is 8 characters from all 94 on the keyboard, and B is 14 characters, lowercase only. An attacker trying every combination needs pool to the power of length guesses, where pool is how many characters each position could be, the same math as the PINs in Week 1. Do not run it yet: pick the one you think needs more guesses, have a reason, and we vote.",
          tip: "Most of the room votes A because symbols look strong. Let them be wrong before anyone runs it. Tally the vote on the board, then have everyone run it. Hold the next step until the vote is in, because its text gives the answer away."
        },
        {
          title: "Counting guesses: pool ** length",
          lesson: 0,
          code: "# Two made-up passwords. Which one survives a brute-force attack longer?\na = \"t#9Kq!2x\"          # 8 characters, any of the 94 on the keyboard\nb = \"qhzrmwkvuxpjty\"    # 14 characters, lowercase letters only\n\nguesses_a = 94 ** len(a)\nguesses_b = 26 ** len(b)\nprint(f\"A: {guesses_a:,} possible passwords\")\nprint(f\"B: {guesses_b:,} possible passwords\")",
          do: [
            "Add a line that prints how many times bigger the larger number is. Use //",
            "Suppose the attacker tries 10 ** 9 guesses a second. Print how many days A would last."
          ],
          say: "B wins by about ten thousand times. Each extra character multiplies the total by the pool again, so six more characters beat a bigger pool. Now turn guesses into time. Suppose the attacker tries a billion guesses a second, which is an assumption and not a measurement, and print how many days A would last.",
          tip: "Answers: guesses_b // guesses_a is 10,582. A lasts guesses_a // 10 ** 9 // 86400 = 70 days, B about 2,045 years. If someone is stuck on the days, ask how many seconds are in a day: 60 * 60 * 24. Keep steps 1 and 2 to 4 minutes together, and skip the days question if you are short."
        },
        {
          title: "def: write your own function",
          lesson: 1,
          code: "def badge(codename, level):\n    tag = codename.upper()\n    print(f\"[{tag}] clearance {level}\")\n\nprint(\"start\")\nbadge(\"fox\", 2)\nbadge(\"otter\", 5)\nprint(\"end\")",
          do: [
            "Write down the four lines you expect. Then run it and compare.",
            "Swap the arguments in one call: badge(2, \"fox\"). Run it and read the error. What is in codename when it fails?",
            "Fix it. Then delete both badge calls and run again. What is left?"
          ],
          say: "You have called functions since Week 1: print, input, len. def is how you write your own. The first line gives it a name and its parameters, which are variables the call fills in, in order. The body does not run when Python reads the def, only when something calls it. Predict the four lines of output exactly, then run it.",
          tip: "The swapped call gives AttributeError: 'int' object has no attribute 'upper'. The editor points at the call they changed, but the part that failed is codename.upper() inside the function, because codename is now the number 2. Ask what codename held at that moment before you explain it. With the calls deleted only start and end print: a function that is never called does nothing."
        },
        {
          title: "Predict: return or print?",
          kids: "Both functions work out 10 ** 4. What do a and b hold afterwards?",
          code: "def guesses(pool, length):\n    return pool ** length\n\ndef guesses_loud(pool, length):\n    print(pool ** length)\n\na = guesses(10, 4)\nb = guesses_loud(10, 4)\nprint(\"a is\", a)\nprint(\"b is\", b)\nprint(\"Two PINs in a row:\", a * a)",
          do: [
            "Predict all four lines of output and write them down.",
            "Run it. Which line is not what you wrote?"
          ],
          say: "Both of these work out 10 to the 4th. One returns the number and the other prints it. Predict all four lines of output, including what a and b hold, before you run it.",
          tip: "The output is 10000, a is 10000, b is None, then 100000000. Most predictions have b as 10000. Ask what guesses_loud handed back to the line that called it. The next step's text explains it, so hold that step until they have run the code."
        },
        {
          title: "return, not print",
          lesson: 2,
          code: "def guesses(pool, length):\n    return pool ** length\n\ndef guesses_loud(pool, length):\n    print(pool ** length)\n\na = guesses(10, 4)\nb = guesses_loud(10, 4)\nprint(\"a is\", a)\nprint(\"b is\", b)\nprint(\"Two PINs in a row:\", a * a)",
          do: [
            "Change the last line to use b * b. Run it and read the error.",
            "Put it back. Then write half(n) that returns n // 2, and print half(guesses(10, 4))."
          ],
          say: "guesses_loud put the number on the screen and handed back nothing, so b is None and you cannot do math with it. If the rest of the program needs the answer, the function has to return it. Change the last line to use b times b and read the error, because you will meet it again today.",
          tip: "Printing where a return is needed is the most common bug this week. It shows up later, as a TypeError that mentions NoneType, on a line that looks innocent. half(guesses(10, 4)) is 5000: on average a brute-force attacker gets there after trying half the possibilities, if anyone asks why half. That task is for the fast ones; skip it if you are past minute 12."
        },
        {
          title: "Find the bug: does it contain a digit?",
          kids: "has_digit should say whether the text has a digit in it. One of the three answers is wrong. Which one, and why?",
          code: "def has_digit(text):\n    for ch in text:\n        if ch.isdigit():\n            return True\n        else:\n            return False\n\nprint(has_digit(\"7maple\"))\nprint(has_digit(\"maple7\"))\nprint(has_digit(\"maple\"))",
          do: [
            "Predict the three results. Run it. Which one is wrong?",
            "Trace has_digit(\"maple7\") by hand. How many characters does it look at before it answers?",
            "Fix it. The fix removes one line and moves another."
          ],
          say: "This is the pattern the whole checker is built on: loop over the characters, the same for loop as the cipher, and return True as soon as you find what you are looking for. ch.isdigit() is True when ch is a digit. This version has a bug: it runs with no error and gives a wrong answer, which is the worst kind. Predict the three results, run it, and work out which one is wrong and why.",
          tip: "It prints True, False, False, and the middle one should be True. return ends the function, so the else answers False after looking at one character. Ask 'how many characters did it check before it answered?' The fix: delete the else line and put return False after the loop, lined up with for. Give them two minutes before you show the next step, because its text gives the fix away."
        },
        {
          title: "Functions that answer True or False",
          lesson: 3,
          code: "def has_digit(text):\n    for ch in text:\n        if ch.isdigit():\n            return True\n    return False\n\nprint(has_digit(\"maple7\"))\nprint(has_digit(\"\"))\nprint(len(\"maple7\") >= 12)\n",
          do: [
            "Predict all three results before you run it.",
            "Why does the empty text give False and not an error?",
            "The buggy version gave a different answer for the empty text. Work out what it was, and why."
          ],
          say: "This is the fixed version. Inside the loop you can only be sure of a yes, so return True goes there. A no has to wait until every character has been checked, so return False goes after the loop, lined up with for. The last line shows that a comparison is already True or False, so a function can return one directly.",
          tip: "It prints True, False, False. For the empty text the loop body never runs, so the function goes straight to return False. The buggy version printed None there, because it reached the end without meeting a return. If you are past minute 16, do the first task only."
        },
        {
          title: "How passwords really get cracked",
          lesson: 4,
          code: "common = [\"123456\", \"password\", \"qwerty\", \"iloveyou\", \"dragon\", \"password123\"]\n\ndef is_common(password):\n    return password in common\n\nprint(is_common(\"qwerty\"))\nprint(is_common(\"Qwerty\"))\nprint(is_common(\"Password123\"))\nprint(f\"Password123 by the math: {62 ** 11:,} guesses\")",
          do: [
            "Predict the three True or False results, then run it.",
            "An attacker would not be fooled by Qwerty. Change one line so is_common is not fooled either.",
            "Is dragon99 safe? What would an attacker try straight after the plain list?"
          ],
          say: "Real attackers do not start with brute force. They start with lists of passwords leaked from other sites, because people keep choosing the same ones, and then they try those with a capital or some digits added. So Password123 has 62 to the 11th combinations on paper and is still among the first guesses an attacker makes. common here is a list, several values in square brackets, and in asks whether a value is one of them. Predict the three results, then fix is_common so Qwerty gets caught.",
          tip: "It prints True, False, False. The fix is return password.lower() in common. dragon99 is not safe: a common word plus digits is the first variation attackers try, and lab challenge 3 handles it. If someone asks why guess counts matter when sites lock you out, the lesson card has the answer: stolen password files get guessed offline, where nothing locks."
        },
        {
          title: "What actually protects an account",
          lesson: 5,
          code: "random_8 = 94 ** 8        # 8 random characters, like t#9Kq!2x\nfive_words = 7776 ** 5    # 5 random words from a list of 7,776 words\n\nprint(f\"8 random characters: {random_8:,}\")\nprint(f\"5 random words:      {five_words:,}\")\nprint(\"The passphrase takes\", five_words // random_8, \"times more guesses\")",
          do: [
            "A game you play gets breached and your password leaks. Which of your other accounts are now at risk? Decide with a partner.",
            "Run the code. Which of the two would you rather type every day?"
          ],
          say: "Suppose a game you play gets breached and your password is in the leak. Attackers will try that email and password on every other site, so the real fix is a different password for each account. A password manager makes them and stores them, you memorize one long passphrase, and two-step login means a stolen password is not enough. One rule for this room: we only test made-up passwords, on programs we wrote. Trying passwords on someone else's account is illegal, and it is not what we do here.",
          tip: "The answer is every account that shares that password, and no others. Never ask anyone what their passwords are or how they make them. The code is the case for passphrases: five random words take 4,663 times more guesses than eight random characters, and a person can remember them. The words have to be picked at random. Two minutes, then the lab."
        },
        {
          title: "Code lab",
          kids: "Three challenges: count the guesses, scan for characters, catch a common password in disguise.",
          do: [
            "Open the Code lab task.",
            "Press Check my code after each challenge.",
            "If a check fails, read what it says before you change anything."
          ],
          go: "activity",
          say: "Code lab, three challenges. Each one is a piece of a real password checker: how many guesses, what kinds of characters, and whether it is a common password in disguise. The checks run your program with several different inputs, so code that only works for the example will not pass. When a check fails, read what it says before you change anything.",
          tip: "Challenge 1: the function returns, the main program prints. Challenge 2: look for return False inside the loop, the bug from step 6. Challenge 3 is the hardest and the project does not depend on it, so move everyone to the project at minute 34 whether or not it is done."
        },
        {
          title: "Project: password strength checker",
          kids: "Build a checker that estimates the guesses needed to crack a made-up password and rates it Weak, OK or Strong.",
          do: [
            "Open the Project task and read the six numbered steps.",
            "Do steps 1 and 2. Test them with a temporary line: print(pool_size(\"maple7\")) should show 36.",
            "Finish the steps. Test with made-up passwords only.",
            "Press Check my code, fix what fails, then Turn in."
          ],
          go: "takehome",
          say: "The project is the full checker. It works out the pool from the kinds of characters in the password, estimates the guesses as pool to the power of length, and turns that into a rating. One rule overrides the math: anything on the common list is Weak, however big its number is. The four has_ functions are already written, so the work is in pool_size, is_common and rating. Made-up passwords only, including when you show it to someone at home.",
          tip: "Most common bug: elif in pool_size, so only one pool is added and maple7 gives 10, not 36. Second: checking the guess count before the common list, so Password123 comes out Strong. Fast finishers pick a stretch goal; passphrase mode is the hardest. Not finishing in class is normal. It is the take-home."
        },
        {
          title: "Drill",
          kids: "Quick practice. Get 8 right.",
          do: [
            "Open the Drill task.",
            "Get 8 answers right. A question you miss comes back later."
          ],
          go: "drill",
          say: "Open the Drill. It is quick practice on this week's skills, and you need 8 right to finish it. A question you miss comes back later, so read why it was wrong and do not just click through.",
          tip: "The week only counts as finished when the code lab, the drill and the quiz are all done, so stop project work at minute 47 and get everyone here. Anyone who runs out of time can do the drill and the quiz from home."
        },
        {
          title: "Quiz and wrap-up",
          kids: "Three questions. Work each one out before you answer.",
          do: [
            "Open the Quiz task. You need 2 out of 3.",
            "Check whether your project says Turned in. If not, finish it at home."
          ],
          go: "quiz",
          say: "Last thing: the quiz, three questions, two right to pass. Each one needs working out, so trace the code or do the math before you pick. If your project is not turned in yet, finish it at home. Something to do at home: check whether the accounts you use have two-step login turned on, and ask whether anyone at home uses a password manager. Next week is phishing, where the attacker skips the guessing and just asks you for the password.",
          tip: "If someone fails the quiz, have them read the note under each question and retake it. Do not hand out the answers. The question for home is whether those tools are in use, never what any password is, and nobody reports back."
        }
      ],
      activity: {
        type: "pylab",
        title: "Code lab: functions",
        intro: "Three pieces of a real password checker. The checks run your code with several different inputs.",
        challenges: [
          {
            title: "How long would it last?",
            prompt: "Write guesses(pool, length) so that it returns pool ** length. Then finish the program: print the number of guesses after the label Guesses:, then work out how many whole days a brute-force attack would take at a billion guesses a second. If that is less than one day, print Under a day. Otherwise print Days: and the number.",
            starter: "# Assumption: the attacker tries a billion guesses every second.\nSPEED = 10 ** 9\nDAY = 60 * 60 * 24   # seconds in one day\n\n# 1. Write guesses(pool, length). It returns pool ** length. It does not print.\n\n\npool = int(input(\"Pool size: \"))\nlength = int(input(\"Length: \"))\n\n# 2. Call guesses() and print the result after the label Guesses:\n# 3. Work out the whole days: the guesses divided by SPEED, then by DAY. Use //\n# 4. If that is less than 1, print Under a day\n#    Otherwise print Days: and the number.\n",
            hint: "Store what the function returns in a variable, because you need it twice. Guesses divided by guesses per second gives seconds, and seconds divided by seconds per day gives days. One if and one else choose which line to print.",
            checks: [
              {
                say: "Has a function guesses(pool, length) that returns a value",
                src: "def\\s+guesses\\s*\\(\\s*\\w+\\s*,\\s*\\w+\\s*\\)\\s*:[\\s\\S]*?\\breturn\\b"
              },
              {
                say: "Pool 10, length 4: 10,000 guesses, under a day",
                inputs: [
                  "10",
                  "4"
                ],
                out: "(?=[\\s\\S]*\\b10,?000\\b)(?=[\\s\\S]*under a day)"
              },
              {
                say: "Pool 26, length 12: 26 ** 12 guesses, about 1,104 days",
                inputs: [
                  "26",
                  "12"
                ],
                out: "(?=[\\s\\S]*95,?428,?956,?661,?682,?176)(?=[\\s\\S]*(days\\W*1,?10[45]\\b(?!,\\d)|\\b1,?10[45](\\.\\d+)?\\s*days))",
                notOut: "under a day"
              },
              {
                say: "Pool 94, length 8: 70 days",
                inputs: [
                  "94",
                  "8"
                ],
                out: "(days\\W*7[01]\\b(?!,\\d)|\\b7[01](\\.\\d+)?\\s*days)",
                notOut: "under a day"
              },
              {
                say: "Pool 26, length 9: about 90 minutes, so under a day",
                inputs: [
                  "26",
                  "9"
                ],
                out: "(?=[\\s\\S]*5,?429,?503,?678,?976)(?=[\\s\\S]*under a day)"
              },
              {
                say: "Pool 10, length 14: just over the line, 1 day",
                inputs: [
                  "10",
                  "14"
                ],
                out: "(days\\W*1\\b(?!,\\d)|\\b1(\\.\\d+)?\\s*days?\\b)",
                notOut: "under a day"
              }
            ]
          },
          {
            title: "What is in it?",
            prompt: "Write has_digit(text) and has_upper(text). Each one returns True or False and prints nothing. Then finish the end of the program: print Has both if the password has a digit and a capital letter, and Needs work if either one is missing.",
            starter: "# Each function returns True or False. Neither one prints.\n\ndef has_digit(text):\n    # Loop over the characters. Decide where each return belongs.\n    return False\n\ndef has_upper(text):\n    return False\n\npassword = input(\"Made-up password: \")\nprint(\"Digit:\", has_digit(password))\nprint(\"Capital:\", has_upper(password))\n\n# Print Has both if it has a digit and a capital letter.\n# Print Needs work if either one is missing.\n",
            hint: "Inside the loop you can only be sure of a yes. A no has to wait until the loop has finished. The two functions have the same shape with one method changed. The last part is one if that uses and, plus an else.",
            checks: [
              {
                say: "Still has both functions, has_digit and has_upper",
                src: "def\\s+has_digit\\s*\\([\\s\\S]*def\\s+has_upper\\s*\\("
              },
              {
                say: "maple: no digit, no capital, Needs work",
                inputs: [
                  "maple"
                ],
                out: "digit\\W*false[\\s\\S]*capital\\W*false[\\s\\S]*needs work"
              },
              {
                say: "maple7: the digit is the last character and it is still found",
                inputs: [
                  "maple7"
                ],
                out: "digit\\W*true[\\s\\S]*capital\\W*false[\\s\\S]*needs work"
              },
              {
                say: "Maple: a capital but no digit, Needs work",
                inputs: [
                  "Maple"
                ],
                out: "digit\\W*false[\\s\\S]*capital\\W*true[\\s\\S]*needs work"
              },
              {
                say: "7Maple: the capital comes after a digit and it is still found. Has both",
                inputs: [
                  "7Maple"
                ],
                out: "digit\\W*true[\\s\\S]*capital\\W*true[\\s\\S]*has both",
                notOut: "needs work"
              },
              {
                say: "Typing nothing: False, False, Needs work, and no crash",
                inputs: [
                  ""
                ],
                out: "digit\\W*false[\\s\\S]*capital\\W*false[\\s\\S]*needs work",
                ends: true
              }
            ]
          },
          {
            title: "Common, in disguise",
            prompt: "Attackers try common passwords first, then the same words with capitals and digits added. Write letters_only(text), which returns the text with everything except letters removed. Then finish is_common so it returns True for a password on the list and also for a listed word in disguise: Dragon, dragon99 and DRAGON2024 all count. dragonfly does not.",
            starter: "common = [\"123456\", \"password\", \"qwerty\", \"iloveyou\", \"dragon\", \"monkey\"]\n\ndef letters_only(text):\n    # Build a new string that keeps only the letters.\n    # Same idea as building the coded message in Week 3.\n    return text\n\ndef is_common(password):\n    # True if the password is on the list (capitals do not count as a disguise),\n    # OR if what is left after removing everything except letters is on the list.\n    return False\n\npassword = input(\"Made-up password: \")\nprint(\"Letters only:\", letters_only(password))\nprint(\"Common:\", is_common(password))\n",
            hint: "letters_only is the build-a-string loop: start with an empty string and add each character that passes ch.isalpha(). In is_common there are two questions to ask about the lowercase password, and either one being True is enough.",
            checks: [
              {
                say: "dragon is on the list: True",
                inputs: [
                  "dragon"
                ],
                out: "common\\W*true"
              },
              {
                say: "Qwerty: capitals are not a disguise. True",
                inputs: [
                  "Qwerty"
                ],
                out: "common\\W*true"
              },
              {
                say: "dragon99: letters only gives dragon, so True",
                inputs: [
                  "dragon99"
                ],
                out: "letters only\\W*dragon\\b[\\s\\S]*common\\W*true"
              },
              {
                say: "DRAGON2024: capitals and digits together. True",
                inputs: [
                  "DRAGON2024"
                ],
                out: "letters only\\W*dragon\\b[\\s\\S]*common\\W*true"
              },
              {
                say: "123456 is on the list with no letters at all: still True",
                inputs: [
                  "123456"
                ],
                out: "common\\W*true"
              },
              {
                say: "maple-otter-lamp: letters only gives mapleotterlamp, not on the list. False",
                inputs: [
                  "maple-otter-lamp"
                ],
                out: "letters only\\W*mapleotterlamp\\b[\\s\\S]*common\\W*false"
              },
              {
                say: "dragonfly only starts with a listed word: False",
                inputs: [
                  "dragonfly"
                ],
                out: "common\\W*false"
              }
            ]
          }
        ]
      },
      quiz: [
        {
          q: "A program has: def area(w, h): print(w * h). Then it runs x = area(3, 4) and print(x). What appears on the screen?",
          options: [
            "12, then None",
            "12, then 12",
            "Only 12"
          ],
          answer: 0,
          why: "The call prints 12. The function has no return, so it hands back None, and that is what x holds. For x to be 12, the function needs return w * h."
        },
        {
          q: "A password of 8 lowercase letters has 26 ** 8 possibilities. Which change multiplies that number the most?",
          options: [
            "Allow digits as well, same length: 36 ** 8",
            "Make the first letter a capital",
            "Add two more lowercase letters: 26 ** 10"
          ],
          answer: 2,
          why: "Two more letters multiply the total by 26 ** 2, which is 676. Allowing digits multiplies it by (36 / 26) ** 8, about 13.5. A capital first letter at best doubles it, and it is the first variation an attacker tries."
        },
        {
          q: "An attacker has a stolen password file, a list of leaked passwords and a fast computer. Three made-up passwords are in the file. A is Password123. B is qhzrmwkv, 8 random lowercase letters. C is maple-otter-lamp-river, 4 words picked at random from a 7,776-word list. Which falls first, and which lasts longest?",
          options: [
            "B first, because it is the shortest. A lasts longest, because it mixes capitals, lowercase and digits.",
            "A first, because it is a common password with a capital and digits added. C lasts longest, because 7776 ** 4 is far more than 26 ** 8.",
            "C first, because it is made of dictionary words. B lasts longest, because its letters are random."
          ],
          answer: 1,
          why: "A is a common password in a thin disguise, so it is among the first guesses, whatever 62 ** 11 says. B has 26 ** 8 possibilities, about 209 billion, which is under four minutes at a billion guesses a second. C has 7776 ** 4, over 17,000 times as many as B. The words do not make C weak, because they were picked at random and the count already assumes the attacker has the word list."
        }
      ],
      task: {
        type: "project",
        title: "Password strength checker",
        prompt: "Build a checker for made-up passwords. It estimates how many guesses a brute-force attack would need, catches passwords on the common list, and prints a rating with one line of advice.",
        steps: [
          "Finish pool_size: a digit adds 10, a lowercase letter adds 26, a capital adds 26 and a symbol adds 32. maple7 should give 36.",
          "Finish guesses_needed: the pool to the power of the length. maple7 should give 2,176,782,336.",
          "Finish is_common so it returns True for a password on the list, and capital letters do not fool it.",
          "Finish rating: Weak if it is on the common list or needs fewer than 10 ** 14 guesses, Strong for 10 ** 18 or more, OK in between. At a billion guesses a second those two lines are just over a day and about 32 years.",
          "Print the report with the labels Guesses: and Rating:, then one line of advice that fits the password that was typed.",
          "Test it with at least five made-up passwords. Include one from the common list, one that is only digits, and typing nothing at all."
        ],
        stretch: [
          "Print how long the attack would take at 10 ** 9 guesses a second, in units that make sense for the size: seconds, days or years.",
          "Catch disguises: dragon2024 should be rated Weak too. Reuse letters_only from code lab challenge 3.",
          "Passphrase mode: if the password contains dashes, count the words (dashes plus 1) and work out 7776 ** words, the number of passphrases from a 7,776-word list. Report the smaller of the two estimates, because that is the attack a real attacker would pick."
        ],
        starter: "# Password strength checker\n# Only type made-up passwords. Never a real one.\n\ncommon = [\"123456\", \"password\", \"qwerty\", \"iloveyou\", \"dragon\", \"monkey\",\n          \"letmein\", \"abc123\", \"111111\", \"password123\", \"qwerty123\", \"football\"]\n\ndef has_digit(password):\n    for ch in password:\n        if ch.isdigit():\n            return True\n    return False\n\ndef has_lower(password):\n    for ch in password:\n        if ch.islower():\n            return True\n    return False\n\ndef has_upper(password):\n    for ch in password:\n        if ch.isupper():\n            return True\n    return False\n\ndef has_symbol(password):\n    for ch in password:\n        if not ch.isalnum():\n            return True\n    return False\n\ndef pool_size(password):\n    # 1. Add up the pool. A digit adds 10 (done). A lowercase letter adds 26,\n    #    a capital adds 26 and a symbol adds 32. A password can have several.\n    pool = 0\n    if has_digit(password):\n        pool = pool + 10\n    return pool\n\ndef guesses_needed(password):\n    # 2. Return the pool to the power of the password's length.\n    return 0\n\ndef is_common(password):\n    # 3. Return True if the password is on the common list.\n    #    Capital letters must not fool it: Dragon is still dragon.\n    return False\n\ndef rating(password):\n    # 4. Return \"Weak\", \"OK\" or \"Strong\".\n    #    On the common list: Weak, whatever the math says.\n    #    Fewer than 10 ** 14 guesses: Weak.\n    #    10 ** 18 guesses or more: Strong.\n    #    In between: OK.\n    return \"?\"\n\npassword = input(\"Type a made-up password: \")\n# 5. Print the report with these two labels, so the checks can read it:\n#    Guesses: (the number)\n#    Rating: (Weak, OK or Strong)\n# 6. Print one line of advice that fits this password.\n",
        checks: [
          {
            say: "maple7: a pool of 36 and a length of 6 give 2,176,782,336 guesses. Weak",
            inputs: [
              "maple7"
            ],
            out: "(?=[\\s\\S]*2,?176,?782,?336)(?=[\\s\\S]*rating\\W*weak)"
          },
          {
            say: "mapleotter: 26 ** 10 = 141,167,095,653,376 guesses, just over 10 ** 14. OK",
            inputs: [
              "mapleotter"
            ],
            out: "(?=[\\s\\S]*141,?167,?095,?653,?376)(?=[\\s\\S]*rating\\W*ok\\b)"
          },
          {
            say: "MAPLEOTTERLAMP: only capitals is still a pool of 26. 26 ** 14 guesses. Strong",
            inputs: [
              "MAPLEOTTERLAMP"
            ],
            out: "(?=[\\s\\S]*64,?509,?974,?703,?297,?150,?976)(?=[\\s\\S]*rating\\W*strong)"
          },
          {
            say: "m@ple7X: all four kinds make a pool of 94. 94 ** 7 guesses is still under 10 ** 14. Weak",
            inputs: [
              "m@ple7X"
            ],
            out: "(?=[\\s\\S]*64,?847,?759,?419,?264)(?=[\\s\\S]*rating\\W*weak)"
          },
          {
            say: "Password123: on the common list once capitals are ignored, so Weak whatever the math says",
            inputs: [
              "Password123"
            ],
            out: "rating\\W*weak",
            notOut: "rating\\W*(ok|strong)"
          },
          {
            say: "qwerty123: 36 ** 9 guesses would be OK by the math, but it is on the common list. Weak",
            inputs: [
              "qwerty123"
            ],
            out: "rating\\W*weak",
            notOut: "rating\\W*(ok|strong)"
          },
          {
            say: "7391: only digits is a pool of 10, so 10,000 guesses. Weak",
            inputs: [
              "7391"
            ],
            out: "(?=[\\s\\S]*\\b10,?000\\b)(?=[\\s\\S]*rating\\W*weak)"
          },
          {
            say: "mapleriverfog: 26 ** 13 is just over 10 ** 18. Strong",
            inputs: [
              "mapleriverfog"
            ],
            out: "(?=[\\s\\S]*2,?481,?152,?873,?203,?736,?576)(?=[\\s\\S]*rating\\W*strong)"
          },
          {
            say: "m@ple7Xq2: 94 ** 9 guesses is just under 10 ** 18. OK, not Strong",
            inputs: [
              "m@ple7Xq2"
            ],
            out: "(?=[\\s\\S]*572,?994,?802,?228,?616,?704)(?=[\\s\\S]*rating\\W*ok\\b)"
          },
          {
            say: "Typing nothing does not crash it",
            inputs: [
              ""
            ],
            ends: true
          }
        ],
        rubric: [
          "It runs with no errors for anything typed, including nothing at all.",
          "pool_size and guesses_needed give the right numbers: maple7 gives a pool of 36 and 2,176,782,336 guesses.",
          "The rating is right in all three bands, and a password on the common list is Weak even when its guess count is huge.",
          "The advice fits the password that was typed, and the student can explain why length adds more guesses than symbols do."
        ]
      },
      plan: {
        materials: [
          "Laptops",
          "Projector showing Teach mode",
          "A whiteboard or paper to tally the warm-up vote"
        ],
        steps: [
          {
            min: 4,
            what: "Steps 1 and 2, warm-up: 8 mixed characters or 14 lowercase letters? Vote first, then run the numbers"
          },
          {
            min: 17,
            what: "Teach steps 3 to 9: def and parameters, return or print, find the bug in has_digit, how passwords really get cracked, what protects an account"
          },
          {
            min: 13,
            what: "Code lab: three challenges. Move everyone on at minute 34, even if challenge 3 is not done"
          },
          {
            min: 13,
            what: "Project: password strength checker. Start in class, finish at home"
          },
          {
            min: 8,
            what: "Drill, then quiz and wrap-up"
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
        "2-NI-05 Explain how physical and digital security measures protect electronic information",
        "2-IC-23 Describe tradeoffs between allowing information to be public and keeping information private and secure",
        "2-AP-11 Create clearly named variables that represent different data types and perform operations on their values"
      ],
      learn: "How phishing gets past people, how to find the site a web address really leads to, and how lists and dictionaries let a program work through a whole inbox.",
      do: "Sort a practice inbox, write code that pulls the real site out of a link, then build a phishing quiz from messages you write.",
      takeHome: "A phishing quiz game with your own messages, to try out on your family.",
      tabs: {
        activity: "Inbox and code lab"
      },
      lesson: [
        {
          h: "How phishing works",
          p: "Phishing is a message that pretends to come from someone you trust (a game, your school, a friend) so that you do something for the attacker: type your password into a fake login page, send over a login code, or open a file. It skips the hard part of an attack. Guessing a long password means working through an enormous number of possibilities, which costs an attacker time and computing power. A convincing message takes one tap, and you do the typing for them."
        },
        {
          h: "Red flags, and why they work",
          p: "Pressure: a deadline, a threat or a prize. People in a hurry skip the checking, which is the whole idea. A request for a password or a login code: real services do not ask you to send those in a message. A sender address that is slightly off, like gamehub-acc0unt.net. A link that goes somewhere other than it claims. One flag is enough to stop and check. No flags does not prove a message is real: careful attackers write calm, well-spelled messages, and a stolen account sends from a name you know."
        },
        {
          h: "Reading a web address",
          p: "The host is the part between the // and the next single /. Read the host from the right. For most addresses, the last two parts (like gamehub.com) are the site you actually land on. Anything to the left of them is a subdomain the site's owner chose, and anything after the / is just a page name. So https://mail.schoolmail.org/inbox is SchoolMail, but https://schoolmail.org.sign-in-help.net/inbox belongs to whoever owns sign-in-help.net. Some country endings have two parts, like .co.uk, and there the last three parts name the site."
        },
        {
          h: "When one reaches you",
          p: "Do not use the link and do not reply. If the message might be real, get to the site the way you normally do: the app, a bookmark, or typing the address yourself. If it claims to be from a person, ask them some other way. Report it (most mail and chat apps have a report button) and tell an adult you trust. If you already typed a password into a fake page, change it on the real site right away and say so. Two-step login limits the damage, as long as you never pass the code to anyone."
        },
        {
          h: "Lists",
          p: "A list holds many values in order: sites = [\"gamehub.com\", \"schoolmail.org\", \"quickmail.co\"]. Positions start at 0, so sites[0] is \"gamehub.com\", and sites[-1] is the last item. len(sites) counts them, sites.append(x) adds x to the end, x in sites is True or False, and a for loop visits each item in turn. Asking for a position that is not there gives an IndexError."
        },
        {
          h: "split() takes text apart",
          p: "text.split(\"/\") cuts a string at every / and gives back a list of the pieces. \"a.b.c\".split(\".\") is [\"a\", \"b\", \"c\"]. To take a link apart: split on / and the host is at position 2, then split the host on . and join the last two parts. Three more string tools: .lower() makes text lowercase so GameHub.com and gamehub.com compare as equal, .strip() removes spaces from both ends, and .endswith(\".net\") gives True or False."
        },
        {
          h: "Dictionaries hold records",
          p: "A dictionary stores values under names called keys: msg = {\"sender\": \"coach@schoolmail.org\", \"answer\": \"real\"}. You look a value up by its key: msg[\"sender\"]. A key that is not there gives a KeyError. A dictionary key is a label, not a secret: it has nothing to do with the key of a cipher from Week 3. A list of dictionaries is how programs hold records: one dictionary per message, all with the same keys, and a for loop to go through them. inbox[1][\"sender\"] reads left to right: the message at position 1, then its sender."
        }
      ],
      walkthrough: [
        {
          title: "Warm-up: what does this message want?",
          kids: "A friend's real account sends you: \"is this you in this clip??\" with the link https://gamehub.com.clip-share.net/watch",
          do: [
            "In pairs, one minute: decide what the sender wants you to do next.",
            "Name one way to check that does not use the link.",
            "Decide whether it matters that the message came from your friend's real account."
          ],
          say: "Read the message on the screen. It comes from a friend's actual account, in a game chat you both use. In pairs, one minute: what does the sender want you to do, and how would you check without touching the link? (Take answers.) The catch is that the account is real, but your friend may not be the one typing: a stolen account gets used to message everyone on its friends list, because people trust a name they know.",
          tip: "The answer you are after: it wants a tap, and the tap leads to a fake login page. If someone says \"ask the friend\", push on how. Replying in the same chat asks the attacker. Leave the link alone for now. Step 4 covers how to read an address, and step 8 takes this exact link apart in code."
        },
        {
          title: "Why attackers phish",
          lesson: 0,
          do: [
            "Predict: more than a year or less? Then press Run.",
            "Each extra letter multiplies the answer by 26. Work out roughly what length 14 gives, then change length and run it."
          ],
          code: "length = 12\nguesses = 26 ** length\nper_second = 10 ** 9\nyears = guesses / per_second / 60 / 60 / 24 / 365\nprint(f\"A {length}-letter password: {guesses:,} possible\")\nprint(f\"At a billion guesses a second: {years:,.1f} years to try them all\")\nprint(\"By phishing: 1 message, and you type the password in for them\")",
          say: "That message is phishing: pretending to be someone you trust so that you hand over access yourself. Here is why attackers bother. Use the assumption we have used since Week 1, a computer that tries a billion guesses a second: predict how long a 12-letter lowercase password holds out, then run it. A fake login page gets that same password the moment you type it in.",
          tip: "Two minutes at most. The point is the comparison, not the arithmetic. Length 12 gives 3.0 years, and length 14 is 26 ** 2 = 676 times that, about 2,000 years. If someone points out that the attacker finds it halfway through on average: correct, and half of years is still years."
        },
        {
          title: "Red flags, and why they work",
          lesson: 1,
          do: [
            "Read the four flags on the card.",
            "Check the warm-up message against each one: \"is this you in this clip??\" from a friend's real account, with the link https://gamehub.com.clip-share.net/watch. Which of the four does it have?",
            "Explain how a message with no deadline and no threat can still be phishing."
          ],
          say: "Four things to look for. Pressure: a deadline, a threat or a prize, because people who are rushed skip the checking. A request for a password or a login code, which real services do not ask you to send in a message. A sender address that is slightly off. A link that goes somewhere other than it claims. Now check the warm-up message against the list: it has exactly one of the four, and that is why it works.",
          tip: "Someone will say bad spelling. It can be a sign, but plenty of phishing is spelled perfectly, so do not let them lean on it. The warm-up message hooks you with curiosity, which is not on the list, and that is the point. The question that works on nearly every message: what does it want me to do next?"
        },
        {
          title: "Read the address",
          lesson: 2,
          do: [
            "Find the host in each address: everything between the // and the next single /.",
            "Read each host from the right and say its last two parts.",
            "Sort these into GameHub and not GameHub: https://gamehub.com/login, https://gamehub.com.login-check.net/account, https://gamehub-support.co/gamehub.com, https://login.gamehub.com/reset"
          ],
          say: "A fake link has to hide one thing: the site it really leads to. Here is how to read that off any address. Find the host: everything between the double slash and the next single slash. Read it from the right: the last two parts are the site you actually land on, anything left of them is a subdomain the owner made up, and anything after the slash is just a page name. So decide for each of the four: GameHub, or someone else?",
          tip: "Write the four on the board and have students underline the last two parts of each host. The first and the last are GameHub. The one that catches people is login.gamehub.com: a subdomain on the left is normal. If a strong student brings up .co.uk, say yes, some country endings need three parts, and the rule covers the common case."
        },
        {
          title: "Sort the practice inbox",
          kids: "Eight emails. Report the phishing, keep the real ones.",
          do: [
            "Open the Inbox and code lab task.",
            "For each email, check the sender's address, what it asks for, and where the link really goes.",
            "Point at a link to see its real address before you decide.",
            "Stop when the inbox is sorted. The code challenges come later."
          ],
          go: "activity",
          say: "Open the practice inbox: eight emails, four minutes. Report each one as phishing or keep it. Check three things first: the sender's address, what the email wants you to do, and where the link really goes, which you can see by pointing at it. A link does not make an email fake, and a missing link does not make it real. Stop when the inbox is sorted; we do the code part together.",
          tip: "Four minutes, then call it. Watch for students who report the GameHub news email because it has a link. It is real, and that mistake is the one to talk about in the next step."
        },
        {
          title: "When a real one reaches you",
          lesson: 3,
          do: [
            "Say which email was hardest to call, and why.",
            "Read the card and put the steps in your own words.",
            "Explain why a login code is worth as much to an attacker as the password."
          ],
          say: "Which email was hardest to call? (Take two answers.) In the inbox you pressed Report. Outside it: do not use the link, get to the site the way you normally would, and if the message claims to be from a person, ask them some other way. If you already typed a password into a fake page, change it on the real site right then and tell an adult. Careful people get fooled too; how fast you react is the part you control.",
          tip: "Keep it matter-of-fact so nobody feels judged for having fallen for one. One sentence on two-step login: it stops a stolen password from being enough, unless you hand over the code as well, which is exactly what the \"oops, my code went to you\" email is after."
        },
        {
          title: "Lists: predict, then run",
          lesson: 4,
          do: [
            "Before you press Run, write down what the four print lines above the loop will show.",
            "Press Run and compare with your prediction.",
            "Change flags[0] to flags[5]. Read the error, then fix it."
          ],
          code: "flags = [\"deadline\", \"threat\", \"prize\", \"asks for a code\"]\nprint(len(flags))\nprint(flags[0], \"/\", flags[-1])\nflags.append(\"odd sender address\")\nprint(len(flags))\nprint(\"prize\" in flags)\nfor flag in flags:\n    print(\"Check for:\", flag)",
          say: "That inbox kept eight emails in one variable. That is a list: values in order, inside square brackets, the same thing you used for the common passwords in Week 4. Before anyone presses Run, predict the first four lines of output. Two facts you need: positions start at 0, and position -1 means the last item. Then ask for flags[5] and read what Python tells you.",
          tip: "The usual wrong predictions: flags[0] is \"threat\", or the second len is still 4. Let the output correct them. Spend 30 seconds on the IndexError, because they will meet it again in the lab."
        },
        {
          title: "split() takes an address apart",
          lesson: 5,
          do: [
            "Predict the list that pieces holds, position 1 especially. Then press Run.",
            "Explain why pieces[1] came out the way it did.",
            "Change the link to https://login.gamehub.com/reset and predict the last line before you run it.",
            "Add print(host.endswith(\".com\")) as the last line. Predict it for both links, then run."
          ],
          code: "link = \"https://gamehub.com.clip-share.net/watch\"\npieces = link.split(\"/\")\nprint(pieces)\nhost = pieces[2]\nparts = host.split(\".\")\nprint(parts)\nsite = parts[-2] + \".\" + parts[-1]\nprint(\"Really goes to:\", site)",
          say: "Now make Python do what you did by hand in step 4. split cuts a string at every copy of the character you give it and hands back a list of the pieces. This is the link from the warm-up. Split on the slash and the host is at position 2; split the host on the dot and the last two parts are the real site. Predict what pieces holds before you run it, position 1 especially.",
          tip: "pieces[1] is an empty string because nothing sits between the two slashes. A student who can explain that has understood split. If someone asks why not just test whether \"gamehub.com\" is in the link, have them try that test on this link by hand. If someone suggests host.endswith(\"gamehub.com\"), ask what it says about notgamehub.com: True, which is why the lab compares the last two parts with ==."
        },
        {
          title: "A dictionary is one record",
          lesson: 6,
          do: [
            "Predict what inbox[1][\"sender\"] prints, then press Run.",
            "Add a fourth message: copy the last dictionary's line, paste it under that line, and change the three values.",
            "Change msg[\"text\"] to msg[\"txt\"]. Read the error, then fix it."
          ],
          code: "inbox = [\n    {\"sender\": \"coach@schoolmail.org\", \"text\": \"Practice moved to 5:00.\", \"answer\": \"real\"},\n    {\"sender\": \"prizes@gamehub-g1fts.biz\", \"text\": \"You won. Type your password in 5 minutes.\", \"answer\": \"phish\"},\n    {\"sender\": \"news@gamehub.com\", \"text\": \"New levels on Saturday.\", \"answer\": \"real\"},\n]\nprint(inbox[1][\"sender\"])\ncount = 0\nfor msg in inbox:\n    if msg[\"answer\"] == \"phish\":\n        count = count + 1\n        print(\"PHISH:\", msg[\"text\"])\nprint(\"Phishing:\", count, \"of\", len(inbox))",
          say: "One email is several values at once: a sender, a text, and whether it is phishing. A dictionary keeps them together under names called keys, and you look a value up with square brackets and the key. Put several dictionaries in a list and you have a whole inbox, with a loop to go through it. Read inbox[1][\"sender\"] left to right: the message at position 1, then its sender. Predict it, then run.",
          tip: "Typing dictionaries is where the time goes: a missing comma between two of them, or a key without quotes. Tell them to copy a whole line and edit it. KeyError only means the key is spelled differently from the data. If the word key causes confusion: a dictionary key is a label, not the secret number from the Week 3 cipher."
        },
        {
          title: "Code lab",
          kids: "Two challenges: a link checker and an inbox scanner.",
          do: [
            "Go back to the Inbox and code lab task.",
            "Challenge 1: decide whether a link is safe from the site it really goes to.",
            "Challenge 2: flag every sender whose site is not on the trusted list.",
            "Press Check my code after each one, and read any check that fails."
          ],
          go: "activity",
          say: "Back to the same task for two challenges, about ten minutes. The first takes a link and decides whether it really goes to gamehub.com. The checks feed it look-alike links, so testing whether the name shows up somewhere in the link will not pass. The second scans a list of messages and flags every sender whose site is not on a trusted list, and one of those senders is a look-alike too. When a check fails, read it before you ask for help: it names the input that broke your code.",
          tip: "Challenge 1: an IndexError means they split on the wrong character or took the wrong piece, so have them print the list. Challenge 2: the usual bug is testing the whole sender against the trusted list when only the part after the @ belongs there. The sender at secure-gamehub.com is there to catch endswith. Anyone done early starts the project."
        },
        {
          title: "Project: phishing quiz game",
          kids: "Write a quiz that tests whether someone can tell phishing from real.",
          do: [
            "Open the Project task and run the starter once.",
            "Add at least 2 messages of your own. Made-up senders and sites only.",
            "Finish the numbered steps: check the answer, keep score, print why, list what was missed.",
            "Swap seats and play a neighbor's quiz, then Turn in."
          ],
          go: "takehome",
          say: "The project is a phishing quiz that you write and someone else plays. The starter holds three messages as dictionaries; add at least two of your own. A good fake is hard to call: no shouting, just one thing wrong, like a link whose last two parts are not the site it claims to be. Your code checks each answer, keeps score, prints the reason, and lists what the player missed. Everything in it is made up and stays inside the quiz: sending a fake message to fool a real person is not what we do here, and it can be against the law.",
          tip: "Typing the messages takes longest, so have them copy one of the starter's dictionaries and edit it. Check that every message has all four keys, spelled the same. Anyone who finishes the six steps takes the first stretch goal, which turns their challenge 1 code into a function."
        },
        {
          title: "Drill",
          kids: "Short questions on lists and on reading messages.",
          do: [
            "Open the Drill task.",
            "Read why each answer is right or wrong before you move on."
          ],
          go: "drill",
          say: "The drill is short questions on lists and on reading messages. A question you miss comes back later, so read the explanation before you move on. If the project used up your time today, do the drill at home."
        },
        {
          title: "Quiz and wrap-up",
          kids: "Three questions. Trace the code before you look at the options.",
          do: [
            "Open the Quiz task. You need 2 out of 3.",
            "Work out each answer yourself before you read the options.",
            "Check that your project says Turned in, or finish it at home."
          ],
          go: "quiz",
          say: "Three questions, and each one needs you to trace code, not recall a definition. Work out your own answer before you read the options, because the wrong ones are the mistakes people usually make. Then check that your project is turned in, or finish it at home and run it on someone in your family. Next week is Showcase Day: you put your tools behind one menu and present to parents, so start deciding which project you want to show.",
          tip: "If time is short, skip the drill and go straight to the quiz. Students who miss a question should read the explanation under it; all three come back to code from steps 7 to 9."
        }
      ],
      activity: {
        type: "pylab",
        pre: "realfake",
        title: "Practice inbox, then code lab",
        intro: "First sort the eight emails in the practice inbox. Then two code challenges: a link checker and an inbox scanner.",
        challenges: [
          {
            title: "Link checker",
            prompt: "Ask for a link and decide whether it really goes to gamehub.com. Work out the site from the last two parts of the host. If it is the trusted site, print SAFE. If not, print WARNING and the site it really goes to. Every test link starts with https:// and some are typed with capital letters.",
            starter: "trusted = \"gamehub.com\"\nlink = input(\"Link: \")\n\n# 1. Split the link on \"/\" and pick out the host.\n# 2. Split the host on \".\" and join its last two parts with a dot.\n#    That is the site the link really goes to.\n# 3. If that site is the trusted one, print SAFE.\n#    Otherwise print WARNING and the site.\n",
            hint: "Print link.split(\"/\") on its own first and count positions from 0 to find the host. Negative positions count from the end, so parts[-1] is the last part and parts[-2] is the one before it. If only the capital letters check fails, find the string method from today that makes GameHub.com and gamehub.com match, and use it before you split.",
            checks: [
              {
                say: "Takes the link apart with split()",
                src: "\\.\\s*r?(split|partition)\\s*\\("
              },
              {
                say: "https://gamehub.com/login is SAFE",
                inputs: [
                  "https://gamehub.com/login"
                ],
                out: "\\bsafe\\b",
                notOut: "warning"
              },
              {
                say: "Trusted name at the front: https://gamehub.com.login-check.net/account gets WARNING and login-check.net",
                inputs: [
                  "https://gamehub.com.login-check.net/account"
                ],
                out: "warning[\\s\\S]*login-check\\.net"
              },
              {
                say: "Trusted name after the slash: https://gamehub-support.co/gamehub.com gets WARNING and gamehub-support.co",
                inputs: [
                  "https://gamehub-support.co/gamehub.com"
                ],
                out: "warning[\\s\\S]*gamehub-support\\.co"
              },
              {
                say: "A subdomain is fine: https://login.gamehub.com/reset is SAFE",
                inputs: [
                  "https://login.gamehub.com/reset"
                ],
                out: "\\bsafe\\b",
                notOut: "warning"
              },
              {
                say: "Close is not the same: https://notgamehub.com/login gets WARNING and notgamehub.com",
                inputs: [
                  "https://notgamehub.com/login"
                ],
                out: "warning[\\s\\S]*notgamehub\\.com"
              },
              {
                say: "Capital letters: HTTPS://GameHub.com/News is still SAFE",
                inputs: [
                  "HTTPS://GameHub.com/News"
                ],
                out: "\\bsafe\\b",
                notOut: "warning"
              }
            ]
          },
          {
            title: "Inbox scanner",
            prompt: "The school trusts two sites. Ask for one more site to trust and add it to the list. Then go through the inbox: for every message whose sender's site (the part after the @) is not on the trusted list, print SUSPECT and the sender. Print nothing for trusted senders. A site only counts as trusted if it matches one on the list exactly. Finish with one line that gives the count and the total. With no extra site it should read: 4 of 6 look suspicious",
            starter: "inbox = [\n    {\"sender\": \"coach@schoolmail.org\", \"text\": \"Practice starts at 5:00 today. Bring water.\"},\n    {\"sender\": \"prizes@gamehub-g1fts.biz\", \"text\": \"You won free coins. Type your password to claim.\"},\n    {\"sender\": \"news@gamehub.com\", \"text\": \"Three new levels come out on Saturday.\"},\n    {\"sender\": \"helpdesk@schoolmail-reset.org\", \"text\": \"Mailbox full. Sign in today or lose your email.\"},\n    {\"sender\": \"newfriend22@quickmail.co\", \"text\": \"my login code went to you by mistake, send it over\"},\n    {\"sender\": \"security@secure-gamehub.com\", \"text\": \"Your account is on hold. Sign in to fix it.\"},\n]\ntrusted = [\"schoolmail.org\", \"gamehub.com\"]\n\nextra = input(\"One more site to trust (or none): \")\n# 1. Add extra to the trusted list.\n\nsuspects = 0\n# 2. Loop over the inbox. For each message, get the site: the part of the sender after the @.\n# 3. If that site is not in the trusted list, print SUSPECT and the sender, and count it.\n\n# 4. After the loop, print the count and the total. With no extra site: 4 of 6 look suspicious\n",
            hint: "A list grows with .append(), the same as in step 7. Try print(\"coach@schoolmail.org\".split(\"@\")) to see the two pieces you get. The site is the second piece, at position 1. Use not in to test whether that site is missing from the trusted list. Count inside the if, and print the total after the loop with no indent.",
            checks: [
              {
                say: "Reads each sender out of its dictionary",
                src: "\\[\\s*[\"']sender[\"']\\s*\\]|get\\s*\\(\\s*[\"']sender[\"']"
              },
              {
                say: "With no extra site (type none), it flags the untrusted senders and says 4 of 6",
                inputs: [
                  "none"
                ],
                out: "^(?=[\\s\\S]*prizes@gamehub-g1fts\\.biz)(?=[\\s\\S]*helpdesk@schoolmail-reset\\.org)(?=[\\s\\S]*newfriend22@quickmail\\.co)[\\s\\S]*\\b4\\s*(of|out of|/)\\s*6\\b"
              },
              {
                say: "A look-alike is not trusted: security@secure-gamehub.com is flagged, even though it ends in gamehub.com",
                inputs: [
                  "none"
                ],
                out: "security@secure-gamehub\\.com"
              },
              {
                say: "It does not flag the coach or the GameHub news",
                inputs: [
                  "none"
                ],
                ends: true,
                notOut: "coach@schoolmail\\.org|news@gamehub\\.com"
              },
              {
                say: "The count is printed once, after the loop, not after every message",
                inputs: [
                  "none"
                ],
                ends: true,
                notOut: "\\d\\s*(of|out of|/)\\s*6\\b[\\s\\S]*\\d\\s*(of|out of|/)\\s*6\\b"
              },
              {
                say: "Trusting quickmail.co as well brings it down to 3 of 6",
                inputs: [
                  "quickmail.co"
                ],
                out: "\\b3\\s*(of|out of|/)\\s*6\\b",
                notOut: "newfriend22"
              },
              {
                say: "Trusting gamehub-g1fts.biz (a bad idea) stops that sender being flagged",
                inputs: [
                  "gamehub-g1fts.biz"
                ],
                out: "^(?=[\\s\\S]*helpdesk@schoolmail-reset\\.org)(?=[\\s\\S]*newfriend22@quickmail\\.co)[\\s\\S]*\\b3\\s*(of|out of|/)\\s*6\\b",
                notOut: "prizes@"
              }
            ]
          }
        ]
      },
      quiz: [
        {
          q: "link = \"https://schoolmail.org.inbox-renewal.net/login\". Then pieces = link.split(\"/\"), host = pieces[2] and parts = host.split(\".\"). What is parts[-2] + \".\" + parts[-1]?",
          options: [
            "schoolmail.org",
            "inbox-renewal.net",
            "schoolmail.org.inbox-renewal.net"
          ],
          answer: 1,
          why: "link.split(\"/\") gives ['https:', '', 'schoolmail.org.inbox-renewal.net', 'login'], so the host is the piece at position 2. Its parts are schoolmail, org, inbox-renewal and net. The last two are inbox-renewal and net: that is the site the link really goes to."
        },
        {
          q: "inbox = [{\"sender\": \"coach@schoolmail.org\"}, {\"sender\": \"win@gamehub-g1fts.biz\"}]. Then inbox.append({\"sender\": \"news@gamehub.com\"}). What does print(len(inbox), inbox[1][\"sender\"]) show?",
          options: [
            "3 win@gamehub-g1fts.biz",
            "3 coach@schoolmail.org",
            "2 win@gamehub-g1fts.biz"
          ],
          answer: 0,
          why: "append adds a third dictionary, so len(inbox) is 3. Positions start at 0, so inbox[1] is the second message, and its sender is win@gamehub-g1fts.biz."
        },
        {
          q: "A link checker has host = link.split(\"/\")[2] and then: if host.endswith(\"gamehub.com\"): print(\"SAFE\"). Which link does it wrongly call SAFE?",
          options: [
            "https://gamehub.com.login-check.net/account",
            "https://login.gamehub.com/reset",
            "https://notgamehub.com/login"
          ],
          answer: 2,
          why: "endswith only looks at the last characters of the host. The host notgamehub.com ends in gamehub.com, so it is called SAFE, but it is a different site. The first host ends in login-check.net, so it is not called SAFE. The second is called SAFE and really is GameHub. Comparing the last two parts with == closes the gap."
        }
      ],
      task: {
        type: "project",
        title: "Phishing quiz game",
        prompt: "Build a quiz that shows messages one at a time and asks: phish or real? Each message is a dictionary with a text, a link, the answer and the reason. Your program checks each answer, keeps score, explains why, and finishes with a list of what the player missed. Write some of the messages yourself, then have someone play it.",
        steps: [
          "Add at least 2 messages of your own to the list, so there are 5 or more. Each one needs the same four keys: text, link, answer and why. Use \"\" for the link when a message has none. Made-up senders and sites only.",
          "Clean up what the player types with .strip() and .lower(), so \" Phish \" and \"REAL\" still count.",
          "If the guess matches the message's answer, add 1 to the score and print Correct. Otherwise print Wrong and append the message to the missed list.",
          "Right or wrong, print the message's why.",
          "After the loop, print the score, like: You got 3 out of 5",
          "If the player missed anything, print \"Review these:\" and the text of each missed message."
        ],
        stretch: [
          "Write a function real_site(link) that returns the last two parts of the host, using your code from the link checker. After each answer, if the message has a link, print the site it really goes to.",
          "If the player types anything other than phish or real, ask again until they do, so a typo does not cost a point. Then add a percent to the final score with score * 100 // len(messages).",
          "Shuffle the messages with random.shuffle(messages) so the order changes every game. Then give each phish a fifth key, flag, that names its main red flag, and finish by printing the flags the player fell for, each one only once."
        ],
        starter: "# Phishing quiz game. Every sender, site and message in here is made up.\nmessages = [\n    {\n        \"text\": \"GameHub News: three new levels come out on Saturday.\",\n        \"link\": \"https://gamehub.com/news\",\n        \"answer\": \"real\",\n        \"why\": \"The link really goes to gamehub.com, and it asks you for nothing.\",\n    },\n    {\n        \"text\": \"GameHub Security: confirm your password in 10 minutes or lose your account.\",\n        \"link\": \"https://gamehub.com.login-check.net/confirm\",\n        \"answer\": \"phish\",\n        \"why\": \"A deadline, a threat, and the link really goes to login-check.net.\",\n    },\n    {\n        \"text\": \"hey, my login code got sent to you by mistake. can you send it to me?\",\n        \"link\": \"\",\n        \"answer\": \"phish\",\n        \"why\": \"A login code sent to you opens your account, not theirs.\",\n    },\n    # 1. Add at least 2 messages of your own here, with the same four keys.\n    #    Made-up senders and sites only.\n]\n\nscore = 0\nmissed = []\nprint(\"PHISH OR REAL?\")\n\nfor msg in messages:\n    print()\n    print(msg[\"text\"])\n    if msg[\"link\"] != \"\":\n        print(\"Link:\", msg[\"link\"])\n    guess = input(\"phish or real? \")\n    # 2. Clean up guess, so \" Phish \" and \"REAL\" still count.\n    # 3. If guess matches the message's answer, add 1 to score and print Correct.\n    #    Otherwise print Wrong and add the message to the missed list.\n    # 4. Either way, print the message's why.\n\n# 5. Print the score, like: You got 3 out of 5\n# 6. If anything was missed, print \"Review these:\" and the text of each missed message.\n",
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
          "It runs to the end with no errors, whatever mix of phish and real the player types.",
          "It has 5 or more messages, both phish and real, at least 2 written by the student, and every message has all four keys.",
          "It cleans up the player's answer, checks it against the message, keeps score, prints the why each time, and ends with the score and the missed messages.",
          "The student's own phish uses a believable red flag, such as a look-alike link, and its why names that flag. Nothing in the quiz is a real person, number or site."
        ]
      },
      plan: {
        materials: [
          "Laptops",
          "Projector showing Teach mode",
          "Whiteboard and marker for the four web addresses in step 4"
        ],
        steps: [
          {
            min: 4,
            what: "Step 1, warm-up: a message from a friend's real account. What does the sender want, and how would you check?"
          },
          {
            min: 8,
            what: "Steps 2 to 4: why attackers phish (run the numbers), the red flags, reading a web address by hand"
          },
          {
            min: 6,
            what: "Steps 5 and 6: sort the practice inbox (4 minutes), then what to do when a real one reaches you"
          },
          {
            min: 10,
            what: "Steps 7 to 9: lists, split() on a link, dictionaries. Predict, then run."
          },
          {
            min: 10,
            what: "Step 10, code lab: link checker and inbox scanner"
          },
          {
            min: 13,
            what: "Step 11, project: phishing quiz game. Swap and play, then turn in or finish at home."
          },
          {
            min: 4,
            what: "Steps 12 and 13: quiz and wrap-up. The drill is for anyone with time left, otherwise at home."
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
        "2-AP-13 Decompose problems and subproblems into parts to facilitate the design, implementation, and review of programs",
        "2-AP-17 Systematically test and refine programs using a range of test cases",
        "2-AP-19 Document programs in order to make them easier to follow, test, and debug"
      ],
      learn: "How to put several functions behind one menu, check what the user types before trusting it, and find bugs with tests and error messages.",
      do: "Build a security toolkit that survives bad input, then present it to your family.",
      takeHome: "A certificate, and a security toolkit you can keep adding tools to.",
      tabs: {
        activity: "Plan your talk"
      },
      lesson: [
        {
          h: "One menu, many functions",
          p: "A toolkit is a while loop that prints the choices, reads one, and calls the function that matches. It repeats until the user types q. Each tool is its own function: it takes what it needs as parameters and returns its answer. The menu does the asking and the printing. That split is what lets you fix, test or reuse one tool without touching the others."
        },
        {
          h: "Reading an error",
          p: "An error message gives you three things: a type, a reason and a line number. Start at that line. If the line calls one of your functions, the mistake is often inside that function, so read it next. The types you will meet most: NameError means a name is misspelled or was never made, TypeError usually means text and numbers got mixed, and ValueError from int() means the text was not a whole number. Change one thing, then run again."
        },
        {
          h: "Check input before you trust it",
          p: "input() gives back whatever was typed: letters, a minus sign, or nothing at all. int() crashes on anything that is not a whole number, so check first. answer.isdigit() is True only when there is at least one character and every character is a digit. This is called input validation. One check is not enough if the program then gives up: it should ask again until the answer passes. Many real attacks are nothing more than someone typing what the programmer never planned for into a box that does not check."
        },
        {
          h: "Test with code",
          p: "A function that returns its answer can be tested in one line: print(pin_count(4) == 10000) prints True if it works. Write three kinds of test: an ordinary case, an edge case (the first or last value that should still work, an empty string, zero) and input that should be turned away. Bugs sit at the edges. A crash at least tells you something is wrong. A wrong answer that looks fine tells you nothing, and tests are how you catch it."
        },
        {
          h: "Explaining your code",
          p: "Two minutes, four parts. Say what the program does in one sentence. Run it, and include an input that used to crash it. Point at one function and say what goes in, what comes out and how it gets there. Finish with one bug you fixed and what told you where to look. If you can explain a piece of code to someone who has never seen it, you understand it."
        },
        {
          h: "Build in small steps",
          p: "Change one thing, run it, then change the next. If it worked a minute ago and is broken now, the bug is in what you just changed. Keep the program in a state that runs: two tools that work are worth more than five that are half finished. Write the comment above a function first (what goes in, what comes out) and the code under it gets easier to write."
        }
      ],
      walkthrough: [
        {
          title: "Warm-up: what breaks it?",
          kids: "Try four answers: 4, four, -1, and Enter with nothing typed. Which ones crash it? Which one is worse than a crash?",
          do: [
            "Log in and open Week 6.",
            "With a partner, predict what happens for each answer: 4, four, -1, and Enter with nothing typed.",
            "Run it four times and check your predictions."
          ],
          code: "digits = int(input(\"How many digits in the PIN? \"))\nprint(f\"{10 ** digits:,} possible PINs\")",
          say: "Log in, open Week 6 and look at the two lines on the screen. The program works if you type 4. With a partner, predict what it does if someone types the word four, or minus 1, or just presses Enter. Two of those crash it, and one does something worse than crashing. Decide which is which, then run it and check.",
          tip: "Answers: four and Enter both stop it with a ValueError. -1 prints 0.1 possible PINs with no error at all. Ask why that is worse: a crash tells you something broke, but a wrong answer looks fine and gets believed. Families arrive about 30 minutes in, so set out chairs and settle the presenting order before the session starts."
        },
        {
          title: "One menu, many functions",
          lesson: 0,
          do: [
            "Run it. Pick 1, type 4, then quit with q.",
            "Run it again and type Q. It does not quit. Work out why.",
            "Fix it by changing one line."
          ],
          code: "def ask_number(prompt):\n    return int(input(prompt))\n\ndef pin_count(digits):\n    return 10 ** digits\n\nchoice = \"\"\nwhile choice != \"q\":\n    print(\"1. PIN counter   q. Quit\")\n    choice = input(\"Pick one: \")\n    if choice == \"1\":\n        digits = ask_number(\"How many digits? \")\n        print(f\"{pin_count(digits):,} possible PINs\")\nprint(\"Closed.\")",
          say: "Today your tools go behind one menu, and this is the whole pattern. A while loop prints the choices, reads one and calls the function that matches, until someone types q. Look at how the work is split: pin_count only does the math and returns it, and the menu does the asking and the printing. Run it, then try to quit with a capital Q. It will not quit, and the fix is one method from Week 1.",
          tip: "The fix is .lower() on the end of the input line. Adding .strip() as well means a stray space stops mattering. Point out that typing 2 does nothing and says nothing, which is a problem they fix in the project. If someone asks why pin_count does not just print its answer, hold that for step 5."
        },
        {
          title: "Read the error, follow the call",
          lesson: 1,
          do: [
            "Run it, pick 1, and type the word four.",
            "Read the error. What type is it, and which line does it name?",
            "That line is not where the mistake is. Find the line where it really is."
          ],
          code: "def ask_number(prompt):\n    return int(input(prompt))\n\ndef pin_count(digits):\n    return 10 ** digits\n\nchoice = \"\"\nwhile choice != \"q\":\n    print(\"1. PIN counter   q. Quit\")\n    choice = input(\"Pick one: \").strip().lower()\n    if choice == \"1\":\n        digits = ask_number(\"How many digits? \")\n        print(f\"{pin_count(digits):,} possible PINs\")\nprint(\"Closed.\")",
          say: "Pick 1 and type the word four. It stops, and the error gives you a type, a reason and a line number. Go to that line and it looks fine, because all it does is call ask_number. So read ask_number: that is where int() was handed text that is not a number. That is the method for any error: start at the line it names, and if that line calls a function, read the function next.",
          tip: "The editor names the line the main program was on, which is the call on line 12. The cause is line 2. Have them say the three parts out loud: ValueError, the reason, line 12. Do not fix the crash yet. That is the next step and then the project."
        },
        {
          title: "Check before you trust",
          lesson: 2,
          do: [
            "Run it with four, with -1, and with nothing typed. None of them should crash it.",
            "Add this line at the bottom: print(\"4.0\".isdigit()). Predict what it prints, then run it.",
            "Decide what you would change so it keeps asking until the answer is good."
          ],
          code: "answer = input(\"How many digits in the PIN? \")\nif answer.isdigit():\n    digits = int(answer)\n    print(f\"{10 ** digits:,} possible PINs\")\nelse:\n    print(\"Digits only, like 4.\")",
          say: "input() hands you whatever was typed, so check it before you use it. isdigit is True only when there is at least one character and all of them are digits, which rules out letters, an empty answer and a minus sign. This is called input validation, and plenty of real attacks are just someone typing what the programmer never planned for into a box that does not check. This version survives all three bad answers, but it gives up after the first one. In the project you will make it keep asking, so start thinking about which loop does that.",
          tip: "\"4.0\".isdigit() is False because the dot is not a digit. Do not write the loop for them. Ask: which loop repeats until something changes, and what has to happen inside it so it can ever stop? The answer (ask again inside a while loop) is step 1 of the project."
        },
        {
          title: "Test with code",
          lesson: 3,
          do: [
            "Predict True or False for each of the four test lines. Then run it.",
            "Fix the bug by changing one line. Run again until all four print True.",
            "Look at the last test. Work out why key 23 undoes key 3."
          ],
          code: "def caesar(text, key):\n    result = \"\"\n    for ch in text:\n        if ch.isupper():\n            spot = ord(ch) - ord(\"A\") + key\n            result = result + chr(ord(\"A\") + spot)\n        else:\n            result = result + ch\n    return result\n\nprint(caesar(\"HELLO\", 3) == \"KHOOR\")\nprint(caesar(\"XYZ\", 3) == \"ABC\")\nprint(caesar(\"ROOM 12\", 0) == \"ROOM 12\")\nprint(caesar(\"KHOOR\", 23) == \"HELLO\")",
          say: "Because caesar returns its answer, you can test it with a line of code instead of typing into it by hand. Each of these four lines prints True if the function got it right. Two of them print False, so there is a bug in there. Predict which two before you run it, then find the piece of Week 3 that is missing. Once it is fixed, work out which tests caught the bug and which ones could never have.",
          tip: "Tests 2 and 4 fail because the shift goes past Z. Tests 1 and 3 pass with the bug still in: no letter in them goes past Z, so an ordinary case alone would have missed it. The fix is % 26 on the spot line: spot = (ord(ch) - ord(\"A\") + key) % 26. Key 23 undoes key 3 because 3 + 23 = 26, one full lap of the alphabet. They need that in the project, because isdigit turns away -3."
        },
        {
          title: "Project: security toolkit",
          lesson: 5,
          go: "takehome",
          do: [
            "Open the Project task.",
            "Do the numbered steps in order: fix the crash, finish the guess counter, add a tool of your own. Run it after each one.",
            "Try to break it: letters for the key, Enter with nothing typed, a choice that is not on the menu.",
            "Press Check my code, then Turn in."
          ],
          say: "You have about fifteen minutes. The starter is a working toolkit with a finished cipher, and it has the same crash you just found. Do the numbered steps in order and run it after each one, so when something breaks you know which change did it. Step 3 is a tool of your own: reuse a function from an earlier week or write a new one. Then try to break it yourself, because the audience will.",
          tip: "Walk the room at minute 8. Anyone still on step 1 needs the loop question again, not the answer. A toolkit with steps 1 and 2 done is worth presenting, and the site stays open for finishing the rest. Step 2 of the project uses the Week 4 pool rule, so anyone with a finished Week 4 project can paste pool_size and its helper functions in and call them. For a quick third tool, pin_count from step 2 of today is fine. Anyone far behind can present an earlier project. Everybody presents something."
        },
        {
          title: "Plan your talk",
          lesson: 4,
          go: "activity",
          do: [
            "Open the Plan your talk task and pick the project you will present.",
            "Answer the three questions in a sentence or two each.",
            "Say it out loud once to a partner. The partner asks one question."
          ],
          say: "You get two minutes in front of the families, so plan them. One sentence on what the program does, then run it, and include an input that used to crash it. Then pick one function and explain what goes in, what comes out and how it gets there. Fill in the plan, then say it out loud once to a partner. Partners: ask one real question.",
          tip: "Presenting in pairs is fine, and so is presenting an earlier week's project. The strongest move in a demo is typing a bad input on purpose and showing the program handle it. Tell everyone to have their program open and already run once before they stand up. Seat families while students practice."
        },
        {
          title: "Showcase",
          kids: "Two minutes each: say what it does, run it, explain one function.",
          do: [
            "Have your program open and already run once before your turn.",
            "Say what it does, run it, and explain one function.",
            "While others present, think of one question worth asking."
          ],
          say: "Families, welcome. In these workshops the students learned Python and used it to build security tools: a cipher, a password checker, a phishing quiz and more. All of it was tested on made-up data only. Each presenter has two minutes to run a program they wrote and explain how one part of it works. We take one question after each, and a good one is: what happens if I type the wrong thing?",
          tip: "Keep a timer where everyone can see it. With more than eight presenters, run two or three stations at once and let families walk between laptops, or it will not fit. If a program breaks live, have the presenter read the error out loud and say where they would look first. Photos only with permission."
        },
        {
          title: "Quiz and certificate",
          go: "quiz",
          kids: "Three questions. Trace the code before you answer.",
          do: [
            "Open the Quiz task.",
            "Do the Week 6 drill, then finish anything you missed in earlier weeks. The certificate needs the lab (this week, the talk plan), the drill and the quiz from every week.",
            "Open your certificate from the menu and print it."
          ],
          say: "Last quiz. It is three questions and each one makes you trace code, so go line by line. Finish every week and you earn your certificate, so use any time left on tasks you missed. The site stays open after today, and your toolkit will still be there when you want to add to it. Every can you brought in went to MESA Outreach, so thank you for that.",
          tip: "If the showcase ran long, go straight to certificates and thank-yous and let students take the quiz at home. Quiz answers: it returns -5, the str() fix on line 5, and the WAX test."
        }
      ],
      activity: {
        type: "showcase",
        title: "Plan your talk",
        intro: "Pick the project you will present and plan your two minutes: what it does, one part of the code you will explain, and one bug you fixed."
      },
      quiz: [
        {
          q: "ask_number starts with answer = input(prompt). Its next two lines are: if not answer.isdigit(): answer = input(prompt). Its last line is return int(answer). The user types ten, then -5, then 12. What happens?",
          options: [
            "It returns 12",
            "It stops with a ValueError",
            "It returns -5"
          ],
          answer: 2,
          why: "\"ten\" fails the check, so it asks one more time. An if runs once, so \"-5\" is never checked, and int(\"-5\") is a real whole number: -5 comes back and 12 is never asked for. A while in place of the if would keep asking until the answer was all digits."
        },
        {
          q: "The editor says TypeError on line 7. Line 7 is print(report(4)). Inside report, line 5 is return \"PINs: \" + pin_count(digits), and pin_count returns 10 ** digits. Which change fixes it?",
          options: [
            "On line 7, change print to return",
            "On line 5, write str(pin_count(digits))",
            "In pin_count, return 10 * digits"
          ],
          answer: 1,
          why: "Line 7 only calls report, so the mistake is inside report. Line 5 joins text to a number, which Python will not do. str() turns the number into text first."
        },
        {
          q: "A caesar function is missing its % 26. Which test prints False and exposes the bug?",
          options: [
            "caesar(\"WAX\", 5) == \"BFC\"",
            "caesar(\"HELLO\", 3) == \"KHOOR\"",
            "caesar(\"TOP\", 6) == \"ZUV\""
          ],
          answer: 0,
          why: "The bug only shows when a letter goes past Z. HELLO shifted by 3 stays well inside the alphabet. In TOP, T plus 6 lands exactly on Z and does not go past it. In WAX, W plus 5 goes past Z, so without % 26 it never wraps around to B."
        }
      ],
      task: {
        type: "project",
        title: "Security toolkit",
        prompt: "Build one program that puts several security tools behind a menu and does not break when someone types the wrong thing. Use made-up passwords and messages only. These tools are for your own programs and made-up data. Trying them on someone else's account is illegal, and it is not what we do here.",
        steps: [
          "Fix ask_number. It must keep asking until the answer is all digits, then return it as an int. Typing three, or pressing Enter with nothing, must not crash the program.",
          "Finish count_guesses(password). It returns pool ** length, and the pool is built the way Week 4 built it: digits add 10, lowercase letters add 26, capitals add 26, and anything else (a symbol or a space) adds 32. Each kind counts once, however many times it appears. The starter handles digits. Add the other three kinds, or paste in your own Week 4 functions and call them.",
          "Write a third tool of your own as a function that takes parameters and returns its answer. Add it to the menu as choice 3.",
          "If the choice is not on the menu, print a line that includes what was typed, like: banana is not on the menu. Then show the menu again.",
          "Test it. HELLO with key 3 gives KHOOR. The made-up password 4821 takes 10,000 guesses, tiger takes 11,881,376, tiger7 takes 2,176,782,336 and Tiger7! takes 64,847,759,419,264. If tiger gives 656,356,768, an else is catching letters it should not: use elif so only one branch runs for each character.",
          "Keep a comment above each function that says what goes in and what comes out."
        ],
        stretch: [
          "Add a cracker tool: print the message shifted by every key from 1 to 25, so a person can pick out the line that reads as English. It only needs a few lines, because caesar already does the work.",
          "Add a choice t that tests the toolkit itself: run at least five lines like caesar(\"XYZ\", 3) == \"ABC\" and print how many passed out of how many.",
          "Make the guess counter say how long the guessing would take. Use the same assumption as every week: 10 ** 9 guesses a second. Print the time in seconds, and in years when it is more than a year."
        ],
        starter: "# Security toolkit: several tools behind one menu.\n# Use made-up passwords and messages only.\n\n# In: the question to ask. Out: the answer as an int.\ndef ask_number(prompt):\n    # 1. This crashes if someone types three, or just presses Enter.\n    #    Keep asking until the answer is all digits. Then return it as an int.\n    return int(input(prompt))\n\n# In: some text and a key. Out: the text with every letter shifted by the key.\ndef caesar(text, key):\n    result = \"\"\n    for ch in text:\n        if ch.isupper():\n            spot = (ord(ch) - ord(\"A\") + key) % 26\n            result = result + chr(ord(\"A\") + spot)\n        elif ch.islower():\n            spot = (ord(ch) - ord(\"a\") + key) % 26\n            result = result + chr(ord(\"a\") + spot)\n        else:\n            result = result + ch\n    return result\n\n# In: a made-up password. Out: how many guesses it takes to try every password like it.\ndef count_guesses(password):\n    # 2. Build the pool the way Week 4 did. Each kind of character counts once:\n    #    digits add 10, lowercase letters add 26, capitals add 26, anything else adds 32.\n    #    Digits are done. Handle the other three kinds the same way, add the four numbers\n    #    up to get the pool, then return pool ** length instead of 0.\n    digit = 0\n    for ch in password:\n        if ch.isdigit():\n            digit = 10\n    return 0\n\n# 3. Write a tool of your own here: a function that takes parameters and returns its answer.\n\n\nchoice = \"\"\nwhile choice != \"q\":\n    print()\n    print(\"--- SECURITY TOOLKIT ---\")\n    print(\"1. Caesar cipher\")\n    print(\"2. Password guess counter\")\n    print(\"q. Quit\")\n    choice = input(\"Pick one: \").strip().lower()\n    if choice == \"1\":\n        text = input(\"Message: \")\n        key = ask_number(\"Key (0 to 25): \")\n        print(\"Result:\", caesar(text, key))\n    elif choice == \"2\":\n        password = input(\"A made-up password: \")\n        print(f\"Guesses to try them all: {count_guesses(password):,}\")\n    # 3. Add your tool as choice 3, and add a line for it to the menu above.\n    # 4. Any other choice except q: print what was typed and say it is not on the menu.\n\nprint(\"Toolkit closed.\")\n",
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
          "It runs, shows the menu again after each tool, and quits cleanly with q.",
          "Bad input does not break it: a key that is not a number is asked for again, and a choice that is not on the menu gets a clear message.",
          "It has at least 3 working tools. Each one is a function that takes parameters and returns its answer, with a comment above it.",
          "The student presented it and explained one function, or the turned-in note explains how one part works and one bug they fixed."
        ]
      },
      plan: {
        materials: [
          "Laptops, with one connected to the projector for presenting",
          "A timer everyone can see",
          "Printed certificates (or a printer)",
          "Chairs set up for families, who arrive about 30 minutes in"
        ],
        steps: [
          {
            min: 4,
            what: "Warm-up while logging in: predict what breaks the two-line PIN program. Settle the presenting order."
          },
          {
            min: 10,
            what: "Teach steps 2 to 5: the menu loop, reading an error, checking input, testing a function with code"
          },
          {
            min: 15,
            what: "Project: security toolkit. Fix the crash, finish the guess counter, add a tool, try to break it. Turn in."
          },
          {
            min: 4,
            what: "Plan your talk and say it once to a partner. Families arrive and sit down."
          },
          {
            min: 18,
            what: "Showcase: two minutes each, one question from the audience after each"
          },
          {
            min: 4,
            what: "Quiz, certificates, thank-yous"
          }
        ]
      }
    }
  ]
};
