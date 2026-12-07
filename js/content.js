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

  // Use word for word. Never change the slogan.
  slogan: "Spark lives with hope, and code with care five dollars gives a child a share!",

  school: "Bridgeland High School",
  email: "[email]",
  formLink: "[form link]",       // permission slip form
  paymentLink: "[payment link]", // where wristband payments will go

  // Leaders type this code to make a leader account on a club laptop.
  // Change it before the first session. (It's a light gate, not real security:
  // this file is public, and leader accounts can only see data on that laptop.)
  leaderCode: "spark-leader-2026",

  // Date of the Week 1 session (YYYY-MM-DD). Used to show "this week" and dates.
  // Leave empty until it's decided.
  startDate: "",

  session: {
    when: "[Day and time]",
    where: "[Location]",
    minutes: "[00]",
    ratio: "1 adult : [00] kids"
  },

  home: {
    title: "Weekly coding and cybersecurity club for 4th and 5th graders.",
    sub: "$5 wristband. 100% donated to MD Anderson Children's Cancer Hospital.",
    note: "Run by Gagan, Krishay and Woody at Bridgeland High School, with help from other clubs at our school."
  },

  steps: [
    { title: "Buy a band", text: "Parents grab a $5 wristband. One band covers all 6 weeks." },
    { title: "Join the club", text: "Kids wear it every week, log in here, and learn to code and stay safe online." },
    { title: "Fund a cure", text: "Every dollar goes to MD Anderson Children's Cancer Hospital in Houston." }
  ],

  money: {
    statement: "$5 per wristband → 100% to MD Anderson Children's Cancer Hospital",
    line: "Based in Houston, Texas, MD Anderson has a hospital just for kids fighting cancer.",
    // Real numbers only (no $ or commas). Leave null until we have them.
    raised: null,
    goal: null,
    raisedLabel: "$[0,000]",
    goalLabel: "$[0,000]"
  },

  parents: {
    safety: [
      "There's always adult supervision: 1 adult for every [00] kids.",
      "Kids stay in the room the whole session and are only picked up by a parent or someone listed on the permission slip.",
      "Kid accounts use a made-up nickname. We never ask for their real name, email or birthday, and nothing they do here is shared online."
    ],
    bring: ["A water bottle", "A laptop or Chromebook if you have one ([we'll have loaners])", "Their wristband"],
    contact: "Questions? Email us at [email]."
  },

  team: [
    { name: "Gagan Aduri", role: "[Role]" },
    { name: "Krishay Kondapalli", role: "[Role]" },
    { name: "Woody Liu", role: "[Role]" }
  ],

  faq: [
    { q: "Do kids need any coding experience?", a: "No. Week 1 starts from zero. Kids who already know Scratch get bonus challenges." },
    { q: "Do they need a laptop?", a: "It helps, but it's not required. [We'll have some loaner laptops.]" },
    { q: "Where does the money go?", a: "100% of wristband money goes to MD Anderson Children's Cancer Hospital in Houston, Texas. We don't keep any of it." },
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
      learn: "What code is, and how computers follow instructions exactly.",
      do: "An unplugged \"program your robot partner\" game, then everyone makes their first Scratch sprite.",
      takeHome: "Their first Scratch project link.",
      lesson: [
        { h: "Code is a list of instructions", p: "A computer can't guess what you mean. It does exactly what you tell it, one step at a time, in order. That list of steps is called code, or a program." },
        { h: "Order matters", p: "\"Put on shoes, then socks\" gives you a very weird morning. Computers are the same. If the steps are in the wrong order, the program does the wrong thing. Fixing that is called debugging." },
        { h: "Meet Scratch", p: "Scratch lets you write code by snapping blocks together. Each block is one instruction. The character you program is called a sprite." }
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
          { min: 5, what: "Welcome, name tags (nicknames only), hand out wristbands" },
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
      learn: "Repeat blocks, and why computers are great at doing things over and over.",
      do: "Draw shapes and patterns with code, then remix a friend's pattern.",
      takeHome: "A pattern art project.",
      lesson: [
        { h: "Don't repeat yourself", p: "To draw a square you could write \"move, turn\" four times. Or you could say \"repeat 4 times: move, turn\". That's a loop. It's shorter and easier to fix." },
        { h: "Turning math", p: "To get all the way around a shape you turn 360 degrees in total. A square has 4 corners, so each turn is 360 ÷ 4 = 90. A triangle has 3, so each turn is 120." },
        { h: "Loops make patterns", p: "Put a shape inside another loop and turn a little each time, and you get spirals and flowers. That's how a lot of computer art is made." }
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
      learn: "Conditionals and events: how a program decides what to do next.",
      do: "Build a simple catch game in Scratch.",
      takeHome: "A game they can actually play.",
      lesson: [
        { h: "Programs make decisions", p: "\"If it's raining, then bring an umbrella.\" That's a conditional. Programs check if something is true, and only then do the action." },
        { h: "Events start the action", p: "An event is something that happens, like clicking the green flag or pressing a key. In Scratch, \"when left arrow key pressed\" is an event." },
        { h: "Games are full of ifs", p: "If the apple touches the basket, then add a point. If it hits the ground, then lose a life. Every game you've played works like this." }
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
      learn: "How a Caesar cipher works and what makes a password strong.",
      do: "Crack coded messages with a cipher decoder, then play a password strength meter game.",
      takeHome: "A secret-code card to try with family.",
      lesson: [
        { h: "Caesar's code", p: "Over 2,000 years ago Julius Caesar hid messages by shifting every letter. With a shift of 3, A becomes D and CAT becomes FDW. The shift number is the key." },
        { h: "Why it's easy to crack", p: "There are only 25 possible shifts, so you can just try them all. Real computer codes (encryption) have so many keys that trying them all would take millions of years." },
        { h: "Strong passwords are long", p: "Short passwords like cat123 get guessed in seconds. Pick 3 or 4 random words, like purple-taco-rocket. Use a different one for each account, and only share it with a parent." }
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
      learn: "Spotting phishing and fake messages, keeping info private, and your digital footprint.",
      do: "A \"Real or Fake?\" game with made-up messages.",
      takeHome: "A family online-safety checklist.",
      lesson: [
        { h: "Trick messages", p: "Some messages pretend to be a game, a school or a friend so you'll click a bad link or type your password. Grown-ups call this phishing." },
        { h: "Red flags", p: "Free stuff that's too good to be true. \"Hurry, only 5 minutes!\" A message asking for your password. A weird website name like g4me-prizes.biz. If you see one: don't click, and tell a grown-up." },
        { h: "Your digital footprint", p: "What you post online can stay there for a long time, even if you delete it. Keep your full name, address, school and passwords private, and think before you share." }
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
      learn: "How to finish a project and explain how it works.",
      do: "Kids finish and present a Scratch game to parents.",
      takeHome: "A certificate and their finished project.",
      lesson: [
        { h: "Finish strong", p: "Pick your favorite project from the club and polish it: add a title screen, instructions, or a sound. Small finishing touches make a big difference." },
        { h: "Explain your code", p: "When you present, say three things: what your game does, one block you used and why, and one bug you fixed. That's exactly how real programmers present their work." },
        { h: "You did it", p: "Six weeks ago you didn't know what a sprite was. Now you can code games and spot online tricks. Teach someone at home one thing you learned." }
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
