# Grade Book Session 4: Save and load with JSON

*Techbase Consultant Services · Session 4 of 5 · Beginner guide*

## Why data disappears

Right now, every time you close the program the grades vanish. A **file** keeps them. We use a format called **JSON**, which Python can read and write in one line.

## The finished storage code

**What to do:** Replace `gradebook.py` with this. Notice `import json` at the top and the two new functions `load` and `save`.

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


book = load()
add_score(book, "Ada", 70)
save(book)
report(book)
```

**Expectation:** Run it once. A new file called `grades.json` appears in your folder. Run it again and Ada's list grows, because the data was loaded from the file.

**Explanation:** Open `grades.json` in VS Code. It looks like a dictionary, because that is what it is.

## Understand it

- `open(FILE)` opens the file for reading. `open(FILE, "w")` opens it for writing and replaces what was there.
- `json.load(f)` turns the file's text into a dictionary. `json.dump(book, f, indent=2)` does the opposite and indents it so people can read it.
- `try ... except FileNotFoundError` handles the very first run, when the file does not exist yet.

## Try it yourself

1. Delete `grades.json`. Run again. The program starts fresh without crashing.
2. Change `FILE` to `"term1.json"` to keep a separate grade book for a different term.

## Session checkpoint

- [ ] `grades.json` appears
- [ ] The data is still there after I run the program again
- [ ] I can explain what `try` and `except` are for
