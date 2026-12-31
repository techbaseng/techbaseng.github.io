# Number Guessing Game Session 2: Pick a secret number and give hints

*Techbase Consultant Services · Session 2 of 4 · Absolute beginner guide*

## What we are adding

The game needs a secret number and a way to say "too low" or "too high".

## The random module

Python comes with extra tools you can borrow. Borrowing is called **importing**. We need one called `random`.

**What to do:** Replace the contents of `guess.py` with this.

```python
import random

name = input("What is your name? ").strip().title()
print(f"Welcome, {name}! I am thinking of a number from 1 to 10.")

secret = random.randint(1, 10)
guess = int(input("Your guess: "))

if guess == secret:
    print("Correct!")
elif guess < secret:
    print("Too low.")
else:
    print("Too high.")
print("The number was", secret)
```

**Expectation:** You type a guess. The game says Correct!, Too low or Too high, then tells you the secret number. Run it a few times. The secret changes every time.

## How the decision works

- `if guess == secret:` is true when the numbers match. Notice the **two** equals signs. One `=` stores a value. Two `==` compares.
- `elif guess < secret:` means "otherwise, if it is smaller".
- `else:` means "in every other case".
- The lines under each one are **indented** (4 spaces). Indenting tells Python which lines belong to the decision.
- `f"..."` is an **f-string**. Anything inside `{ }` is replaced by its value.

## Try it yourself

1. Add a fourth message: if the guess is within 2 of the secret, print "So close!". Hint: `abs(guess - secret) <= 2`.
2. Change `.strip().title()` to `.upper()`. What changes in the welcome?

## Session checkpoint

- [ ] The secret changes each time I run it
- [ ] I get Too low, Too high or Correct
- [ ] I can explain the difference between `=` and `==`
