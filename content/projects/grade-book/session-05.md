# Grade Book Session 5: A menu and the finished program

*Techbase Consultant Services · Session 5 of 5 · Beginner guide*

## Putting it all together

You will now wrap everything in a text menu that keeps running until you quit. You will also protect the program from bad input: a score of 500, or a word instead of a number.

## The complete program

**What to do:** Replace `gradebook.py` with this final version.

```python
import json

FILE = "grades.json"


def load():
    """Read the grade book from the file. Start empty if there is no file yet."""
    try:
        with open(FILE) as f:
            return json.load(f)
    except FileNotFoundError:
        return {}


def save(book):
    with open(FILE, "w") as f:
        json.dump(book, f, indent=2)


def add_score(book, name, score):
    book.setdefault(name, []).append(score)


def average(scores):
    return sum(scores) / len(scores) if scores else 0


def letter(avg):
    """A typical Nigerian school scale. Change the numbers to match your school."""
    if avg >= 70:
        return "A"
    if avg >= 60:
        return "B"
    if avg >= 50:
        return "C"
    if avg >= 45:
        return "D"
    if avg >= 40:
        return "E"
    return "F"


def report(book):
    if not book:
        print("No students yet.")
        return
    print(f"{'Name':<12}{'Scores':<6}{'Average':>9}  Grade")
    for name in sorted(book):
        avg = average(book[name])
        print(f"{name:<12}{len(book[name]):<6}{avg:>9.1f}  {letter(avg)}")
    top = max(book, key=lambda n: average(book[n]))
    print(f"Top student: {top} ({average(book[top]):.1f})")


def ask_score():
    while True:
        text = input("Score (0 to 100): ").strip()
        try:
            score = float(text)
        except ValueError:
            print("Please type a number.")
            continue
        if 0 <= score <= 100:
            return score
        print("The score must be between 0 and 100.")


def main():
    book = load()
    while True:
        print("\n1) Add a score  2) Show report  3) Remove a student  4) Quit")
        choice = input("Choose: ").strip()
        if choice == "1":
            name = input("Student name: ").strip().title()
            if not name:
                print("A name is needed.")
                continue
            add_score(book, name, ask_score())
            save(book)
            print("Saved.")
        elif choice == "2":
            report(book)
        elif choice == "3":
            name = input("Student name: ").strip().title()
            if book.pop(name, None) is None:
                print("No student with that name.")
            else:
                save(book)
                print("Removed.")
        elif choice == "4":
            print("Goodbye!")
            break
        else:
            print("Please choose 1, 2, 3 or 4.")


if __name__ == "__main__":
    main()
```

**Expectation:**

```
1) Add a score  2) Show report  3) Remove a student  4) Quit
Choose:
```

Add some scores, show the report, remove a student and quit. Run the program again and your data is still there.

## Understand it

- `ask_score()` keeps asking until the score is a number from 0 to 100. A `while True` loop plus `return` is a handy pattern for "ask until it is right".
- `float(text)` raises a `ValueError` if the text is not a number. `try/except` catches it and we ask again.
- `book.pop(name, None)` removes a student, and returns `None` when the name was not there.
- `main()` is the menu loop. `break` leaves the loop when you choose 4.

## Test like a programmer

Try to break your own program on purpose:

1. Choose option 7.
2. Enter a score of `abc`, `-5` and `101`.
3. Add a student with an empty name.
4. Show the report with no students.

Every one of these should give a friendly message and not a crash.

## Make it yours

1. Add a "Rename a student" option.
2. Add subjects: store scores as `{"Maths": [70, 80], "English": [65]}` for each student.
3. Add a "Top 3 students" option.

## Show it off

Present the grade book to someone at home. Explain what a dictionary is and why the data is saved in a file.

## Session checkpoint

- [ ] My menu works and quits properly
- [ ] Bad input gives a message and not a crash
- [ ] My data is saved and loaded
- [ ] I tried at least one "make it yours" idea
