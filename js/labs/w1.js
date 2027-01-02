/* The code lab's problems and cases are plain data, one file per week (this is week 1). js/practice.js draws them.
   A problem: slot (its fixed place in what a student has saved: never change or reuse one), title, kind (write, finish,
   fix, predict, order or fool), text and why (words in `backticks` show as code), starter, rows (what goes in and what
   should come out; js/pyrun.js lists the kinds of row), hints (one at a time) and win (shown when it is solved).
   A case: story, files (py = the name Python can import the file under, from case import ...), questions, end.
   The answers to the cases are only here as hashes, and the words shown after a right answer are encoded, so looking in
   this file doesn't give them away. The solutions are in the leaders' answer key (answers.js). */
(window.SPARK_LABS = window.SPARK_LABS || {})[1] = {
 "problems": [
  {
   "slot": 10,
   "title": "The sign at the door",
   "kind": "fix",
   "text": "This program should print a welcome sign for any place. It stops before it prints anything. Run it, read what Python says, and fix the one broken line.",
   "file": "sign.py",
   "starter": "place = \"Pinwheel Arcade\"\n\nprint(\"Welcome to \" + place\nprint(\"No food inside.\")\n",
   "rows": [
    {
     "set": {
      "place": "Pinwheel Arcade"
     },
     "out": "Welcome to Pinwheel Arcade\nNo food inside."
    },
    {
     "set": {
      "place": "Room 12"
     },
     "out": "Welcome to Room 12\nNo food inside."
    }
   ],
   "hints": [
    "Python names a line, but the mistake can sit on the line above it. Which of the two looks unfinished?",
    "Count the brackets on line 3. Every ( needs a ) to go with it.",
    {
     "say": "The same kind of line, finished:",
     "code": "print(\"Hello \" + name)"
    }
   ],
   "win": "Python pointed one line too low. It kept looking for the missing bracket and only gave up on the next line. That happens a lot."
  },
  {
   "slot": 11,
   "title": "Tries left",
   "kind": "predict",
   "text": "A keypad counts down how many tries you have left. Read the code from top to bottom and type exactly what it prints. Two of these lines don't do what they look like.",
   "file": "tries.py",
   "hints": [
    "Keep a note of what tries is after every line. Line 5 is not like line 2. What is missing?",
    "Line 5 works out a number and then drops it. Only a line with = in it changes a variable.",
    "On line 8 the 2 is in quotes, so it is text. Three copies of the text 2, side by side."
   ],
   "win": "`tries - 1` worked out 1 and threw it away. And text times 3 is the same text three times, so \"2\" turned into 222.",
   "code": "tries = 3\ntries = tries - 1\nprint(tries)\n\ntries - 1\nprint(tries)\n\nleft = \"2\"\nprint(left * 3)\n",
   "lines": 3
  },
  {
   "slot": 12,
   "title": "How many codes?",
   "kind": "write",
   "text": "A lock has a number of choices for each place and a number of places. Print how many different codes it can have. A 4-digit PIN has 10 choices and 4 places, so 10000.",
   "why": "That number is the size of the job for anybody trying to guess it.",
   "file": "codes.py",
   "starter": "choices = 10\nplaces = 4\n\n",
   "rows": [
    {
     "set": {
      "choices": 10,
      "places": 4
     },
     "out": "10000"
    },
    {
     "set": {
      "choices": 2,
      "places": 8
     },
     "out": "256"
    },
    {
     "set": {
      "choices": 26,
      "places": 1
     },
     "out": "26"
    },
    {
     "set": {
      "choices": 36,
      "places": 6
     },
     "out": "2176782336"
    }
   ],
   "hints": [
    "With 2 places and 10 choices there are 10 times 10 codes. What do you do for 4 places?",
    {
     "say": "Not the answer, but the same tool. This is 5 times 5 times 5:",
     "code": "print(5 ** 3)"
    },
    {
     "say": "Fill in the blanks:",
     "code": "print(_______ ** ______)"
    }
   ],
   "win": "One more place on that PIN and the job gets ten times bigger. That is why length beats almost everything else."
  },
  {
   "slot": 13,
   "title": "Hide it",
   "kind": "write",
   "text": "Print one star for every character in the password. `otter-lamp` has ten characters, so ten stars. With no password at all, print an empty line.",
   "why": "Login boxes do this. It keeps the person behind you from reading it, but it does tell them how long it is.",
   "file": "stars.py",
   "starter": "password = \"otter-lamp\"\n\n",
   "rows": [
    {
     "set": {
      "password": "otter-lamp"
     },
     "out": "**********"
    },
    {
     "set": {
      "password": "hi"
     },
     "out": "**"
    },
    {
     "set": {
      "password": "maple river 9"
     },
     "out": "*************"
    },
    {
     "set": {
      "password": ""
     },
     "out": ""
    }
   ],
   "hints": [
    "You need two things: how long the password is, and that many stars. Which one do you do first?",
    {
     "say": "Nearby code. The first line counts letters, the second repeats text:",
     "code": "print(len(\"cat\"))\nprint(\"ab\" * 3)"
    },
    {
     "say": "Fill in the blanks:",
     "code": "print(\"*\" * ___(________))"
    }
   ],
   "win": "Spaces count as characters too. Some sites always show eight dots so you can't even see the length."
  },
  {
   "slot": 14,
   "title": "The PIN that changed",
   "kind": "fix",
   "text": "This asks for a locker PIN and repeats it back. People with a PIN like 0042 say it comes back wrong. Fix it so every PIN comes back exactly the way it was typed.",
   "why": "Phone numbers and ZIP codes get ruined by the same mistake.",
   "file": "locker.py",
   "starter": "pin = input(\"Locker PIN: \")\npin = int(pin)\nprint(\"Your PIN is\", pin)\n",
   "rows": [
    {
     "type": [
      "4821"
     ],
     "out": "Your PIN is 4821"
    },
    {
     "type": [
      "0042"
     ],
     "out": "Your PIN is 0042"
    },
    {
     "type": [
      "0000"
     ],
     "out": "Your PIN is 0000"
    }
   ],
   "hints": [
    "Run it with 0042. What is missing in the answer? Now look for the line that could have done that.",
    "As a number, 0042 and 42 are the same thing. As text they aren't. Which one do you want here?",
    "input() already gives you text. Is there a line you don't need at all?"
   ],
   "win": "You fixed it by taking code away. A PIN looks like a number, but nobody ever does math with it, so keep it as text."
  },
  {
   "slot": 15,
   "title": "Locked for how long?",
   "kind": "write",
   "text": "A phone locks for a number of seconds. Print it the way a person would want to read it. 200 seconds is `3 min 20 sec`. Under a minute, it still says 0 min.",
   "file": "lockout.py",
   "starter": "seconds = 200\n\n",
   "rows": [
    {
     "set": {
      "seconds": 200
     },
     "out": "3 min 20 sec"
    },
    {
     "set": {
      "seconds": 59
     },
     "out": "0 min 59 sec"
    },
    {
     "set": {
      "seconds": 60
     },
     "out": "1 min 0 sec"
    },
    {
     "set": {
      "seconds": 3599
     },
     "out": "59 min 59 sec"
    }
   ],
   "hints": [
    "How many whole minutes fit into 200 seconds? And what is left when you take those out?",
    {
     "say": "The same two tools on a different problem, 17 minutes of 5-minute games:",
     "code": "print(17 // 5)   # 3 whole games\nprint(17 % 5)    # 2 minutes left"
    },
    {
     "say": "Fill in the blanks:",
     "code": "minutes = seconds __ 60\nleft = seconds __ 60\nprint(minutes, \"min\", left, \"sec\")"
    }
   ],
   "win": "You'll use // and % together all year. In week 3 the % half of it runs a whole cipher."
  },
  {
   "slot": 16,
   "title": "Six digits on your phone",
   "kind": "write",
   "text": [
    "The login codes that change every 30 seconds start out as one huge number. The app keeps only the last six digits. Print those six.",
    "It has to be six digits every time, so 907081804 gives `081804`."
   ],
   "why": "These numbers are real. They come from the public test key that code apps get checked with.",
   "file": "code.py",
   "starter": "number = 1284755224\n\n",
   "rows": [
    {
     "set": {
      "number": 1284755224
     },
     "out": "755224"
    },
    {
     "set": {
      "number": 1094287082
     },
     "out": "287082"
    },
    {
     "set": {
      "number": 907081804
     },
     "out": "081804"
    },
    {
     "set": {
      "number": 137359152
     },
     "out": "359152"
    },
    {
     "set": {
      "number": 1424000039
     },
     "out": "000039"
    }
   ],
   "show": 3,
   "hints": [
    "You already have a tool that throws away the front of a number and keeps what is left over. Divide by what?",
    {
     "say": "The last two digits of a year:",
     "code": "print(2031 % 100)   # 31"
    },
    {
     "say": "That drops zeros in front. This one brings them back. It makes a number three digits wide:",
     "code": "print(f\"{7:03d}\")   # 007"
    }
   ],
   "win": "That is the last step in every code app. The first step, making the huge number, mixes a secret with the time."
  },
  {
   "slot": 17,
   "title": "Long or fancy?",
   "kind": "write",
   "text": [
    "One password is random small letters, 26 choices each. The other uses the whole keyboard, 94 choices each. Print how many times more codes the small-letter one has. Whole number only.",
    "If the fancy one wins, you'll get 0. That's fine."
   ],
   "why": "People swear the one with all the symbols is safer. Check.",
   "file": "compare.py",
   "starter": "small = 12    # how long the small-letter one is\nfancy = 8     # how long the fancy one is\n\n",
   "rows": [
    {
     "set": {
      "small": 12,
      "fancy": 8
     },
     "out": "15"
    },
    {
     "set": {
      "small": 11,
      "fancy": 8
     },
     "out": "0"
    },
    {
     "set": {
      "small": 14,
      "fancy": 8
     },
     "out": "10582"
    },
    {
     "set": {
      "small": 20,
      "fancy": 14
     },
     "out": "4"
    }
   ],
   "hints": [
    "First work out how many codes each password has. That's two lines, like the problem called How many codes?",
    "How many times does 10 go into 50? You divide. Which of the two divide signs drops the decimals?",
    {
     "say": "Fill in the blanks:",
     "code": "a = 26 ** _____\nb = 94 ** _____\nprint(a ____ b)"
    }
   ],
   "win": "Twelve small letters beat eight fancy ones, 15 to 1. Only if they're really random, though. `password1234` is twelve characters and it falls first."
  }
 ],
 "case": {
  "title": "The 2 a.m. copy",
  "story": [
   "Pinwheel Arcade keeps its high scores and customer list on one computer. On Wednesday at two in the morning, somebody copied all of it to a USB stick.",
   "Marta, who runs the place, got a report with the name blacked out. Work out when it happened, then work out who it was."
  ],
  "salt": "spk-w1-d732e905",
  "files": [
   {
    "name": "report.txt",
    "text": "PINWHEEL ARCADE   COMPUTER REPORT   WEDNESDAY\n\nCopy started     02:13:40\nSize             4200 MB\nSpeed            30 MB every second\nCopied by        ██████████\n\nThe report puts one block over every character\nof the name. The space in the middle counts too."
   },
   {
    "name": "staff.txt",
    "py": "staff",
    "text": "Marta Quill   runs the place\nDez Okafor    fixes the machines and the computers\nPriya Nair    front desk\nLou Bennett   cleans at night\nTomas Reyes   snack bar\nHana Ito      weekends\nCole Barker   birthday parties"
   },
   {
    "name": "door.txt",
    "py": "door",
    "text": "Mon 09:17  IN   Marta Quill\nMon 10:47  OUT  Marta Quill\nMon 10:59  IN   Marta Quill\nMon 11:04  IN   Priya Nair\nMon 12:52  OUT  Priya Nair\nMon 12:56  IN   Priya Nair\nMon 13:13  IN   Dez Okafor\nMon 13:19  OUT  Marta Quill\nMon 13:30  IN   Marta Quill\nMon 14:22  OUT  Dez Okafor\nMon 14:35  IN   Dez Okafor\nMon 15:16  OUT  Dez Okafor\nMon 15:21  IN   Dez Okafor\nMon 15:43  OUT  Marta Quill\nMon 15:53  IN   Marta Quill\nMon 16:43  OUT  Priya Nair\nMon 16:49  IN   Priya Nair\nMon 17:01  OUT  Dez Okafor\nMon 17:17  IN   Dez Okafor\nMon 17:22  OUT  Marta Quill\nMon 18:48  OUT  Dez Okafor\nMon 19:37  OUT  Priya Nair\nMon 21:18  IN   Lou Bennett\nMon 22:06  OUT  Lou Bennett\nMon 22:12  IN   Lou Bennett\nMon 23:40  OUT  Lou Bennett\nTue 09:14  IN   Marta Quill\nTue 10:30  OUT  Marta Quill\nTue 10:39  IN   Marta Quill\nTue 11:02  IN   Priya Nair\nTue 12:17  IN   Tomas Reyes\nTue 13:25  OUT  Marta Quill\nTue 13:35  IN   Marta Quill\nTue 13:46  OUT  Priya Nair\nTue 13:46  OUT  Tomas Reyes\nTue 14:01  IN   Priya Nair\nTue 14:03  IN   Tomas Reyes\nTue 15:03  OUT  Marta Quill\nTue 15:10  IN   Marta Quill\nTue 15:34  OUT  Tomas Reyes\nTue 15:51  IN   Tomas Reyes\nTue 16:35  OUT  Priya Nair\nTue 16:51  IN   Priya Nair\nTue 17:42  OUT  Marta Quill\nTue 18:07  OUT  Tomas Reyes\nTue 18:18  IN   Tomas Reyes\nTue 19:23  OUT  Priya Nair\nTue 20:22  OUT  Tomas Reyes\nTue 21:20  IN   Lou Bennett\nTue 21:52  OUT  Lou Bennett\nTue 21:57  IN   Lou Bennett\nTue 23:27  OUT  Lou Bennett\nWed 01:58  IN   Dez Okafor\nWed 02:21  OUT  Dez Okafor\nWed 09:17  IN   Marta Quill\nWed 10:55  OUT  Marta Quill\nWed 11:04  IN   Priya Nair\nWed 11:07  IN   Marta Quill\nWed 12:19  IN   Tomas Reyes\nWed 13:02  OUT  Priya Nair\nWed 13:19  IN   Priya Nair\nWed 13:20  IN   Dez Okafor\nWed 13:26  OUT  Tomas Reyes\nWed 13:38  IN   Tomas Reyes\nWed 14:21  OUT  Marta Quill\nWed 14:30  IN   Marta Quill\nWed 14:40  OUT  Dez Okafor\nWed 14:47  IN   Dez Okafor\nWed 15:05  OUT  Priya Nair\nWed 15:23  IN   Priya Nair\nWed 15:47  OUT  Tomas Reyes\nWed 16:00  IN   Tomas Reyes\nWed 16:37  OUT  Dez Okafor\nWed 16:44  IN   Dez Okafor\nWed 17:07  OUT  Priya Nair\nWed 17:20  IN   Priya Nair\nWed 17:25  OUT  Marta Quill\nWed 18:22  OUT  Tomas Reyes\nWed 18:28  IN   Tomas Reyes\nWed 18:48  OUT  Dez Okafor\nWed 19:29  OUT  Priya Nair\nWed 20:28  OUT  Tomas Reyes\nWed 21:03  IN   Lou Bennett\nWed 21:54  OUT  Lou Bennett\nWed 22:12  IN   Lou Bennett\nWed 23:32  OUT  Lou Bennett\nThu 09:10  IN   Marta Quill\nThu 10:36  OUT  Marta Quill\nThu 10:52  IN   Marta Quill\nThu 11:12  IN   Priya Nair\nThu 12:17  IN   Tomas Reyes\nThu 12:54  OUT  Priya Nair\nThu 13:11  IN   Priya Nair\nThu 13:19  IN   Dez Okafor\nThu 13:35  OUT  Tomas Reyes\nThu 13:53  IN   Tomas Reyes\nThu 14:18  OUT  Marta Quill\nThu 14:22  IN   Marta Quill\nThu 14:26  OUT  Dez Okafor\nThu 14:30  IN   Dez Okafor\nThu 16:06  OUT  Dez Okafor\nThu 16:19  IN   Dez Okafor\nThu 16:55  OUT  Priya Nair\nThu 17:03  IN   Priya Nair\nThu 17:40  OUT  Marta Quill\nThu 17:44  OUT  Tomas Reyes\nThu 18:01  IN   Tomas Reyes\nThu 18:23  OUT  Dez Okafor\nThu 19:27  OUT  Priya Nair\nThu 20:44  OUT  Tomas Reyes\nThu 21:02  IN   Lou Bennett\nThu 22:06  OUT  Lou Bennett\nThu 22:18  IN   Lou Bennett\nThu 23:38  OUT  Lou Bennett\nFri 09:10  IN   Marta Quill\nFri 11:08  IN   Cole Barker\nFri 11:20  IN   Priya Nair\nFri 11:36  OUT  Marta Quill\nFri 11:43  IN   Marta Quill\nFri 12:10  IN   Tomas Reyes\nFri 12:40  OUT  Cole Barker\nFri 12:45  IN   Cole Barker\nFri 13:07  IN   Dez Okafor\nFri 13:21  OUT  Tomas Reyes\nFri 13:28  IN   Tomas Reyes\nFri 13:34  OUT  Priya Nair\nFri 13:40  IN   Priya Nair\nFri 14:10  OUT  Dez Okafor\nFri 14:26  IN   Dez Okafor\nFri 14:47  OUT  Cole Barker\nFri 14:58  IN   Cole Barker\nFri 15:03  OUT  Marta Quill\nFri 15:13  IN   Marta Quill\nFri 15:32  OUT  Dez Okafor\nFri 15:47  OUT  Tomas Reyes\nFri 15:47  IN   Dez Okafor\nFri 16:05  IN   Tomas Reyes\nFri 16:35  OUT  Priya Nair\nFri 16:41  OUT  Cole Barker\nFri 16:48  IN   Priya Nair\nFri 16:55  IN   Cole Barker\nFri 16:56  OUT  Dez Okafor\nFri 17:09  IN   Dez Okafor\nFri 17:37  OUT  Marta Quill\nFri 18:23  OUT  Dez Okafor\nFri 18:23  OUT  Cole Barker\nFri 18:47  OUT  Tomas Reyes\nFri 18:53  IN   Tomas Reyes\nFri 19:29  OUT  Priya Nair\nFri 20:23  OUT  Tomas Reyes\nFri 21:08  IN   Lou Bennett\nFri 22:07  OUT  Lou Bennett\nFri 22:14  IN   Lou Bennett\nFri 23:48  OUT  Lou Bennett\nSat 09:03  IN   Marta Quill\nSat 10:12  IN   Hana Ito\nSat 11:13  IN   Cole Barker\nSat 11:33  OUT  Marta Quill\nSat 11:45  IN   Marta Quill\nSat 12:11  IN   Tomas Reyes\nSat 12:38  OUT  Cole Barker\nSat 12:44  OUT  Hana Ito\nSat 12:50  IN   Cole Barker\nSat 12:52  IN   Hana Ito\nSat 14:24  OUT  Cole Barker\nSat 14:25  OUT  Marta Quill\nSat 14:32  IN   Cole Barker\nSat 14:42  IN   Marta Quill\nSat 14:42  OUT  Tomas Reyes\nSat 14:49  IN   Tomas Reyes\nSat 16:00  OUT  Hana Ito\nSat 16:11  IN   Hana Ito\nSat 16:26  OUT  Cole Barker\nSat 16:38  IN   Cole Barker\nSat 17:42  OUT  Marta Quill\nSat 17:43  OUT  Tomas Reyes\nSat 17:59  IN   Tomas Reyes\nSat 18:41  OUT  Cole Barker\nSat 19:23  OUT  Hana Ito\nSat 20:32  OUT  Tomas Reyes\nSat 21:10  IN   Lou Bennett\nSat 21:58  OUT  Lou Bennett\nSat 22:02  IN   Lou Bennett\nSat 23:48  OUT  Lou Bennett\nSun 10:03  IN   Hana Ito\nSun 11:07  IN   Cole Barker\nSun 11:33  OUT  Hana Ito\nSun 11:40  IN   Hana Ito\nSun 12:04  IN   Tomas Reyes\nSun 12:25  OUT  Cole Barker\nSun 12:43  IN   Cole Barker\nSun 14:00  OUT  Tomas Reyes\nSun 14:14  IN   Tomas Reyes\nSun 14:29  OUT  Cole Barker\nSun 14:45  IN   Cole Barker\nSun 14:53  OUT  Hana Ito\nSun 15:09  IN   Hana Ito\nSun 16:46  OUT  Cole Barker\nSun 16:54  OUT  Hana Ito\nSun 16:56  IN   Cole Barker\nSun 17:07  IN   Hana Ito\nSun 18:23  OUT  Tomas Reyes\nSun 18:26  OUT  Cole Barker\nSun 18:32  IN   Tomas Reyes\nSun 19:22  OUT  Hana Ito\nSun 20:45  OUT  Tomas Reyes\nSun 21:07  IN   Lou Bennett\nSun 21:55  OUT  Lou Bennett\nSun 22:06  IN   Lou Bennett\nSun 23:25  OUT  Lou Bennett"
   }
  ],
  "starter": "# door is the whole door log, as one long text.\nfrom case import door\n\n# How often does a word show up in it?\nprint(door.count(\"IN\"))\n",
  "questions": [
   {
    "q": "What time did the copy start?",
    "shape": "HH:MM:SS",
    "hash": [
     "3f560c663e30835d9d3fb807",
     "2059b579a2b9b7e0168c8aa5"
    ],
    "hints": [
     "Open report.txt.",
     "It's the first line under the heading.",
     "The answer has two colons in it."
    ],
    "right": "RXZlcnl0aGluZyBlbHNlIGdldHMgd29ya2VkIG91dCBmcm9tIHRoaXMu"
   },
   {
    "q": "How many seconds did the copy take?",
    "shape": "a whole number",
    "hash": [
     "5da18def38b42e46c9c41945",
     "779d50aaa9db16d3feade285",
     "799ec4fc586d1a8cf55a34cd",
     "e59e1fabf4d3f7cf5492a6f1"
    ],
    "hints": [
     "You need two numbers from the report: the size and the speed.",
     "If it copies 30 MB every second, how many seconds until it gets to 4200?",
     "Divide the size by the speed. Let Python do it: 4200 // 30"
    ],
    "right": "Qm90aCBudW1iZXJzIHVzZSBNQiwgc28geW91IGNhbiBkaXZpZGUgc3RyYWlnaHQgYXdheS4gQWx3YXlzIGNoZWNrIHRoYXQgZmlyc3Qu"
   },
   {
    "q": "So what time did it finish?",
    "shape": "HH:MM:SS",
    "hash": [
     "8d49e50543386f7d77f5f294",
     "4b3a99fdf9cab0ede3562182"
    ],
    "hints": [
     "Turn the seconds from the last question into minutes and seconds.",
     "Use // 60 and % 60. Then add that to the start time.",
     "It took 2 minutes and 20 seconds. 40 seconds plus 20 seconds is one more minute."
    ],
    "right": "Tm93IHlvdSBoYXZlIGEgc3RhcnQgYW5kIGFuIGVuZC4gV2hvZXZlciBkaWQgaXQgd2FzIGluIHRoZXJlIGZyb20gMDI6MTM6NDAgdG8gMDI6MTY6MDAu"
   },
   {
    "q": "door.txt is a whole week of people coming and going. How many of its lines are about Dez Okafor?",
    "shape": "a whole number",
    "hash": [
     "f84ef558daf4781df82d3bfd"
    ],
    "hints": [
     "Don't count by hand. There are more than 200 lines.",
     "The code under the evidence already counts one word. Run it, then change the word.",
     "Put the whole name in the quotes: door.count(\"Dez Okafor\")"
    ],
    "right": "T25lIGxpbmUgb2YgUHl0aG9uIHJlYWQgdGhlIHdob2xlIGxvZyBmb3IgeW91LiBJdCB3b3JrcyB0aGUgc2FtZSBvbiBhIG1pbGxpb24gbGluZXMu"
   },
   {
    "q": "Whose name is under the black bar?",
    "shape": "first and last name",
    "hash": [
     "5ba549e2f88c231b3c105997",
     "29aba9b8d802e9ac7d1e98ea",
     "fed5b712a5ade89a9caf83d8",
     "e527a49c5944dd55464a6a39"
    ],
    "hints": [
     "Count the blocks in the report. Then find out how long each name in staff.txt is. The space counts.",
     "len(\"Hana Ito\") gives 8. Two names come out the same as the bar. Who are they?",
     "Now look at Wednesday, around 2 in the morning, in door.txt. Only one of those two was there."
    ],
    "right": "VHdvIG5hbWVzIGZpdCB0aGUgYmFyLCBhbmQgdGhlIGRvb3IgbG9nIHNldHRsZXMgaXQuIEJsYWNraW5nIG91dCBhIG5hbWUgZG9lc24ndCBoZWxwIG11Y2ggd2hlbiBldmVyeXRoaW5nIGFyb3VuZCBpdCBpcyBzdGlsbCB0aGVyZS4="
   }
  ],
  "end": "WyJJdCB3YXMgRGV6LCBhbmQgRGV6IHdhcyBkb2luZyB0aGUgYmFja3VwIE1hcnRhIGFza3MgZm9yIGV2ZXJ5IG1vbnRoLiBBIGxvZyB0ZWxscyB5b3Ugd2hhdCBoYXBwZW5lZC4gSXQgZG9lc24ndCB0ZWxsIHlvdSB3aHksIHNvIHlvdSBhc2sgYmVmb3JlIHlvdSBibGFtZSBhbnlvbmUuIiwiUGVvcGxlIHdobyBkbyB0aGlzIGZvciBhIGxpdmluZyBhcmUgY2FsbGVkIGluY2lkZW50IHJlc3BvbmRlcnMuIE1vc3Qgb2Ygd2hhdCB0aGV5IGxvb2sgYXQgdHVybnMgb3V0IHRvIGJlIHNvbWVib2R5IGRvaW5nIHRoZWlyIGpvYi4iXQ=="
 }
};
