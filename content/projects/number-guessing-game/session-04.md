# Number Guessing Game Session 4: Functions, play again and a best score

*Techbase Consultant Services · Session 4 of 4 · Absolute beginner guide*

## The finish line

Our game works, but all the code is in one long block. Today we tidy it into **functions**, add "play again" and save your best score in a file.

## Functions

A function is a named recipe. You write it once and use it as often as you like. We will make three:

- `load_best()` reads the best score from a file.
- `save_best(tries)` writes it.
- `play()` plays one round and tells us how many tries it took.

## The finished game

**What to do:** Replace `guess.py` with this. Read each function before you run it.

```python
import random

BEST_FILE = "best.txt"


def load_best():
    """Return the best (lowest) number of tries, or None if there is no record yet."""
    try:
        with open(BEST_FILE) as f:
            return int(f.read().strip())
    except (FileNotFoundError, ValueError):
        return None


def save_best(tries):
    with open(BEST_FILE, "w") as f:
        f.write(str(tries))


def play(max_number=50, max_tries=7):
    """Play one round. Return the tries used, or None if the player ran out of tries."""
    secret = random.randint(1, max_number)
    tries = 0
    while tries < max_tries:
        text = input(f"Guess {tries + 1} of {max_tries} (1 to {max_number}): ")
        if not text.isdigit():
            print("Please type a whole number.")
            continue
        guess = int(text)
        tries += 1
        if guess == secret:
            print(f"Correct! You needed {tries} tries.")
            return tries
        elif guess < secret:
            print("Too low.")
        else:
            print("Too high.")
    print(f"Out of tries. The number was {secret}.")
    return None


def main():
    name = input("What is your name? ").strip().title() or "Player"
    print(f"Welcome, {name}! I am thinking of a number.")
    best = load_best()
    while True:
        if best:
            print(f"Best so far: {best} tries.")
        result = play()
        if result and (best is None or result < best):
            best = result
            save_best(best)
            print("New best score!")
        again = input("Play again? (y/n) ").strip().lower()
        if again != "y":
            print(f"Thanks for playing, {name}!")
            break


if __name__ == "__main__":
    main()
```

**Expectation:** The game asks your name, plays a round, asks to play again and remembers your best score even after you close the program. Look in your folder. A new file called `best.txt` appears after your first win.

## How it works

- `def play(max_number=50, max_tries=7):` makes a function. The values after `=` are **defaults**, used when you do not give your own.
- `return tries` hands a value back to whoever called the function. `return None` (or just `return` at the end) hands back nothing.
- `with open(...) as f:` opens a file and closes it again for you when the block ends.
- `try` and `except` catch a problem instead of crashing. If `best.txt` does not exist yet, we simply start with no record.
- `if __name__ == "__main__":` means "only start the game when this file is run directly".

## Try it yourself

1. Make an easy mode: ask the player to choose a range and pass it into `play(max_number=...)`.
2. Show how many rounds the player has won in this session.
3. Save the best score **per player name** using a dictionary and the `json` module. (You will meet `json` in the Grade Book project.)

## Show it off

Run the game for a friend. Send them the file and ask them to beat your best score.

## Session checkpoint

- [ ] My game uses functions
- [ ] It asks to play again
- [ ] `best.txt` appears and the best score is remembered
- [ ] I can explain what `return` does
