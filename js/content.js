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

  // Use word for word for now. NOTE: it still mentions five dollars, but the workshops are free
  // (kids bring food). The team needs to pick a new slogan.
  slogan: "Spark lives with hope, and code with care five dollars gives a child a share!",

  /* How it works now: the workshops are free. Each kid brings food items and gets a wristband for all 6 weeks.
     Fill these in when the team decides. They are used all over the site. */
  foodItems: "[3]",                          // how many non-perishable items each kid brings
  foodBank: "[food bank / pantry name]",     // where everything we collect goes
  wristbandPhrase: "[new wristband phrase]", // the words printed on the wristband
  // The one-line pitch. {items} and {bank} are filled in from the two lines above.
  pitch: "Bring {items} food items, get a wristband, and join our free 6-week coding and cybersecurity workshops for 4th and 5th graders. Every can goes to {bank}.",

  school: "Bridgeland High School",
  email: "[email]",
  formLink: "[form link]",       // permission slip form

  // Leaders type this code to make a leader account on a workshop laptop.
  // Change it before the first session. (It's a light gate, not real security:
  // this file is public, and leader accounts can only see data on that laptop.)
  leaderCode: "spark-leader-2026",

  // Date of the Week 1 session (YYYY-MM-DD). Used to show "this week" and dates.
  // Leave empty until it's decided.
  startDate: "",

  /* Skills each kid earns. "can" is the line on their stamp and skills card.
     Drilled skills are mastered after 3+ right answers at 70%+ accuracy. */
  skills: {
    sequence: { name: "Sequences", can: "I can put instructions in the right order.", week: 1 },
    debug: { name: "Debugging", can: "I can find and fix a bug in a program.", week: 1 },
    loop: { name: "Loops", can: "I can use a loop to repeat code.", week: 2 },
    angles: { name: "Shapes and turns", can: "I can work out the turn to draw any shape.", week: 2 },
    events: { name: "Events", can: "I can use events to start my code.", week: 3 },
    conditionals: { name: "If / then", can: "I can use if/then so a program makes decisions.", week: 3 },
    caesar: { name: "Secret codes", can: "I can code and crack a Caesar cipher.", week: 4 },
    passwords: { name: "Strong passwords", can: "I can tell a strong password from a weak one.", week: 4 },
    phishing: { name: "Spot the trick", can: "I can spot a phishing message and know what to do.", week: 5 },
    privacy: { name: "Private info", can: "I know what to keep private online.", week: 5 },
    vocab: { name: "Code words", can: "I can explain what coding and safety words mean.", week: 6 },
    explain: { name: "Show and tell", can: "I can explain how my project works.", week: 6, noDrill: true }
  },

  // Where our lessons come from, shown to leaders and in the README.
  // We follow the same big ideas as these free curricula; we don't copy their materials.
  sources: [
    "Code.org CS Fundamentals: unplugged activities (like \"My Robotic Friends\") and sequences, loops, events, conditionals and debugging",
    "CSTA K-12 Computer Science Standards, grades 3 to 5 (level 1B)",
    "Google's Be Internet Awesome and Common Sense Education digital citizenship lessons",
    "CISA's Secure Our World tips: strong passwords and recognizing phishing"
  ],

  /* Word banks the drills pull random questions from. Add more any time. */
  drillBank: {
    routines: [
      ["Get your toothbrush", "Put toothpaste on it", "Brush your teeth", "Rinse your mouth"],
      ["Dig a small hole", "Drop in a seed", "Cover it with dirt", "Water it"],
      ["Go to scratch.mit.edu", "Click Create", "Drag in a block", "Click the green flag"],
      ["Get two slices of bread", "Spread peanut butter", "Put the slices together", "Take a bite"],
      ["Put on socks", "Put on shoes", "Tie the laces", "Go outside"],
      ["Open the door", "Walk inside", "Close the door", "Take off your backpack"]
    ],
    words: ["CAT", "DOG", "SUN", "BUG", "KEY", "CODE", "SAFE", "LOCK", "STAR", "FISH", "BAND", "LOOP"],
    vocab: [
      ["Algorithm", "A list of steps to do a task"],
      ["Bug", "A mistake in a program"],
      ["Debugging", "Finding and fixing mistakes in code"],
      ["Loop", "Code that repeats"],
      ["Event", "Something that happens, like a click or key press, that starts code"],
      ["Conditional", "An if/then rule that lets a program decide"],
      ["Sprite", "A character or object you program in Scratch"],
      ["Cipher", "A way to turn a message into a secret code"],
      ["Key", "The secret number or word that unlocks a code"],
      ["Phishing", "A trick message that tries to steal your info"],
      ["Digital footprint", "Everything you leave behind online"],
      ["Password", "A secret that proves an account is yours"]
    ],
    shareOk: ["your favorite food", "your favorite animal", "the name of your favorite book", "your favorite color", "a game you like"],
    keepPrivate: ["your home address", "your password", "your phone number", "what school you go to", "your full name", "your birthday"],
    messages: [
      { from: "Your teacher, on the class website", text: "Reminder: library books are due Thursday.", fake: false, flag: "" },
      { from: "FreeGemz <win@gemz-free.biz>", text: "Type your password to get 5,000 free gems!", fake: true, flag: "It asks for your password" },
      { from: "Grandma", text: "Can't wait to see you Sunday!", fake: false, flag: "" },
      { from: "Security Alert", text: "Your tablet is broken! Click here in 2 minutes or lose everything!", fake: true, flag: "It rushes you and scares you" },
      { from: "gamer_kid_10", text: "Don't tell your parents we're chatting. What's your address?", fake: true, flag: "It asks you to keep secrets and share private info" },
      { from: "Your coach", text: "Practice moved to 5:00 today.", fake: false, flag: "" },
      { from: "Prize Center <prizes@v-bucks-winner.co>", text: "You won a FREE phone! Click the link to claim.", fake: true, flag: "Free stuff that's too good to be true, from a weird website" },
      { from: "Rob1ox Support <help@rob1ox-account.net>", text: "Your account will be deleted. Log in here to save it.", fake: true, flag: "The website name is spelled wrong" }
    ]
  },

  session: {
    when: "[Day and time]",
    where: "[Location]",
    minutes: "[00]",
    ratio: "1 adult : [00] kids"
  },

  /* XP and levels on the learning site. XP is worked out from what a kid has finished:
     each task done, each skill learned, and each shield piece. Change names or numbers here. */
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
    hello: "Hi, I'm Sparky! I help with tech trouble and with this week's lesson. What do you need?",
    privacy: "Never type your real name, address, phone number, school or passwords here.",
    quick: ["I can't log in", "Scratch won't load", "Help with this week", "What's a loop?", "My laptop is frozen"],
    stuck: "I'm not sure about that one. Raise your hand and a leader will come help you.",
    personal: "Whoa, that looks like personal info! Please don't share your real name, address, phone, email or passwords online, not even with me. Try asking again without it.",
    topics: [
      { k: ["log in", "login", "sign in", "password", "forgot", "can't get in", "cant get in"], a: "Check your nickname is spelled the same way you made it, and that Caps Lock is off. Still stuck? Raise your hand. A leader can help you make a fresh account on this laptop." },
      { k: ["scratch", "won't load", "wont load", "not loading", "blank"], a: "Try this: 1) Refresh the page. 2) Check the Wi-Fi icon. 3) Close other tabs. 4) Open scratch.mit.edu in a new tab. If it still won't load, tell a leader and pair up with a buddy for now." },
      { k: ["wifi", "wi-fi", "internet", "offline", "no connection"], a: "Look at the Wi-Fi icon in the corner. If it has an X, click it and ask a leader which network to pick. Your progress is saved on this laptop, so you won't lose anything." },
      { k: ["frozen", "freeze", "stuck", "not responding", "slow", "lag"], a: "Wait 10 seconds. Then refresh the page. If the whole laptop is frozen, hold the power button until it turns off, wait, and turn it back on. Tell a leader if it happens again." },
      { k: ["sound", "audio", "hear", "volume", "mute"], a: "Check the volume keys and the speaker icon, and make sure the tab isn't muted. Headphones plugged in? Sound goes there instead." },
      { k: ["battery", "charge", "charger", "dead", "power"], a: "Ask a leader for a charger or a loaner laptop. Your work is saved, so you can keep going on another laptop by logging in." },
      { k: ["zoom", "too big", "too small", "can't see", "cant see"], a: "Press Ctrl and + to make things bigger, Ctrl and - to make them smaller, and Ctrl and 0 to reset. On a Mac use Cmd." },
      { k: ["where", "find my lesson", "what do i do", "lost", "next"], a: "Log in, then open your dashboard. The Continue card shows exactly where you left off. Each week has 5 tasks: Step by step, Activity, Drill, Quiz and Take home." },
      { k: ["quiz", "answer", "answers"], a: "I can't give quiz answers, but I can help you think! Go back to the Step by step lesson for that week, then try the drill. You need 2 out of 3 on the quiz." },
      { k: ["certificate", "shield", "stamp"], a: "Each week you finish lights up one piece of your shield. Finish all 6 to unlock your certificate." }
    ]
  },

  home: {
    title: "Bring food. Get a wristband. Learn to code.",
    note: "Run by Gagan, Krishay and Woody at Bridgeland High School, with help from clubs at our school.",

    // "What is it?" Three short rows, each with a picture. art is a week number (1 to 6) or "shield".
    aboutTitle: "What is SparkWrist Workshops?",
    about: "SparkWrist Workshops is our FBLA Event Planning project. High schoolers teach 4th and 5th graders to code and stay safe online, one free workshop a week for six weeks. This site is where kids log in and learn along with each workshop.",
    rows: [
      { art: 1, title: "Make things with code", text: "Kids code in Scratch, a block coding language made at MIT. They program a robot, draw with loops, and build a game they can really play. No experience needed." },
      { art: 4, title: "Crack codes and stay safe", text: "They crack secret messages, build strong passwords, and learn to spot trick messages online." },
      { art: "shield", title: "Earn a shield piece every week", text: "Finish a week's activity, drill and quiz to light up a piece. Light up all six to earn a certificate." }
    ],

    pathTitle: "Six weeks, six shield pieces",
    pathLead: "Pick a week to see what kids learn, what we do, and what they take home.",

    // The learning site. The pictures are real screenshots of it (assets/).
    appTitle: "Kids log in and learn by doing",
    appLead: "Every kid gets their own account with a made-up nickname. Here's what they see.",
    app: [
      { tab: "Their map", text: "Each week is an island. Kids earn XP, level up from Rookie to Spark Legend, and plant a flag on every island they finish.", img: "assets/app-dashboard.jpg", alt: "The kid's map: a welcome block with Sparky the robot, then six islands, one for each week." },
      { tab: "Lessons", text: "A leader walks the class through each step on the projector while kids follow along on their own screens.", img: "assets/app-lesson.jpg", alt: "A week page with five numbered tasks. The step-by-step lesson is open." },
      { tab: "Activities", text: "Program a robot, draw with loops, build a game, crack secret codes and spot trick messages. Then a drill makes it stick.", img: "assets/app-activity.jpg", alt: "The Week 1 activity: a grid with a robot and a flag, and buttons to add moves to a program." }
    ],

    sparky: {
      title: "Meet Sparky, the workshop helper robot",
      text: "Stuck on a step? Laptop acting up? Kids can ask Sparky anytime. Sparky explains things in simple words, never gives away quiz answers, and reminds kids to keep personal info private.",
      asks: ["What's a loop?", "Scratch won't load", "Help with this week"]
    }
  },

  // What we teach, spelled out. Shown on the homepage under "What is it?".
  teach: {
    title: "What we teach",
    lead: "Three weeks of coding in Scratch, two weeks of cybersecurity, then a showcase for parents.",
    tracks: [
      {
        when: "Weeks 1 to 3",
        title: "Coding in Scratch",
        text: "Scratch is a free coding language made at MIT for ages 8 to 16. Kids snap blocks together instead of typing, so they learn how programs work without worrying about spelling. It runs in a web browser at scratch.mit.edu, with nothing to install.",
        demo: "blocks",
        points: [
          ["Sequences", "putting instructions in the right order"],
          ["Debugging", "finding and fixing a mistake in a program"],
          ["Loops", "using a repeat block to do a job over and over"],
          ["Events", "starting code with a click or a key press"],
          ["If / then", "making a program decide what to do"]
        ],
        make: "a sprite that moves and talks, pattern art drawn with loops, and a catch game that keeps score."
      },
      {
        when: "Weeks 4 and 5",
        title: "Cybersecurity basics",
        text: "No hacking tools, and kids never type a real password. They learn the habits that keep them safe, using paper cipher wheels and the games on this site.",
        demo: "cipher",
        points: [
          ["Caesar cipher", "writing and cracking secret messages by shifting letters"],
          ["Strong passwords", "why three or four random words beat a short password"],
          ["Phishing", "spotting a fake message and knowing what to do"],
          ["Private info", "what to never share online"],
          ["Digital footprint", "why what you post can stay online"]
        ],
        make: "a secret-code card for their family and a family online-safety checklist."
      }
    ],
    finish: { when: "Week 6", title: "Showcase Day", text: "Kids finish a Scratch game, explain how it works, and present it to parents. Light up all six shield pieces and they take home a certificate." },
    note: "We don't teach typed languages like Python or JavaScript in these workshops. The ideas kids learn in Scratch (loops, events and if/then) are the same ideas those languages use."
  },

  steps: [
    { title: "Bring food", text: "Each kid brings {items} non-perishable food items on the first day." },
    { title: "Get your wristband", text: "The wristband gets them into all 6 weeks. It says: {phrase}." },
    { title: "Learn to code", text: "Kids log in here every week, learn to code, and learn to stay safe online." }
  ],

  /* Where the food goes. */
  food: {
    title: "Where the food goes",
    line: "Everything we collect is donated to {bank} to help families in our community.",
    flow: [["{items}", "Food items from each kid"], ["1", "Wristband"], ["6", "Free workshops"]],
    // Real numbers only. Leave null until we have them, and the placeholders below show instead.
    collected: null,
    goal: null,
    collectedLabel: "[000]",
    goalLabel: "[000]",
    bring: ["Canned soup", "Canned vegetables or fruit", "Peanut butter", "Pasta", "Rice", "Cereal", "Canned tuna or chicken"],
    dontBring: "Glass jars, expired or opened food, homemade food."
  },

  parents: {
    safety: [
      "There's always adult supervision: 1 adult for every [00] kids.",
      "Kids stay in the room the whole session and are only picked up by a parent or someone listed on the permission slip.",
      "Kid accounts use a made-up nickname. We never ask for their real name, email or birthday, and nothing they do here is shared online."
    ],
    bring: ["{items} food items on the first day", "Their wristband, every week after that", "A water bottle", "A laptop or Chromebook if you have one ([we'll have loaners])"],
    contact: "Questions? Email us at [email]."
  },

  team: [
    { name: "Gagan Aduri", role: "[Role]" },
    { name: "Krishay Kondapalli", role: "[Role]" },
    { name: "Woody Liu", role: "[Role]" }
  ],

  faq: [
    { q: "What coding language do kids learn?", a: "Scratch, a free block coding language made at MIT. Kids snap blocks together instead of typing. We don't teach Python or JavaScript, but loops, events and if/then work the same way in those languages." },
    { q: "Do kids need any coding experience?", a: "No. Week 1 starts from zero. Kids who already know Scratch get bonus challenges." },
    { q: "Do they need a laptop?", a: "It helps, but it's not required. [We'll have some loaner laptops.]" },
    { q: "Does it cost anything?", a: "No. The workshops are free. Each kid brings {items} non-perishable food items and gets a wristband for all 6 weeks." },
    { q: "Where does the food go?", a: "Everything we collect is donated to {bank} to help families in our community." },
    { q: "What if we forget the food on day one?", a: "[Bring it next week, you can still join]." },
    { q: "What if my kid misses a week?", a: "That's fine. Each week stands on its own, and they can catch up on that week's lesson here at home." },
    { q: "Is it safe?", a: "Yes. There's always adult supervision (1 adult : [00] kids), and kid accounts never use real names or personal info." },
    { q: "How long is each session?", a: "[00] minutes, [Day and time], at [Location]." }
  ],

  /* ---------------------------------------------------------------
   * The 6 weeks. Each week has:
   *   learn / do / takeHome  -> the short summary shown on the homepage
   *   lesson                 -> what kids read when they log in
   *   activity               -> the in-browser activity (type is the game)
   *   quiz                   -> 3 questions, kids need 2 right
   *   task                   -> the take-home
   *   plan                   -> the leader's run sheet for the session
   * --------------------------------------------------------------- */
  weeks: [
    {
      n: 1,
      title: "Hello, Computer",
      icon: "laptop",
      skills: ["sequence", "debug"],
      standards: ["1B-AP-08 Compare and refine algorithms", "1B-AP-15 Test and debug a program"],
      learn: "What code is, and how computers follow instructions exactly.",
      do: "An unplugged \"program your robot partner\" game, then everyone makes their first Scratch sprite.",
      takeHome: "Their first Scratch project link.",
      lesson: [
        { h: "Code is a list of instructions", p: "A computer can't guess what you mean. It does exactly what you tell it, one step at a time, in order. That list of steps is called code, or a program." },
        { h: "Order matters", p: "\"Put on shoes, then socks\" gives you a very weird morning. Computers are the same. If the steps are in the wrong order, the program does the wrong thing. Fixing that is called debugging." },
        { h: "Meet Scratch", p: "Scratch lets you write code by snapping blocks together. Each block is one instruction. The character you program is called a sprite." }
      ],
      // Step-by-step walkthrough. Kids see "kids" + "do" on their laptop; leaders also see "say" and "tip" in Teach mode.
      // A step with lesson: N shows that lesson card. go: opens that tab.
      walkthrough: [
        {
          title: "Welcome to SparkWrist!",
          kids: "Put on your wristband. You're going to learn to code and to stay safe online, and every week you finish lights up a piece of your shield.",
          do: [
            "Find your seat and a laptop.",
            "If you haven't yet, make your workshop account with a made-up nickname.",
            "Wave when you see your shield on the screen."
          ],
          say: "Hi everyone! Who here has played a video game? Every game you've played is made of code, and by the end of today you'll write some. Let's get everyone logged in first. Use a nickname, not your real name.",
          tip: "Walk around and help kids sign up. Write each kid's nickname on their name tag so they don't forget it."
        },
        {
          title: "Code is a list of instructions",
          lesson: 0,
          say: "Computers are super fast but not smart. They can't guess. If I told a computer 'make me a sandwich' it would have no idea. I'd have to say every single step.",
          tip: "Ask: what steps does it take to brush your teeth? Write 4 or 5 on the board."
        },
        {
          title: "Unplugged: program a robot",
          kids: "Time to stand up! Pair up. One of you is the Robot and one is the Coder.",
          do: [
            "The Coder lays arrow cards in a row: forward, turn left, turn right.",
            "The Robot follows the cards exactly, one at a time, on the tape grid.",
            "Get the Robot to the star. Then switch jobs."
          ],
          say: "Robots, you can ONLY do what the card says. No guessing! Coders, if your robot goes the wrong way, that's not the robot's fault. It's a bug in your code.",
          tip: "Have the tape grid ready before kids arrive. About 15 minutes."
        },
        {
          title: "Order matters (debugging)",
          lesson: 1,
          say: "Did anyone's robot walk the wrong way? What did you do? You found the bad card and swapped it. That's called debugging. Real programmers do it all day long.",
          tip: "Celebrate mistakes here. Bugs are normal."
        },
        {
          title: "Program the robot on the computer",
          kids: "Now do the same thing on your laptop.",
          do: [
            "Click the Activity tab at the top.",
            "Click the arrow buttons to add moves to your program.",
            "Press Run. If the robot hits a wall, click the wrong step to remove it and try again.",
            "Beat all 3 levels."
          ],
          go: "activity",
          say: "Same idea, but now the robot is on the screen. Click the arrows to build your program, then press Run. If you crash, find the bug!",
          tip: "Fast finishers: help a neighbor without touching their mouse."
        },
        {
          title: "Meet Scratch",
          lesson: 2,
          say: "Scratch is a free website made by MIT where you code by snapping blocks together, like LEGO. The cat is called a sprite. Today we'll make it move and talk.",
          tip: "Show scratch.mit.edu on the projector."
        },
        {
          title: "Open Scratch",
          kids: "Let's open Scratch.",
          do: [
            "Open a new tab and go to scratch.mit.edu",
            "Click Create at the top left.",
            "You'll see the orange cat. That's your sprite!",
            "Look at the colors on the left: each color is a different kind of block."
          ],
          say: "Everyone go to scratch.mit.edu and click Create. Hands up when you see the cat.",
          tip: "If a kid has a Scratch account from home, they can sign in. Otherwise they don't need one today."
        },
        {
          title: "Make your sprite move and talk",
          kids: "Build this program by dragging blocks into the middle area.",
          do: [
            "Click the yellow Events color. Drag 'when green flag clicked' into the middle.",
            "Click the blue Motion color. Drag 'move 10 steps' and snap it under the yellow block. Change 10 to 50.",
            "Click the purple Looks color. Drag 'say Hello! for 2 seconds' and snap it under.",
            "Click the green flag above the stage. Your cat moves and says hello!"
          ],
          say: "Watch me do it on the projector first, then you try. The yellow block starts everything. Snap the blue one under it until you see a gray shadow.",
          tip: "Common bug: blocks not snapped together. Look for gaps."
        },
        {
          title: "Save your project",
          kids: "Save your work so you keep it.",
          do: [
            "With a Scratch account: click Share, then copy the link from the top of the browser.",
            "No account: click File, then Save to your computer.",
            "Paste your link in the Take home tab if you have one."
          ],
          go: "takehome",
          say: "Let's save! If you have an account, click Share and copy the link. If not, File then Save to your computer.",
          tip: "Kids can add the link at home with a parent later."
        },
        {
          title: "Drill it until it sticks",
          kids: "Quick practice! Answer questions until you get 8 right. Miss one? It comes back later so you can nail it. You'll also see a few from earlier weeks.",
          do: ["Click the Drill tab.", "Read each question carefully, then pick an answer.", "Read why it's right or wrong before you click Next.", "Get 8 right to finish. Do it again to master your skills!"],
          go: "drill",
          say: "Drills are like practicing free throws. The more you do, the more it sticks. If you miss one, don't worry: it comes back so you get another try. Watch the stamps on your skills tracker fill up.",
          tip: "Watch the leader hub's skills column. Kids under 60% on a skill need a quick one-on-one."
        },
        {
          title: "Quiz time",
          kids: "Answer 3 quick questions. Get 2 right and Week 1 is done!",
          do: [
            "Click the Quiz tab.",
            "Answer all 3 questions and click Check my answers.",
            "Show a leader your shield!"
          ],
          go: "quiz",
          say: "Last thing: the quiz. You need 2 out of 3. Then come show me your shield on the screen and I'll punch your real wristband.",
          tip: "Punch the physical wristbands as kids finish."
        }
      ],
      activity: { type: "robot", title: "Program the robot", intro: "Get the robot to the flag. Add moves to your program, then press Run. If it crashes, fix your steps and try again." },
      quiz: [
        { q: "What is code?", options: ["A secret password", "A list of instructions for a computer", "A type of computer"], answer: 1, why: "Code is a list of steps the computer follows exactly." },
        { q: "Your robot walked into a wall. What should you do?", options: ["Give up", "Find the wrong step and fix it", "Turn off the computer"], answer: 1, why: "Finding and fixing mistakes is called debugging. Every coder does it." },
        { q: "In Scratch, what is a sprite?", options: ["A character you program", "A drink", "A broken block"], answer: 0, why: "A sprite is the character or object your code controls." }
      ],
      task: { type: "scratch", prompt: "Make a sprite that moves and says hello in Scratch, then paste the link to your project here." },
      plan: {
        materials: ["Masking tape grid on the floor (5 x 5)", "Arrow cards (forward, turn left, turn right)", "Laptops logged in to Scratch"],
        steps: [
          { min: 5, what: "Welcome, name tags (nicknames only), collect food items, hand out wristbands" },
          { min: 15, what: "Unplugged: kids \"program\" a robot partner across the tape grid with arrow cards" },
          { min: 10, what: "Everyone logs in here and does the Program the Robot activity" },
          { min: 20, what: "Scratch: make a sprite move and say hello" },
          { min: 5, what: "Quiz, save Scratch link as the take-home, punch wristbands" }
        ]
      }
    },
    {
      n: 2,
      title: "Loops and Patterns",
      icon: "loop",
      skills: ["loop", "angles"],
      standards: ["1B-AP-10 Create programs with sequences, events, loops and conditionals", "1B-AP-12 Modify and remix a program"],
      learn: "Repeat blocks, and why computers are great at doing things over and over.",
      do: "Draw shapes and patterns with code, then remix a friend's pattern.",
      takeHome: "A pattern art project.",
      lesson: [
        { h: "Don't repeat yourself", p: "To draw a square you could write \"move, turn\" four times. Or you could say \"repeat 4 times: move, turn\". That's a loop. It's shorter and easier to fix." },
        { h: "Turning math", p: "To get all the way around a shape you turn 360 degrees in total. A square has 4 corners, so each turn is 360 ÷ 4 = 90. A triangle has 3, so each turn is 120." },
        { h: "Loops make patterns", p: "Put a shape inside another loop and turn a little each time, and you get spirals and flowers. That's how a lot of computer art is made." }
      ],
      // Step-by-step walkthrough. Kids see "kids" + "do" on their laptop; leaders also see "say" and "tip" in Teach mode.
      // A step with lesson: N shows that lesson card. go: opens that tab.
      walkthrough: [
        {
          title: "Warm-up: be the robot",
          kids: "Stand up! Let's draw a square with our bodies.",
          do: [
            "Take 3 steps forward.",
            "Turn right.",
            "Do that again... and again... and again."
          ],
          say: "How many times did we do 'walk, turn'? Four! What if I just said 'repeat 4 times: walk, turn'? That's a loop.",
          tip: "Keep it quick and silly, about 5 minutes."
        },
        {
          title: "Don't repeat yourself",
          lesson: 0,
          say: "Programmers are lazy in a good way. Instead of copying the same blocks over and over, we wrap them in a repeat block."
        },
        {
          title: "The turning trick",
          lesson: 1,
          say: "To go all the way around you turn 360 degrees. So for any shape, divide 360 by the number of corners. Square: 360 divided by 4 is 90.",
          tip: "Write 360 ÷ corners = turn on the board and leave it up."
        },
        {
          title: "Draw with loops",
          kids: "Use the trick to draw shapes.",
          do: [
            "Click the Activity tab.",
            "Change the repeat number and the turn.",
            "Press Draw. Make all 4 shapes it asks for."
          ],
          go: "activity",
          say: "Use the 360 trick. The star is a secret challenge: it's 144!",
          tip: "Kids stuck on the triangle: 360 ÷ 3 = 120."
        },
        {
          title: "Loops make patterns",
          lesson: 2,
          say: "Here's the cool part. Put a loop inside a loop and you get spirals and flowers."
        },
        {
          title: "Turn on the Pen in Scratch",
          kids: "Let's draw in Scratch.",
          do: [
            "Go to scratch.mit.edu and click Create.",
            "Click the blue button at the bottom left (Add Extension).",
            "Pick Pen. Green pen blocks show up on the left."
          ],
          say: "Bottom left corner, the blue button. Choose Pen."
        },
        {
          title: "Draw a square with a loop",
          kids: "Build this program:",
          do: [
            "Events: 'when green flag clicked'.",
            "Pen: 'erase all', then 'pen down'.",
            "Control (orange): drag 'repeat 10' and change 10 to 4.",
            "Inside the repeat: Motion 'move 100 steps' and 'turn right 90 degrees'.",
            "Click the green flag!"
          ],
          say: "Put the move and turn INSIDE the repeat, like a sandwich.",
          tip: "If it draws a line only: the turn is outside the loop."
        },
        {
          title: "Make it a pattern",
          kids: "Now make art!",
          do: [
            "Drag another 'repeat' around your whole square loop. Set it to 12.",
            "Inside the big loop, after the square, add 'turn right 30 degrees'.",
            "Click the green flag. Try other numbers. Change the pen color too!"
          ],
          say: "Wrap your square in ANOTHER loop and add a little turn. Then swap screens with a neighbor and remix theirs."
        },
        {
          title: "Drill it until it sticks",
          kids: "Quick practice! Answer questions until you get 8 right. Miss one? It comes back later so you can nail it. You'll also see a few from earlier weeks.",
          do: ["Click the Drill tab.", "Read each question carefully, then pick an answer.", "Read why it's right or wrong before you click Next.", "Get 8 right to finish. Do it again to master your skills!"],
          go: "drill",
          say: "Drills are like practicing free throws. The more you do, the more it sticks. If you miss one, don't worry: it comes back so you get another try. Watch the stamps on your skills tracker fill up.",
          tip: "Watch the leader hub's skills column. Kids under 60% on a skill need a quick one-on-one."
        },
        {
          title: "Save, quiz, punch",
          kids: "Save your pattern and take the quiz.",
          do: [
            "Save or share your project and paste the link in Take home.",
            "Do the Quiz (get 2 of 3 right).",
            "Show a leader your shield."
          ],
          go: "quiz",
          say: "Save your art, then quiz time."
        }
      ],
      activity: { type: "turtle", title: "Draw with loops", intro: "Set the repeat number and the turn, then press Draw. Make each shape the challenge asks for." },
      quiz: [
        { q: "What does a loop do?", options: ["Repeats some code", "Deletes code", "Makes the computer faster"], answer: 0, why: "A loop repeats the blocks inside it." },
        { q: "How many degrees should each turn be to draw a square?", options: ["45", "90", "120"], answer: 1, why: "360 ÷ 4 corners = 90 degrees." },
        { q: "Why use a loop instead of copying blocks?", options: ["It's shorter and easier to change", "It looks cooler", "Scratch makes you"], answer: 0, why: "Change one number in the loop instead of fixing every copy." }
      ],
      task: { type: "scratch", prompt: "Make a pattern art project in Scratch using at least one repeat block. Paste the link here." },
      plan: {
        materials: ["Laptops with Scratch (Pen extension)", "Whiteboard for the 360 ÷ corners trick"],
        steps: [
          { min: 5, what: "Warm-up: act out a square with your body (move, turn x 4)" },
          { min: 10, what: "Lesson: loops and the 360 ÷ corners trick" },
          { min: 10, what: "Draw with Loops activity here" },
          { min: 25, what: "Scratch Pen: draw a shape, then a spiral; remix a neighbor's pattern" },
          { min: 5, what: "Quiz, save link, punch wristbands" }
        ]
      }
    },
    {
      n: 3,
      title: "If This, Then That",
      icon: "blocks",
      skills: ["events", "conditionals"],
      standards: ["1B-AP-10 Create programs with sequences, events, loops and conditionals", "1B-AP-11 Break a problem into smaller parts"],
      learn: "Conditionals and events: how a program decides what to do next.",
      do: "Build a simple catch game in Scratch.",
      takeHome: "A game they can actually play.",
      lesson: [
        { h: "Programs make decisions", p: "\"If it's raining, then bring an umbrella.\" That's a conditional. Programs check if something is true, and only then do the action." },
        { h: "Events start the action", p: "An event is something that happens, like clicking the green flag or pressing a key. In Scratch, \"when left arrow key pressed\" is an event." },
        { h: "Games are full of ifs", p: "If the apple touches the basket, then add a point. If it hits the ground, then lose a life. Every game you've played works like this." }
      ],
      // Step-by-step walkthrough. Kids see "kids" + "do" on their laptop; leaders also see "say" and "tip" in Teach mode.
      // A step with lesson: N shows that lesson card. go: opens that tab.
      walkthrough: [
        {
          title: "Warm-up: if I clap...",
          kids: "Listen carefully!",
          do: [
            "IF the leader claps, THEN jump.",
            "IF the leader snaps, THEN sit down.",
            "If neither happens, stay still!"
          ],
          say: "If I clap, then you jump. If I snap, then you sit. Ready?",
          tip: "Try to trick them. It's fun and it sticks."
        },
        {
          title: "Programs make decisions",
          lesson: 0,
          say: "That game was if/then. Computers check if something is true, and only then do the action."
        },
        {
          title: "Events start the action",
          lesson: 1,
          say: "An event is something that happens: a click, a key press. Scratch's yellow blocks are all events."
        },
        {
          title: "Games are full of ifs",
          lesson: 2,
          say: "Think of your favorite game. What's one if/then rule in it?",
          tip: "Take 3 or 4 answers from kids."
        },
        {
          title: "Build the catch game rules",
          kids: "Match each event to what it should do, then play!",
          do: [
            "Click the Activity tab.",
            "Pick the right 'then' for each rule.",
            "Click Check my rules. Then catch 5 apples with the arrow keys."
          ],
          go: "activity",
          say: "Match the rules, and if you get them all right, your game turns on."
        },
        {
          title: "Scratch: make a basket",
          kids: "Now build it for real in Scratch.",
          do: [
            "Go to scratch.mit.edu and click Create.",
            "Delete the cat: click the trash can on its picture.",
            "Click Choose a Sprite and pick 'Bowl'.",
            "Events: 'when left arrow key pressed' then Motion: 'change x by -10'.",
            "Events: 'when right arrow key pressed' then 'change x by 10'."
          ],
          say: "The bowl is our basket. Left arrow moves x by minus 10, right arrow by plus 10."
        },
        {
          title: "Scratch: make the apple fall",
          kids: "Add an apple that falls.",
          do: [
            "Choose a Sprite: pick 'Apple'.",
            "Events: 'when green flag clicked'.",
            "Motion: 'go to x: 0 y: 180'.",
            "Control: 'forever', with Motion 'change y by -5' inside."
          ],
          say: "The apple starts at the top and forever moves down."
        },
        {
          title: "Scratch: if it touches, add a point",
          kids: "The big if/then!",
          do: [
            "Variables (orange): Make a Variable called score.",
            "Inside the forever loop add Control 'if ... then'.",
            "Sensing: put 'touching Bowl?' in the if.",
            "Inside the if: 'change score by 1' and 'go to x: (pick random -200 to 200) y: 180'."
          ],
          say: "This is the if/then rule from the activity: if the apple touches the bowl, add a point.",
          tip: "Extra challenge: if the apple touches the bottom (y < -170), start again at the top."
        },
        {
          title: "Drill it until it sticks",
          kids: "Quick practice! Answer questions until you get 8 right. Miss one? It comes back later so you can nail it. You'll also see a few from earlier weeks.",
          do: ["Click the Drill tab.", "Read each question carefully, then pick an answer.", "Read why it's right or wrong before you click Next.", "Get 8 right to finish. Do it again to master your skills!"],
          go: "drill",
          say: "Drills are like practicing free throws. The more you do, the more it sticks. If you miss one, don't worry: it comes back so you get another try. Watch the stamps on your skills tracker fill up.",
          tip: "Watch the leader hub's skills column. Kids under 60% on a skill need a quick one-on-one."
        },
        {
          title: "Save, quiz, punch",
          kids: "Save your game and take the quiz.",
          do: [
            "Save or share and paste the link in Take home.",
            "Do the Quiz.",
            "Show a leader your shield."
          ],
          go: "quiz",
          say: "You built a real game! Save it and quiz time."
        }
      ],
      activity: { type: "rules", title: "Build the catch game", intro: "Match each event to what the game should do. Get all the rules right, then play your game and catch 5 apples." },
      quiz: [
        { q: "\"If it's raining, then bring an umbrella\" is an example of a...", options: ["Loop", "Conditional", "Sprite"], answer: 1, why: "If/then is a conditional: do something only when it's true." },
        { q: "Which one is an event?", options: ["Pressing the space key", "The color blue", "The number 7"], answer: 0, why: "An event is something that happens, like a key press or a click." },
        { q: "In a catch game, what should happen if the apple touches the basket?", options: ["The game ends", "Add a point", "Nothing"], answer: 1, why: "If the apple touches the basket, then the score goes up." }
      ],
      task: { type: "scratch", prompt: "Build your catch game in Scratch (a basket that moves with the arrow keys and a falling apple). Paste the link here." },
      plan: {
        materials: ["Laptops with Scratch", "Printed \"if / then\" cards for the warm-up"],
        steps: [
          { min: 5, what: "Warm-up: \"If I clap, then you jump\" game" },
          { min: 10, what: "Lesson: conditionals and events" },
          { min: 10, what: "Build the Catch Game activity here" },
          { min: 25, what: "Scratch: basket moves with arrow keys, apple falls, score goes up" },
          { min: 5, what: "Quiz, save link, punch wristbands" }
        ]
      }
    },
    {
      n: 4,
      title: "Secret Codes and Strong Passwords",
      icon: "padlock",
      skills: ["caesar", "passwords"],
      standards: ["1B-NI-05 Discuss real-world cybersecurity problems and how to protect personal information"],
      learn: "How a Caesar cipher works and what makes a password strong.",
      do: "Crack coded messages with a cipher decoder, then play a password strength meter game.",
      takeHome: "A secret-code card to try with family.",
      lesson: [
        { h: "Caesar's code", p: "Over 2,000 years ago Julius Caesar hid messages by shifting every letter. With a shift of 3, A becomes D and CAT becomes FDW. The shift number is the key." },
        { h: "Why it's easy to crack", p: "There are only 25 possible shifts, so you can just try them all. Real computer codes (encryption) have so many keys that trying them all would take millions of years." },
        { h: "Strong passwords are long", p: "Short passwords like cat123 get guessed in seconds. Pick 3 or 4 random words, like purple-taco-rocket. Use a different one for each account, and only share it with a parent." }
      ],
      // Step-by-step walkthrough. Kids see "kids" + "do" on their laptop; leaders also see "say" and "tip" in Teach mode.
      // A step with lesson: N shows that lesson card. go: opens that tab.
      walkthrough: [
        {
          title: "Warm-up: crack it!",
          kids: "Look at the board: KHOOR. It's a secret word. Can you crack it?",
          do: [
            "Hint: each letter moved forward 3 spots.",
            "K goes back 3 to H..."
          ],
          say: "Who can crack KHOOR? It's HELLO, shifted by 3!",
          tip: "Write KHOOR on the board before kids arrive."
        },
        {
          title: "Caesar's code",
          lesson: 0,
          say: "Julius Caesar used this trick 2,000 years ago to send secret army messages. The shift number is the key."
        },
        {
          title: "Make a cipher wheel",
          kids: "Build your own code machine.",
          do: [
            "Cut out the big circle and the small circle.",
            "Put the small one on top and push the brad through the middle.",
            "Turn the small wheel 3 spots. Now A lines up with D!"
          ],
          say: "Turn your wheel to a key and you can code or decode any message.",
          tip: "Pre-cut circles save a lot of time."
        },
        {
          title: "Why it's easy to crack",
          lesson: 1,
          say: "There are only 25 possible keys, so you can just try them all. Real computers use codes with so many keys it would take millions of years."
        },
        {
          title: "Strong passwords",
          lesson: 2,
          say: "A password is a key for your account. Short ones get guessed in seconds. Three or four random words is the trick.",
          tip: "Remind kids: never type their REAL password into any game or activity."
        },
        {
          title: "Crack it, then lock it",
          kids: "Crack the spy's message, then make a practice password.",
          do: [
            "Click the Activity tab.",
            "Slide the shift until the message makes sense, and type it in.",
            "Make up a practice password (not your real one!) until it says Strong."
          ],
          go: "activity",
          say: "Part 1, crack the message. Part 2, make a practice password. Don't use your real one!"
        },
        {
          title: "Make your secret-code card",
          kids: "Make a code for your family to crack.",
          do: [
            "Click the Take home tab.",
            "Type a secret message and pick a key.",
            "Click Make my card, then Print it."
          ],
          go: "takehome",
          say: "Make a secret message for someone at home. Don't tell them the key!",
          tip: "Print cards for the class at the end."
        },
        {
          title: "Drill it until it sticks",
          kids: "Quick practice! Answer questions until you get 8 right. Miss one? It comes back later so you can nail it. You'll also see a few from earlier weeks.",
          do: ["Click the Drill tab.", "Read each question carefully, then pick an answer.", "Read why it's right or wrong before you click Next.", "Get 8 right to finish. Do it again to master your skills!"],
          go: "drill",
          say: "Drills are like practicing free throws. The more you do, the more it sticks. If you miss one, don't worry: it comes back so you get another try. Watch the stamps on your skills tracker fill up.",
          tip: "Watch the leader hub's skills column. Kids under 60% on a skill need a quick one-on-one."
        },
        {
          title: "Quiz and punch",
          kids: "Take the quiz and punch Week 4.",
          do: [
            "Click the Quiz tab and answer all 3.",
            "Show a leader your shield."
          ],
          go: "quiz",
          say: "Quiz time!"
        }
      ],
      activity: { type: "codes", title: "Crack it, then lock it", intro: "First crack the spy's message. Then build a practice password that rates Strong." },
      quiz: [
        { q: "With a shift of 1, what does B become?", options: ["A", "C", "D"], answer: 1, why: "Shifting forward by 1 turns B into C." },
        { q: "Which password is the strongest?", options: ["max2015", "password", "giraffe-pancake-volcano"], answer: 2, why: "Long passwords made of random words are hardest to guess." },
        { q: "Who can you share your password with?", options: ["Your best friend", "Your parent or guardian", "Anyone who asks nicely"], answer: 1, why: "Only a parent or guardian who helps keep you safe." }
      ],
      task: { type: "codecard", prompt: "Write a secret message, pick a key, and print a code card for your family to crack." },
      plan: {
        materials: ["Paper cipher wheels (two circles + brad fastener)", "Laptops"],
        steps: [
          { min: 5, what: "Warm-up: write KHOOR on the board. Who can crack it? (HELLO, shift 3)" },
          { min: 10, what: "Lesson: Caesar cipher and strong passwords" },
          { min: 10, what: "Build paper cipher wheels" },
          { min: 20, what: "Crack It, Then Lock It activity here" },
          { min: 10, what: "Make and print secret-code cards, quiz, punch wristbands" }
        ]
      }
    },
    {
      n: 5,
      title: "Staying Safe Online",
      icon: "shield",
      skills: ["phishing", "privacy"],
      standards: ["1B-NI-05 Discuss real-world cybersecurity problems and how to protect personal information", "1B-IC-20 Seek diverse perspectives (group role-play)"],
      learn: "Spotting phishing and fake messages, keeping info private, and your digital footprint.",
      do: "A \"Real or Fake?\" game with made-up messages.",
      takeHome: "A family online-safety checklist.",
      lesson: [
        { h: "Trick messages", p: "Some messages pretend to be a game, a school or a friend so you'll click a bad link or type your password. Grown-ups call this phishing." },
        { h: "Red flags", p: "Free stuff that's too good to be true. \"Hurry, only 5 minutes!\" A message asking for your password. A weird website name like g4me-prizes.biz. If you see one: don't click, and tell a grown-up." },
        { h: "Your digital footprint", p: "What you post online can stay there for a long time, even if you delete it. Keep your full name, address, school and passwords private, and think before you share." }
      ],
      // Step-by-step walkthrough. Kids see "kids" + "do" on their laptop; leaders also see "say" and "tip" in Teach mode.
      // A step with lesson: N shows that lesson card. go: opens that tab.
      walkthrough: [
        {
          title: "Warm-up: you won?!",
          kids: "Look at the pop-up on the screen. Real or fake?",
          do: [
            "Think: who sent it?",
            "What does it want you to do?"
          ],
          say: "'YOU WON A FREE TABLET! Click here!' Real or fake? Why?",
          tip: "Show a printed fake pop-up."
        },
        {
          title: "Trick messages",
          lesson: 0,
          say: "Some messages pretend to be someone you trust so you'll click or give away your password. It's called phishing, like fishing for your info."
        },
        {
          title: "Red flags",
          lesson: 1,
          say: "Let's make a red flag list together: free stuff, hurry, asking for passwords, weird websites, keep-it-secret.",
          tip: "Write the red flags on the board."
        },
        {
          title: "Real or Fake?",
          kids: "Spot the tricks.",
          do: [
            "Click the Activity tab.",
            "Read each message. Who's it from? What does it want?",
            "Click Real or Fake. Get all 6 right."
          ],
          go: "activity",
          say: "Look for the red flags on the board."
        },
        {
          title: "Your digital footprint",
          lesson: 2,
          say: "Everything you post leaves a footprint. What should you never share online?"
        },
        {
          title: "What would you do?",
          kids: "Act it out with your group.",
          do: [
            "Your group gets a card with a situation.",
            "Decide what to do.",
            "Act it out for everyone!"
          ],
          say: "Each group gets a situation, like 'a stranger in a game asks what school you go to'. Show us what you'd do.",
          tip: "Always land on: don't click, tell a grown-up, you're never in trouble for asking."
        },
        {
          title: "Family safety checklist",
          kids: "Make rules for your whole family.",
          do: [
            "Click the Take home tab.",
            "Pick at least 3 rules.",
            "Click Make our checklist, then Print it. Stick it on the fridge!"
          ],
          go: "takehome",
          say: "Pick the rules your family will follow and print it."
        },
        {
          title: "Drill it until it sticks",
          kids: "Quick practice! Answer questions until you get 8 right. Miss one? It comes back later so you can nail it. You'll also see a few from earlier weeks.",
          do: ["Click the Drill tab.", "Read each question carefully, then pick an answer.", "Read why it's right or wrong before you click Next.", "Get 8 right to finish. Do it again to master your skills!"],
          go: "drill",
          say: "Drills are like practicing free throws. The more you do, the more it sticks. If you miss one, don't worry: it comes back so you get another try. Watch the stamps on your skills tracker fill up.",
          tip: "Watch the leader hub's skills column. Kids under 60% on a skill need a quick one-on-one."
        },
        {
          title: "Quiz and punch",
          kids: "Take the quiz and punch Week 5.",
          do: [
            "Click the Quiz tab and answer all 3.",
            "Show a leader your shield."
          ],
          go: "quiz",
          say: "Quiz time!"
        }
      ],
      activity: { type: "realfake", title: "Real or Fake?", intro: "Read each message and decide if it's real or a trick. Get them all right to finish." },
      quiz: [
        { q: "A message says \"Type your password to get 5,000 free gems!\" What is it?", options: ["A great prize", "A trick to steal your password", "A message from your teacher"], answer: 1, why: "Real games never ask for your password." },
        { q: "Which of these should you keep private?", options: ["Your favorite color", "Your home address", "Your favorite animal"], answer: 1, why: "Your address tells strangers where you live." },
        { q: "You see a red flag in a message. What should you do?", options: ["Click to see what happens", "Don't click, and tell a grown-up", "Send it to friends"], answer: 1, why: "Don't click, and tell a trusted adult. You're never in trouble for asking." }
      ],
      task: { type: "checklist", prompt: "Pick the rules your family will follow, then print your family online-safety checklist and stick it on the fridge." },
      plan: {
        materials: ["Printed fake messages for the warm-up", "Laptops", "Printer for checklists"],
        steps: [
          { min: 5, what: "Warm-up: show a fake \"You won!\" pop-up. Real or fake?" },
          { min: 10, what: "Lesson: red flags and digital footprint" },
          { min: 15, what: "Real or Fake? activity here" },
          { min: 15, what: "Groups act out \"what would you do\" situations" },
          { min: 10, what: "Make family checklists, quiz, punch wristbands" }
        ]
      }
    },
    {
      n: 6,
      title: "Showcase Day",
      icon: "star",
      skills: ["vocab", "explain"],
      standards: ["1B-AP-17 Describe choices made during program development", "1B-AP-15 Test and debug a program"],
      learn: "How to finish a project and explain how it works.",
      do: "Kids finish and present a Scratch game to parents.",
      takeHome: "A certificate and their finished project.",
      lesson: [
        { h: "Finish strong", p: "Pick your favorite project from the workshops and polish it: add a title screen, instructions, or a sound. Small finishing touches make a big difference." },
        { h: "Explain your code", p: "When you present, say three things: what your game does, one block you used and why, and one bug you fixed. That's exactly how real programmers present their work." },
        { h: "You did it", p: "Six weeks ago you didn't know what a sprite was. Now you can code games and spot online tricks. Teach someone at home one thing you learned." }
      ],
      // Step-by-step walkthrough. Kids see "kids" + "do" on their laptop; leaders also see "say" and "tip" in Teach mode.
      // A step with lesson: N shows that lesson card. go: opens that tab.
      walkthrough: [
        {
          title: "It's Showcase Day!",
          kids: "Today you show your family what you built.",
          do: [
            "Open your favorite project from the workshops.",
            "Get ready to explain it."
          ],
          say: "Six weeks ago you didn't know what a sprite was. Today you're presenting your own games!",
          tip: "Set up chairs for parents and test the projector before they arrive."
        },
        {
          title: "Finish strong",
          lesson: 0,
          say: "Pick one thing to polish: a title, instructions or a sound."
        },
        {
          title: "Add a finishing touch",
          kids: "Pick one and add it in Scratch:",
          do: [
            "A title: Looks 'say Catch the apples! for 2 seconds' when the flag is clicked.",
            "A sound: Sound 'start sound pop' when you score.",
            "Instructions: click Share and type how to play."
          ],
          say: "Add just one finishing touch."
        },
        {
          title: "Explain your code",
          lesson: 1,
          say: "When you present, say three things: what it does, one block you used and why, and one bug you fixed."
        },
        {
          title: "Plan what you'll say",
          kids: "Fill in your presentation plan.",
          do: [
            "Click the Activity tab.",
            "Paste your project link.",
            "Answer the 3 questions. That's your speech!"
          ],
          go: "activity",
          say: "Fill this out and you'll know exactly what to say."
        },
        {
          title: "Present!",
          kids: "Your turn to shine.",
          do: [
            "Show your game on the big screen.",
            "Say what it does, one block you used, and one bug you fixed.",
            "Take a bow!"
          ],
          say: "Let's give a big clap for each presenter.",
          tip: "About 2 minutes each."
        },
        {
          title: "You did it",
          lesson: 2,
          say: "Teach someone at home one thing you learned. And thank you, families: every food item you brought went to [food bank / pantry name] to help families in our community."
        },
        {
          title: "Drill it until it sticks",
          kids: "Quick practice! Answer questions until you get 8 right. Miss one? It comes back later so you can nail it. You'll also see a few from earlier weeks.",
          do: ["Click the Drill tab.", "Read each question carefully, then pick an answer.", "Read why it's right or wrong before you click Next.", "Get 8 right to finish. Do it again to master your skills!"],
          go: "drill",
          say: "Drills are like practicing free throws. The more you do, the more it sticks. If you miss one, don't worry: it comes back so you get another try. Watch the stamps on your skills tracker fill up.",
          tip: "Watch the leader hub's skills column. Kids under 60% on a skill need a quick one-on-one."
        },
        {
          title: "Quiz, certificate, final punch",
          kids: "Last quiz, then get your certificate!",
          do: [
            "Click the Quiz tab and answer all 3.",
            "Open your certificate from your shield page and print it."
          ],
          go: "quiz",
          say: "Final quiz, final punch, then certificates and a group photo (only with permission)."
        }
      ],
      activity: { type: "showcase", title: "Get ready to present", intro: "Paste the link to the project you'll show, then plan what you'll say." },
      quiz: [
        { q: "What should you explain when you present?", options: ["What it does and how you built it", "Only your favorite color", "Nothing, just click play"], answer: 0, why: "Say what it does, a block you used, and a bug you fixed." },
        { q: "Finding and fixing a mistake in code is called...", options: ["Debugging", "Looping", "Phishing"], answer: 0, why: "Debugging is fixing bugs (mistakes) in code." },
        { q: "Which is a good finishing touch for a game?", options: ["Instructions on how to play", "Deleting the sprite", "Making it slower on purpose"], answer: 0, why: "Instructions help players know what to do." }
      ],
      task: { type: "certificate", prompt: "Finish all 6 weeks to unlock your certificate." },
      plan: {
        materials: ["Projector for presentations", "Printed certificates", "Chairs set up for parents"],
        steps: [
          { min: 15, what: "Kids polish their project and fill in Get Ready to Present" },
          { min: 30, what: "Presentations to parents (about 2 minutes each)" },
          { min: 10, what: "Certificates, final wristband punch, group photo (with permission)" }
        ]
      }
    }
  ]
};
