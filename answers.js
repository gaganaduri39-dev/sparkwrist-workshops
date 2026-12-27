/* Leader answer key. This file is NOT public: the server only sends it to logged-in leaders
 * (GET /api/class/answers), and it shows in the leader hub next to each week's run sheet.
 *
 * lab      one working solution for each code lab challenge, in order
 * project  one working solution for the week's project
 * watch    the mistakes students make most, and what to say
 */
module.exports = {
  weeks: {
    1: {
      lab: [
        `codename = input("Codename: ")
digits = int(input("How many digits in the PIN? "))
combos = 10 ** digits
print(f"Agent {codename.upper()}")
print("Possible PINs: " + str(combos))`,
        `password = input("Made-up password: ")
length = len(password)
letters = 26 ** length
letters_and_digits = 36 ** length
print(f"Characters: {length}")
print(f"Letters only: {letters:,}")
print(f"Letters and digits: {letters_and_digits:,}")`,
        `total = int(input("Locked for how many seconds? "))
hours = total // 3600
left = total % 3600
minutes = left // 60
seconds = left % 60
print(f"{hours} h {minutes} min {seconds} sec")`
      ],
      project: `# Codename generator: asks for two made-up words and a number,
# then prints an agent file with a codename and an agent number.

print("--- CODENAME GENERATOR ---")
word1 = input("A made-up word: ")
word2 = input("Another made-up word: ")
number = int(input("A number from 1 to 999: "))

codename = word1.title() + " " + word2.title()

# Square the number. % 1000 keeps only the last three digits.
agent_number = number ** 2 % 1000

print("--- AGENT FILE ---")
print(f"Codename: {codename}")
print(f"Agent number: {agent_number}")
print(f"In capitals: {codename.upper()}")
print(f"Characters: {len(codename)}")

# Stretch 1: print(f"Call sign: {word1[0].upper()}{word2[0].upper()}-{agent_number:03}")
# Stretch 2: put .strip() on each input() line, before the codename is built.
# Stretch 3: n and 1000 - n always collide (1 and 999, 32 and 968), and so do n and n + 500.
`,
      watch: [
        "Math on input() without int(): digits * 2 prints 44, and 10 ** digits is a TypeError. Ask what type input() gives back. Do not just add the int() for them.",
        "Joining a number to text with +, as in \"Possible PINs: \" + combos. That is a TypeError. Three fixes: a comma inside print, str(combos), or an f-string.",
        "A missing f: the output shows {codename} with the curly brackets. Point at the opening quote and ask what should be in front of it.",
        "int() around every input() out of habit. int(\"otter\") is a ValueError. Only convert what you are going to do math with.",
        "Calling .title() or .upper() without using the result. word.title() on a line by itself changes nothing. They need codename = word1.title() + ..., or to call it inside the f-string.",
        "/ where // is needed: 3725 / 3600 gives a long decimal that starts 1.03, not 1. Ask which operator drops the remainder.",
        "Lockout timer prints 62 minutes for 3725: they divided the total by 60. The minutes come from what is left over after the hours.",
        "Agent number prints 1024 for 32: the % 1000 is missing. number ** 2 % 1000 works without brackets because ** runs before %.",
        "A SyntaxError on a line that looks fine: check the line above for a missing quote or bracket.",
        "Capital letters in names: Print is not print, and Codename is not codename. Both are NameErrors."
      ]
    },
    2: {
      lab: [
        `pin = "4821"
failed = int(input("Failed attempts so far: "))
entered = input("PIN: ")

if failed >= 3:
    print("Locked")
elif entered == pin:
    print("Open")
else:
    left = 3 - failed - 1
    print("Wrong PIN. Tries left:", left)`,
        `pin = "4821"
max_tries = 3
tries = 0
entered = ""

while entered != pin and tries < max_tries:
    entered = input("PIN: ")
    tries = tries + 1
    if entered != pin:
        print("Wrong. Tries left:", max_tries - tries)

if entered == pin:
    print("Open on try", tries)
else:
    print("Locked")`,
        `choices = int(input("Choices per character: "))
budget = int(input("Guesses the attacker can afford: "))
length = 1

if choices < 2:
    print("Impossible")
else:
    while choices ** length <= budget:
        length = length + 1
    print(f"Length {length} gives {choices ** length:,} possible codes")`
      ],
      project: `# Crack the vault
import random

max_tries = 7
top = int(input("Vault size (the largest code it can pick): "))

# 1. Pick the secret code: a random whole number from 1 to top.
secret = random.randint(1, top)

tries = 0
guess = 0
print(f"Vault armed. The code is a whole number from 1 to {top}. You get {max_tries} tries.")

# 2. Loop while the guess is wrong AND there are tries left.
while guess != secret and tries < max_tries:
    guess = int(input("Your guess: "))
    tries = tries + 1
    if guess < secret:
        print("Too low. Tries left:", max_tries - tries)
    elif guess > secret:
        print("Too high. Tries left:", max_tries - tries)

# 3. The loop is over. Work out how it ended.
if guess == secret:
    print("Vault cracked. Tries used:", tries)
else:
    print("Vault locked. The code was", secret)

# Stretch 1: fewest tries that always wins for this vault size.
# n = top
# needed = 0
# while n > 0:
#     n = n // 2
#     needed = needed + 1
# print("Halving never needs more than", needed, "tries")
#
# Stretch 2: 127. Seven halvings cover 2 ** 7 - 1 = 127 codes. At 128 the worst case is 8 tries.
# Stretch 3: keep the last distance in a variable, for example last = abs(guess - secret),
# and compare it with the new distance before you overwrite it.`,
      watch: [
        "One = where == is needed: if guess = secret: is a SyntaxError. Ask them to read the line aloud: is it storing a value or asking a question?",
        "Comparing text with a number: input() gives text and \"7\" == 7 is False with no error, so the match never happens. Look for a missing int().",
        "elif order: a wide test such as >= 8 placed above >= 12 takes the cases meant for the later branch. Ask which condition is the first True one for the input that fails.",
        "or where and belongs on a while line: the loop then keeps going until both sides are False. Have them say it as a sentence: keep going while the guess is wrong AND there are tries left.",
        "The counter is updated in the wrong place, or not at all: the tries-left number is off by one, or the loop never ends. Press Stop, then ask which line changes the condition.",
        "Deciding win or loss from the counter (tries == max_tries) and not from the guess: a win on the final try is reported as a lockout. Always test the right answer on the last try.",
        "else: print(\"Too high\") straight after if guess < secret: the else also runs on a correct guess. It needs elif guess > secret.",
        "Lines that belong in the loop sitting at the left margin, so the hint prints once at the end. Indentation is the only thing that tells Python what is inside the loop.",
        "Vault size 0 in the project makes random.randint(1, 0) crash. That is a fair find, not a failure: checking what the user typed is Week 6."
      ]
    },
    3: {
      lab: [
        `message = input("Message: ")
clean = ""
for ch in message:
    if ch.isalpha():
        clean = clean + ch.upper()

print(clean)
print(len(message) - len(clean), "removed")
`,
        `ch = input("One character: ")
key = int(input("Key (can be negative): "))
if ch.isupper():
    spot = ord(ch) - ord("A")
    new_spot = (spot + key) % 26
    print(chr(new_spot + ord("A")))
else:
    print(ch)
`,
        `secret = "ESP DALCP VPJ TD FYOPC ESP XLE"
guess = input("The first letter is really: ").upper()

key = (ord(secret[0]) - ord(guess)) % 26
plain = ""
for ch in secret:
    if ch.isalpha():
        spot = (ord(ch) - ord("A") - key) % 26
        plain = plain + chr(spot + ord("A"))
    else:
        plain = plain + ch

print("Key:", key)
print(plain)
`
      ],
      project: `# Caesar cipher machine
# Encrypts any message with any key. A negative key decrypts.

message = input("Message: ")
key = int(input("Key (whole number, negative to decrypt): "))

result = ""
for ch in message:
    if ch.isupper():
        spot = (ord(ch) - ord("A") + key) % 26
        result = result + chr(spot + ord("A"))
    elif ch.islower():
        spot = (ord(ch) - ord("a") + key) % 26
        result = result + chr(spot + ord("a"))
    else:
        result = result + ch

print("Result:", result)
print("Undo key:", (26 - key) % 26)
`,
      watch: [
        "A missing % 26. With ord() and chr() nothing crashes, so the bug hides: Y with key 3 comes out as a backslash. Have them test a letter near the end of the alphabet.",
        "Adding ch to result where the shifted letter should go, so the output is the same as the input. Ask which variable holds the new letter.",
        "Measuring lowercase from ord(\"A\"), or calling .upper() on the whole message. Hello comes out wrong, or all in capitals. Point them at the check that expects Khoor.",
        "No else branch, so spaces and punctuation vanish from the result. Every character has to be added to result, shifted or not.",
        "print(result) indented inside the loop, so it prints once per character. Ask how many times they want that line to run.",
        "Forgetting int() around the input for the key. Adding a string to a number is a TypeError, the same fix as Week 1.",
        "Code lab 3: adding the key where it should be subtracted, or typing the key in as 11. The checks try three different guesses, so a fixed key fails. Ask how they would work it out by hand from E and T.",
        "Undo key printed as 26 - key. That is right for key 3 and wrong for key -3, where it prints 29, and for key 26, where it should print 0. Ask what range the answer has to be in, and which operator forces a number into that range."
      ]
    },
    4: {
      lab: [
        `# Assumption: the attacker tries a billion guesses every second.
SPEED = 10 ** 9
DAY = 60 * 60 * 24   # seconds in one day

def guesses(pool, length):
    return pool ** length

pool = int(input("Pool size: "))
length = int(input("Length: "))

total = guesses(pool, length)
print(f"Guesses: {total:,}")
days = total // SPEED // DAY
if days < 1:
    print("Under a day")
else:
    print("Days:", days)`,
        `def has_digit(text):
    for ch in text:
        if ch.isdigit():
            return True
    return False

def has_upper(text):
    for ch in text:
        if ch.isupper():
            return True
    return False

password = input("Made-up password: ")
print("Digit:", has_digit(password))
print("Capital:", has_upper(password))

if has_digit(password) and has_upper(password):
    print("Has both")
else:
    print("Needs work")`,
        `common = ["123456", "password", "qwerty", "iloveyou", "dragon", "monkey"]

def letters_only(text):
    result = ""
    for ch in text:
        if ch.isalpha():
            result = result + ch
    return result

def is_common(password):
    plain = password.lower()
    return plain in common or letters_only(plain) in common

password = input("Made-up password: ")
print("Letters only:", letters_only(password))
print("Common:", is_common(password))`
      ],
      project: `# Password strength checker
# Only type made-up passwords. Never a real one.

common = ["123456", "password", "qwerty", "iloveyou", "dragon", "monkey",
          "letmein", "abc123", "111111", "password123", "qwerty123", "football"]

def has_digit(password):
    for ch in password:
        if ch.isdigit():
            return True
    return False

def has_lower(password):
    for ch in password:
        if ch.islower():
            return True
    return False

def has_upper(password):
    for ch in password:
        if ch.isupper():
            return True
    return False

def has_symbol(password):
    for ch in password:
        if not ch.isalnum():
            return True
    return False

def pool_size(password):
    pool = 0
    if has_digit(password):
        pool = pool + 10
    if has_lower(password):
        pool = pool + 26
    if has_upper(password):
        pool = pool + 26
    if has_symbol(password):
        pool = pool + 32
    return pool

def guesses_needed(password):
    return pool_size(password) ** len(password)

def is_common(password):
    return password.lower() in common

def rating(password):
    if is_common(password):
        return "Weak"
    total = guesses_needed(password)
    if total < 10 ** 14:
        return "Weak"
    elif total < 10 ** 18:
        return "OK"
    else:
        return "Strong"

password = input("Type a made-up password: ")
print("Length:", len(password))
print("Pool:", pool_size(password))
print(f"Guesses: {guesses_needed(password):,}")
print("Rating:", rating(password))

if is_common(password):
    print("Advice: this is on the common list, so attackers try it first. Pick something else.")
elif len(password) < 12:
    print("Advice: make it longer. Every extra character multiplies the guesses by the pool.")
elif rating(password) != "Strong":
    print("Advice: add a few more characters, or use several random words.")
else:
    print("Advice: keep it in a password manager and use it for one account only.")`,
      watch: [
        "print where return is needed. It looks fine until the value is used: total = guesses(26, 8) holds None, and the next line fails with a TypeError about NoneType. Ask: what does this function hand back?",
        "return False inside the loop, usually under an else. The function answers after one character. Ask how many characters it checked for maple7.",
        "A function that is defined and never called, or called above its def (NameError). Functions go at the top, the main program at the bottom.",
        "A missing colon at the end of the def line, or a body that is not indented under it. In this editor both show up as SyntaxError: bad input.",
        "Project: elif in pool_size, so only one pool is added. maple7 has to give 36, not 10 or 26.",
        "Project: rating checks the guess count before the common list, or is_common forgets .lower(), so Password123 comes out Strong or qwerty123 comes out OK. The common list is the first question rating asks.",
        "Project: comparing the pool or the length to 10 ** 14, not the number that guesses_needed returns.",
        "Someone typing what looks like a real password. Stop them and do not ask what it was. Made-up passwords only."
      ]
    },
    5: {
      lab: [
        `trusted = "gamehub.com"
link = input("Link: ")

link = link.lower()
pieces = link.split("/")
host = pieces[2]
parts = host.split(".")
site = parts[-2] + "." + parts[-1]
if site == trusted:
    print("SAFE:", site)
else:
    print("WARNING: this really goes to", site)`,
        `inbox = [
    {"sender": "coach@schoolmail.org", "text": "Practice starts at 5:00 today. Bring water."},
    {"sender": "prizes@gamehub-g1fts.biz", "text": "You won free coins. Type your password to claim."},
    {"sender": "news@gamehub.com", "text": "Three new levels come out on Saturday."},
    {"sender": "helpdesk@schoolmail-reset.org", "text": "Mailbox full. Sign in today or lose your email."},
    {"sender": "newfriend22@quickmail.co", "text": "my login code went to you by mistake, send it over"},
    {"sender": "security@secure-gamehub.com", "text": "Your account is on hold. Sign in to fix it."},
]
trusted = ["schoolmail.org", "gamehub.com"]

extra = input("One more site to trust (or none): ")
trusted.append(extra)

suspects = 0
for msg in inbox:
    site = msg["sender"].split("@")[1]
    if site not in trusted:
        print("SUSPECT:", msg["sender"])
        suspects = suspects + 1

print(suspects, "of", len(inbox), "look suspicious")`
      ],
      project: `# Phishing quiz game. Every sender, site and message in here is made up.
messages = [
    {
        "text": "GameHub News: three new levels come out on Saturday.",
        "link": "https://gamehub.com/news",
        "answer": "real",
        "why": "The link really goes to gamehub.com, and it asks you for nothing.",
    },
    {
        "text": "GameHub Security: confirm your password in 10 minutes or lose your account.",
        "link": "https://gamehub.com.login-check.net/confirm",
        "answer": "phish",
        "why": "A deadline, a threat, and the link really goes to login-check.net.",
    },
    {
        "text": "hey, my login code got sent to you by mistake. can you send it to me?",
        "link": "",
        "answer": "phish",
        "why": "A login code sent to you opens your account, not theirs.",
    },
    {
        "text": "Coach: the gym is booked, so practice starts at 5:00 today.",
        "link": "",
        "answer": "real",
        "why": "It asks for nothing private, and there is no link to follow.",
    },
    {
        "text": "A friend's account: is this you in this clip??",
        "link": "https://gamehub.com.clip-share.net/watch",
        "answer": "phish",
        "why": "The account is real, but the link goes to clip-share.net. Ask your friend some other way.",
    },
]

score = 0
missed = []
print("PHISH OR REAL?")

for msg in messages:
    print()
    print(msg["text"])
    if msg["link"] != "":
        print("Link:", msg["link"])
    guess = input("phish or real? ")
    guess = guess.strip().lower()
    if guess == msg["answer"]:
        score = score + 1
        print("Correct.")
    else:
        print("Wrong. That one was", msg["answer"] + ".")
        missed.append(msg)
    print("Why:", msg["why"])

print()
print("You got", score, "out of", len(messages))
if len(missed) > 0:
    print("Review these:")
    for msg in missed:
        print("-", msg["text"])
else:
    print("Nothing missed.")`,
      watch: [
        "Link checker, IndexError: they split on the wrong character or took the wrong piece. Have them print link.split(\"/\") and count positions from 0. The host is at position 2.",
        "Link checker written as: if \"gamehub.com\" in link. It passes the first check and fails the look-alikes. Ask them to run https://gamehub.com.login-check.net/account through that line by hand.",
        "Link checker written with host.endswith(\"gamehub.com\"). Closer, but notgamehub.com gets through. Comparing the last two parts with == is what closes it.",
        "Inbox scanner flags all six: they tested the whole sender against the trusted list. Ask what msg[\"sender\"].split(\"@\") gives and which piece belongs in the test.",
        "Inbox scanner says 3 of 6 with no extra site: they tested with endswith, so secure-gamehub.com passed as gamehub.com. The site has to match a trusted one exactly, which is what not in does.",
        "Inbox scanner prints 1 of 6, 2 of 6 and so on: the last print is indented inside the loop. It belongs after the loop with no indent.",
        "SyntaxError while typing messages: a missing comma at the end of a line is reported on the next line, so look one line up.",
        "KeyError in the project: one message spells a key differently from the rest (\"Text\", \"anwser\"). Every message needs the same four keys.",
        "No .strip().lower() on the guess, so \"Phish\" with a capital counts as wrong. The project check types its answers in capitals with spaces.",
        "The score or the review is indented inside the loop, so it prints after every message. Both belong after the loop with no indent.",
        "Real people, real sites or real contact details in a student's messages. Everything stays made up, and the fake messages stay inside the quiz."
      ]
    },
    6: {
      lab: [

      ],
      project: `# Security toolkit: several tools behind one menu.
# Use made-up passwords and messages only.

# In: the question to ask. Out: the answer as an int.
def ask_number(prompt):
    answer = input(prompt)
    while not answer.isdigit():
        print("Digits only, like 3.")
        answer = input(prompt)
    return int(answer)

# In: some text and a key. Out: the text with every letter shifted by the key.
def caesar(text, key):
    result = ""
    for ch in text:
        if ch.isupper():
            spot = (ord(ch) - ord("A") + key) % 26
            result = result + chr(ord("A") + spot)
        elif ch.islower():
            spot = (ord(ch) - ord("a") + key) % 26
            result = result + chr(ord("a") + spot)
        else:
            result = result + ch
    return result

# In: a made-up password. Out: how many guesses it takes to try every password like it.
def count_guesses(password):
    digit = 0
    lower = 0
    upper = 0
    symbol = 0
    for ch in password:
        if ch.isdigit():
            digit = 10
        elif ch.islower():
            lower = 26
        elif ch.isupper():
            upper = 26
        else:
            symbol = 32
    pool = digit + lower + upper + symbol
    return pool ** len(password)

# In: how many digits a PIN has. Out: how many different PINs exist.
def pin_count(digits):
    return 10 ** digits

choice = ""
while choice != "q":
    print()
    print("--- SECURITY TOOLKIT ---")
    print("1. Caesar cipher")
    print("2. Password guess counter")
    print("3. PIN counter")
    print("4. Caesar cracker")
    print("q. Quit")
    choice = input("Pick one: ").strip().lower()
    if choice == "1":
        text = input("Message: ")
        key = ask_number("Key (0 to 25): ")
        print("Result:", caesar(text, key))
    elif choice == "2":
        password = input("A made-up password: ")
        print(f"Guesses to try them all: {count_guesses(password):,}")
    elif choice == "3":
        digits = ask_number("How many digits in the PIN? ")
        print(f"Possible PINs: {pin_count(digits):,}")
    elif choice == "4":
        # Stretch: brute force. caesar already does the work.
        scrambled = input("Scrambled message: ")
        for key in range(1, 26):
            print(key, caesar(scrambled, key))
    elif choice != "q":
        print(f'"{choice}" is not on the menu. Type 1, 2, 3, 4 or q.')

print("Toolkit closed.")`,
      watch: [
        "ask_number that checks once with if instead of looping with while. It survives one bad answer, then a second one either crashes it or, like -5, goes straight through. Ask: what if they get it wrong twice in a row?",
        "A while loop in ask_number that never asks again inside the loop, so it spins until the editor stops it. Ask: what inside this loop could ever change answer?",
        "count_guesses written as separate ifs with one else at the end. The else belongs to the last if only, so every digit and lowercase letter also counts as a symbol and tiger comes out as 58 ** 5 = 656,356,768. They need elif.",
        "count_guesses that adds to the pool inside the loop (pool = pool + 10). That counts a kind once per character, so 4821 gives 40 ** 4 = 2,560,000. Each kind counts once: keep one variable per kind and add them up after the loop.",
        "Someone asks why tiger7 is pool 36 and not 62. Same rule as Week 4: the pool only holds the kinds of character the password actually uses.",
        "A tool that prints inside the function and returns nothing, so the menu prints None. Ask what the function hands back to the line that called it.",
        "The new elif for choice 3 placed after the else, or the not-on-the-menu message also showing when the user types q. The last branch should be elif choice != \"q\".",
        "After the fix, -3 is turned away as a key. That is correct: the minus sign is not a digit. Key 23 undoes key 3, because 3 + 23 = 26.",
        "Pasted code from an earlier week with the wrong indentation, or using a variable that only existed in the old program. Everything inside a def needs 4 more spaces, and whatever the function needs should come in as a parameter.",
        "Someone will type a huge number, like 100000, into a counting tool, and the editor will stop the run for printing too much. That is a good find. Ask what limit makes sense and where the check belongs: in ask_number, as a highest allowed value.",
        "Check values for the time stretch, at 10 ** 9 guesses a second: tiger7 takes about 2.2 seconds, Tiger7! takes about 64,848 seconds, which is 18 hours, and twelve lowercase letters take about 3 years."
      ]
    }
  }
};
