/* Week 6's problems and case. The format is explained at the top of js/labs/w1.js. */
(window.SPARK_LABS = window.SPARK_LABS || {})[6] = {
 "problems": [
  {
   "slot": 10,
   "title": "Nothing's on the menu",
   "kind": "fix",
   "text": "Type 1 and this should say `cipher`. Type 2 and it should say `counter`. Anything else should say `not on the menu`. Right now it says that every time. Find out why and fix it.",
   "file": "menu.py",
   "starter": "def tool(choice):\n    if choice == 1:\n        return \"cipher\"\n    if choice == 2:\n        return \"counter\"\n    return \"not on the menu\"\n\nchoice = input(\"Pick one: \")\nprint(tool(choice))\n",
   "rows": [
    {
     "type": [
      "1"
     ],
     "out": "cipher"
    },
    {
     "type": [
      "2"
     ],
     "out": "counter"
    },
    {
     "type": [
      "9"
     ],
     "out": "not on the menu"
    },
    {
     "type": [
      "one"
     ],
     "out": "not on the menu"
    }
   ],
   "hints": [
    "What does `input()` always give you, a number or text? Now look at what line 2 compares it with.",
    {
     "say": "Run this on its own. What does it say?",
     "code": "print(\"7\" == 7)"
    },
    {
     "say": "Fill in the blank. Line 4 needs the same thing:",
     "code": "    if choice == ___:"
    }
   ],
   "win": "Python never complained. Compare text with a number and it says False every time, so a bug like this doesn't make a sound."
  },
  {
   "slot": 11,
   "title": "An AI wrote this one",
   "kind": "fool",
   "text": "Somebody asked an AI for a function that checks a 6-digit login code. They tried the right code and a wrong one, and it got both right. Get it to say True without typing the whole code.",
   "file": "check.py",
   "hints": [
    "Say you type 4819. How many times does the loop on line 4 go around?",
    "It checks every digit you typed. What does it do about the ones you didn't type?",
    "Type the start of the code and stop early. Then try it with the first digit and nothing else."
   ],
   "win": "An old file-sharing system really had this hole: one right character got you in. So give AI code the same tests as your own, like too short, too long and nothing at all.",
   "code": "sent = \"481920\"    # the code we sent to your phone\n\ndef check(typed):\n    for i in range(len(typed)):\n        if typed[i] != sent[i]:\n            return False\n    return True\n",
   "ask": "Type a code",
   "cols": [
    [
     "It says",
     "check(x)"
    ],
    [
     "Digits typed",
     "len(x)"
    ]
   ],
   "goals": [
    {
     "say": "It says True, and you didn't type the whole code.",
     "test": "check(x) and x != sent"
    },
    {
     "say": "It says True, and you typed one digit or none.",
     "test": "check(x) and len(x) < 2"
    }
   ],
   "left": "You're in without the whole code. How few digits can you get away with?",
   "no": "It has to say True for something that isn't the whole code."
  },
  {
   "slot": 12,
   "title": "A number, or -1",
   "kind": "finish",
   "text": "Finish `to_number`. It gets what somebody typed and gives back the number. If there's anything but digits in there, or nothing at all, it gives back -1. `.strip()` is already there. It takes spaces off both ends.",
   "why": "Somebody at the showcase is going to type letters into your number box.",
   "file": "number.py",
   "starter": "def to_number(text):\n    text = text.strip()\n\nprint(to_number(\" 7 \"))\n",
   "rows": [
    {
     "call": "to_number(\"42\")",
     "gives": "42"
    },
    {
     "call": "to_number(\" 7 \")",
     "gives": "7"
    },
    {
     "call": "to_number(\"four\")",
     "gives": "-1"
    },
    {
     "call": "to_number(\"-5\")",
     "gives": "-1"
    },
    {
     "call": "to_number(\"\")",
     "gives": "-1"
    }
   ],
   "hints": [
    "`int()` crashes on the word four. What could you ask about the text before you hand it over?",
    {
     "say": "This asks. Look at the last two:",
     "code": "print(\"42\".isdigit())     # True\nprint(\"4.0\".isdigit())    # False\nprint(\"\".isdigit())       # False"
    },
    {
     "say": "Fill in the blanks:",
     "code": "    if text.________():\n        return int(____)\n    return __"
    }
   ],
   "win": "-1 is a signal here. It only works because nobody can type a real -1. Python's own `.find()` does the same thing when it doesn't find anything."
  },
  {
   "slot": 13,
   "title": "Three copies, one mistake",
   "kind": "write",
   "text": "Somebody pasted the same line three times, and one copy has a mistake. Write it once: `left(name, wrong)` gives back the sentence. Everybody starts with 5 tries, `wrong` is how many are used up, and it never says less than 0.",
   "file": "left.py",
   "starter": "def left(name, wrong):\n    return \"\"\n\nprint(left(\"dez\", 2))\n\n# The old way. Delete these when yours works.\nprint(\"dez has\", 5 - 2, \"tries left\")\nprint(\"lou has\", 5 - 5, \"tries left\")\nprint(\"hana has\", 4 - 9, \"tries left\")\n",
   "rows": [
    {
     "call": "left(\"dez\", 2)",
     "gives": "'dez has 3 tries left'"
    },
    {
     "call": "left(\"lou\", 5)",
     "gives": "'lou has 0 tries left'"
    },
    {
     "call": "left(\"hana\", 9)",
     "gives": "'hana has 0 tries left'"
    }
   ],
   "hints": [
    "Look at the three old lines. Which parts change every time, and which part always stays the same?",
    {
     "say": "An f-string puts the parts that change into the sentence. On something else:",
     "code": "def score(name, points):\n    return f\"{name} has {points} points\""
    },
    {
     "say": "Fill in the blanks. The if keeps it from going under 0:",
     "code": "    tries = 5 - _____\n    if tries < 0:\n        tries = __\n    return f\"{____} has {_____} tries left\""
    }
   ],
   "win": "Change the 5 to a 3 and every message changes with it. With copies you'd have to find them all, and you'd miss one."
  },
  {
   "slot": 14,
   "title": "Locked out for nothing",
   "kind": "fix",
   "text": "Three wrong passwords lock you out. `tom` only typed one wrong password and got locked out anyway. `fails(name)` counts the wrong ones for one person. Find out whose it's counting, then fix it.",
   "file": "fails.py",
   "starter": "log = [\"FAIL tomas\", \"OK tom\", \"FAIL tomas\",\n       \"FAIL tom\", \"OK tomas\", \"FAIL tom2\"]\n\ndef fails(name):\n    count = 0\n    for line in log:\n        if \"FAIL\" in line and name in line:\n            count = count + 1\n    return count\n\nprint(fails(\"tom\"))\n",
   "rows": [
    {
     "call": "fails(\"tom\")",
     "gives": "1"
    },
    {
     "call": "fails(\"tomas\")",
     "gives": "2"
    },
    {
     "call": "fails(\"tom2\")",
     "gives": "1"
    },
    {
     "call": "fails(\"mas\")",
     "gives": "0"
    }
   ],
   "hints": [
    "Count tom's wrong ones in the log yourself. You get 1, and the code says 4. Which other lines have a t, an o and an m in a row?",
    {
     "say": "`in` is happy with a piece of a word. Split the line and you can compare the whole word:",
     "code": "parts = \"OK marta\".split()\nprint(parts[1] == \"mart\")     # False\nprint(parts[1] == \"marta\")    # True"
    },
    {
     "say": "Fill in the blanks:",
     "code": "        parts = line._____()\n        if parts[0] == \"FAIL\" and parts[1] == ____:"
    }
   ],
   "win": "There's a tom in every tomas, and `in` can't tell. People who search logs for a living match the whole name for the same reason."
  },
  {
   "slot": 15,
   "title": "Two tools, one job",
   "kind": "write",
   "text": "You have two finished tools. `clean` keeps only the letters, in capitals. `lock` shifts capitals by a key, like in week 3. Write `send(message, key)`: it cleans the message, locks it and gives it back.",
   "why": "Spaces show a code breaker where every word ends, so they go before you lock it.",
   "file": "send.py",
   "files": {
    "tools": "def clean(text):\n    out = \"\"\n    for ch in text.upper():\n        if \"A\" <= ch <= \"Z\":\n            out = out + ch\n    return out\n\ndef lock(text, key):\n    out = \"\"\n    for ch in text:\n        if \"A\" <= ch <= \"Z\":\n            out = out + chr((ord(ch) - 65 + key) % 26 + 65)\n        else:\n            out = out + ch\n    return out\n"
   },
   "starter": "from tools import clean, lock\n\nprint(clean(\"Hi, Lou!\"))    # HILOU\nprint(lock(\"CAB\", 3))       # FDE\n\ndef send(message, key):\n    return \"\"\n",
   "rows": [
    {
     "call": "send(\"Meet me @ 9!\", 3)",
     "gives": "'PHHWPH'"
    },
    {
     "call": "send(\"xyz\", 1)",
     "gives": "'YZA'"
    },
    {
     "call": "send(\"Room 12\", 0)",
     "gives": "'ROOM'"
    },
    {
     "call": "send(\"42!\", 5)",
     "gives": "''"
    }
   ],
   "hints": [
    "`clean` hands you something back. What should happen to it next?",
    {
     "say": "You can save what one function gives back and hand it to the next one:",
     "code": "word = clean(\"Hi, Lou!\")\nprint(len(word))    # 5"
    },
    {
     "say": "Fill in the blanks:",
     "code": "    ready = _____(message)\n    return ____(_____, key)"
    }
   ],
   "win": "Armies used to send locked messages in groups of five letters. You can't see how long the words are, and if a letter gets lost on the way, you notice."
  },
  {
   "slot": 16,
   "title": "Old one, new one",
   "kind": "fool",
   "text": "A lock screen shows minutes and rounds up, so 61 seconds says 2. Somebody wrote a new version that's easier to read. Both give the same answer for 5, 30, 61 and 100. Find a number where they don't.",
   "file": "minutes.py",
   "hints": [
    "61 seconds is a bit over a minute, so you round up. When don't you have to round at all?",
    "The new one adds 1 no matter what. Which numbers of seconds are already full minutes?",
    "Try 60. For the big one, take 60 times something that lands over 1,000."
   ],
   "win": "Full minutes, every time. When people rewrite code, they run the old one and the new one on thousands of numbers and look at every place the two don't match.",
   "code": "def old(seconds):\n    return (seconds + 59) // 60\n\ndef new(seconds):\n    return seconds // 60 + 1\n",
   "ask": "Type a number of seconds",
   "cols": [
    [
     "Old one says",
     "old(x)"
    ],
    [
     "New one says",
     "new(x)"
    ]
   ],
   "goals": [
    {
     "say": "They don't agree.",
     "test": "old(x) != new(x)"
    },
    {
     "say": "They don't agree, and your number is over 1,000.",
     "test": "old(x) != new(x) and x > 1000"
    }
   ],
   "num": true,
   "left": "They don't agree there. So what's special about that number? Use it to find one over 1,000.",
   "no": "They agree on that one. The new version always adds 1. When would that be wrong?"
  },
  {
   "slot": 17,
   "title": "Was it changed?",
   "kind": "write",
   "text": "Every message gets a check number. Add up the `ord` of every character, then keep what's left over when you divide by 256. Write `check(message)` so it gives that number back.",
   "why": "Big downloads come with a number like this, so you can tell if the file got damaged on the way.",
   "file": "changed.py",
   "starter": "def check(message):\n    return 0\n\nprint(check(\"PAY SAM $10\"))\n",
   "rows": [
    {
     "call": "check(\"A\")",
     "gives": "65"
    },
    {
     "call": "check(\"PAY SAM $10\")",
     "gives": "144"
    },
    {
     "call": "check(\"PAY SAM $90\")",
     "gives": "152"
    },
    {
     "call": "check(\"PAY SAM $01\")",
     "gives": "144"
    },
    {
     "call": "check(\"\")",
     "gives": "0"
    }
   ],
   "hints": [
    "You need a running total that starts at 0. What do you add to it for each character?",
    {
     "say": "The same shape on something else. This adds up how long all the words are:",
     "code": "def letters(words):\n    total = 0\n    for word in words:\n        total = total + len(word)\n    return total"
    },
    {
     "say": "Fill in the blanks:",
     "code": "    total = __\n    for ch in message:\n        total = total + ___(ch)\n    return total % ___"
    }
   ],
   "win": "Look at $10 and $01. They get the same number, because the order never counted. A hash, like the one in week 4, comes out completely different when two characters swap places."
  }
 ],
 "need": {
  "problems": 2,
  "case": 0
 },
 "case": {
  "title": "The night login",
  "story": [
   "On Friday a fake email told everybody at Pinwheel Arcade to log in again or lose their shifts. Tomas did, on a fake page. Ten minutes later Tomas told Dez, who looks after the computers, and changed the email password. That looked like the end of it.",
   "Three nights later somebody logged in to the prize counter's computer as `tomas`. It wasn't Tomas, and nobody noticed for days. You get the log of that night, a week of logins and a list of Tomas's accounts. Put the night back together, then write three sentences about it at the bottom of the code."
  ],
  "salt": "spk-w6-9f0142bf",
  "files": [
   {
    "name": "night.txt",
    "text": "PRIZE COUNTER COMPUTER   MONDAY\n\n02:47  tomas  logged in\n02:49  tomas  opened   prices.txt\n02:52  tomas  opened   tickets.txt\n02:58  tomas  opened   customers.txt\n03:01  tomas  copied   customers.txt\n03:04  tomas  opened   holidays.txt\n03:09  tomas  logged out"
   },
   {
    "name": "logins.txt",
    "py": "logins",
    "lines": true,
    "text": "Fri 10:12  OK    marta  192.0.2.11\nFri 10:26  OK    marta  192.0.2.11\nFri 11:32  OK    priya  192.0.2.10\nFri 11:35  OK    cole   192.0.2.10\nFri 11:58  OK    marta  192.0.2.10\nFri 12:02  OK    tomas  192.0.2.14\nFri 12:18  OK    cole   192.0.2.10\nFri 12:37  OK    priya  192.0.2.10\nFri 13:11  OK    dez    192.0.2.10\nFri 13:21  OK    cole   192.0.2.10\nFri 13:38  OK    tomas  192.0.2.14\nFri 13:53  OK    priya  192.0.2.10\nFri 14:07  OK    marta  192.0.2.11\nFri 14:25  OK    priya  192.0.2.12\nFri 14:29  FAIL  dez    192.0.2.12\nFri 14:30  OK    dez    192.0.2.12\nFri 14:31  OK    tomas  192.0.2.10\nFri 14:31  OK    cole   192.0.2.10\nFri 14:32  OK    marta  192.0.2.11\nFri 15:13  OK    cole   192.0.2.10\nFri 15:20  OK    priya  192.0.2.12\nFri 15:24  OK    dez    192.0.2.14\nFri 15:47  OK    tomas  192.0.2.14\nFri 16:00  OK    dez    192.0.2.14\nFri 16:06  OK    priya  192.0.2.10\nFri 16:27  OK    marta  192.0.2.11\nFri 16:37  OK    tomas  192.0.2.14\nFri 16:40  OK    cole   192.0.2.10\nFri 17:04  OK    priya  192.0.2.10\nFri 17:11  OK    cole   192.0.2.10\nFri 17:33  OK    dez    192.0.2.12\nFri 17:52  OK    tomas  192.0.2.10\nFri 18:30  OK    priya  192.0.2.10\nFri 19:43  OK    tomas  192.0.2.10\nFri 20:28  OK    marta  198.51.100.23\nFri 21:37  OK    lou    192.0.2.10\nFri 22:02  OK    lou    192.0.2.10\nSat 09:12  OK    marta  192.0.2.11\nSat 10:44  OK    marta  192.0.2.11\nSat 10:48  OK    hana   192.0.2.12\nSat 11:07  FAIL  hana   192.0.2.12\nSat 11:08  OK    hana   192.0.2.12\nSat 11:49  OK    hana   192.0.2.10\nSat 11:50  OK    cole   192.0.2.10\nSat 12:07  OK    tomas  192.0.2.14\nSat 12:44  FAIL  marta  192.0.2.11\nSat 12:44  OK    cole   192.0.2.10\nSat 12:45  OK    marta  192.0.2.11\nSat 13:06  OK    hana   192.0.2.12\nSat 13:43  OK    cole   192.0.2.10\nSat 13:46  OK    tomas  192.0.2.10\nSat 14:04  OK    marta  192.0.2.11\nSat 14:18  OK    hana   192.0.2.12\nSat 14:20  OK    cole   192.0.2.10\nSat 14:49  FAIL  tomas  192.0.2.14\nSat 14:50  OK    tomas  192.0.2.14\nSat 14:51  OK    marta  192.0.2.10\nSat 15:03  OK    hana   192.0.2.12\nSat 15:35  OK    hana   192.0.2.12\nSat 15:46  OK    cole   192.0.2.10\nSat 16:18  OK    tomas  192.0.2.14\nSat 16:31  OK    marta  192.0.2.11\nSat 16:33  OK    hana   192.0.2.12\nSat 16:39  OK    cole   192.0.2.10\nSat 17:11  OK    tomas  192.0.2.14\nSat 17:18  OK    cole   192.0.2.10\nSat 17:31  OK    hana   192.0.2.10\nSat 18:36  OK    hana   192.0.2.10\nSat 18:37  OK    tomas  192.0.2.10\nSat 19:33  OK    tomas  192.0.2.10\nSat 21:34  OK    lou    192.0.2.10\nSat 22:28  OK    lou    192.0.2.10\nSun 10:23  OK    hana   192.0.2.10\nSun 11:23  OK    hana   192.0.2.12\nSun 11:42  OK    cole   192.0.2.10\nSun 12:01  OK    hana   192.0.2.10\nSun 12:01  OK    cole   192.0.2.10\nSun 12:34  OK    tomas  192.0.2.10\nSun 12:45  OK    hana   192.0.2.12\nSun 13:45  OK    cole   192.0.2.10\nSun 14:05  OK    tomas  192.0.2.10\nSun 14:16  OK    hana   192.0.2.12\nSun 14:45  OK    cole   192.0.2.10\nSun 14:55  OK    tomas  192.0.2.14\nSun 15:12  OK    hana   192.0.2.10\nSun 15:48  OK    cole   192.0.2.10\nSun 15:56  OK    hana   192.0.2.12\nSun 16:08  FAIL  tomas  192.0.2.14\nSun 16:09  OK    tomas  192.0.2.14\nSun 16:19  OK    hana   192.0.2.10\nSun 16:27  OK    cole   192.0.2.10\nSun 16:53  OK    tomas  192.0.2.14\nSun 17:48  OK    cole   192.0.2.10\nSun 17:51  OK    hana   192.0.2.12\nSun 17:55  OK    tomas  192.0.2.14\nSun 18:10  OK    hana   192.0.2.10\nSun 18:26  OK    marta  198.51.100.23\nSun 19:25  OK    tomas  192.0.2.14\nSun 21:23  OK    lou    192.0.2.10\nSun 21:37  OK    dez    198.51.100.77\nSun 22:45  OK    lou    192.0.2.10\nMon 02:47  OK    tomas  203.0.113.58\nMon 09:40  OK    marta  192.0.2.11\nMon 11:30  OK    marta  192.0.2.11\nMon 11:50  OK    priya  192.0.2.10\nMon 12:16  OK    marta  192.0.2.11\nMon 12:47  OK    priya  192.0.2.10\nMon 13:07  OK    dez    192.0.2.11\nMon 13:13  OK    marta  192.0.2.11\nMon 13:34  OK    priya  192.0.2.10\nMon 14:29  OK    priya  192.0.2.12\nMon 14:48  OK    dez    192.0.2.11\nMon 15:05  OK    dez    192.0.2.10\nMon 15:07  OK    marta  192.0.2.11\nMon 15:07  OK    priya  192.0.2.12\nMon 16:30  OK    dez    192.0.2.10\nMon 16:33  OK    priya  192.0.2.12\nMon 16:46  OK    marta  192.0.2.11\nMon 17:01  OK    dez    192.0.2.14\nMon 17:10  OK    priya  192.0.2.12\nMon 18:40  FAIL  priya  192.0.2.10\nMon 18:41  OK    priya  192.0.2.10\nMon 21:18  OK    lou    192.0.2.10\nMon 22:05  FAIL  lou    192.0.2.10\nMon 22:06  OK    lou    192.0.2.10\nTue 09:06  OK    marta  192.0.2.11\nTue 11:28  OK    marta  192.0.2.11\nTue 11:53  OK    priya  192.0.2.10\nTue 11:59  OK    marta  192.0.2.11\nTue 12:11  OK    priya  192.0.2.10\nTue 12:13  OK    tomas  192.0.2.10\nTue 13:48  OK    priya  192.0.2.10\nTue 13:51  OK    tomas  192.0.2.14\nTue 13:55  OK    marta  192.0.2.10\nTue 14:17  OK    priya  192.0.2.10\nTue 14:18  OK    tomas  192.0.2.10\nTue 14:33  OK    marta  192.0.2.11\nTue 15:29  OK    priya  192.0.2.12\nTue 15:38  OK    marta  192.0.2.11\nTue 15:55  OK    tomas  192.0.2.14\nTue 16:41  FAIL  priya  192.0.2.12\nTue 16:42  OK    priya  192.0.2.12\nTue 16:49  OK    tomas  192.0.2.14\nTue 17:10  OK    priya  192.0.2.10\nTue 18:04  OK    priya  192.0.2.12\nTue 18:36  OK    tomas  192.0.2.10\nTue 18:52  OK    tomas  192.0.2.14\nTue 20:51  OK    marta  198.51.100.23\nTue 21:30  OK    lou    192.0.2.10\nTue 22:43  OK    lou    192.0.2.10\nWed 09:33  OK    marta  192.0.2.11\nWed 11:23  OK    marta  192.0.2.11\nWed 11:47  OK    priya  192.0.2.12\nWed 12:06  FAIL  tomas  192.0.2.14\nWed 12:07  OK    tomas  192.0.2.14\nWed 12:33  OK    marta  192.0.2.11\nWed 12:33  OK    priya  192.0.2.12\nWed 13:14  OK    tomas  192.0.2.14\nWed 13:33  OK    priya  192.0.2.10\nWed 13:45  OK    dez    192.0.2.12\nWed 13:53  OK    marta  192.0.2.11\nWed 14:03  OK    dez    192.0.2.10\nWed 14:33  OK    tomas  192.0.2.14\nWed 14:48  OK    priya  192.0.2.10\nWed 14:57  OK    marta  192.0.2.11\nWed 15:27  OK    priya  192.0.2.10\nWed 15:38  OK    tomas  192.0.2.10\nWed 15:41  OK    marta  192.0.2.10\nWed 15:44  OK    dez    192.0.2.12\nWed 16:06  OK    priya  192.0.2.10\nWed 16:36  OK    dez    192.0.2.12\nWed 16:40  OK    tomas  192.0.2.10\nWed 17:00  OK    dez    192.0.2.10\nWed 17:22  OK    priya  192.0.2.12\nWed 18:14  OK    tomas  192.0.2.10\nWed 18:18  OK    priya  192.0.2.10\nWed 19:39  OK    tomas  192.0.2.14\nWed 21:21  OK    lou    192.0.2.10\nWed 22:02  OK    dez    198.51.100.77\nWed 22:14  OK    lou    192.0.2.10\nThu 09:56  OK    marta  192.0.2.10\nThu 11:29  OK    marta  192.0.2.11\nThu 11:38  OK    priya  192.0.2.12\nThu 11:44  OK    marta  192.0.2.11\nThu 12:12  OK    priya  192.0.2.10\nThu 12:32  OK    tomas  192.0.2.10\nThu 13:29  OK    priya  192.0.2.10\nThu 13:49  OK    dez    192.0.2.11\nThu 14:00  OK    tomas  192.0.2.14\nThu 14:04  OK    marta  192.0.2.11\nThu 14:06  OK    priya  192.0.2.10\nThu 14:07  OK    dez    192.0.2.10\nThu 14:38  OK    marta  192.0.2.11\nThu 14:48  OK    tomas  192.0.2.14\nThu 15:49  OK    priya  192.0.2.12\nThu 15:49  OK    dez    192.0.2.14\nThu 16:04  OK    tomas  192.0.2.10\nThu 16:09  OK    marta  192.0.2.11\nThu 16:10  OK    priya  192.0.2.12\nThu 16:19  OK    dez    192.0.2.12\nThu 16:47  OK    tomas  192.0.2.14\nThu 17:21  OK    priya  192.0.2.10\nThu 17:21  OK    dez    192.0.2.14\nThu 18:01  OK    priya  192.0.2.10\nThu 18:09  OK    tomas  192.0.2.14\nThu 19:16  OK    tomas  192.0.2.14\nThu 21:37  OK    lou    192.0.2.10\nThu 22:34  OK    lou    192.0.2.10"
   },
   {
    "name": "accounts.txt",
    "py": "accounts",
    "lines": true,
    "text": "email          k3f  11b41554\nprize-counter  p9x  65061f3c\nsnack-orders   t7q  fea0c983\nstaff-wifi     b5n  cabc9926\nshift-planner  v2m  9fef6d23\nparty-book     h4w  6906cc1e\nphoto-booth    r8c  e3eca5ea\ndoor-app       z6d  3ce81145"
   }
  ],
  "lib": "def toy_hash(text):\n    h = 5381\n    for ch in text:\n        h = (h * 33 + ord(ch)) % 4294967291\n    h = h * 1103515245 % 4294967291\n    return f\"{h:08x}\"\n",
  "starter": "# logins: a week of logins, one line each.\n# accounts: Tomas's accounts. Place, salt, hash.\n# Each hash is toy_hash(salt + password).\n# It's a toy. Real ones are slow on purpose.\nfrom case import logins, accounts, toy_hash\n\nprint(len(logins), \"lines\")\nprint(logins[0].split())\n\n# My report, three sentences:\n# What happened:\n# How I know:\n# What to change:\n",
  "questions": [
   {
    "q": "Which file did they copy?",
    "shape": "a file name",
    "hash": [
     "6f78110835e00cc628890ada",
     "dfefc17f7af290d02d4b2be7"
    ],
    "hints": [
     "Open night.txt.",
     "They opened four files. Look for the one line that says something else.",
     "It's the line at 03:01."
    ],
    "right": "TmFtZXMgYW5kIHBob25lIG51bWJlcnMuIFNvIHRoaXMgaXNuJ3Qgb25seSBUb21hcydzIHByb2JsZW0sIGFuZCBNYXJ0YSBoYXMgYSBsb3Qgb2YgY2FsbHMgdG8gbWFrZS4="
   },
   {
    "q": "How many minutes were they logged in?",
    "shape": "a whole number",
    "hash": [
     "2f9a03e46726cd1da79199d3",
     "9693c82c9433f8c3217bdd0a",
     "aec8824642d36306e513aa47",
     "a37804b76b47128934caa870"
    ],
    "hints": [
     "Look at the first and the last line of night.txt.",
     "It goes past a full hour, so you can't take 47 away from 9. How long is it from 02:47 to 03:00?",
     "13 minutes up to 03:00. Then add the minutes after that."
    ],
    "right": "QSByZXBvcnQgc3RhcnRzIHdpdGggdGhpczogd2hlbiB0aGV5IGdvdCBpbiwgYW5kIHdoZW4gdGhleSBsZWZ0Lg=="
   },
   {
    "q": "Find that login in logins.txt. Which address did they come from?",
    "shape": "four numbers with dots",
    "hash": [
     "723c0fcd1407625e5e17666c"
    ],
    "hints": [
     "Every line has a day, a time, OK or FAIL, a name and an address. At the arcade, every address starts with 192.0.2.",
     {
      "say": "This prints every login from outside. There are more people in there than Tomas, so add a second check:",
      "code": "for line in logins:\n    if \"192.0.2.\" not in line:\n        print(line)"
     },
     {
      "say": "Fill in the blank:",
      "code": "for line in logins:\n    if \"192.0.2.\" not in line and \"_____\" in line:\n        print(line)"
     }
    ],
    "right": "T25lIE9LLCBhbmQgbm8gRkFJTCBiZWZvcmUgaXQuIFRoZXkgbmV2ZXIgaGFkIHRvIGd1ZXNzLg=="
   },
   {
    "q": "Dez wants an alarm for when somebody logs in from an address they haven't used before. It starts out empty, so everybody's first login sets it off too. How many times does it go off in logins.txt?",
    "shape": "a whole number",
    "hash": [
     "3e4807b2f8094d90683ad6e4"
    ],
    "hints": [
     "You need a list of what you've seen: this person with this address. If a line has a new pair, the alarm goes off.",
     {
      "say": "This keeps everything it sees for the first time. On names:",
      "code": "seen = []\nfor name in [\"dez\", \"lou\", \"dez\"]:\n    if name not in seen:\n        seen.append(name)\nprint(len(seen))    # 2"
     },
     {
      "say": "Fill in the blanks:",
      "code": "seen = []\nfor line in logins:\n    parts = line.split()\n    pair = parts[3] + \" \" + ________\n    if pair not in seen:\n        seen.append(____)\nprint(len(____))"
     }
    ],
    "right": "QWxsIGJ1dCBvbmUgb2YgdGhvc2Ugd2VyZSBmaW5lLiBJdCdzIHRoZSBzYW1lIGFsYXJtIHRoYXQgc2VuZHMgeW91IGEgIndhcyB0aGlzIHlvdT8iIG1lc3NhZ2Ugd2hlbiB5b3UgbG9nIGluIG9uIGEgbmV3IHBob25lLg=="
   },
   {
    "q": "Dez forgot to ask Tomas one thing: where else did you use that password? It was `nacho-tray-71-blue`, and it opened `prize-counter`. Find the other place.",
    "shape": "a name from accounts.txt",
    "hash": [
     "226ac2e61246a7c2f21c5908",
     "1a18bbcc786b8057d5f6fc68",
     "ed34c5b3379b754d622ccaca",
     "609c55861345900e55943c83",
     "c2f589691cfe98d664617bd8"
    ],
    "hints": [
     "Every account has its own salt, so the same password looks different in every line. You can't see it, but you can try it: you know the password.",
     {
      "say": "This tries the first line of accounts.txt:",
      "code": "parts = accounts[0].split()\ntry_it = toy_hash(parts[1] + \"nacho-tray-71-blue\")\nprint(parts[0], try_it == parts[2])"
     },
     {
      "say": "Now all of them. Fill in the blanks:",
      "code": "for line in accounts:\n    parts = line.split()\n    h = toy_hash(________ + \"nacho-tray-71-blue\")\n    if h == parts[2]:\n        print(________)"
     }
    ],
    "right": "VGhlIGVtYWlsIHdhcyBzYWZlLCBiZWNhdXNlIFRvbWFzIGNoYW5nZWQgdGhhdCBvbmUuIEJ1dCB3aXRoIHRoaXMgb25lIHRoZXkgY291bGQgaGF2ZSBkZWxldGVkIGV2ZXJ5Ym9keSdzIHNoaWZ0cyBmb3IgcmVhbCwgbGlrZSB0aGUgZmFrZSBlbWFpbCBzYWlkLg=="
   }
  ],
  "end": "WyJUb21hcyBoYWQgb25lIHBhc3N3b3JkIGluIHRocmVlIHBsYWNlcyBhbmQgY2hhbmdlZCBpdCBpbiBvbmUuIFdob2V2ZXIgbWFkZSB0aGUgZmFrZSBwYWdlIHRyaWVkIGl0IG9uIHRoZSBwcml6ZSBjb3VudGVyIGFuZCBnb3QgaW4gdGhlIGZpcnN0IHRpbWUsIHNvIGEgbG9ja291dCB3b3VsZG4ndCBoYXZlIHN0b3BwZWQgdGhlbS4gTm93IGV2ZXJ5IGxvZ2luIGF0IFBpbndoZWVsIG5lZWRzIGEgc2Vjb25kIHN0ZXAuIEEgY29kZSBvbiB5b3VyIHBob25lIGlzIGdvb2QuIEEgcGFzc2tleSBpcyBiZXR0ZXIsIGJlY2F1c2UgeW91IGNhbid0IHR5cGUgb25lIGludG8gYSBmYWtlIHBhZ2UuIiwiWW91ciB0aHJlZSBzZW50ZW5jZXMgYXJlIGNhbGxlZCBhbiBpbmNpZGVudCByZXBvcnQsIGFuZCBzb21lIHBlb3BsZSB3cml0ZSB0aGVtIGZvciBhIGxpdmluZy4gRGV6IHdvdWxkIHRha2UgdGhpcyBvbmU6IFwiT24gTW9uZGF5IGF0IDAyOjQ3IHNvbWVib2R5IGxvZ2dlZCBpbiBhcyB0b21hcyBhbmQgY29waWVkIGN1c3RvbWVycy50eHQuIFRoZXkgY2FtZSBmcm9tIGFuIGFkZHJlc3Mgbm9ib2R5IGhlcmUgdXNlcywgd2l0aCB0aGUgcGFzc3dvcmQgZnJvbSB0aGUgZmFrZSBwYWdlLiBDaGFuZ2UgaXQgZXZlcnl3aGVyZSBUb21hcyB1c2VkIGl0LCBhbmQgdHVybiBvbiB0d28tc3RlcCBsb2dpbi5cIiJd"
 }
};
