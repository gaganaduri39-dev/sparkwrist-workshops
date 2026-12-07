/*
 * SparkWrist Workshops: all editable site content lives in this one file.
 * Change text here; you never need to touch the layout code.
 *
 * Anything in [square brackets] is a placeholder we haven't decided yet.
 * The site highlights placeholders on the page so they're easy to spot.
 */
window.SPARK = {
  // To use a real logo file, set this to "assets/logo.svg" (or .png).
  // Leave it empty to use the built-in "spark wrıst" wordmark.
  logoImage: "",

  // Use word for word. Never change the slogan.
  slogan: "Spark lives with hope, and code with care five dollars gives a child a share!",

  school: "[School name]",
  email: "[email]",
  formLink: "[form link]",
  paymentLink: "[payment link]",

  hero: {
    line: "Weekly coding and cybersecurity club for 4th and 5th graders. $5 wristband. 100% donated to MD Anderson Children's Cancer Hospital.",
    primary: "Get a wristband",
    secondary: "See the curriculum",
    runBy: "Run by Gagan, Krishay and Woody, three high schoolers at [School name], with help from other clubs at our school."
  },

  steps: [
    { title: "Buy a band", text: "Grab a $5 wristband for your kid. One band covers all 6 weeks." },
    { title: "Join the club", text: "Your kid wears it to the club every week and learns to code and stay safe online." },
    { title: "Fund a cure", text: "Every dollar goes to MD Anderson Children's Cancer Hospital in Houston." }
  ],

  session: {
    when: "[Day and time]",
    where: "[Location]",
    length: "[00] minutes per session",
    ratio: "1 adult : [00] kids"
  },

  curriculum: [
    {
      week: 1,
      title: "Hello, Computer",
      learn: "What code actually is, and how computers follow instructions step by step.",
      do: "An unplugged \"program your robot partner\" game, then everyone makes their first Scratch sprite.",
      takeHome: "A link to their very first Scratch project.",
      art: "laptop"
    },
    {
      week: 2,
      title: "Loops and Patterns",
      learn: "Repeat blocks, and why computers are great at doing the same thing over and over.",
      do: "Draw shapes and patterns with code, then remix a friend's pattern.",
      takeHome: "A pattern art project.",
      art: "loop"
    },
    {
      week: 3,
      title: "If This, Then That",
      learn: "Conditionals and events: how a program decides what to do next.",
      do: "Build a simple catch game in Scratch.",
      takeHome: "A game they can actually play.",
      art: "blocks"
    },
    {
      week: 4,
      title: "Secret Codes and Strong Passwords",
      learn: "How a Caesar cipher works and what makes a password strong.",
      do: "Crack coded messages with a cipher decoder, then play a password \"strength meter\" game.",
      takeHome: "A secret-code card to try with family.",
      art: "padlock"
    },
    {
      week: 5,
      title: "Staying Safe Online",
      learn: "Spotting phishing and fake messages, keeping info private, and what a digital footprint is.",
      do: "A \"Real or Fake?\" game with made-up messages.",
      takeHome: "A family online-safety checklist.",
      art: "shield"
    },
    {
      week: 6,
      title: "Showcase Day",
      learn: "How to finish a project and explain how it works.",
      do: "Kids finish their Scratch game and present it to parents.",
      takeHome: "A certificate and their finished project.",
      art: "star"
    }
  ],

  money: {
    statement: "$5 per wristband → 100% to MD Anderson Children's Cancer Hospital",
    line: "Based in Houston, Texas, MD Anderson has a hospital just for kids fighting cancer.",
    // Numbers only, no $ or commas. Leave as null until we have real numbers.
    raised: null,
    goal: null,
    raisedLabel: "$[0,000]",
    goalLabel: "$[0,000]"
  },

  parents: {
    safety: "Every session has adult supervision (1 adult for every [00] kids) and runs at [Location]. Kids stay in the room the whole time, and they are only picked up by a parent or someone you list on the permission slip.",
    bring: ["A water bottle", "A laptop or Chromebook if you have one ([we'll have loaners])", "Their wristband"],
    contact: "Questions? Email us at [email]."
  },

  team: [
    { name: "Gagan Aduri", role: "[Role]" },
    { name: "Krishay Kondapalli", role: "[Role]" },
    { name: "Woody Liu", role: "[Role]" }
  ],

  faq: [
    { q: "Do kids need any coding experience?", a: "Nope. Week 1 starts from zero. If your kid has used Scratch before, they'll get bonus challenges." },
    { q: "Do they need a laptop?", a: "It helps, but it's not required. [We'll have some loaner laptops.]" },
    { q: "Where does the money go?", a: "100% of wristband money goes to MD Anderson Children's Cancer Hospital in Houston, Texas. We don't keep any of it." },
    { q: "What if my kid misses a week?", a: "That's fine. Each week stands on its own, and we'll help them catch up on the project they missed." },
    { q: "Is it safe?", a: "Yes. There's always adult supervision (1 adult : [00] kids), and kids never make accounts with their real names or share personal info." },
    { q: "How long is each session?", a: "[00] minutes, every [Day and time], at [Location]." }
  ]
};
