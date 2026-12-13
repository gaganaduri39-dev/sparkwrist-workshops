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
        `animal = "wolf"
color = "red"
print(color + " " + animal)
print("Codename ready")`,
        `food = input("Favorite food? ")
print("I like " + food + " too!")`,
        `digits = int(input("How many digits? "))
print(10 ** digits)`
      ],
      project: `# Codename generator: asks questions and builds a secret agent codename.

print("--- CODENAME GENERATOR ---")
color = input("Favorite color? ")
animal = input("Favorite animal? ")

number = int(input("Favorite number? "))
agent_number = number * 7

codename = color + " " + animal + " " + str(agent_number)

print("Welcome, agent " + codename + "!")`,
      watch: [
        "Missing closing quote or bracket. The error points at that line or the next one.",
        "print(\"color\") with quotes prints the word color. No quotes prints what's in the variable.",
        "Capital letters matter: Print and print are different, and so are Color and color.",
        "Forgetting the space when joining: color + animal gives BlueFox. Add + \" \" + in the middle.",
        "Doing math on text: input() gives a string, so number * 7 without int() prints the text 7 times.",
        "Joining a number to text with + is a TypeError. Wrap the number in str()."
      ]
    },
    2: {
      lab: [
        `age = int(input("How old are you? "))
word = input("Code word: ")
if age >= 13 and word == "sesame":
    print("Access granted")
else:
    print("Access denied")`,
        `secret = 42
guess = int(input("Guess: "))
if guess == secret:
    print("Correct")
elif guess < secret:
    print("Too low")
else:
    print("Too high")`,
        `count = 5
while count > 0:
    print(count)
    count = count - 1
print("Liftoff!")`
      ],
      project: `# Crack the vault: guess the secret code before the vault locks.
import random

secret = random.randint(1, 20)
tries = 0
guess = 0

print("The vault is locked. The code is a number from 1 to 20. You get 5 tries.")

while guess != secret and tries < 5:
    guess = int(input("Your guess: "))
    tries = tries + 1
    if guess < secret:
        print("Too low")
    elif guess > secret:
        print("Too high")

if guess == secret:
    print("You cracked the vault in", tries, "tries!")
else:
    print("The vault is locked. The code was", secret)`,
      watch: [
        "One = where == is needed: if guess = secret: is a SyntaxError.",
        "Forgetting int(): comparing text to a number never matches, so the loop never ends.",
        "Hint lines not indented inside the while loop, so they only run once at the end.",
        "Missing colon after if, elif, else or while.",
        "Infinite loop: press Stop, then check that something inside the loop changes.",
        "Using or where and is needed in the while line: then the loop only stops when BOTH are false.",
        "Printing the win message after the loop without checking: a locked-out player is told they won."
      ]
    },
    3: {
      lab: [
        `word = "CIPHER"
for letter in word:
    print(letter)`,
        `word = "MISSISSIPPI"
count = 0
for letter in word:
    if letter == "S":
        count = count + 1

print(count)`,
        `alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
letter = input("A capital letter: ")
key = 3
spot = alphabet.find(letter)
print(alphabet[(spot + key) % 26])`
      ],
      project: `# Caesar cipher machine: scrambles a message by shifting every letter.
alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

message = input("Message: ").upper()
key = int(input("Key (try 3, or -3 to decrypt): "))

result = ""
for letter in message:
    if letter in alphabet:
        spot = alphabet.find(letter)
        new_spot = (spot + key) % 26
        result = result + alphabet[new_spot]
    else:
        result = result + letter

print("Result:", result)`,
      watch: [
        "Adding the old letter to result and not the shifted one, so the message never changes.",
        "Forgetting % 26: XYZ with key 3 crashes with an IndexError.",
        "Putting print inside the loop, so it prints once per letter. It belongs after the loop.",
        "Typing lowercase without .upper(): find() returns -1 for letters it can't find."
      ]
    },
    4: {
      lab: [
        `def shout(word):
    print(word.upper() + "!")

shout("hello")
shout("python")`,
        `def is_long(password):
    return len(password) >= 12

print(is_long("cat"))
print(is_long("maple-rocket-tiger"))
print(is_long("exactly12chr"))`,
        `def has_number(password):
    for ch in password:
        if ch.isdigit():
            return True
    return False

print(has_number("maple"))
print(has_number("maple7"))`
      ],
      project: `# Password strength checker.
# Only test made-up passwords. Never type a real one.

common = ["password", "123456", "qwerty", "letmein", "iloveyou", "abc123"]

def has_number(password):
    for ch in password:
        if ch.isdigit():
            return True
    return False

def has_capital(password):
    for ch in password:
        if ch.isupper():
            return True
    return False

def score_password(password):
    score = 0
    if len(password) >= 12:
        score = score + 1
    if has_number(password):
        score = score + 1
    if has_capital(password):
        score = score + 1
    if password not in common:
        score = score + 1
    return score

password = input("Type a made-up password: ")
score = score_password(password)
print("Score:", score, "out of 4")
if score <= 1:
    print("Rating: Weak")
elif score <= 3:
    print("Rating: OK")
else:
    print("Rating: Strong")
print("Tip: make it longer. Four random words is a great start.")`,
      watch: [
        "Defining a function but never calling it: nothing happens.",
        "print inside a function where return is needed. Then score = score_password(...) is None.",
        "return False indented inside the for loop, so it stops after the first character.",
        "Step 1 skipped: has_capital still returns False, so nothing ever scores 4.",
        "Remind everyone: made-up passwords only."
      ]
    },
    5: {
      lab: [
        `flags = ["it rushes you", "it offers a prize", "it asks for your password"]

print(len(flags))
for flag in flags:
    print(flag)`,
        `answers = ["fake", "real", "fake", "fake"]
guesses = ["fake", "fake", "fake", "real"]
score = 0
for i in range(len(answers)):
    if guesses[i] == answers[i]:
        score = score + 1
print(score)`
      ],
      project: `# Phishing quiz game: can the player tell real messages from fake ones?
messages = [
    "Your teacher on the class site: the field trip form is due Monday.",
    "FREE GAME COINS!!! Type your password in the next 5 minutes to claim.",
    "Coach: practice is moved to 5:00 today.",
    "Security alert! Your account is locked. Log in at this link to fix it.",
]
answers = ["real", "fake", "real", "fake"]

score = 0
print("--- REAL OR FAKE? ---")

for i in range(len(messages)):
    print()
    print(messages[i])
    guess = input("real or fake? ").lower()
    if guess == answers[i]:
        score = score + 1
        print("Correct!")
    else:
        print("Not quite. It was", answers[i])

print()
print("You got", score, "out of", len(messages))
print("Tip: if a message rushes you, slow down.")`,
      watch: [
        "The two lists are different lengths: IndexError. Count the messages and the answers.",
        "A missing comma between list items joins two messages into one.",
        "The if lines are not indented inside the for loop, so only the last answer is checked.",
        "Students putting real names, numbers or links in their messages. Keep them made up."
      ]
    },
    6: {
      lab: [],
      project: `# My security toolkit: a menu of tools I built.
alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
common = ["password", "123456", "qwerty", "letmein", "iloveyou", "abc123"]

def codename():
    color = input("Favorite color? ")
    animal = input("Favorite animal? ")
    print("Your codename is", (color + " " + animal).upper())

def caesar():
    message = input("Message: ").upper()
    key = int(input("Key: "))
    result = ""
    for letter in message:
        if letter in alphabet:
            result = result + alphabet[(alphabet.find(letter) + key) % 26]
        else:
            result = result + letter
    print("Result:", result)

def password_check():
    password = input("Type a made-up password: ")
    score = 0
    if len(password) >= 12:
        score = score + 1
    for ch in password:
        if ch.isdigit():
            score = score + 1
            break
    for ch in password:
        if ch.isupper():
            score = score + 1
            break
    if password not in common:
        score = score + 1
    print("Score:", score, "out of 4")

choice = ""
while choice != "q":
    print()
    print("--- SECURITY TOOLKIT ---")
    print("1. Codename generator")
    print("2. Caesar cipher")
    print("3. Password checker")
    print("q. Quit")
    choice = input("Pick one: ").lower()
    if choice == "1":
        codename()
    elif choice == "2":
        caesar()
    elif choice == "3":
        password_check()
    elif choice != "q":
        print("That's not on the menu. Type 1, 2, 3 or q.")

print("Stay safe out there!")`,
      watch: [
        "Pasting old code that uses variables defined outside the function (like alphabet). Move those to the top.",
        "Pasted code with the wrong indentation. Everything inside a def needs 4 more spaces.",
        "Typing a letter where the cipher asks for a key crashes it. That's fine to explain, not required to fix.",
        "Students who are behind can present any earlier project. Everybody presents something."
      ]
    }
  }
};
