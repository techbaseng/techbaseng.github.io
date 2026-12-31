# Grade Book Session 3: Letter grades and a neat report

*Techbase Consultant Services · Session 3 of 5 · Beginner guide*

## From numbers to grades

An average of 77.5 is useful, but a report with grades and a top student is better.

## The grade function and the report

**What to do:** Replace `gradebook.py` with this. The two new functions are `letter` and `report`.

```python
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


book = {}
add_score(book, "Ada", 70)
add_score(book, "Ada", 85)
add_score(book, "Bola", 55)
report(book)
```

**Expectation:**

```
Name        Scores  Average  Grade
Ada         2          77.5  A
Bola        1          55.0  C
Top student: Ada (77.5)
```

## Understand it

- `letter(avg)` checks from the highest grade downward. As soon as one `if` matches, `return` ends the function, so we do not need `elif`.
- The scale is a typical Nigerian school scale. Change the numbers to match your own school.
- `f"{name:<12}"` pads the name to 12 characters, left-aligned. `>9.1f` right-aligns a decimal number with one place. This is what makes the columns line up.
- `max(book, key=lambda n: average(book[n]))` finds the student with the highest average. A `lambda` is a tiny function written on one line.

## Try it yourself

1. Add a column that shows each student's highest score.
2. Change the scale so 75 and above is an A.
3. Print a message under the table: "Class average: ..." using every score.

## Session checkpoint

- [ ] My report lines up in columns
- [ ] Grades match my scale
- [ ] The top student is shown
