# Number Guessing Game Session 1: Say hello and take a guess

*Techbase Consultant Services · Session 1 of 4 · Absolute beginner guide*

## What we are building

By the end of these four sessions you will have a game. The computer thinks of a secret number. You guess. The computer says "Too low" or "Too high" until you get it right, and it remembers your best score.

Today is small: we ask for your name and your first guess.

## Set up

**What to do:** Make a folder called `guessing-game`. Open it in VS Code. Create a file called `guess.py`.

**Explanation:** `.py` tells the computer this file is Python.

## Your first lines

Open VS Code, create a file called `guess.py` and type the code below. Type it yourself instead of copying. Your fingers learn faster that way.

```python
name = input("What is your name? ")
print("Welcome,", name)
guess = int(input("Guess a number between 1 and 10: "))
print("You guessed", guess)
```

**What to do:** Run it. In VS Code press the play button at the top right, or open a terminal and type `python guess.py` (on some computers `python3 guess.py`).

**Expectation:** The computer asks your name, greets you, asks for a number and repeats it back.

## What each line does

- `input("...")` shows a question and waits for you to type.
- `name = ...` stores the answer in a **variable** called `name`. A variable is a labelled box.
- `print(...)` shows something on the screen.
- `int(...)` turns text into a whole number. Everything typed with `input` is text until you change it.

## Try it yourself

1. Change the greeting to your own words.
2. Change the range to 1 to 20.
3. Type a word instead of a number when it asks for your guess. What happens? Read the red message. This is called an **error**, and reading errors is a big part of coding. In session 3 we will stop this from crashing the game.

## Session checkpoint

- [ ] My program asks for my name
- [ ] It prints a welcome
- [ ] It repeats my guess back
