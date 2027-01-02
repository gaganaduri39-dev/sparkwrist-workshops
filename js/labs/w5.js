/* Week 5's problems and case. The format is explained at the top of js/labs/w1.js. */
(window.SPARK_LABS = window.SPARK_LABS || {})[5] = {
 "problems": [
  {
   "slot": 10,
   "title": "Who was it?",
   "kind": "fix",
   "text": "A log gets one line for everything that happens: the time, who it was, and what they did. This should print who it was. Right now it prints the time.",
   "file": "log.py",
   "starter": "line = \"09:12 priya LOGIN\"\n\nparts = line.split()\nprint(parts[0])\n",
   "rows": [
    {
     "set": {
      "line": "09:12 priya LOGIN"
     },
     "out": "priya"
    },
    {
     "set": {
      "line": "21:40 lou DOOR"
     },
     "out": "lou"
    },
    {
     "set": {
      "line": "11:05 marta changed a password"
     },
     "out": "marta"
    }
   ],
   "hints": [
    "`split()` cuts the line at the spaces. Which piece is the name, and what number does Python give that piece?",
    {
     "say": "The same tool on something else:",
     "code": "print(\"red fox jumps\".split()[2])   # jumps"
    },
    {
     "say": "Only the last line has to change:",
     "code": "print(parts[___])"
    }
   ],
   "win": "Nearly every log gets read this way: cut the line, pick the piece you need. And `split()` doesn't care if there's one space or five."
  },
  {
   "slot": 11,
   "title": "Which one first?",
   "kind": "finish",
   "text": "This should stop at the first email with more than `limit` red flags and print who it's from. If there isn't one, it prints none. Only line 10 needs work. Right now it says yes to everything.",
   "why": "When forty reports come in at once, somebody has to decide which one to open first.",
   "file": "first.py",
   "starter": "limit = 1\ninbox = [\n    {\"from\": \"Coach\", \"flags\": 0},\n    {\"from\": \"Jay\", \"flags\": 2},\n    {\"from\": \"GameHub Rewards\", \"flags\": 4},\n]\n\nfirst = \"none\"\nfor email in inbox:\n    if True:\n        first = email[\"from\"]\n        break\nprint(first)\n",
   "rows": [
    {
     "set": {
      "limit": 1
     },
     "out": "Jay"
    },
    {
     "set": {
      "limit": 2
     },
     "out": "GameHub Rewards"
    },
    {
     "set": {
      "limit": 4
     },
     "out": "none"
    },
    {
     "set": {
      "limit": 0
     },
     "out": "Jay"
    }
   ],
   "hints": [
    "What do you need to know about an email before you stop at it?",
    {
     "say": "Nearby code, with a pet in place of an email:",
     "code": "pet = {\"name\": \"Otter\", \"age\": 3}\nif pet[\"age\"] > 1:\n    print(pet[\"name\"])"
    },
    {
     "say": "Line 10 with two holes in it:",
     "code": "if email[\"_____\"] ___ limit:"
    }
   ],
   "win": "`break` stops right there, so nobody even looks at the emails after it. And `none` only gets printed if nothing ever replaced it."
  },
  {
   "slot": 12,
   "title": "The worst hour",
   "kind": "order",
   "text": "`counts` says how many people reported a fake email in each hour. Give back the hour with the most. Hours count from 0, and if two are the same the first one wins. Put the lines in order.",
   "file": "worst.py",
   "rows": [
    {
     "call": "worst_hour([2, 3, 41, 0, 40])",
     "gives": "2"
    },
    {
     "call": "worst_hour([9, 1, 1])",
     "gives": "0"
    },
    {
     "call": "worst_hour([5, 8, 8])",
     "gives": "1"
    }
   ],
   "hints": [
    "Something has to be in `worst` before the loop can compare with it. Which line does that?",
    {
     "say": "Close, but this one finds the biggest number. Yours finds where it is:",
     "code": "biggest = 0\nfor n in [4, 9, 2]:\n    if n > biggest:\n        biggest = n\nprint(biggest)"
    },
    "The `def` is first, `worst = 0` is second and the `return` is last. The other three go in between, and each one sits further in than the one above it."
   ],
   "win": "It never saved the biggest number. It saved where it is, and `counts[worst]` gets you the number back whenever you want it.",
   "lines": [
    "            worst = i",
    "def worst_hour(counts):",
    "    return worst",
    "        if counts[i] > counts[worst]:",
    "    worst = 0",
    "    for i in range(len(counts)):"
   ]
  },
  {
   "slot": 13,
   "title": "Pressure words",
   "kind": "write",
   "text": "Count how many words in a message are on the `rush` list. Capitals don't matter: `message.lower()` gives you the message in small letters. There are no commas or dots in it, so `split()` gives you clean words.",
   "why": "One of these words is normal. Four in one message should slow you down.",
   "file": "pushy.py",
   "starter": "rush = [\"now\", \"urgent\", \"hurry\", \"today\", \"last\"]\n\ndef pushy(message):\n    count = 0\n\n    return count\n",
   "rows": [
    {
     "call": "pushy(\"urgent it ends today\")",
     "gives": "2"
    },
    {
     "call": "pushy(\"LAST chance\")",
     "gives": "1"
    },
    {
     "call": "pushy(\"you know the rules\")",
     "gives": "0"
    },
    {
     "call": "pushy(\"now now now\")",
     "gives": "3"
    }
   ],
   "hints": [
    "You want to look at one word at a time. What do you have to do to the message first?",
    {
     "say": "Nearby code. It prints one small word on each line:",
     "code": "for word in \"Meet ME at noon\".lower().split():\n    print(word)"
    },
    {
     "say": "Fill in the blanks:",
     "code": "for word in message.lower()._______():\n    if word in ______:\n        count = count + 1"
    }
   ],
   "win": "There's a now inside know, and it didn't count. A list only matches whole words. If you'd searched the message as one long text, it would have."
  },
  {
   "slot": 14,
   "title": "Close isn't the same",
   "kind": "fix",
   "text": "This says where link number `n` goes, and it falls for fakes. Fix it, so it only says GameHub when the link really ends up at gamehub.example. `mail.gamehub.example` is theirs too: the owner can put any word in front.",
   "file": "trusted.py",
   "starter": "n = 0\nlinks = [\n    \"https://mail.gamehub.example/\",\n    \"https://gamehub.example.reset-now.example/\",\n    \"https://clip-share.example/gamehub.example\",\n    \"https://gamehub.example/news\",\n    \"https://free-gamehub.example/\",\n]\n\nlink = links[n]\nif \"gamehub.example\" in link:\n    print(\"GameHub\")\nelse:\n    print(\"somewhere else\")\n",
   "rows": [
    {
     "set": {
      "n": 0
     },
     "out": "GameHub"
    },
    {
     "set": {
      "n": 1
     },
     "out": "somewhere else"
    },
    {
     "set": {
      "n": 2
     },
     "out": "somewhere else"
    },
    {
     "set": {
      "n": 3
     },
     "out": "GameHub"
    },
    {
     "set": {
      "n": 4
     },
     "out": "somewhere else"
    }
   ],
   "hints": [
    "It's happy if gamehub.example is anywhere in the link. Where does it have to be?",
    {
     "say": "This cuts the middle out of a link. You still need the last two parts of it:",
     "code": "link = \"https://mybank.example/pay\"\nprint(link.split(\"/\")[2])   # mybank.example"
    },
    {
     "say": "Fill in the blanks:",
     "code": "host = link.split(\"/\")[2]\nparts = host.split(\".\")\nsite = parts[____] + \".\" + parts[-1]\nif site == \"_______________\":"
    }
   ],
   "win": "The last two parts work for most addresses. Some countries have endings with two parts, like .co.uk, so your browser carries a long list of endings with it."
  },
  {
   "slot": 15,
   "title": "The padlock trick",
   "kind": "fool",
   "text": "This checker calls a link safe if it starts with https and has gamehub in it somewhere. Get a fake past it. Then find a real GameHub link that it warns you about.",
   "why": "Some browsers show a padlock for https, and people read that as safe.",
   "file": "checker.py",
   "hints": [
    "Line 3 is happy if gamehub is anywhere in the link. Where could you put the word so the link goes somewhere else?",
    "Somebody who owns login-check.example can put any word they like in front of it, or after the slash.",
    {
     "say": "For the second one: capitals make no difference in an address. They do in Python:",
     "code": "print(\"gamehub\" in \"GAMEHUB\")   # False"
    }
   ],
   "win": "https only means nobody can read along on the way there. It doesn't say who's at the other end, and fake sites have it too.",
   "code": "def check(link):\n    if link.startswith(\"https://\"):\n        if \"gamehub\" in link:\n            return \"safe\"\n    return \"careful\"\n",
   "ask": "Type a link",
   "cols": [
    [
     "Result",
     "_Plain(check(x) + ', goes to ' + goes_to(x))"
    ]
   ],
   "goals": [
    {
     "say": "A link to a different .example site that it calls safe",
     "test": "check(x) == \"safe\" and goes_to(x).endswith(\".example\") and goes_to(x) != \"gamehub.example\""
    },
    {
     "say": "A link that does go to gamehub.example, and it says careful",
     "test": "check(x) == \"careful\" and goes_to(x) == \"gamehub.example\""
    }
   ],
   "lib": "class _Plain:\n    def __init__(self, t):\n        self.t = t\n    def __repr__(self):\n        return self.t\ndef goes_to(link):\n    t = link.strip().lower()\n    if \"//\" in t:\n        t = t.split(\"//\")[1]\n    t = t.split(\"/\")[0].split(\"?\")[0].split(\"#\")[0].split(\"@\")[-1].split(\":\")[0]\n    p = t.split(\".\")\n    if len(p) < 2 or \"\" in p or \" \" in t:\n        return \"nowhere\"\n    return p[-2] + \".\" + p[-1]",
   "left": "One down. The other one on the list is still open.",
   "no": "That one doesn't count. It has to be a whole link to an .example site, and the checker has to be wrong about it. What doesn't the checker look at?"
  },
  {
   "slot": 16,
   "title": "Copies of solo",
   "kind": "write",
   "text": "Somebody makes accounts that look like `solo`, with 0 for o and 1 for l. Make a list of the copies. Leave out the real solo and everybody else. `name.replace(\"0\", \"o\")` gives you the name with every 0 turned into an o.",
   "why": "The Help Desk email in your inbox did the same thing with sch00lmai1.",
   "file": "copycats.py",
   "starter": "real = \"solo\"\nnames = [\"s0lo\", \"jay\"]\n\ncopies = []\n\nprint(copies)\n",
   "rows": [
    {
     "set": {
      "names": [
       "s0lo",
       "jay"
      ]
     },
     "out": "['s0lo']"
    },
    {
     "set": {
      "names": [
       "solo",
       "so1o"
      ]
     },
     "out": "['so1o']"
    },
    {
     "set": {
      "names": [
       "silo",
       "s010"
      ]
     },
     "out": "['s010']"
    },
    {
     "set": {
      "names": [
       "p0lo",
       "so10s",
       "solo"
      ]
     },
     "out": "[]"
    }
   ],
   "hints": [
    "Turn the 0s and 1s back into letters. What does a copy become? And how do you tell it from the real one?",
    {
     "say": "Nearby code. It keeps only the long words:",
     "code": "long = []\nfor word in [\"hi\", \"password\", \"ok\"]:\n    if len(word) > 4:\n        long.append(word)\nprint(long)   # ['password']"
    },
    {
     "say": "Inside a loop over names:",
     "code": "plain = name.replace(\"0\", \"o\")\nplain = plain.replace(\"1\", \"___\")\nif plain == real and name != ______:\n    copies.append(______)"
    }
   ],
   "win": "s010 is a copy too, and in a friend request you'd probably have read right past it. Companies run checks like this on new web addresses to find copies of their own."
  },
  {
   "slot": 17,
   "title": "Misses and false alarms",
   "kind": "write",
   "text": "You sorted some emails. `said` is what you said about each one and `truth` is what it was, P for phish and R for real. Give back a list of two numbers: fakes you missed, then real ones you reported.",
   "file": "mistakes.py",
   "starter": "def mistakes(said, truth):\n    missed = 0\n    blocked = 0\n\n    return [missed, blocked]\n",
   "rows": [
    {
     "call": "mistakes([\"P\", \"R\", \"P\"], [\"P\", \"P\", \"R\"])",
     "gives": "[1, 1]"
    },
    {
     "call": "mistakes([\"R\", \"R\", \"R\"], [\"P\", \"P\", \"R\"])",
     "gives": "[2, 0]"
    },
    {
     "call": "mistakes([\"P\", \"P\", \"P\"], [\"R\", \"P\", \"R\"])",
     "gives": "[0, 2]"
    },
    {
     "call": "mistakes([\"P\", \"R\"], [\"P\", \"R\"])",
     "gives": "[0, 0]"
    }
   ],
   "hints": [
    "Both lists are in the same order. How do you look at the same place in both of them at once?",
    {
     "say": "Nearby code. It goes through two lists side by side:",
     "code": "a = [\"cat\", \"dog\"]\nb = [\"meow\", \"woof\"]\nfor i in range(len(a)):\n    print(a[i], b[i])"
    },
    {
     "say": "This counts the fakes you missed. Then do it once more the other way round:",
     "code": "for i in range(len(said)):\n    if truth[i] == \"P\" and said[i] == ____:\n        missed = missed + 1"
    }
   ],
   "win": "Look at row 3. Report everything and you'll never miss a fake, but you lose every email from your coach too. Mail filters get judged on both numbers."
  }
 ],
 "case": {
  "title": "The email from the arcade",
  "story": [
   "Friday, just before two. Everybody at Pinwheel Arcade gets an email from Marta, who runs the place: log in again by three or lose your shifts. Marta never sent it. It came from a copy of the arcade's address, with one letter swapped for a look-alike.",
   "One person told Dez, who looks after the computers, that they'd typed their password in. Were they the only one? You get the email and a list of every page the staff opened that day."
  ],
  "salt": "spk-w5-e4a1352e",
  "files": [
   {
    "name": "email.txt",
    "text": "From:      Marta Quill <marta@pinwhеel.example>\nReply-To:  marta.quill@quickmail.example\nTo:        staff@pinwheel.example\nSent:      Friday 13:52\nSubject:   Log in again before 3\n\nHi team,\n\nwe moved to a new system. Everybody has to log in\nagain before 3 today or next week's shifts are gone.\n\n[ pinwheel.example/login ]\ngoes to https://pinwheel.example.reset-now.example/\n\nI'm in a meeting, so don't call. Reply to this if it\ndoesn't work.\n\nMarta"
   },
   {
    "name": "visits.txt",
    "py": "visits",
    "lines": true,
    "text": "09:05 marta GET  mail.pinwheel.example/login\n09:05 marta POST mail.pinwheel.example/login\n09:06 marta GET  mail.pinwheel.example/inbox\n09:17 marta POST mail.pinwheel.example/send\n09:27 marta GET  shifts.pinwheel.example/week/fri\n09:36 marta POST shifts.pinwheel.example/week/fri\n09:41 marta GET  mail.pinwheel.example/password\n09:42 marta POST mail.pinwheel.example/password\n09:44 marta POST shifts.pinwheel.example/week/fri\n09:50 marta GET  pinwheel.example/hours\n09:59 marta POST mail.pinwheel.example/send\n10:11 marta GET  mybank.example/payments\n10:17 marta GET  mail.pinwheel.example/inbox\n10:26 marta POST mail.pinwheel.example/send\n10:31 marta POST mail.pinwheel.example/send\n10:44 marta GET  mail.pinwheel.example/inbox\n10:50 marta GET  mail.pinwheel.example/inbox\n10:59 marta GET  mail.pinwheel.example/inbox\n11:02 cole  GET  mail.pinwheel.example/login\n11:02 cole  POST mail.pinwheel.example/login\n11:03 cole  GET  mail.pinwheel.example/inbox\n11:04 marta GET  pinwheel.example/hours\n11:05 priya GET  mail.pinwheel.example/login\n11:05 priya POST mail.pinwheel.example/login\n11:06 priya GET  mail.pinwheel.example/inbox\n11:12 marta GET  shifts.pinwheel.example/week\n11:20 priya GET  mail.pinwheel.example/inbox\n11:22 marta GET  pinwheel.example/hours\n11:23 cole  GET  parties.pinwheel.example/week\n11:28 priya GET  pinwheel.example/lost-and-found\n11:34 marta GET  shifts.pinwheel.example/week\n11:34 cole  POST mail.pinwheel.example/send\n11:35 marta GET  mybank.example/payments\n11:40 priya GET  pinwheel.example/lost-and-found\n11:42 cole  POST parties.pinwheel.example/book\n11:45 marta GET  mail.pinwheel.example/inbox\n11:49 priya GET  pinwheel.example/lost-and-found\n11:50 cole  POST parties.pinwheel.example/book\n11:52 priya GET  pinwheel.example/hours\n11:56 marta POST shifts.pinwheel.example/week/fri\n12:02 tomas GET  mail.pinwheel.example/login\n12:02 tomas POST mail.pinwheel.example/login\n12:03 marta GET  shifts.pinwheel.example/week/fri\n12:03 tomas GET  mail.pinwheel.example/inbox\n12:04 priya POST mail.pinwheel.example/send\n12:04 cole  GET  snacks.pinwheel.example/order\n12:09 cole  GET  pinwheel.example/prizes\n12:10 marta POST shifts.pinwheel.example/week/fri\n12:12 priya GET  mail.pinwheel.example/inbox\n12:20 priya GET  mail.pinwheel.example/inbox\n12:21 tomas POST mail.pinwheel.example/send\n12:21 cole  GET  mail.pinwheel.example/inbox\n12:22 marta GET  mail.pinwheel.example/inbox\n12:28 priya GET  pinwheel.example/hours\n12:29 marta GET  mail.pinwheel.example/inbox\n12:30 tomas GET  mail.pinwheel.example/inbox\n12:31 cole  GET  shifts.pinwheel.example/week\n12:35 marta POST mail.pinwheel.example/send\n12:39 tomas GET  mail.pinwheel.example/inbox\n12:39 cole  POST mail.pinwheel.example/send\n12:42 priya POST pinwheel.example/prizes/count\n12:47 marta POST mail.pinwheel.example/send\n12:47 priya POST mail.pinwheel.example/send\n12:49 tomas GET  snacks.pinwheel.example/order\n12:50 cole  GET  parties.pinwheel.example/week\n12:52 marta POST mail.pinwheel.example/send\n12:58 marta GET  shifts.pinwheel.example/week\n12:58 cole  POST mail.pinwheel.example/send\n13:00 priya POST pinwheel.example/prizes/count\n13:02 tomas POST mail.pinwheel.example/send\n13:04 dez   GET  mail.pinwheel.example/login\n13:04 dez   POST mail.pinwheel.example/login\n13:05 priya GET  mail.pinwheel.example/inbox\n13:05 dez   GET  mail.pinwheel.example/inbox\n13:09 tomas GET  snacks.pinwheel.example/stock\n13:10 cole  GET  mail.pinwheel.example/inbox\n13:11 marta GET  mybank.example/payments\n13:13 tomas GET  shifts.pinwheel.example/week\n13:16 priya GET  mail.pinwheel.example/inbox\n13:19 marta GET  mybank.example/payments\n13:21 cole  POST mail.pinwheel.example/send\n13:22 priya POST mail.pinwheel.example/send\n13:22 dez   GET  shifts.pinwheel.example/week\n13:25 marta GET  mail.pinwheel.example/inbox\n13:28 tomas GET  snacks.pinwheel.example/order\n13:30 dez   POST machines.pinwheel.example/fixed\n13:33 marta GET  shifts.pinwheel.example/week/fri\n13:33 cole  GET  parties.pinwheel.example/week\n13:35 priya GET  mail.pinwheel.example/inbox\n13:35 dez   GET  machines.pinwheel.example/parts\n13:40 tomas GET  snacks.pinwheel.example/stock\n13:40 cole  GET  parties.pinwheel.example/week\n13:42 marta POST shifts.pinwheel.example/week/fri\n13:43 priya GET  pinwheel.example/prizes\n13:43 tomas GET  mail.pinwheel.example/inbox\n13:46 cole  GET  snacks.pinwheel.example/order\n13:47 marta GET  shifts.pinwheel.example/week/fri\n13:49 priya GET  mail.pinwheel.example/inbox\n13:52 dez   GET  mail.pinwheel.example/inbox\n13:56 marta GET  mail.pinwheel.example/inbox\n13:56 dez   POST machines.pinwheel.example/fixed\n13:57 cole  POST mail.pinwheel.example/send\n13:57 priya GET  mail.pinwheel.example/inbox\n13:58 priya GET  pinwheel.example.reset-now.example/\n14:03 priya GET  pinwheel.example.reset-now.example/\n14:04 tomas GET  mail.pinwheel.example/inbox\n14:05 tomas GET  pinwheel.example.reset-now.example/\n14:06 tomas POST pinwheel.example.reset-now.example/\n14:07 dez   GET  machines.pinwheel.example/parts\n14:10 marta GET  shifts.pinwheel.example/week\n14:10 cole  GET  mail.pinwheel.example/inbox\n14:13 dez   GET  machines.pinwheel.example/broken\n14:17 marta GET  shifts.pinwheel.example/week/fri\n14:17 cole  GET  mail.pinwheel.example/inbox\n14:17 tomas GET  mail.pinwheel.example/password\n14:18 tomas POST mail.pinwheel.example/password\n14:20 priya GET  mail.pinwheel.example/inbox\n14:21 dez   POST mail.pinwheel.example/send\n14:22 priya GET  pinwheel.example/prizes\n14:24 marta GET  mybank.example/payments\n14:25 tomas POST mail.pinwheel.example/send\n14:27 cole  POST mail.pinwheel.example/send\n14:29 marta GET  shifts.pinwheel.example/week/fri\n14:31 priya GET  pinwheel.example/lost-and-found\n14:34 tomas GET  shifts.pinwheel.example/week\n14:38 dez   POST machines.pinwheel.example/fixed\n14:40 marta GET  shifts.pinwheel.example/week/fri\n14:40 priya GET  mail.pinwheel.example/inbox\n14:41 tomas GET  shifts.pinwheel.example/week\n14:41 cole  GET  pinwheel.example/prizes\n14:45 dez   GET  machines.pinwheel.example/broken\n14:49 marta GET  shifts.pinwheel.example/week\n14:50 tomas GET  mail.pinwheel.example/inbox\n14:51 cole  GET  parties.pinwheel.example/week\n14:53 priya GET  pinwheel.example/hours\n14:56 marta GET  shifts.pinwheel.example/week\n14:56 dez   GET  mail.pinwheel.example/inbox\n14:59 cole  GET  snacks.pinwheel.example/order\n15:00 dez   GET  machines.pinwheel.example/broken\n15:02 marta GET  shifts.pinwheel.example/week\n15:02 priya POST pinwheel.example/prizes/count\n15:02 tomas POST snacks.pinwheel.example/order\n15:10 priya GET  pinwheel.example/prizes\n15:12 marta GET  shifts.pinwheel.example/week/fri\n15:13 tomas GET  shifts.pinwheel.example/week\n15:13 cole  POST parties.pinwheel.example/book\n15:15 priya GET  mail.pinwheel.example/inbox\n15:15 dez   GET  machines.pinwheel.example/broken\n15:18 dez   GET  machines.pinwheel.example/parts\n15:20 cole  GET  shifts.pinwheel.example/week\n15:22 tomas POST snacks.pinwheel.example/order\n15:24 marta GET  pinwheel.example/hours\n15:26 marta GET  pinwheel.example/hours\n15:26 priya GET  shifts.pinwheel.example/week\n15:27 dez   GET  mail.pinwheel.example/inbox\n15:31 tomas GET  mail.pinwheel.example/inbox\n15:33 cole  GET  pinwheel.example/prizes\n15:34 marta GET  mybank.example/payments\n15:37 priya POST mail.pinwheel.example/send\n15:37 dez   POST machines.pinwheel.example/fixed\n15:40 cole  GET  pinwheel.example/prizes\n15:43 marta GET  shifts.pinwheel.example/week/fri\n15:43 tomas GET  shifts.pinwheel.example/week\n15:45 priya GET  mail.pinwheel.example/inbox\n15:48 dez   POST machines.pinwheel.example/fixed\n15:50 cole  GET  mail.pinwheel.example/inbox\n15:51 tomas POST mail.pinwheel.example/send\n15:52 marta GET  mail.pinwheel.example/inbox\n15:54 priya GET  shifts.pinwheel.example/week\n15:55 dez   GET  shifts.pinwheel.example/week\n16:01 marta POST shifts.pinwheel.example/week/fri\n16:01 cole  GET  parties.pinwheel.example/week\n16:02 tomas GET  mail.pinwheel.example/inbox\n16:06 priya GET  mail.pinwheel.example/inbox\n16:07 dez   POST machines.pinwheel.example/fixed\n16:09 priya GET  pinwheel.example/hours\n16:10 cole  GET  snacks.pinwheel.example/order\n16:11 marta GET  shifts.pinwheel.example/week\n16:12 tomas GET  shifts.pinwheel.example/week\n16:15 marta GET  shifts.pinwheel.example/week\n16:18 priya GET  pinwheel.example/prizes\n16:18 tomas POST snacks.pinwheel.example/order\n16:20 dez   POST machines.pinwheel.example/fixed\n16:22 cole  GET  shifts.pinwheel.example/week\n16:28 dez   POST mail.pinwheel.example/send\n16:29 tomas GET  mail.pinwheel.example/inbox\n16:30 marta GET  shifts.pinwheel.example/week/fri\n16:30 priya POST pinwheel.example/prizes/count\n16:31 cole  GET  parties.pinwheel.example/week\n16:32 marta GET  mail.pinwheel.example/inbox\n16:36 priya GET  pinwheel.example/lost-and-found\n16:37 tomas GET  shifts.pinwheel.example/week\n16:38 dez   GET  machines.pinwheel.example/broken\n16:41 marta POST mail.pinwheel.example/send\n16:42 dez   POST mail.pinwheel.example/send\n16:44 cole  GET  snacks.pinwheel.example/order\n16:45 priya GET  mail.pinwheel.example/inbox\n16:50 cole  POST mail.pinwheel.example/send\n16:51 tomas GET  snacks.pinwheel.example/stock\n16:52 marta POST shifts.pinwheel.example/week/fri\n16:55 priya GET  pinwheel.example/hours\n16:57 dez   POST mail.pinwheel.example/send\n16:59 tomas GET  mail.pinwheel.example/inbox\n17:00 dez   GET  mail.pinwheel.example/inbox\n17:02 cole  GET  snacks.pinwheel.example/order\n17:06 tomas GET  shifts.pinwheel.example/week\n17:07 priya POST mail.pinwheel.example/send\n17:08 cole  GET  pinwheel.example/prizes\n17:13 dez   GET  mail.pinwheel.example/inbox\n17:14 priya GET  pinwheel.example/hours\n17:16 tomas GET  shifts.pinwheel.example/week\n17:20 dez   POST machines.pinwheel.example/fixed\n17:21 cole  POST mail.pinwheel.example/send\n17:23 priya GET  pinwheel.example/prizes\n17:26 tomas GET  shifts.pinwheel.example/week\n17:28 dez   GET  machines.pinwheel.example/broken\n17:28 cole  GET  shifts.pinwheel.example/week\n17:31 priya POST mail.pinwheel.example/send\n17:37 tomas GET  gamehub.example/news\n17:38 dez   GET  machines.pinwheel.example/broken\n17:39 priya GET  pinwheel.example/hours\n17:44 tomas GET  shifts.pinwheel.example/week\n17:44 cole  POST parties.pinwheel.example/book\n17:47 cole  GET  parties.pinwheel.example/week\n17:50 dez   GET  machines.pinwheel.example/parts\n17:52 priya GET  pinwheel.example/hours\n17:54 priya GET  pinwheel.example/prizes\n17:56 tomas GET  shifts.pinwheel.example/week\n18:02 tomas GET  shifts.pinwheel.example/week\n18:04 priya GET  pinwheel.example/hours\n18:17 tomas GET  mail.pinwheel.example/inbox\n18:18 priya POST mail.pinwheel.example/send\n18:21 tomas GET  shifts.pinwheel.example/week\n18:24 priya GET  pinwheel.example/prizes\n18:32 tomas GET  mail.pinwheel.example/inbox\n18:34 priya GET  mail.pinwheel.example/inbox\n18:42 priya GET  shifts.pinwheel.example/week\n18:42 tomas GET  snacks.pinwheel.example/order\n18:53 priya GET  pinwheel.example/hours\n18:57 tomas GET  shifts.pinwheel.example/week\n19:04 tomas GET  shifts.pinwheel.example/week\n19:14 tomas GET  gamehub.example/news\n19:22 tomas GET  mail.pinwheel.example/inbox\n19:30 tomas GET  snacks.pinwheel.example/order\n19:40 tomas POST snacks.pinwheel.example/order\n19:51 tomas GET  shifts.pinwheel.example/week\n21:04 lou   GET  mail.pinwheel.example/login\n21:04 lou   POST mail.pinwheel.example/login\n21:08 lou   GET  mail.pinwheel.example/inbox\n21:09 lou   GET  pinwheel.example.reset-now.example/\n21:21 lou   GET  shifts.pinwheel.example/week\n21:29 lou   GET  mail.pinwheel.example/inbox\n21:50 lou   GET  mail.pinwheel.example/inbox\n22:03 lou   GET  mail.pinwheel.example/inbox\n22:06 lou   GET  shifts.pinwheel.example/week\n22:19 lou   GET  pinwheel.example/lost-and-found\n22:31 lou   GET  shifts.pinwheel.example/week\n22:48 lou   GET  pinwheel.example/lost-and-found"
   }
  ],
  "starter": "# visits is a list. Every item is one line.\nfrom case import visits\n\nprint(len(visits), \"lines\")\nprint(visits[0])\nprint(visits[0].split())\n",
  "questions": [
   {
    "q": "Say somebody presses Reply. Which address does their answer go to?",
    "shape": "an email address",
    "hash": [
     "a1595b2123f8a1dfdb9c97a4"
    ],
    "hints": [
     "Open email.txt and look at the five lines above the message.",
     "It isn't the From address. Another line says where answers go.",
     "Copy the address next to Reply-To."
    ],
    "right": "U28gTWFydGEgd291bGQgbmV2ZXIgaGF2ZSBzZWVuIGl0LiBxdWlja21haWwuZXhhbXBsZSBpcyBmcmVlIG1haWwsIGFuZCBhbnlib2R5IGNhbiBzaWduIHVwIHRoZXJlIGFzIG1hcnRhLnF1aWxsLg=="
   },
   {
    "q": "The button says pinwheel.example/login. Which site does it really open?",
    "shape": "like gamehub.example",
    "hash": [
     "8ea33906f01b3d683075ad63",
     "6391b7a1bda7ebbef9c7194f",
     "eda17380cdeedfd33edb6b34",
     "d754cc4d4bd7fc3f71f976fa"
    ],
    "hints": [
     "email.txt shows where it goes, right under the button.",
     "Stop at the first single slash. Now read from the right.",
     "You want the last two parts of pinwheel.example.reset-now.example."
    ],
    "right": "VGhlIGFyY2FkZSdzIG5hbWUgaW4gZnJvbnQgaXMgb25seSB0aGVyZSB0byBsb29rIHJpZ2h0LiBBbmQgbm93IHlvdSBrbm93IHdoYXQgdG8gc2VhcmNoIHRoZSBsb2cgZm9yLg=="
   },
   {
    "q": "How many different people opened a page on that site?",
    "shape": "a whole number",
    "hash": [
     "af30b9955d6d5abe9f24d5b3",
     "6608bf47e7d2181ed2690158",
     "613214d8501f0182bbd0ea14"
    ],
    "hints": [
     "Don't read the whole log. Go through visits with a loop and print only the lines you want.",
     {
      "say": "This prints every line with gamehub in it. What are you looking for?",
      "code": "for line in visits:\n    if \"gamehub\" in line:\n        print(line)"
     },
     "Search for reset-now and you get five lines. Count every name once."
    ],
    "right": "Rml2ZSBsaW5lcywgdGhyZWUgcGVvcGxlLiBMb3Ugb3BlbmVkIGl0IGF0IG5pbmUgdGhhdCBuaWdodCwgYmVjYXVzZSBub2JvZHkgaGFkIHRvbGQgTG91IHlldC4="
   },
   {
    "q": "GET means a page got opened. POST means somebody typed something in and sent it. Who sent something to the fake site?",
    "shape": "a name from the log",
    "hash": [
     "28fb0d7cfc289fbf79806411",
     "a65319f6fdc084d345096807"
    ],
    "hints": [
     "Look at your five lines again. One of them is different.",
     "Or let Python do it. The line has to have reset-now in it and POST in it.",
     {
      "say": "Fill in the blank:",
      "code": "for line in visits:\n    if \"reset-now\" in line and \"____\" in line:\n        print(line)"
     }
    ],
    "right": "T25seSBUb21hcywgYW5kIGl0IHdhcyBUb21hcyB3aG8gdG9sZCBEZXouIFRoZSBvdGhlciB0d28gb3BlbmVkIHRoZSBwYWdlIGFuZCBjbG9zZWQgaXQgYWdhaW4u"
   },
   {
    "q": "How many minutes after that did they change their password?",
    "shape": "a whole number",
    "hash": [
     "ce1265269b326eae0798840c",
     "8758c18be382660436579b08",
     "6b419e8bec1b8131ab32c498",
     "4d3bd446ff80546884c2c6d7"
    ],
    "hints": [
     "Print every line with that person's name in it. What did they do after the fake page?",
     "There's a page called mail.pinwheel.example/password. When did they send something there?",
     "They sent it to the fake page at 14:06 and changed it at 14:18."
    ],
    "right": "Rm9yIHRob3NlIDEyIG1pbnV0ZXMsIHNvbWVib2R5IGVsc2UgY291bGQgaGF2ZSByZWFkIFRvbWFzJ3MgZW1haWwuIElmIFRvbWFzIGhhZCBrZXB0IHF1aWV0LCBpdCBjb3VsZCBoYXZlIGJlZW4gd2Vla3Mu"
   }
  ],
  "end": "WyJEZXogZGlkbid0IG1ha2UgYSB0aGluZyBvdXQgb2YgaXQuIFRocmVlIHBlb3BsZSBvcGVuZWQgYSBnb29kIGZha2UsIG9uZSB0eXBlZCBhIHBhc3N3b3JkIGluLCBhbmQgdGhhdCBvbmUgdG9sZCBzb21lYm9keSB0ZW4gbWludXRlcyBsYXRlci4gVGhhdCdzIHdoYXQgc3RvcHBlZCBpdC4iLCJTZWN1cml0eSB0ZWFtcyBkbyB0aGlzIGFsbCB3ZWVrOiB0YWtlIG9uZSBiYWQgZW1haWwsIGZpbmQgdGhlIHNpdGUgYmVoaW5kIGl0LCBnbyB0aHJvdWdoIHRoZSBsb2cgdG8gc2VlIHdobyB3ZW50IHRoZXJlLiBUaGVyZSdzIG9uZSBxdWVzdGlvbiBEZXogZm9yZ290IHRvIGFzayBUb21hcywgdGhvdWdoLiBZb3UnbGwgZmluZCBvdXQgbmV4dCB3ZWVrLiJd"
 }
};
