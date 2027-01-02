/* Week 3's problems and case. The format is explained at the top of js/labs/w1.js. */
(window.SPARK_LABS = window.SPARK_LABS || {})[3] = {
 "problems": [
  {
   "slot": 10,
   "title": "The right password",
   "kind": "fix",
   "text": "Somebody typed the right password, but there's a space at the end. That happens when you copy and paste. `typed.strip()` gives you a copy without the spaces at the ends. Use it so this password works. A space in the middle is still wrong.",
   "file": "login.py",
   "starter": "typed = \"otter-lamp \"\n\nif typed == \"otter-lamp\":\n    print(\"Come in\")\nelse:\n    print(\"Wrong password\")\n",
   "rows": [
    {
     "set": {
      "typed": "otter-lamp "
     },
     "out": "Come in"
    },
    {
     "set": {
      "typed": "  otter-lamp"
     },
     "out": "Come in"
    },
    {
     "set": {
      "typed": "otter -lamp"
     },
     "out": "Wrong password"
    },
    {
     "set": {
      "typed": "otter-lamp"
     },
     "out": "Come in"
    }
   ],
   "hints": [
    "Which line compares what was typed with the real password?",
    {
     "say": "`.strip()` works like `.upper()`. You get a copy back, and the old text stays the way it was:",
     "code": "name = \"  red fox \"\nprint(name.strip())   # red fox"
    },
    {
     "say": "Fill in the blank on line 3:",
     "code": "if typed.________() == \"otter-lamp\":"
    }
   ],
   "win": "Some sites do this for you and some don't. If a password you pasted won't work, look for a space at the end."
  },
  {
   "slot": 11,
   "title": "Only the digits",
   "kind": "predict",
   "text": "This goes through a door number one character at a time and keeps the digits. Type what it prints. Read line 5 twice.",
   "file": "door.py",
   "hints": [
    "Write down what code is after every character of B4-27. It starts out empty.",
    "Line 5 puts the new digit in front of what's already there. After the 4 comes the 2. What's code then?",
    "code goes 4, then 24, and one more digit goes in front of that. The last line is the length of door minus the length of code."
   ],
   "win": "Turn line 5 around, `code + ch`, and you get 427. Sites clean up phone numbers that way: keep the digits, drop everything else.",
   "code": "door = \"B4-27\"\ncode = \"\"\nfor ch in door:\n    if ch.isdigit():\n        code = ch + code\nprint(code)\nprint(len(door) - len(code))\n",
   "lines": 2
  },
  {
   "slot": 12,
   "title": "Where in the alphabet?",
   "kind": "write",
   "text": "Print where a letter sits in the alphabet, counting from 0. A is 0, B is 1 and Z is 25. A small letter gets the same number as its capital.",
   "why": "Every cipher that moves letters starts with this number.",
   "file": "spot.py",
   "starter": "letter = \"C\"\n\n",
   "rows": [
    {
     "set": {
      "letter": "C"
     },
     "out": "2"
    },
    {
     "set": {
      "letter": "A"
     },
     "out": "0"
    },
    {
     "set": {
      "letter": "z"
     },
     "out": "25"
    },
    {
     "set": {
      "letter": "m"
     },
     "out": "12"
    }
   ],
   "hints": [
    "What does ord() give you for C? How far is that from A?",
    {
     "say": "The same idea with a digit. This turns the character 7 into the number 7:",
     "code": "print(ord(\"7\") - ord(\"0\"))   # 7"
    },
    {
     "say": "Fill in the blanks:",
     "code": "print(ord(letter._______()) - ord(\"___\"))"
    }
   ],
   "win": "Small letters start 32 higher than capitals. That's why z turns into 57 if you forget `.upper()`."
  },
  {
   "slot": 13,
   "title": "Every other letter",
   "kind": "write",
   "text": [
    "Every other letter is junk. The first one is real, the second is junk, and so on. Print the real message on one line.",
    "`range(0, 10, 2)` counts 0, 2, 4, 6, 8. The last number is how far it jumps."
   ],
   "file": "hidden.py",
   "starter": "hidden = \"HXEYLZLQOW\"\n\n",
   "rows": [
    {
     "set": {
      "hidden": "HXEYLZLQOW"
     },
     "out": "HELLO"
    },
    {
     "set": {
      "hidden": "ABC"
     },
     "out": "AC"
    },
    {
     "set": {
      "hidden": "GXOY ZNQOVWK"
     },
     "out": "GO NOW"
    },
    {
     "set": {
      "hidden": "Q"
     },
     "out": "Q"
    }
   ],
   "hints": [
    "The H is at position 0. Which positions do you need after that? Where do you stop?",
    {
     "say": "Nearby code. This one jumps three at a time:",
     "code": "word = \"FALCON\"\nfor i in range(0, len(word), 3):\n    print(i, word[i])   # 0 F, then 3 C"
    },
    {
     "say": "Fill in the blanks:",
     "code": "out = \"\"\nfor i in range(0, ___________, __):\n    out = out + ___________\nprint(out)"
    }
   ],
   "win": "That message was hidden, but it was never locked. Once somebody knows where to look, there's no key to stop them."
  },
  {
   "slot": 14,
   "title": "How close was that?",
   "kind": "write",
   "text": "Somebody guessed a PIN. Print how many digits they got right. That means the same digit in the same place. Both PINs are always the same length.",
   "file": "close.py",
   "starter": "pin = \"4821\"\nguess = \"4281\"\n\n",
   "rows": [
    {
     "set": {
      "pin": "4821",
      "guess": "4281"
     },
     "out": "2"
    },
    {
     "set": {
      "pin": "4821",
      "guess": "9999"
     },
     "out": "0"
    },
    {
     "set": {
      "pin": "730518",
      "guess": "730815"
     },
     "out": "4"
    },
    {
     "set": {
      "pin": "0042",
      "guess": "0042"
     },
     "out": "4"
    },
    {
     "set": {
      "pin": "1212",
      "guess": "2121"
     },
     "out": "0"
    }
   ],
   "hints": [
    "You check the first digit of pin against the first digit of guess. What do you check after that?",
    {
     "say": "Nearby code. This one visits every position of a word:",
     "code": "word = \"FALCON\"\nfor i in range(len(word)):\n    print(i, word[i])"
    },
    {
     "say": "Fill in the blanks:",
     "code": "right = 0\nfor i in range(len(pin)):\n    if pin[i] == ________:\n        right = ________\nprint(right)"
    }
   ],
   "win": "A real lock never tells you this. If it did, you could work on one place at a time, and 40 tries would always be enough. Without that you might need 10,000."
  },
  {
   "slot": 15,
   "title": "It works for C",
   "kind": "fix",
   "text": "This should move a letter `key` places and carry on from Z to A. It works for C. It doesn't work for Y, even though the `% 26` is right there. Find out why and fix it.",
   "file": "move.py",
   "starter": "letter = \"C\"\nkey = 3\n\nspot = ord(letter) - ord(\"A\")\nnew = spot + key % 26\nprint(chr(new + ord(\"A\")))\n",
   "rows": [
    {
     "set": {
      "letter": "C",
      "key": 3
     },
     "out": "F"
    },
    {
     "set": {
      "letter": "Y",
      "key": 3
     },
     "out": "B"
    },
    {
     "set": {
      "letter": "Z",
      "key": 1
     },
     "out": "A"
    },
    {
     "set": {
      "letter": "A",
      "key": -3
     },
     "out": "X"
    },
    {
     "set": {
      "letter": "M",
      "key": 26
     },
     "out": "M"
    }
   ],
   "hints": [
    "Put a print(new) under line 5 and run it with Y. Is that a number from 0 to 25?",
    {
     "say": "Python does % before +, the same way it does times before plus. Brackets change that:",
     "code": "print(10 + 7 % 5)     # 12\nprint((10 + 7) % 5)   # 2"
    },
    {
     "say": "Fill in the blanks on line 5:",
     "code": "new = (_____ + _____) % 26"
    }
   ],
   "win": "It worked out 3 % 26 first, got 3, and nothing ever wrapped. If you only test with C, you never find out."
  },
  {
   "slot": 16,
   "title": "Crack it by counting",
   "kind": "write",
   "text": "In most long English messages, E shows up more than any other letter. In a locked one some other letter wins, because that's what E turned into. That letter is in `common`. Print the key, from 0 to 25.",
   "file": "count.py",
   "starter": "common = \"I\"    # the letter that shows up most\n\n",
   "rows": [
    {
     "set": {
      "common": "I"
     },
     "out": "4"
    },
    {
     "set": {
      "common": "T"
     },
     "out": "15"
    },
    {
     "set": {
      "common": "E"
     },
     "out": "0"
    },
    {
     "set": {
      "common": "B"
     },
     "out": "23"
    }
   ],
   "hints": [
    "With key 3, what does E turn into? How do you get the 3 back out of those two letters?",
    {
     "say": "How far is it from G to K?",
     "code": "print(ord(\"K\") - ord(\"G\"))   # 4"
    },
    {
     "say": "B comes before E, so you get a minus number. % 26 brings it back between 0 and 25. Fill in the blanks:",
     "code": "print((ord(________) - ord(\"___\")) % ____)"
    }
   ],
   "win": "A scholar in Baghdad wrote this trick down almost 1,200 years ago. You don't have to try a single key."
  },
  {
   "slot": 17,
   "title": "One word is enough",
   "kind": "finish",
   "text": [
    "You know one word that has to be in a locked message. This program already tries all 25 keys. Finish it so it prints the key that makes your word show up, or -1 if none of them does.",
    "`word in guess` is True when the word is somewhere in guess."
   ],
   "file": "crib.py",
   "starter": "locked = \"TNH RB DWMNA CQN VJC\"\nword = \"KEY\"\n\nfound = -1\nfor key in range(1, 26):\n    guess = \"\"\n    for ch in locked:\n        if ch.isalpha():\n            spot = (ord(ch) - ord(\"A\") - key) % 26\n            ch = chr(spot + ord(\"A\"))\n        guess = guess + ch\n    # Your part. guess is what this key gives you.\n\nprint(found)\n",
   "rows": [
    {
     "set": {
      "locked": "TNH RB DWMNA CQN VJC",
      "word": "KEY"
     },
     "out": "9"
    },
    {
     "set": {
      "locked": "WKH NHB LV WKUHH",
      "word": "THREE"
     },
     "out": "3"
    },
    {
     "set": {
      "locked": "TNH RB DWMNA CQN VJC",
      "word": "LAMP"
     },
     "out": "-1"
    },
    {
     "set": {
      "locked": "LDDS ZS MNNM",
      "word": "NOON"
     },
     "out": "25"
    }
   ],
   "hints": [
    "The right guess comes by once, and then the loop goes on to the next key. What do you have to save when it does?",
    {
     "say": "Nearby code. It looks for a word in a text:",
     "code": "text = \"MEET ME AT NOON\"\nif \"NOON\" in text:\n    print(\"it's in there\")"
    },
    {
     "say": "Fill in the blanks. The if lines up with the second for:",
     "code": "    if ______ in ______:\n        found = ______"
    }
   ],
   "win": "Codebreakers in World War II did this too. A German weather report went out at the same time every day, so they knew one word that had to be in it."
  }
 ],
 "case": {
  "title": "Four notes",
  "story": [
   "Marta runs Pinwheel Arcade. This morning there were four strange notes next to the copier, and one of them starts with STOP. Marta thinks somebody's planning a break-in and asks you to find out what the notes say.",
   "After that, Dez needs you. Some of the links on the arcade's message board look right and aren't. Addresses in here end in .example so nobody lands on a real site. Read it like .com."
  ],
  "salt": "spk-w3-82a17f55",
  "files": [
   {
    "name": "notes.txt",
    "text": "NOTE A\nYEK EHT SAH UOL\n\nNOTE B\n70 82 73 68 65 89\n\nNOTE C\n01000001 01010100 00100000 00110111\n\nNOTE D\nSTOP ESP NLVP MPQZCP XLCEL NZXPD TY"
   },
   {
    "name": "links.txt",
    "py": "links",
    "text": "Mon 08:15  guest 253  open Sunday? pinwheel.example/hours\nMon 08:17  guest 332  map: pinwheel.example/map\nMon 08:30  guest 166  party room: pinwheel.example/party\nMon 08:36  guest 308  new machine: pinwhеel.example/games\nMon 08:39  guest 213  map: pinwheel.example/map\nMon 09:42  guest 320  new machine: pinwheel.example/games\nMon 10:07  guest 381  open late? pinwheel.example/hours\nMon 10:11  guest 344  pizza: pinwheel.example/menu\nMon 10:42  guest 460  high scores: pinwheel.example/scores\nMon 10:52  guest 294  500 tickets: pinwheel.example/prizes\nMon 11:15  guest 138  new machine: pinwheel.example/games\nMon 11:32  guest 209  open late? pinwheel.example/hours\nMon 12:06  guest 140  pizza: pinwheel.example/menu\nMon 12:18  guest 044  new machine: pinwheel.example/games\nMon 13:04  guest 246  free tokens: pinwheel.example/tokens\nMon 13:12  guest 292  500 tickets: pinwheel.example/prizes\nMon 13:48  guest 409  party room: pinwheel.example/party\nMon 13:57  guest 252  party room: pinwheel.example/party\nMon 14:05  guest 457  open Sunday? pinwheel.example/hours\nMon 14:19  guest 032  party room: pinwheel.example/party\nMon 14:35  guest 251  free tokens: pinwheel.example/tokens\nMon 15:15  guest 044  high scores: pinwheel.example/scores\nMon 15:42  guest 329  map: pinwheel.example/map\nMon 15:59  guest 246  map: pinwheel.example/map\nMon 16:07  guest 392  party room: pinwheel.example/party\nMon 16:16  guest 440  new machine: pinwheel.example/games\nMon 17:23  guest 146  party room: pinwheel.example/party\nMon 18:24  guest 308  free tokens: pinwhеel.example/tokens\nMon 19:34  guest 090  pizza: pinwheel.example/menu\nMon 20:09  guest 220  map: pinwheel.example/map\nMon 20:10  guest 291  high scores: pinwheel.example/scores\nMon 21:07  guest 129  pizza: pinwheel.example/menu\nMon 21:54  guest 269  free tokens: pinwheel.example/tokens\nMon 22:27  guest 212  pizza: pinwheel.example/menu\nMon 22:30  guest 116  open late? pinwheel.example/hours\nTue 08:57  guest 309  open late? pinwheel.example/hours\nTue 09:03  guest 408  500 tickets: pinwheel.example/prizes\nTue 09:14  guest 383  high scores: pinwheel.example/scores\nTue 10:17  guest 383  free tokens: pinwheel.example/tokens\nTue 10:56  guest 308  free tokens: pinwhеel.example/tokens\nTue 11:52  guest 152  high scores: pinwheel.example/scores\nTue 12:33  guest 182  free tokens: pinwheel.example/tokens\nTue 13:50  guest 245  free tokens: pinwheel.example/tokens\nTue 13:54  guest 138  map: pinwheel.example/map\nTue 14:26  guest 311  free tokens: pinwheel.example/tokens\nTue 14:36  guest 440  free tokens: pinwheel.example/tokens\nTue 15:03  guest 350  party room: pinwheel.example/party\nTue 16:20  guest 448  pizza: pinwheel.example/menu\nTue 17:40  guest 286  open late? pinwheel.example/hours\nTue 17:44  guest 241  open late? pinwheel.example/hours\nTue 18:19  guest 114  pizza: pinwheel.example/menu\nTue 18:47  guest 309  pizza: pinwheel.example/menu\nTue 18:48  guest 460  high scores: pinwheel.example/scores\nTue 18:56  guest 337  free tokens: pinwheel.example/tokens\nTue 19:08  guest 176  500 tickets: pinwheel.example/prizes\nTue 19:56  guest 446  free tokens: pinwheel.example/tokens\nTue 20:02  guest 345  free tokens: pinwheel.example/tokens\nTue 20:23  guest 149  new machine: pinwheel.example/games\nTue 20:46  guest 308  new machine: pinwhеel.example/games\nTue 20:48  guest 451  open late? pinwheel.example/hours\nTue 20:49  guest 420  free tokens: pinwheel.example/tokens\nTue 21:06  guest 375  free tokens: pinwheel.example/tokens\nTue 21:33  guest 011  open Sunday? pinwheel.example/hours\nWed 08:17  guest 092  pizza: pinwheel.example/menu\nWed 08:47  guest 182  party room: pinwheel.example/party\nWed 10:08  guest 308  free tokens: pinwhеel.example/tokens\nWed 10:16  guest 208  map: pinwheel.example/map\nWed 10:20  guest 458  high scores: pinwheel.example/scores\nWed 10:39  guest 375  new machine: pinwheel.example/games\nWed 10:48  guest 015  free tokens: pinwheel.example/tokens\nWed 11:03  guest 162  500 tickets: pinwheel.example/prizes\nWed 11:04  guest 160  free tokens: pinwheel.example/tokens\nWed 11:49  guest 247  open Sunday? pinwheel.example/hours\nWed 12:37  guest 262  500 tickets: pinwheel.example/prizes\nWed 12:49  guest 358  party room: pinwheel.example/party\nWed 13:04  guest 345  party room: pinwheel.example/party\nWed 13:09  guest 029  high scores: pinwheel.example/scores\nWed 13:31  guest 105  pizza: pinwheel.example/menu\nWed 13:59  guest 096  map: pinwheel.example/map\nWed 14:27  guest 259  new machine: pinwheel.example/games\nWed 14:53  guest 057  500 tickets: pinwheel.example/prizes\nWed 15:03  guest 442  500 tickets: pinwheel.example/prizes\nWed 15:48  guest 262  free tokens: pinwheel.example/tokens\nWed 16:16  guest 207  map: pinwheel.example/map\nWed 16:58  guest 328  free tokens: pinwheel.example/tokens\nWed 17:02  guest 208  new machine: pinwheel.example/games\nWed 17:03  guest 417  open late? pinwheel.example/hours\nWed 18:08  guest 198  500 tickets: pinwheel.example/prizes\nWed 18:22  guest 092  high scores: pinwheel.example/scores\nWed 20:31  guest 013  500 tickets: pinwheel.example/prizes\nWed 21:50  guest 160  map: pinwheel.example/map\nWed 21:52  guest 123  high scores: pinwheel.example/scores\nWed 21:59  guest 275  500 tickets: pinwheel.example/prizes\nWed 22:00  guest 461  free tokens: pinwheel.example/tokens\nWed 22:09  guest 215  pizza: pinwheel.example/menu\nWed 22:16  guest 397  new machine: pinwheel.example/games\nWed 22:59  guest 352  map: pinwheel.example/map\nThu 08:02  guest 255  map: pinwheel.example/map\nThu 08:13  guest 140  open late? pinwheel.example/hours\nThu 08:28  guest 141  new machine: pinwheel.example/games\nThu 09:56  guest 308  free tokens: pinwhеel.example/tokens\nThu 10:00  guest 418  free tokens: pinwheel.example/tokens\nThu 10:06  guest 174  500 tickets: pinwheel.example/prizes\nThu 11:00  guest 160  high scores: pinwheel.example/scores\nThu 11:06  guest 269  open Sunday? pinwheel.example/hours\nThu 11:24  guest 271  high scores: pinwheel.example/scores\nThu 12:03  guest 409  new machine: pinwheel.example/games\nThu 12:15  guest 262  500 tickets: pinwheel.example/prizes\nThu 12:38  guest 439  open late? pinwheel.example/hours\nThu 12:41  guest 343  pizza: pinwheel.example/menu\nThu 13:11  guest 195  open Sunday? pinwheel.example/hours\nThu 13:16  guest 101  party room: pinwheel.example/party\nThu 14:08  guest 034  new machine: pinwheel.example/games\nThu 16:04  guest 463  free tokens: pinwheel.example/tokens\nThu 17:05  guest 043  map: pinwheel.example/map\nThu 17:12  guest 307  free tokens: pinwheel.example/tokens\nThu 18:29  guest 038  free tokens: pinwheel.example/tokens\nThu 20:02  guest 033  free tokens: pinwheel.example/tokens\nThu 20:10  guest 118  500 tickets: pinwheel.example/prizes\nThu 20:44  guest 373  open late? pinwheel.example/hours\nThu 20:51  guest 355  high scores: pinwheel.example/scores\nThu 21:21  guest 304  party room: pinwheel.example/party\nThu 21:40  guest 066  free tokens: pinwheel.example/tokens\nThu 21:44  guest 238  pizza: pinwheel.example/menu\nThu 22:51  guest 280  500 tickets: pinwheel.example/prizes\nFri 08:13  guest 068  open Sunday? pinwheel.example/hours\nFri 08:44  guest 380  500 tickets: pinwheel.example/prizes\nFri 09:01  guest 460  open late? pinwheel.example/hours\nFri 09:05  guest 066  new machine: pinwheel.example/games\nFri 09:26  guest 046  free tokens: pinwheel.example/tokens\nFri 09:28  guest 188  map: pinwheel.example/map\nFri 09:33  guest 148  high scores: pinwheel.example/scores\nFri 09:42  guest 432  500 tickets: pinwheel.example/prizes\nFri 09:56  guest 163  free tokens: pinwheel.example/tokens\nFri 11:51  guest 184  new machine: pinwheel.example/games\nFri 12:16  guest 193  pizza: pinwheel.example/menu\nFri 12:25  guest 308  500 tickets: pinwhеel.example/prizes\nFri 12:39  guest 230  pizza: pinwheel.example/menu\nFri 13:03  guest 441  map: pinwheel.example/map\nFri 13:39  guest 109  500 tickets: pinwheel.example/prizes\nFri 14:04  guest 308  free tokens: pinwhеel.example/tokens\nFri 15:08  guest 308  free tokens: pinwhеel.example/tokens\nFri 15:09  guest 436  map: pinwheel.example/map\nFri 15:45  guest 230  500 tickets: pinwheel.example/prizes\nFri 15:52  guest 238  new machine: pinwheel.example/games\nFri 16:04  guest 470  map: pinwheel.example/map\nFri 16:37  guest 097  open late? pinwheel.example/hours\nFri 16:56  guest 228  party room: pinwheel.example/party\nFri 17:44  guest 308  new machine: pinwhеel.example/games\nFri 18:09  guest 435  free tokens: pinwheel.example/tokens\nFri 18:21  guest 232  pizza: pinwheel.example/menu\nFri 20:47  guest 071  pizza: pinwheel.example/menu\nFri 21:11  guest 110  open Sunday? pinwheel.example/hours\nFri 22:04  guest 175  free tokens: pinwheel.example/tokens\nFri 22:17  guest 211  high scores: pinwheel.example/scores\nSat 08:09  guest 406  free tokens: pinwheel.example/tokens\nSat 08:12  guest 201  high scores: pinwheel.example/scores\nSat 09:24  guest 012  free tokens: pinwheel.example/tokens\nSat 10:05  guest 454  free tokens: pinwheel.example/tokens\nSat 10:35  guest 384  high scores: pinwheel.example/scores\nSat 12:18  guest 069  free tokens: pinwheel.example/tokens\nSat 12:36  guest 029  high scores: pinwheel.example/scores\nSat 12:50  guest 215  open late? pinwheel.example/hours\nSat 13:41  guest 379  500 tickets: pinwheel.example/prizes\nSat 14:12  guest 345  500 tickets: pinwheel.example/prizes\nSat 14:43  guest 139  high scores: pinwheel.example/scores\nSat 15:42  guest 334  high scores: pinwheel.example/scores\nSat 15:55  guest 414  high scores: pinwheel.example/scores\nSat 16:56  guest 187  free tokens: pinwheel.example/tokens\nSat 17:37  guest 295  open Sunday? pinwheel.example/hours\nSat 18:01  guest 419  free tokens: pinwheel.example/tokens\nSat 18:10  guest 470  map: pinwheel.example/map\nSat 19:09  guest 317  open Sunday? pinwheel.example/hours\nSat 19:33  guest 308  free tokens: pinwhеel.example/tokens\nSat 20:20  guest 405  high scores: pinwheel.example/scores\nSat 20:23  guest 232  high scores: pinwheel.example/scores\nSat 21:30  guest 045  500 tickets: pinwheel.example/prizes\nSat 22:09  guest 364  party room: pinwheel.example/party\nSun 09:14  guest 308  new machine: pinwhеel.example/games\nSun 10:29  guest 438  free tokens: pinwheel.example/tokens\nSun 10:47  guest 308  new machine: pinwhеel.example/games\nSun 11:19  guest 310  free tokens: pinwheel.example/tokens\nSun 11:24  guest 043  pizza: pinwheel.example/menu\nSun 12:39  guest 293  open Sunday? pinwheel.example/hours\nSun 13:20  guest 373  open late? pinwheel.example/hours\nSun 13:50  guest 309  high scores: pinwheel.example/scores\nSun 14:49  guest 074  open Sunday? pinwheel.example/hours\nSun 15:19  guest 064  open late? pinwheel.example/hours\nSun 16:11  guest 308  new machine: pinwhеel.example/games\nSun 16:15  guest 281  party room: pinwheel.example/party\nSun 16:45  guest 473  500 tickets: pinwheel.example/prizes\nSun 17:19  guest 439  new machine: pinwheel.example/games\nSun 17:40  guest 475  pizza: pinwheel.example/menu\nSun 17:58  guest 020  free tokens: pinwheel.example/tokens\nSun 18:34  guest 479  500 tickets: pinwheel.example/prizes\nSun 19:41  guest 094  new machine: pinwheel.example/games\nSun 19:52  guest 382  500 tickets: pinwheel.example/prizes\nSun 20:09  guest 163  party room: pinwheel.example/party\nSun 21:12  guest 089  free tokens: pinwheel.example/tokens\nSun 22:45  guest 336  pizza: pinwheel.example/menu"
   }
  ],
  "lib": "note_a = \"YEK EHT SAH UOL\"\nnote_b = \"70 82 73 68 65 89\"\nnote_c = \"01000001 01010100 00100000 00110111\"\nnote_d = \"STOP ESP NLVP MPQZCP XLCEL NZXPD TY\"",
  "starter": "# note_d is note D, links is all of links.txt.\nfrom case import note_d, links\n\n# The first number in note B\nprint(chr(70))\n\n# The first group in note C (2 = only 0 and 1)\nprint(int(\"01000001\", 2))\n",
  "questions": [
   {
    "q": "Whose name is in note A?",
    "shape": "a first name",
    "hash": [
     "9c469370a1847d6eaa9fdb7b",
     "a0d57220c5154314111262d8"
    ],
    "hints": [
     "It's all real letters, in the wrong order.",
     "Start at the last letter and read to the left.",
     "The last three letters are U, O, L. Read those backwards."
    ],
    "right": "TE9VIEhBUyBUSEUgS0VZLiBJdCdzIG9ubHkgd3JpdHRlbiBiYWNrd2FyZHMsIHNvIG5vdGhpbmcgaGFkIHRvIGJlIHVubG9ja2VkLg=="
   },
   {
    "q": "When is it happening? Notes B and C tell you.",
    "shape": "a day and a number",
    "hash": [
     "a12bd0bb3df007faa124f66c",
     "c5e85b3e92b415ddf846ee2f",
     "ed1edfdff0fcce80edc723a8",
     "cea4673e5dd0e658d633182b",
     "bef2628763eb12bfbd733f2a",
     "8ddb657a1f885477ce229d26",
     "40556da522c656dd707ee940",
     "ba99917dc6ad31b16a97acfe",
     "1e7e5b90f65307e1f9bde709",
     "44e20ed4394c2f3fd1f4ff8d",
     "752dafc2eb83ca32e8bf3855",
     "2b4283304dd1e2befbda4a70",
     "41aa8b7bc5b40fe72ae0a40e",
     "c61ba14224be8c654ae88026",
     "af98ba232ca3c7e5fa14b5ae",
     "67a15f420e54e0d061f20427"
    ],
    "hints": [
     "Run the code under the evidence. It turns the first number in note B into a letter.",
     "Do the same with the next two numbers in note B. Can you guess the rest of the day from that?",
     {
      "say": "Note C is the same kind of number, written with 0s and 1s. The last group is the one you need:",
      "code": "print(chr(int(\"00110111\", 2)))"
     }
    ],
    "right": "RlJJREFZIGFuZCBBVCA3LiBCb3RoIG5vdGVzIGFyZSBjaGFyYWN0ZXIgbnVtYmVycywgYW5kIHRoZXJlJ3Mgbm8ga2V5IGluIGVpdGhlciBvbmUu"
   },
   {
    "q": "Note D is locked with a key. How many places forward did every letter move?",
    "shape": "a whole number",
    "hash": [
     "4c3213725b9954bb9b3158ce",
     "480c1a8f494e707c36f74320",
     "66467449369cb32a3015b588"
    ],
    "hints": [
     "It's the same kind of lock as in the step called Try every key.",
     "Copy the program from that step into the editor here, under the import line. Then change its first line to secret = note_d.",
     "25 lines come out and one of them is English. The number in front of it is the key."
    ],
    "right": "SXQgbmV2ZXIgc2FpZCBTVE9QLiBNb3ZlIEhJREUgZWxldmVuIHBsYWNlcyBhbmQgaXQgdHVybnMgaW50byBTVE9QLCBieSBwdXJlIGx1Y2su"
   },
   {
    "q": "links.txt is 200 links that all look like the arcade's. In some of them, one letter comes from another alphabet. How many?",
    "shape": "a whole number",
    "hash": [
     "8efd53e6f4ade7a049e81b81",
     "ae0b6e01e3d8bcaedf4a5bbf"
    ],
    "hints": [
     "You can't see it, but Python can. Everything you can type on a US keyboard has a number below 128. Letters from other alphabets are higher.",
     "Go through links one character at a time and count every character with a number above 127.",
     {
      "say": "Fill in the blanks:",
      "code": "from case import links\n\ncount = 0\nfor ch in links:\n    if ord(ch) > ______:\n        count = __________\nprint(count)"
     }
    ],
    "right": "R3Vlc3QgMzA4IHBvc3RlZCBldmVyeSBvbmUgb2YgdGhlbS4gWW91IGNhbid0IGhpdCB0aGF0IGxldHRlciBieSBhY2NpZGVudCBvbiBhIFVTIGtleWJvYXJkLCBzbyBzb21lYm9keSBkaWQgaXQgb24gcHVycG9zZS4="
   },
   {
    "q": "The fake letter looks like an e. A normal e is number 101. What number is the fake one?",
    "shape": "a whole number",
    "hash": [
     "a9b7635d612e1d6464d43035"
    ],
    "hints": [
     "You already have a loop that finds it. What could it print when it does?",
     "Put print(ord(ch)) inside the if.",
     "You get the same number over and over, once for every fake link."
    ],
    "right": "SXQncyBhIGxldHRlciBmcm9tIHRoZSBSdXNzaWFuIGFscGhhYmV0LiBNYW55IGJyb3dzZXJzIHdvdWxkIHNob3cgdGhhdCBhZGRyZXNzIGFzIHhuLS1waW53aGVsLWNoZy5leGFtcGxlLCBidXQgaW4gYW4gZW1haWwgb3IgYSBjaGF0IGl0IGxvb2tzIG5vcm1hbC4="
   }
  ],
  "end": "WyJJdCdzIGEgc3VycHJpc2UgcGFydHksIEZyaWRheSBhdCA3LCBhbmQgaXQncyBmb3IgTWFydGEuIE1hcnRhIGlzIGFsc28gdGhlIG9uZSB3aG8gYXNrZWQgeW91LiBTbyB5b3Ugc2F5IG5vYm9keSdzIGJyZWFraW5nIGluLCBhbmQgeW91IGRvbid0IHNheSBhIHdvcmQgYWJvdXQgdGhlIGNha2UuIiwiTm90ZXMgQSwgQiBhbmQgQyBuZXZlciBoYWQgYSBrZXksIHNvIGFueWJvZHkgd2hvIGtub3dzIHRoZSB0cmljayBjYW4gcmVhZCB0aGVtLiBUaGUgZmFrZSBhZGRyZXNzIGlzIHdvcnNlLCBiZWNhdXNlIG5vYm9keSBjYW4gc2VlIHRoZSBkaWZmZXJlbmNlLiBVc2UgeW91ciBvd24gYm9va21hcmssIG9yIHR5cGUgdGhlIGFkZHJlc3MgeW91cnNlbGYuIENvbXBhbmllcyBwYXkgcGVvcGxlIHRvIGh1bnQgZm9yIGZha2VzIGxpa2UgdGhhdCBvbmUsIGFuZCB5b3UnbGwgcnVuIGludG8gaXQgYWdhaW4uIl0="
 }
};
