# Grade Book Session 2: Functions: add a score and find an average

*Techbase Consultant Services · Session 2 of 5 · Beginner guide*

## Why functions

Soon we will add scores from a menu, from a file and from tests. If the "add a score" steps live in a function, we write them once.

## Two functions

**What to do:** Replace the code with this.

```python
def add_score(book, name, score):
    book.setdefault(name, []).append(score)


def average(scores):
    return sum(scores) / len(scores) if scores else 0


book = {}
add_score(book, "Ada", 70)
add_score(book, "Ada", 85)
add_score(book, "Bola", 55)
for name in book:
    print(name, round(average(book[name]), 1))
```

**Expectation:**

```
Ada 77.5
Bola 55.0
```

## Understand it

- `def add_score(book, name, score):` takes three **parameters**.
- `book.setdefault(name, [])` gives back the student's list, or creates an empty one the first time we see the name. `.append(score)` then adds the score.
- `sum(scores) / len(scores)` is the average. The `if scores else 0` part stops a crash when the list is empty, because you cannot divide by zero.
- `round(x, 1)` rounds to one decimal place.

## Try it yourself

1. Write `highest(scores)` that returns the biggest score. Hint: `max(scores)`.
2. Write `passed(avg)` that returns `True` when the average is 40 or more.

## Session checkpoint

- [ ] `add_score` and `average` work
- [ ] I can say what a parameter is
- [ ] I can say what `return` does
