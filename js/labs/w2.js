/* Week 2's problems and case. The format is explained at the top of js/labs/w1.js. */
(window.SPARK_LABS = window.SPARK_LABS || {})[2] = {
 "problems": [
  {
   "slot": 10,
   "title": "Locked for good",
   "kind": "fix",
   "text": "This keypad should count down the seconds and then let you try again. Run it and you'll see it never gets there. Add the one line that's missing.",
   "file": "countdown.py",
   "starter": "seconds = 5\n\nwhile seconds > 0:\n    print(\"Locked for\", seconds)\n\nprint(\"Try again\")\n",
   "rows": [
    {
     "set": {
      "seconds": 5
     },
     "out": "Locked for 5\nLocked for 4\nLocked for 3\nLocked for 2\nLocked for 1\nTry again"
    },
    {
     "set": {
      "seconds": 1
     },
     "out": "Locked for 1\nTry again"
    },
    {
     "set": {
      "seconds": 0
     },
     "out": "Try again"
    }
   ],
   "hints": [
    "What's in seconds the first time around the loop? What's in it the second time?",
    {
     "say": "You had a line like this in week 1. It takes one life away and keeps the answer:",
     "code": "lives = lives - 1"
    },
    {
     "say": "Fill in the blanks. It goes under the print, with the same four spaces in front:",
     "code": "    seconds = _______ - _"
    }
   ],
   "win": "When an app freezes, this can be why. Somewhere in it a loop is waiting for something that never changes."
  },
  {
   "slot": 11,
   "title": "The second PIN",
   "kind": "write",
   "text": [
    "This alarm has two PINs that work. `4821` prints `Alarm off`. `9900` is for when somebody is forcing you: it prints `Alarm off` too, and then `Help is coming` on the next line.",
    "Any other PIN prints `Wrong PIN`."
   ],
   "why": "On a real one you'd only see the first line. The second one goes to the alarm company.",
   "file": "alarm.py",
   "starter": "pin = \"4821\"\nhelp_pin = \"9900\"\ntyped = input(\"PIN: \")\n\n",
   "rows": [
    {
     "type": [
      "4821"
     ],
     "out": "Alarm off"
    },
    {
     "type": [
      "9900"
     ],
     "out": "Alarm off\nHelp is coming"
    },
    {
     "type": [
      "1111"
     ],
     "out": "Wrong PIN"
    },
    {
     "type": [
      "48219900"
     ],
     "out": "Wrong PIN"
    }
   ],
   "hints": [
    "Three things can happen here, but only one at a time. Which three words does Python have for that?",
    {
     "say": "A different choice between three things:",
     "code": "if score > 90:\n    print(\"Gold\")\nelif score > 50:\n    print(\"Silver\")\nelse:\n    print(\"Nothing\")"
    },
    {
     "say": "Fill in the blanks. The middle part needs two lines under it:",
     "code": "if typed == ___:\n    print(\"Alarm off\")\nelif typed == ________:\n    print(\"Alarm off\")\n    print(\"______________\")\nelse:\n    print(\"_________\")"
    }
   ],
   "win": "It's called a duress code, and real alarms have it. ATMs don't. Typing your bank PIN backwards doesn't call anybody, no matter what you've read online."
  },
  {
   "slot": 12,
   "title": "Login at 3 a.m.",
   "kind": "write",
   "text": "Print `ALERT` if somebody logs in before 6 in the morning or after 9 at night. Otherwise print `OK`. Hours go from 0 to 23, so 9 at night is 21. Exactly 6 and exactly 21 are still OK.",
   "file": "hours.py",
   "starter": "hour = 3\n\n",
   "rows": [
    {
     "set": {
      "hour": 3
     },
     "out": "ALERT"
    },
    {
     "set": {
      "hour": 14
     },
     "out": "OK"
    },
    {
     "set": {
      "hour": 22
     },
     "out": "ALERT"
    },
    {
     "set": {
      "hour": 21
     },
     "out": "OK"
    },
    {
     "set": {
      "hour": 6
     },
     "out": "OK"
    }
   ],
   "hints": [
    "Two different things can set it off. Do both have to be true, or is one enough?",
    {
     "say": "The same kind of test, for something else. It says age both times:",
     "code": "if age < 5 or age > 64:\n    print(\"Free ticket\")"
    },
    {
     "say": "Fill in the blanks:",
     "code": "if hour < _ __ hour > __:\n    print(\"_____\")\nelse:\n    print(\"__\")"
    }
   ],
   "win": "Dez's backup in week 1 would have set this off, and so would anybody who works late. When an alarm goes off every night, people stop looking. That has a name: alert fatigue."
  },
  {
   "slot": 13,
   "title": "Count the misses",
   "kind": "finish",
   "text": "Five people type a PIN at the office door. Print how many of them got it wrong, like `2 wrong`. The loop is there and so is the last line. The middle is missing.",
   "why": "Every lock that shuts you out has a count like this in it.",
   "file": "misses.py",
   "starter": "pin = \"2580\"\nwrong = 0\n\nfor person in range(5):\n    typed = input(\"PIN: \")\n    # your lines go here\n\nprint(wrong, \"wrong\")\n",
   "rows": [
    {
     "type": [
      "2580",
      "1111",
      "2580",
      "0852",
      "2580"
     ],
     "out": "2 wrong"
    },
    {
     "type": [
      "1234",
      "2580",
      "2581",
      "0000",
      "9999"
     ],
     "out": "4 wrong"
    },
    {
     "type": [
      "2580",
      "2580",
      "2580",
      "2580",
      "2580"
     ],
     "out": "0 wrong"
    }
   ],
   "hints": [
    "After each PIN there's one question to ask. What should happen to the count if the answer is yes?",
    {
     "say": "This counts the even numbers from 0 to 9. Look at how far in the last line sits:",
     "code": "even = 0\nfor n in range(10):\n    if n % 2 == 0:\n        even = even + 1"
    },
    {
     "say": "Fill in the blanks, and keep the spaces:",
     "code": "    if typed __ pin:\n        wrong = _____ + _"
    }
   ],
   "win": "2580 goes straight down the middle of a keypad. It's one of the 30 most common PINs there are, so it's one of the first a thief would try."
  },
  {
   "slot": 14,
   "title": "Wrong at two lengths",
   "kind": "fool",
   "text": [
    "The rule: 15 characters or more is strong on its own. From 8 to 14 you need a second step too, like a code from an app. Under 8 is too short.",
    "This code breaks the rule at two lengths. Find both."
   ],
   "file": "rate.py",
   "hints": [
    "Most lengths come out fine. A mistake like this only shows where the answer changes.",
    "`>` means more than that. `>=` means that much or more. Read line 3 out loud, then read the rule.",
    "Try 7, 8 and 9. Then try 14, 15 and 16."
   ],
   "win": "People who test software for a living start at the edges too. It's called boundary testing, and it finds bugs that a hundred random tries can miss.",
   "code": "length = 10\n\nif length > 15:\n    print(\"strong on its own\")\nelif length > 8:\n    print(\"needs a second step\")\nelse:\n    print(\"too short\")\n",
   "ask": "A length to try",
   "cols": [
    [
     "The code says",
     "code_says(x)"
    ],
    [
     "The rule says",
     "rule_says(x)"
    ]
   ],
   "goals": [
    {
     "say": "A short one it gets wrong",
     "test": "x < 12 and code_says(x) != rule_says(x)"
    },
    {
     "say": "A long one it gets wrong",
     "test": "x >= 12 and code_says(x) != rule_says(x)"
    }
   ],
   "lib": "class Words(str):\n    def __repr__(self):\n        return str(self)\ndef code_says(length):\n    if length > 15:\n        return Words(\"strong on its own\")\n    elif length > 8:\n        return Words(\"needs a second step\")\n    return Words(\"too short\")\ndef rule_says(length):\n    if length >= 15:\n        return Words(\"strong on its own\")\n    elif length >= 8:\n        return Words(\"needs a second step\")\n    return Words(\"too short\")",
   "num": true,
   "left": "One more to go.",
   "no": "The code and the rule agree on that one. Where does the answer change from one length to the next? Try right there."
  },
  {
   "slot": 15,
   "title": "Two locks, one door",
   "kind": "order",
   "text": "Put the lines in order. This door asks for a badge number. If it's `02`, it asks for a PIN as well, and the right one opens the door. If it doesn't know the badge, it never asks for a PIN.",
   "file": "door.py",
   "rows": [
    {
     "type": [
      "02",
      "4821"
     ],
     "out": "Open"
    },
    {
     "type": [
      "02",
      "1111"
     ],
     "out": "Wrong PIN"
    },
    {
     "type": [
      "09"
     ],
     "out": "Unknown badge"
    }
   ],
   "hints": [
    "What has to happen before Python can check the badge?",
    "The spaces tell you what belongs to what. Lines with four spaces sit inside the badge part. Lines with eight sit inside the PIN part.",
    {
     "say": "There are two elses. The one with four spaces belongs to the PIN:",
     "code": "badge = input(\"Badge: \")\nif ___________:\n    pin = input(\"PIN: \")\n    if ___________:\n        ___________\n    else:\n        ___________\nelse:\n    ___________"
    }
   ],
   "win": "This door tells you which half you got wrong, and that helps a thief. Good login pages say `wrong name or password`, so you can't tell which one was right.",
   "lines": [
    "        print(\"Open\")",
    "else:",
    "badge = input(\"Badge: \")",
    "    if pin == \"4821\":",
    "    print(\"Unknown badge\")",
    "    else:",
    "    pin = input(\"PIN: \")",
    "        print(\"Wrong PIN\")",
    "if badge == \"02\":"
   ]
  },
  {
   "slot": 16,
   "title": "How long is enough?",
   "kind": "write",
   "text": [
    "Somebody tries a billion passwords a second, year after year. Line 3 works out how many that is in all. Your password is random small letters. With 5 of them there are `26 ** 5` passwords.",
    "Print the shortest length with more passwords than they can try."
   ],
   "file": "length.py",
   "starter": "years = 100\n# our guess: a billion tries every second\ntried = years * 365 * 24 * 60 * 60 * 10 ** 9\n\n",
   "rows": [
    {
     "set": {
      "years": 100
     },
     "out": "14"
    },
    {
     "set": {
      "years": 1
     },
     "out": "12"
    },
    {
     "set": {
      "years": 10000
     },
     "out": "15"
    },
    {
     "set": {
      "years": 1000000
     },
     "out": "16"
    }
   ],
   "hints": [
    "Start with 1 letter. Is that enough passwords? No? Then 2 letters. When do you stop?",
    {
     "say": "This finds the first power of 2 that's bigger than 1000:",
     "code": "n = 1\nwhile 2 ** n <= 1000:\n    n = n + 1\nprint(n)   # 10"
    },
    {
     "say": "Fill in the blanks:",
     "code": "length = 1\nwhile 26 ** ______ <= _____:\n    length = ______ + _\nprint(______)"
    }
   ],
   "win": "14 random letters hold for about 2,000 years, and one more letter makes it 53,000. The US standard asks for 15 when the password is the only lock."
  },
  {
   "slot": 17,
   "title": "Seen over your shoulder",
   "kind": "write",
   "text": [
    "Somebody saw the last digit of your PIN, so they only try PINs that end in it. For 4827 that's 7, 17, 27 and so on. Print how many tries it takes to get to yours.",
    "PINs are numbers here, so 0007 is 7."
   ],
   "file": "seen.py",
   "starter": "pin = 4827\n\n",
   "rows": [
    {
     "set": {
      "pin": 4827
     },
     "out": "483"
    },
    {
     "set": {
      "pin": 17
     },
     "out": "2"
    },
    {
     "set": {
      "pin": 7
     },
     "out": "1"
    },
    {
     "set": {
      "pin": 9999
     },
     "out": "1000"
    }
   ],
   "hints": [
    "Where do they start, and how far is it to the next one? You have to count the tries on the way.",
    {
     "say": "`% 10` gives you the last digit, so that's the first guess. This code goes from 3 to 23 in steps of 5 and counts the steps:",
     "code": "n = 3\nsteps = 0\nwhile n != 23:\n    n = n + 5\n    steps = steps + 1"
    },
    {
     "say": "Fill in the blanks:",
     "code": "guess = pin % __\ntries = _\nwhile guess != ___:\n    guess = guess + __\n    tries = tries + _\nprint(_____)"
    }
   ],
   "win": "One digit, and 10,000 PINs turned into 1,000. That's why you cover the keypad with your other hand. This one can also be done with no loop at all. Can you find it?"
  }
 ],
 "case": {
  "title": "The keypad that never locks",
  "story": [
   "Somebody got into the office at Pinwheel Arcade on Saturday night, long after closing. The door has a keypad, and it's supposed to lock after a few wrong PINs. It never did.",
   "You get the keypad's code, the badge list and every key that was pressed that evening. Find the hole. Then find out who was standing there."
  ],
  "salt": "spk-w2-07de70c6",
  "files": [
   {
    "name": "keypad.py",
    "py": "keypad",
    "lines": true,
    "text": "# The keypad on the office door\ntyped = \"\"\nwrong = 0\nwhile True:              # all day, all night\n    key = next_key()\n    if wrong == 5:\n        beep()\n    elif key == \"CLEAR\":\n        typed = \"\"\n        wrong = 0\n    else:\n        typed = typed + key\n    if len(typed) == 4:\n        if typed == office_pin():\n            open_door()\n            wrong = 0\n        else:\n            wrong = wrong + 1\n        typed = \"\""
   },
   {
    "name": "badges.txt",
    "py": "badges",
    "lines": true,
    "text": "BADGE  NAME\n01     Marta Quill\n02     Dez Okafor\n03     Priya Nair\n04     Lou Bennett\n05     Tomas Reyes\n06     Hana Ito\n07     Cole Barker\n\nSIDE DOOR, SATURDAY\nBADGE  FIRST IN  LAST OUT\n01     09:03     17:42\n04     21:10     23:48\n05     12:11     20:32\n06     10:12     19:23\n07     11:13     18:41"
   },
   {
    "name": "keys.txt",
    "py": "keys",
    "lines": true,
    "text": "16:47:12  2\n16:47:13  6\n16:47:14  0\n16:47:15  9\n16:47:15  OPEN\n17:05:38  2\n17:05:39  5\n17:05:40  8\n17:05:40  0\n17:05:40  WRONG\n17:05:42  2\n17:05:43  6\n17:05:44  0\n17:05:45  9\n17:05:45  OPEN\n17:36:05  2\n17:36:06  6\n17:36:07  0\n17:36:07  9\n17:36:07  OPEN\n18:20:31  2\n18:20:31  5\n18:20:32  8\n18:20:32  0\n18:20:32  WRONG\n18:20:34  CLEAR\n18:20:37  2\n18:20:38  6\n18:20:39  9\n18:20:40  0\n18:20:40  WRONG\n18:20:43  2\n18:20:44  6\n18:20:45  0\n18:20:46  9\n18:20:46  OPEN\n18:37:18  2\n18:37:19  6\n18:37:20  0\n18:37:21  9\n18:37:21  OPEN\n19:02:44  2\n19:02:44  6\n19:02:45  9\n19:02:47  CLEAR\n19:02:48  2\n19:02:49  6\n19:02:50  0\n19:02:50  9\n19:02:50  OPEN\n19:48:09  2\n19:48:09  5\n19:48:10  8\n19:48:10  0\n19:48:10  WRONG\n19:48:13  2\n19:48:14  6\n19:48:15  0\n19:48:15  9\n19:48:15  OPEN\n20:21:53  2\n20:21:54  6\n20:21:55  0\n20:21:55  9\n20:21:55  OPEN\n22:14:05  2\n22:14:06  5\n22:14:07  8\n22:14:08  0\n22:14:08  WRONG\n22:14:11  CLEAR\n22:14:12  2\n22:14:13  5\n22:14:14  8\n22:14:15  0\n22:14:15  WRONG\n22:14:18  CLEAR\n22:14:21  2\n22:14:22  5\n22:14:23  8\n22:14:24  1\n22:14:24  WRONG\n22:14:25  CLEAR\n22:14:27  2\n22:14:27  5\n22:14:28  8\n22:14:28  2\n22:14:28  WRONG\n22:14:29  CLEAR\n22:14:31  2\n22:14:32  5\n22:14:33  8\n22:14:34  3\n22:14:34  WRONG\n22:14:35  CLEAR\n22:14:38  2\n22:14:39  5\n22:14:40  8\n22:14:40  4\n22:14:40  WRONG\n22:14:43  CLEAR\n22:14:44  2\n22:14:45  5\n22:14:46  8\n22:14:47  5\n22:14:47  WRONG\n22:14:48  2\n22:14:48  5\n22:14:49  8\n22:14:49  6\n22:14:49  WRONG\n22:14:51  CLEAR\n22:14:52  2\n22:14:53  5\n22:14:54  8\n22:14:54  7\n22:14:54  WRONG\n22:14:56  CLEAR\n22:14:58  2\n22:14:59  5\n22:15:00  8\n22:15:01  8\n22:15:01  WRONG\n22:15:04  CLEAR\n22:15:07  2\n22:15:07  5\n22:15:08  8\n22:15:09  9\n22:15:09  WRONG\n22:15:12  2\n22:15:13  5\n22:15:14  9\n22:15:14  0\n22:15:14  WRONG\n22:15:17  CLEAR\n22:15:20  2\n22:15:21  5\n22:15:22  9\n22:15:23  1\n22:15:23  WRONG\n22:15:25  CLEAR\n22:15:27  2\n22:15:27  5\n22:15:28  9\n22:15:28  2\n22:15:28  WRONG\n22:15:31  CLEAR\n22:15:32  2\n22:15:33  5\n22:15:34  9\n22:15:34  3\n22:15:34  WRONG\n22:15:36  2\n22:15:36  5\n22:15:37  9\n22:15:38  4\n22:15:38  WRONG\n22:15:39  CLEAR\n22:15:40  2\n22:15:41  5\n22:15:42  9\n22:15:43  5\n22:15:43  WRONG\n22:15:46  CLEAR\n22:15:47  2\n22:15:48  5\n22:15:49  9\n22:15:49  6\n22:15:49  WRONG\n22:15:51  CLEAR\n22:15:54  2\n22:15:55  5\n22:15:56  9\n22:15:56  7\n22:15:56  WRONG\n22:15:58  CLEAR\n22:16:01  2\n22:16:01  5\n22:16:02  9\n22:16:03  8\n22:16:03  WRONG\n22:16:04  CLEAR\n22:16:05  2\n22:16:06  5\n22:16:07  9\n22:16:07  9\n22:16:07  WRONG\n22:16:09  CLEAR\n22:16:12  2\n22:16:13  6\n22:16:14  0\n22:16:14  0\n22:16:14  WRONG\n22:16:15  CLEAR\n22:16:16  2\n22:16:16  6\n22:16:17  0\n22:16:18  1\n22:16:18  WRONG\n22:16:21  CLEAR\n22:16:24  2\n22:16:25  6\n22:16:26  0\n22:16:26  2\n22:16:26  WRONG\n22:16:28  CLEAR\n22:16:31  2\n22:16:31  6\n22:16:32  0\n22:16:32  3\n22:16:32  WRONG\n22:16:33  CLEAR\n22:16:36  2\n22:16:37  6\n22:16:38  0\n22:16:39  4\n22:16:39  WRONG\n22:16:42  CLEAR\n22:16:44  2\n22:16:45  6\n22:16:46  0\n22:16:47  5\n22:16:47  WRONG\n22:16:50  CLEAR\n22:16:52  2\n22:16:52  6\n22:16:53  0\n22:16:54  6\n22:16:54  WRONG\n22:16:56  CLEAR\n22:16:58  2\n22:16:58  6\n22:16:59  0\n22:17:00  7\n22:17:00  WRONG\n22:17:02  CLEAR\n22:17:04  2\n22:17:05  6\n22:17:06  0\n22:17:06  8\n22:17:06  WRONG\n22:17:07  CLEAR\n22:17:08  2\n22:17:09  6\n22:17:10  0\n22:17:11  9\n22:17:11  OPEN\n23:29:40  2\n23:29:41  6\n23:29:42  0\n23:29:43  9\n23:29:43  OPEN"
   }
  ],
  "lib": "last = len(keys)\ndef what(n):\n    return keys[n - 1][10:]\ndef when(n):\n    return keys[n - 1][:8]",
  "starter": "# what(n) is what happened on line n of keys.txt.\n# when(n) is the time on that line.\n# last is the number of the last line.\nfrom case import what, when, last\n\nfor n in range(1, last + 1):\n    if what(n) == \"OPEN\":\n        print(when(n), \"the door opened\")\n",
  "questions": [
   {
    "q": "Start with keys.txt. What PIN opens the office door?",
    "shape": "4 digits",
    "hash": [
     "25825757acedaaba912d9f58"
    ],
    "hints": [
     "Find a line that says OPEN.",
     "The four keys right above it are what somebody typed.",
     "Somebody gets in on the first try, right at the top. Read lines 1 to 4."
    ],
    "right": "VGhlIGtleXBhZCB3cml0ZXMgZG93biBldmVyeSBrZXksIHNvIGFueWJvZHkgd2hvIGdldHMgdGhpcyBmaWxlIGhhcyB0aGUgUElOLiBUaGF0J3Mgb25lIGhvbGUgYWxyZWFkeS4="
   },
   {
    "q": "Now keypad.py. The right PIN puts the count of wrong ones back to 0, and that's fine. Which other line puts it back to 0 while somebody is still guessing?",
    "shape": "a line number",
    "hash": [
     "27a8125e2950eedeaa99cfa3",
     "65bc4a46ac67c5bbda8e3fb5"
    ],
    "hints": [
     "Look for every line that says `wrong = 0`. There are three.",
     "One is at the top, before anybody has typed anything. One comes right after the door opens. That leaves one.",
     "It's two lines under the one about the CLEAR key."
    ],
    "right": "U28geW91IGdldCA0IHdyb25nIG9uZXMsIHByZXNzIENMRUFSLCBhbmQgZ2V0IDQgbW9yZS4gQWxsIG5pZ2h0LiBBIGxvZ2luIHBhZ2UgY2FuIGhhdmUgdGhlIHNhbWUga2luZCBvZiBob2xlLCB3aGVyZSBzb21ldGhpbmcgaGFybWxlc3MgcHV0cyB0aGUgY291bnQgYmFjayB0byAwLg=="
   },
   {
    "q": "How many wrong PINs did the keypad get that evening?",
    "shape": "a whole number",
    "hash": [
     "d020286e010285091bbe36be"
    ],
    "hints": [
     "Don't count them by hand. There are 252 lines, and the code under the evidence already goes through all of them. Run it.",
     "It prints a line for every OPEN. You want to count every WRONG, so start a count at 0 above the loop.",
     {
      "say": "Fill in the blanks:",
      "code": "count = 0\nfor n in range(1, last + 1):\n    if what(n) == \"_____\":\n        count = _____ + _\nprint(count)"
     }
    ],
    "right": "MzAgb2YgdGhvc2UgY2FtZSBpbiBvbmUgZ28sIGluIGFib3V0IHRocmVlIG1pbnV0ZXMuIEFuZCB0aGVuIHRoZSBkb29yIG9wZW5lZC4="
   },
   {
    "q": "Take that line out of the keypad and play the evening again. Now only the right PIN puts the count back to 0. What's the time of the wrong PIN that locks it?",
    "shape": "HH:MM:SS",
    "hash": [
     "190a8ecdf82ba912ac9bd33f"
    ],
    "hints": [
     "How many wrong ones does it take to lock? keypad.py says so. And what's left that puts the count back to 0?",
     "Go through the log with a count. WRONG adds 1. OPEN puts it back to 0. CLEAR does nothing now.",
     {
      "say": "Fill in the blanks. The last three lines are inside the loop too:",
      "code": "wrong = 0\nfor n in range(1, last + 1):\n    if what(n) == \"WRONG\":\n        wrong = _____ + _\n    elif what(n) == \"____\":\n        wrong = _\n    if wrong == _:\n        print(when(n))\n        break"
     }
    ],
    "right": "VGhhdCdzIDUgd3Jvbmcgb25lcyBpbiBhIHJvdywgbGVzcyB0aGFuIGhhbGYgYSBtaW51dGUgYWZ0ZXIgdGhlIGZpcnN0LiBPbmUgbGluZSBvZiBjb2RlIGtlcHQgaXQgZnJvbSBldmVyIGdldHRpbmcgdGhlcmUu"
   },
   {
    "q": "Who was standing at the keypad then?",
    "shape": "first and last name",
    "hash": [
     "9bb4821a38dc65748724e651",
     "44f4c61e4b09c6896a4d9d8d",
     "09c13bd952c28f46af558cbe",
     "f36d6449836e6be88954ac3b"
    ],
    "hints": [
     "You know what time it was. badges.txt says who was in the building on Saturday.",
     "Look at LAST OUT. Who'd already gone home by then?",
     "That leaves one badge. Find its number in the list at the top."
    ],
    "right": "T25seSBvbmUgYmFkZ2Ugd2FzIGluIHRoZSBidWlsZGluZy4gVGhhdCB0ZWxscyB5b3Ugd2hvIGl0IHdhcy4gSXQgZG9lc24ndCB0ZWxsIHlvdSB3aHku"
   }
  ],
  "end": "WyJJdCB3YXMgTG91LCB3aG8gY2xlYW5zIGF0IG5pZ2h0LiBNYXJ0YSBoYWQgY2hhbmdlZCB0aGUgUElOIHRoYXQgZGF5IGFuZCB0b2xkIGV2ZXJ5Ym9keSBleGNlcHQgTG91LiBTbyBMb3UgdHlwZWQgdGhlIG9sZCBvbmUsIDI1ODAsIGFuZCB0aGVuIGNvdW50ZWQgdXAgZnJvbSBpdC4gTG9vayBmdXJ0aGVyIHVwIGluIHRoZSBsb2c6IHRocmVlIG90aGVyIHBlb3BsZSB0eXBlZCAyNTgwIG91dCBvZiBoYWJpdCB0b28uIiwiTG91IG5ldmVyIGtuZXcgdGhlcmUgd2FzIGEgaG9sZS4gQSB0aGllZiB3aG8gZGlkIHdvdWxkIGhhdmUgaGFkIGFsbCBuaWdodC4gVGhlcmUgYXJlIHBlb3BsZSB3aG8gZ2V0IHBhaWQgdG8gZmluZCBhIGxpbmUgbGlrZSB0aGF0IGJlZm9yZSBhIHRoaWVmIGRvZXMuIFRoZXkncmUgY2FsbGVkIHBlbmV0cmF0aW9uIHRlc3RlcnMuIERleiB0b29rIHRoZSBsaW5lIG91dCwgYW5kIHRoZSBuZXh0IFBJTiBoYXMgc2l4IGRpZ2l0cy4iXQ=="
 }
};
