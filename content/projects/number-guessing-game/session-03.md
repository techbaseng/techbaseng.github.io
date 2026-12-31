# Number Guessing Game Session 3: Keep guessing with a loop

*Techbase Consultant Services · Session 3 of 4 · Absolute beginner guide*

## The problem

One guess is not much of a game. We want many guesses, but only a limited number. That is a job for a **loop**.

## The while loop

A `while` loop repeats its indented lines for as long as its condition is true.

**What to do:** Replace `guess.py` with this version. The new parts are the `tries` counter and the `while` loop.

```python
import random

name = input("What is your name? ").strip().title()
print(f"Welcome, {name}! I am thinking of a number from 1 to 50.")

secret = random.randint(1, 50)
max_tries = 7
tries = 0

while tries < max_tries:
    text = input(f"Guess {tries + 1} of {max_tries}: ")
    if not text.isdigit():
        print("Please type a whole number.")
        continue
    guess = int(text)
    tries += 1
    if guess == secret:
        print(f"Correct! You needed {tries} tries.")
        break
    elif guess < secret:
        print("Too low.")
    else:
        print("Too high.")
else:
    print(f"Out of tries. The number was {secret}.")
```

**Expectation:** You get up to 7 guesses. A wrong guess gives a hint and the game asks again. Typing letters no longer crashes the game.

## What is new

- `tries = 0` starts a counter. `tries += 1` adds one to it.
- `text.isdigit()` is true only when the text is all digits. We check it before turning the text into a number, so a word cannot crash the game.
- `continue` jumps back to the top of the loop without counting a try.
- `break` leaves the loop early. We use it when the player wins.
- The `else` after `while` runs only if the loop ended **without** a `break`, which means the player ran out of tries.

## Try it yourself

1. Change `max_tries` to 5 for a harder game.
2. Change the range to 1 to 100. How many tries do you really need? A clever player can always win in 7. Can you work out the trick? (Hint: guess the middle each time.)

## Session checkpoint

- [ ] I get many guesses in one run
- [ ] Typing a word does not crash the game
- [ ] The game ends when I win or run out of tries
