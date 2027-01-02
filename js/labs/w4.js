/* Week 4's problems and case. The format is explained at the top of js/labs/w1.js. */
(window.SPARK_LABS = window.SPARK_LABS || {})[4] = {
 "problems": [
  {
   "slot": 10,
   "title": "What comes back?",
   "kind": "predict",
   "text": "Type exactly what this prints. One of these lines works out an answer that nobody ever sees.",
   "file": "calls.py",
   "hints": [
    "Line 7 gets an 8 back from double. Is there anything on that line that shows it?",
    "Work out line 8 from the inside. The inner double(3) comes back first, and that number goes into double again.",
    "shout puts FOX on the screen while it runs. It has no return, so what does x get?"
   ],
   "win": "Line 7 got its 8 and dropped it. And `print` hands back None too. Add `print(print(\"hi\"))` and see.",
   "code": "def double(n):\n    return n * 2\n\ndef shout(word):\n    print(word.upper())\n\ndouble(4)\nprint(double(double(3)))\nx = shout(\"fox\")\nprint(x)\n",
   "lines": 3
  },
  {
   "slot": 11,
   "title": "Locked for None min",
   "kind": "fix",
   "text": "The lock screen says `Locked for None min`. It should say how long. Find the line that's really wrong and fix it.",
   "file": "lock.py",
   "starter": "def minutes(seconds):\n    print(seconds // 60)\n\ndef lock_message(seconds):\n    return f\"Locked for {minutes(seconds)} min\"\n\nprint(lock_message(300))\n",
   "rows": [
    {
     "call": "lock_message(300)",
     "gives": "'Locked for 5 min'"
    },
    {
     "call": "lock_message(120)",
     "gives": "'Locked for 2 min'"
    },
    {
     "call": "minutes(600)",
     "gives": "10"
    }
   ],
   "hints": [
    "None means a function handed back nothing. Which of the two functions never hands anything back?",
    {
     "say": "Not the answer, but the same mistake. The first one only shows the total. The second one gives it to whoever asked:",
     "code": "def add(a, b):\n    print(a + b)\n\ndef add(a, b):\n    return a + b"
    },
    {
     "say": "Fill in the blank:",
     "code": "def minutes(seconds):\n    ______ seconds // 60"
    }
   ],
   "win": "The line that looked wrong was fine. The mistake was in the function it called. When a real app shows you None or undefined, somebody missed a bug like this one."
  },
  {
   "slot": 12,
   "title": "Check the login",
   "kind": "finish",
   "text": "A good site saves only the hash of your password. `login` gets what somebody typed and the hash that was saved. Add the last line, so it gives back True for the right password and False for a wrong one.",
   "why": "This is how a site checks your password without knowing it.",
   "file": "login.py",
   "files": {
    "tools": "def toy_hash(text):\n    h = 5381\n    for ch in text:\n        h = (h * 33 + ord(ch)) % 4294967291\n    h = h * 1103515245 % 4294967291\n    return f\"{h:08x}\"\n"
   },
   "starter": "from tools import toy_hash   # the one from step 7\n\ndef login(typed, saved):\n    hashed = toy_hash(typed)\n\n",
   "rows": [
    {
     "call": "login(\"dragon\", \"52a3f557\")",
     "gives": "True"
    },
    {
     "call": "login(\"dragoN\", \"52a3f557\")",
     "gives": "False"
    },
    {
     "call": "login(\"52a3f557\", \"52a3f557\")",
     "gives": "False"
    }
   ],
   "hints": [
    "You have two hashes now: hashed and saved. What do you want to know about them?",
    {
     "say": "A comparison is already True or False, so you can hand it straight back. On something else:",
     "code": "def is_teen(age):\n    return age > 12"
    },
    {
     "say": "Fill in the blanks:",
     "code": "    return ______ == _____"
    }
   ],
   "win": "Look at the last row. Somebody stole the hash and typed it in, and it didn't work, because the site hashes that too. They still have to find the word."
  },
  {
   "slot": 13,
   "title": "Digits all the way",
   "kind": "fix",
   "text": "`only_digits` should give True when a PIN is digits from start to end. Right now it says `48x1` is fine. Fix it.",
   "why": "A lot of attacks start with somebody typing something the box didn't expect.",
   "file": "digits.py",
   "starter": "def only_digits(pin):\n    for ch in pin:\n        if ch.isdigit():\n            return True\n        else:\n            return False\n\nprint(only_digits(\"48x1\"))\n",
   "rows": [
    {
     "call": "only_digits(\"4821\")",
     "gives": "True"
    },
    {
     "call": "only_digits(\"48x1\")",
     "gives": "False"
    },
    {
     "call": "only_digits(\"x821\")",
     "gives": "False"
    },
    {
     "call": "only_digits(\"482x\")",
     "gives": "False"
    }
   ],
   "hints": [
    "It sees the 4 and says True. Can you be sure of a yes after one digit? Can you be sure of a no after one letter?",
    {
     "say": "The same shape on something else. One space is enough for a no, and the yes has to wait:",
     "code": "def no_spaces(text):\n    for ch in text:\n        if ch == \" \":\n            return False\n    return True"
    },
    {
     "say": "Fill in the blanks:",
     "code": "    for ch in pin:\n        if ____ ch.isdigit():\n            return _____\n    return ____"
    }
   ],
   "win": "It's `has_digit` turned around: here the no can come early and the yes has to wait. Python can also do this one in a single go, with `pin.isdigit()`."
  },
  {
   "slot": 14,
   "title": "Make them wait",
   "kind": "write",
   "text": "After a wrong PIN, this login makes you wait. 1 second after the first one, then 2, then 4, then 8. It keeps doubling but never goes over 60. Write `wait(tries)`. It gets the number of wrong tries and gives back the seconds.",
   "why": "You'd hardly notice. A program with 10,000 guesses would.",
   "file": "wait.py",
   "starter": "def wait(tries):\n    return 0\n\nprint(wait(4))\n",
   "rows": [
    {
     "call": "wait(1)",
     "gives": "1"
    },
    {
     "call": "wait(4)",
     "gives": "8"
    },
    {
     "call": "wait(6)",
     "gives": "32"
    },
    {
     "call": "wait(7)",
     "gives": "60"
    },
    {
     "call": "wait(40)",
     "gives": "60"
    }
   ],
   "hints": [
    "1, 2, 4, 8 are all powers of 2. Which power is 8? And which try was that?",
    {
     "say": "A number that isn't allowed to go too high, on something else:",
     "code": "def score(points):\n    if points > 100:\n        return 100\n    return points"
    },
    {
     "say": "Fill in the blanks:",
     "code": "    seconds = 2 ** (tries - __)\n    if seconds > 60:\n        return __\n    return _______"
    }
   ],
   "win": "A computer can go through all 10,000 PINs before you blink. With this wait it needs about a week."
  },
  {
   "slot": 15,
   "title": "All four kinds",
   "kind": "fool",
   "text": "This site wants a small letter, a capital, a digit and a symbol. Find a password it takes that an attacker would try in the first minute. Then find one it turns down that's a lot better.",
   "why": "Plenty of sites still have this rule. The US government's standard for logins says they shouldn't.",
   "file": "rule.py",
   "files": {
    "tools": "def has_small(text):\n    return any(ch.islower() for ch in text)\ndef has_capital(text):\n    return any(ch.isupper() for ch in text)\ndef has_digit(text):\n    return any(ch.isdigit() for ch in text)\ndef has_symbol(text):\n    return any(not ch.isalnum() for ch in text)\n"
   },
   "hints": [
    "Say you picked `dragon`, and the site wants a capital, a digit and a symbol too. What would you type?",
    "The rule never looks at the list and never looks at the length. Use one of those for each half.",
    "First one: take a word from the list, make the first letter big and put 1! on the end. Second one: 15 or more small letters that don't spell anything."
   ],
   "win": "Most people fix a weak password the same way: a capital at the front, then a digit and a symbol at the end. Attackers know, so their programs try that first.",
   "code": "# The attacker's list: password, qwerty, dragon,\n# football, sunshine, monkey, welcome\nfrom tools import has_small, has_capital\nfrom tools import has_digit, has_symbol\n\ndef strong(password):\n    if not has_small(password):\n        return False\n    if not has_capital(password):\n        return False\n    if not has_digit(password):\n        return False\n    if not has_symbol(password):\n        return False\n    return True\n",
   "ask": "Type a made-up password",
   "cols": [
    [
     "The site says",
     "strong(x)"
    ],
    [
     "Attacker has it",
     "listed(x)"
    ],
    [
     "Length",
     "len(x)"
    ]
   ],
   "goals": [
    {
     "say": "The site says True, and the attacker has it: a word from the list, dressed up.",
     "test": "strong(x) and listed(x)"
    },
    {
     "say": "The site says False, the attacker doesn't have it, and it's 15 characters or longer.",
     "test": "not strong(x) and not listed(x) and len(x) >= 15"
    }
   ],
   "lib": "def listed(x):\n    low = x.lower()\n    plain = low\n    for a, b in [(\"@\", \"a\"), (\"4\", \"a\"), (\"0\", \"o\"), (\"3\", \"e\"), (\"$\", \"s\"), (\"5\", \"s\"), (\"1\", \"i\"), (\"!\", \"i\")]:\n        plain = plain.replace(a, b)\n    for word in [\"password\", \"qwerty\", \"dragon\", \"football\", \"sunshine\", \"monkey\", \"welcome\", \"abcdef\", \"12345\", \"asdf\", \"zxcv\", \"uiop\", \"hjkl\"]:\n        if word in low or word in plain or word in low[::-1]:\n            return True\n    return 0 < len(x) and len(set(low)) < 6\n",
   "left": "Now the other one. This time you want the opposite in both columns.",
   "no": "Look at the first two columns. You want True and True, or False and False with 15 characters or more."
  },
  {
   "slot": 16,
   "title": "How far down the list?",
   "kind": "order",
   "text": "An attacker goes down a list of passwords from the top. `which_try` should give back the try that hits yours, or 0 if yours isn't there. Put the lines in order.",
   "file": "attack.py",
   "rows": [
    {
     "call": "which_try(\"dragon\", [\"1234\", \"qwerty\", \"dragon\"])",
     "gives": "3"
    },
    {
     "call": "which_try(\"1234\", [\"1234\", \"qwerty\"])",
     "gives": "1"
    },
    {
     "call": "which_try(\"fog\", [\"1234\", \"qwerty\"])",
     "gives": "0"
    }
   ],
   "hints": [
    "Only one line starts at the far left. What can go under it before the loop starts?",
    "The first word on the list is try 1. So does the counting come before the if or after it?",
    "`return 0` means you looked at the whole list and it wasn't there. So where does it go?"
   ],
   "win": "The spaces at the front told you what's inside what. At a billion guesses a second, anything on a list of a million words is gone in a thousandth of a second.",
   "lines": [
    "            return tries",
    "    for word in words:",
    "    return 0",
    "        tries = tries + 1",
    "def which_try(password, words):",
    "        if word == password:",
    "    tries = 0"
   ]
  },
  {
   "slot": 17,
   "title": "Only two checks",
   "kind": "write",
   "text": "The US government's standard for logins wants two checks on a new password: 15 characters or more, and not on a list of common ones. Write `judge(password)`. It gives back `too short`, `too common` or `ok`. A capital doesn't make a common one okay.",
   "why": "15 is for when the password is the only lock. With a second step, like a code, 8 is enough.",
   "file": "judge.py",
   "starter": "common = [\"passwordpassword\",\n          \"qwertyuiopasdfgh\",\n          \"iloveyouiloveyou\"]\n\n# Write judge(password) here.\n\n",
   "rows": [
    {
     "call": "judge(\"t#9Kq!2x\")",
     "gives": "'too short'"
    },
    {
     "call": "judge(\"passwordpassword\")",
     "gives": "'too common'"
    },
    {
     "call": "judge(\"qhzrmwkvuxpjtyb\")",
     "gives": "'ok'"
    },
    {
     "call": "judge(\"QwertyUiopAsdfgh\")",
     "gives": "'too common'"
    },
    {
     "call": "judge(\"qhzrmwkvuxpjty\")",
     "gives": "'too short'"
    }
   ],
   "hints": [
    "You need two ifs with a return in each, and one more return at the bottom. What does that last one say?",
    {
     "say": "The same shape on something else:",
     "code": "def ticket(age):\n    if age < 3:\n        return \"free\"\n    if age < 13:\n        return \"half price\"\n    return \"full price\""
    },
    {
     "say": "Fill in the blanks:",
     "code": "def judge(password):\n    if len(password) < __:\n        return \"too short\"\n    if password._______ in common:\n        return ____________\n    return ____"
    }
   ],
   "win": "Nothing in there about capitals or symbols. `t#9Kq!2x` has all four kinds and still fails, because it's too short."
  }
 ],
 "case": {
  "title": "The list that leaked",
  "story": [
   "On Sunday morning somebody posted two files online. They're the logins from the prize counter at Pinwheel Arcade: seven staff and 240 players. There are no passwords in them, only hashes, and you can't turn a hash back into a password.",
   "Marta runs the place and wants to know whose password is weak before somebody else finds out. You've got the arcade's hash function and a list of 200 common passwords."
  ],
  "salt": "spk-w4-e6dd08ad",
  "files": [
   {
    "name": "staff.txt",
    "py": "staff",
    "text": "PRIZE COUNTER   STAFF LOGINS\n\nmarta    b29b21b5\ndez      7f6e9452\npriya    0d0aef7c\nlou      0b9e7d61\ntomas    268d6b96\nhana     64b72436\ncole     0d0aef7c\n\nhash function: toy_hash      salt: none"
   },
   {
    "name": "common.txt",
    "py": "common",
    "lines": true,
    "text": "123456\npassword\n123456789\nqwerty\n12345678\n111111\nabc123\niloveyou\ndragon\nmonkey\nletmein\nsunshine\nfootball\nwelcome\nprincess\nbaseball\n000000\npassword1\nshadow\nqwerty123\nbasketball\ncomputer\ntiger\ncupcake\neagle\nfreedom\nbutterfly\nstarlight99\nbanana7\nflower\npizza11\npepper22\nbutterfly1\nginger1\nbasketball321\ncheese321\nrainbow7\nwizard\neagle10\nsummer321\npepper10\nchampion7\nsoccer1\npenguin7\npuppy10\nchocolate321\neagle1\nhockey99\ngalaxy12\nwinter99\nsoccer321\nphoenix1\npizza1\nwinter\ngalaxy\nchocolate123\nninja\npurple\ngalaxy1\npenguin10\nhamster7\nfreedom99\nsummer22\nhockey11\nbutterfly321\nbasketball12\neagle99\nginger7\nninja99\nchocolate12\ngalaxy10\npuppy321\nbasketball123\nginger11\nginger10\nsnowball99\nkitten1\nsummer\nskateboard\nsuperstar99\nsoccer7\nbanana1\nsummer11\nchocolate7\ngalaxy22\nunicorn7\nrainbow10\norange\nbanana22\ndiamond7\nhockey22\ngolden99\nsuperstar12\nsnowball22\nphoenix12\npizza7\nunicorn\npepper321\nwizard1\nbanana\nhamster\ndolphin1\nbubbles12\nhamster10\nfreedom12\ngalaxy99\nginger\ngalaxy11\nflower123\ndiamond22\ndiamond11\ngalaxy321\nrocket10\ndiamond1\neagle7\nsoccer\nsuperstar\nsnowball1\nsoccer10\nchampion1\nunicorn99\nthunder10\nwizard12\npuppy11\nbutterfly123\nbutterfly10\nsuperstar11\nrocket7\nchocolate\nwinner11\neagle22\npizza99\ndiamond99\nthunder99\ntiger1\nginger321\npizza22\ncupcake10\nhamster99\npenguin22\ncookie\ndolphin22\nrainbow22\nsilver\ngolden321\nbutterfly12\nchampion11\npuppy22\nwinter12\nsilver7\npizza123\nkitten22\ncupcake11\nsuperstar10\nwinner22\ncookie123\nchampion321\nsuperstar1\nthunder\nkitten321\nninja1\ngalaxy123\neagle11\npenguin123\nrocket99\ntiger123\npurple12\nchampion\ncookie99\nchocolate1\ncheese7\nkitten\ntiger99\nbasketball99\npizza12\npepper99\nwinner1\nfreedom7\nsecret12\nstarlight11\npurple321\nmidnight22\nsilver321\ncookie12\nthunder11\nbanana12\nwinter123\nskateboard123\nphoenix99\nbubbles\ngolden\npepper1\ngolden22\npuppy\nphoenix321\nchampion12\norange12\nrainbow1\npopcorn22\npepper"
   },
   {
    "name": "players.txt",
    "py": "players",
    "text": "cosmicturnip16    86c8d1c9\nsolarrocket       f54b9640\nzippypickle       296eac1d\nturbobadger       b3399e17\nsandygoblin67     60ad6f3f\ncopperrocket      5870ffca\nsandylizard41     8c4288c8\njellypickle5      fff08ee5\nzippyrobot        73b281ac\nluckynoodle       2a2a19a3\nlunarbadger       185185fe\nsilentwalrus      a1648667\nvelvetfalcon      fe2246dd\nfrostynoodle      d60cf34e\ncosmicmarble      670a6fc4\nmegamoth          ab353dee\ncosmicgoblin73    52c57ec8\nquantumpickle97   6816d6f8\npixelnoodle60     f98b1ea7\nneonwaffle        2c9b4017\nsolarbeetle       2c9b4017\nluckypanda        b17f2e36\nmegaturnip        47a38dfa\nfrostybadger      1f458841\nfrostymarble      9951be4a\nneonrobot         a860b98f\nsolargoblin       2d2223ae\nneonbadger        6fb6ae57\ncrimsonturnip     f815bc7b\nsilentyeti7       a860b98f\nluckymoth         5b9e906d\nsandyturnip       e63107f1\ncosmicbeetle      52a3f557\nzippyotter        75fd285e\nneonpanda         96197b0d\nlunarcomet        6ee62e00\npixelfalcon       81e55843\nrustyfox          80d9773d\nmegapickle93      43bf386e\nneonfalcon        23f7f495\ncopperpanda       d3398a66\nlunarpanda        cdb6c127\nmegarocket        62b425de\nzippypickle55     6d4d21ef\nsleepywalrus      4951c01b\ntinybadger98      bf0a576b\nzippyotter96      52a3f557\nfrostywaffle      b16f1c73\nsilentbadger      1ddf16ea\nluckyotter17      6ee62e00\ncoppermoth        b56cd2e8\nturbomoth         d08f070b\nsleepycomet       69a1d6c1\npixelmoth         961efa6e\ntinyotter53       f4a5e057\njellyrobot        5c26c552\nzippywaffle43     12add0e5\ntinyotter         ec90b5ad\ncosmicotter93     083c4df4\nsandywalrus       e6bc03ce\nrustyyeti         dd2a4dbf\nzippygoblin8      871f4db5\nsandybeetle       d550f2a1\nfrostymarble49    0f97cc3b\nfrostyfox         a39c401e\nrustynoodle48     f862856a\ntinyrobot         2d2223ae\nmegaotter73       7dcd20db\nfrostycomet37     685b9ca5\ncosmicpickle77    824fb22e\nquantumbeetle     838fea72\nsilentcactus      e545bef3\nluckycomet        6bad913a\ncopperturnip95    132e8d2c\ncopperpickle66    987a2da2\nquantumrocket     7397ca3f\nfrostybeetle      606af358\ncosmicpickle46    99ed0b52\npixelotter        43e01202\nluckyotter73      a914dbad\nsleepymoth18      62bc8129\nsandymarble       08dcd0dc\nmegacomet         dc1cd9d8\nfrostywalrus      eaf016fb\nsleepycactus      1a96d090\nfrostyotter44     fdb8395b\nsilentnoodle      f4d8b048\nmegayeti          d042d625\nlunarpickle42     268e121f\nsleepygoblin11    c17d11f0\npixelcomet97      cba37224\nturbopanda68      23a55e2f\ncosmicmoth20      a77781fe\njellyfox          bfb8c6a9\nmegapanda31       76e929f5\ncrimsonbadger80   a17253cd\nrustylizard       0a3f0968\nvelvetturnip      1495aadd\nmegalizard        80d9773d\nsolarfalcon44     8628687d\nsandycactus13     949fa13c\nmegabeetle        ffc389c5\ncosmicmoth        6553d29b\nrustylizard34     19ce2441\nneonmoth          e94d6516\nsandymarble78     deb7b1d7\nsandymoth         c17d11f0\nmegarobot20       1d9460e1\nneonotter60       0b7610d2\nlunargoblin       c0eb90b6\nluckypickle       95281e64\nquantumrobot55    002904e2\nfrostybadger13    cb298760\ncosmicnoodle      67f60a73\ncrimsonmoth65     45f48074\nsleepypanda83     73ee5568\nsleepynoodle76    f04c5220\ncrimsonotter      702015fa\nsilentwaffle      616cb837\ncrimsonbadger44   e8e9c715\nrustyotter        bd6760b3\njellyturnip       8de1c96e\nfrostyotter20     99e0133e\nmegapickle        82a1b371\nvelvetcactus      62cf0186\nquantumpanda77    7359aadd\nturbolizard       b08907af\nzippywalrus       6abb5e9f\ncosmicpickle      32fd624b\nsleepybadger      a7c520cf\nturbogoblin84     a1ae8328\npixellizard       8884a772\npixellizard70     a788a5bf\nsandypickle       64078c2c\npixelnoodle       ed5ea952\nturboturnip       ff8e9df7\ntinyfalcon        4df2ca39\nturbomoth65       20448736\nsilentturnip      1f9c012f\nrustycomet        be15cef2\nlunarmoth         92246e02\nsolarcactus97     5005c99c\nturbomarble       74de3753\nsleepyturnip      b6fdc9c3\nvelvetotter       c75085b4\ncrimsonlizard83   16b9fced\nneonmarble        4ae434cc\ncrimsonrocket     685b9ca5\nturbogoblin       559128ca\ncopperotter       a806b5b5\nsolarlizard       566e7cf2\nluckybeetle       1f3d11f7\nturbocomet34      1f45a8c9\njellygoblin       03a317f0\nsleepymoth        620ec498\njellypanda        10810506\ncrimsonnoodle     3ff52ed0\nsolarbadger       33470678\ntinywaffle        b1c3350b\ntinyfox22         03d40d29\ncrimsonwaffle88   9c5c76e0\nzippymoth         dc5ee1c3\nquantumpanda      1578c508\nmegamarble        0678a3b7\nlunarcactus       98316656\ntinynoodle        9af2f90e\ncosmicgoblin      922810da\nrustygoblin       8cc3b2da\nvelvetpickle      270f1fe9\nsleepyotter       196d5e05\ncosmicwaffle      5563fd1b\nzippypanda        9f603d8b\nneongoblin        1eb57c0b\nvelvetcomet       80d9773d\njellybadger58     381c4be1\npixelfox53        a91b7f3a\nrustyfox76        64832075\nlunarpickle       45f88f30\nluckylizard       c87b8c5d\nzippyotter27      f3d841c9\nsolarpickle       29dd0a33\npixelmarble       e251a964\nzippybadger       89bb099b\ncoppernoodle46    616cb837\nsolarpanda        d5e22030\nluckycomet65      a4f5b891\nquantumrobot49    85388e44\njellyfox48        696625b4\nlunarrobot        17ea3bfa\ncosmicwalrus      ddeb5bb4\nneonpanda7        b4da9ee6\nrustyrobot68      9a40f8f2\ntinywalrus52      e47a1338\nmeganoodle        a17253cd\nturborocket       7c0613c3\nsandynoodle       c0391a19\nsolarpanda91      c007ec92\nsandypanda        4e6f9017\nsandywaffle       357d7c2b\ncoppernoodle77    16679898\nsolarmoth         013e3ac9\nlunarnoodle       0a5e236e\nsilentmarble      78a45dd7\ntinymoth          4a47d6c0\nrustynoodle       2cef3176\ncrimsonrobot      ecb07f9d\nquantumwaffle89   65420ec0\nsilentcactus37    6553d29b\nlunarrocket       eee8d266\nvelvetbadger85    5b241b66\nrustybeetle92     674f0220\ncopperrobot       76e929f5\nquantumwaffle36   68c5e489\nrustybadger2      7e8752df\nsilentotter       41f2c238\nturbobeetle       80d9773d\ncosmicturnip      93c183b2\nneoncactus        abc5b988\nfrostycomet       1a8ce449\npixelwaffle       5b406fb2\nsandyfalcon       a0df14dd\nsolarfox          4a9d3e53\nrustypanda        857b2585\npixelturnip       3f504d45\nturbowaffle       9be21371\nsilentnoodle28    b36f95d3\nquantumyeti       3c4785d8\nquantumcactus     81a15516\ncopperfalcon      d74cf318\nluckyrobot        81645d29\nsolaryeti         0452a802\ncrimsonbeetle     f7b5433f\nneonbeetle        17e7a553\nquantumnoodle25   499e60b0\njellybeetle85     9c43f7b9\nquantumgoblin     bb4115cc\ncosmicturnip76    0b0b1f74\nsleepybeetle      9c43f7b9\nsleepylizard      14689e71\ncosmicpanda       60ad6f3f"
   }
  ],
  "lib": "def toy_hash(text):\n    h = 5381\n    for ch in text:\n        h = (h * 33 + ord(ch)) % 4294967291\n    h = h * 1103515245 % 4294967291\n    return f\"{h:08x}\"\n",
  "starter": "# common is the list from common.txt.\n# players is players.txt, as one long text.\nfrom case import common, players, toy_hash\n\nprint(toy_hash(\"dragon\"))\nprint(len(common), \"common passwords\")\n",
  "questions": [
   {
    "q": "Two people on the staff have the same hash. Who?",
    "shape": "two first names",
    "hash": [
     "1808b556b2915722589f64bf",
     "e83830a485efd4acec5181f7",
     "300033a957501f9e4d6cf31f",
     "e5c2a141cfb140a0fd97eca8",
     "21481c50f56bb3413aa4472e",
     "f4c07e4c5ee5536eb649ed73",
     "254c99145edb3bc5b458ed12",
     "dbf6dedb538a3206fa92fef5",
     "34a02c50988d154eef154b9b",
     "1e039fc6b004eb6354343515",
     "558120421fbdb41a769761b4",
     "01d27678099bc0b5560e87d0",
     "09fd56eeac2c4f98a429b047",
     "c5933798e4d0f0b712a9e700",
     "48844208572eb17a6b386af4",
     "7f5d06705a6e1470b4f3090e",
     "a402a60d9ecb00cebbd7774c",
     "b96af51d3fc90e34badd7e97"
    ],
    "hints": [
     "Open staff.txt. You don't need any code for this one.",
     "Read down the second column. One hash is in there twice.",
     "One of them works at the front desk. That's priya. Now find the other line with the same hash."
    ],
    "right": "U2FtZSBoYXNoLCBzYW1lIHBhc3N3b3JkLiBZb3Uga25vdyB0aGF0IG11Y2ggd2l0aG91dCBrbm93aW5nIHdoYXQgaXQgaXMu"
   },
   {
    "q": "Somebody on the staff used `pinwheel`, the name of the arcade. Who?",
    "shape": "a first name",
    "hash": [
     "336e15eec7591e992cbca311",
     "5352a74320a6d5f379ba4c71"
    ],
    "hints": [
     "Look at the code at the bottom. It hashes dragon. What else could it hash?",
     "Put pinwheel in the quotes on line 5 and press Run. Then look for that hash in staff.txt.",
     {
      "say": "This prints the hash you're looking for. Then read down staff.txt until you find it:",
      "code": "print(toy_hash(\"pinwheel\"))"
     }
    ],
    "right": "cGlud2hlZWwgaXNuJ3Qgb24gdGhlIGxpc3Qgb2YgY29tbW9uIG9uZXMuIEJ1dCBhbnlib2R5IHdobyBrbm93cyB0aGUgcGxhY2Ugd291bGQgdHJ5IGl0cyBuYW1lIGluIHRoZSBmaXJzdCBtaW51dGUu"
   },
   {
    "q": "Hana's password is somewhere in common.txt. Which one is it?",
    "shape": "the password",
    "hash": [
     "db4e41f5058e1afb93c05ba5"
    ],
    "hints": [
     "You can't turn Hana's hash back into a word. But you can hash every word on the list and see which one comes out the same.",
     {
      "say": "This goes through the list and shows a hash for every word. You only want one of them:",
      "code": "for word in common:\n    print(toy_hash(word), word)"
     },
     {
      "say": "Put an if in the loop. Fill in the blanks:",
      "code": "for word in common:\n    if toy_hash(____) == \"64b72436\":\n        print(____)"
     }
    ],
    "right": "VGhhdCB3YXMgMjAwIGd1ZXNzZXMsIGFuZCBubyBsb2Nrb3V0IHN0b3BwZWQgeW91LiBZb3Ugd2VyZSBuZXZlciBhdCB0aGUgbG9naW4gcGFnZS4="
   },
   {
    "q": "How many of the 240 players have a password that's in common.txt?",
    "shape": "a whole number",
    "hash": [
     "c68209f287c3f88224ec0f16"
    ],
    "hints": [
     "In week 1 you counted how often a name was in the door log. You can count a hash the same way.",
     {
      "say": "This tells you how many players picked dragon. Now you need it for every word on the list, added up:",
      "code": "print(players.count(toy_hash(\"dragon\")))"
     },
     {
      "say": "Fill in the blanks:",
      "code": "total = 0\nfor word in common:\n    total = total + players.count(________(word))\nprint(_____)"
     }
    ],
    "right": "QWJvdXQgb25lIHBsYXllciBpbiBmb3VyLCB3aXRoIG9uZSBsb29wIGFuZCBhIHNob3J0IGxpc3QuIFJlYWwgbGlzdHMgaGF2ZSBtaWxsaW9ucyBvZiBsaW5lcywgYW5kIGEgcmVhbCBwYXNzd29yZCBoYXNoIGlzIHNsb3cgb24gcHVycG9zZSwgc28gdGhhdCB0YWtlcyBhIGxvdCBsb25nZXIu"
   },
   {
    "q": "Dez turns on salt: every player's password now gets hashed with its own bit of random text. So you'd have to hash the whole list again for each player. How many hashes is that for all 240?",
    "shape": "a whole number",
    "hash": [
     "9371c1f712aee5174432ab13"
    ],
    "hints": [
     "Without salt you hashed every word once and compared it with everybody. How many hashes was that?",
     "With salt you start the list from the top for every single player. How many players? How many words?",
     {
      "say": "Let Python do it:",
      "code": "print(len(common) * 240)"
     }
    ],
    "right": "SXQgd2FzIDIwMCBiZWZvcmUuIEFuZCB0d28gcGVvcGxlIHdpdGggdGhlIHNhbWUgcGFzc3dvcmQgZG9uJ3QgbWF0Y2ggYW55bW9yZSwgc28gbm9ib2R5IGNhbiBzcG90IHRoZSBuZXh0IFByaXlhIGFuZCBDb2xlLg=="
   }
  ],
  "end": "WyJOb2JvZHkgYnJva2UgaW4uIEFuIG9sZCBiYWNrdXAgd2FzIHNpdHRpbmcgaW4gYSB3ZWIgZm9sZGVyIHRoYXQgYW55Ym9keSBjb3VsZCBvcGVuLCBhbmQgc29tZWJvZHkgZm91bmQgaXQuIFByaXlhIGFuZCBDb2xlIG5ldmVyIHRvbGQgZWFjaCBvdGhlciB0aGVpciBwYXNzd29yZHMuIFRoZXkgYm90aCBzdGlsbCBoYWQgdGhlIG9uZSBldmVyeWJvZHkgZ2V0cyBvbiB0aGVpciBmaXJzdCBkYXkuIFByaXlhLCBDb2xlLCBIYW5hIGFuZCBNYXJ0YSBoYXZlIG5ldyBvbmVzIG5vdy4gVGhlIG90aGVycyBrZXB0IHRoZWlycy4iLCJUaGlzIHBhZ2UgY2hlY2tlZCB5b3VyIGFuc3dlcnMgdGhlIHNhbWUgd2F5LiBJdCBvbmx5IGhhcyB0aGUgaGFzaCBvZiBlYWNoIG9uZSwgc28gaXQgaGFzaGVzIHdoYXQgeW91IHR5cGUgYW5kIGNvbXBhcmVzLiBDb21wYW5pZXMgcnVuIHRoaXMgYXR0YWNrIG9uIHRoZWlyIG93biBsaXN0cyB0byBmaW5kIHRoZSB3ZWFrIHBhc3N3b3JkcyBmaXJzdC4gSXQncyBjYWxsZWQgYSBwYXNzd29yZCBhdWRpdCwgYW5kIHNvbWUgcGVvcGxlIGRvIGl0IGZvciBhIGxpdmluZy4iXQ=="
 }
};
