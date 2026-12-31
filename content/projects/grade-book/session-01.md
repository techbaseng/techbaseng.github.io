# Grade Book Session 1: Lists and dictionaries

*Techbase Consultant Services · Session 1 of 5 · Beginner guide*

## What we are building

A grade book for a class. You will add students and their scores, see a report with averages and grades, and the program will remember everything.

Everything starts with how we store the data.

## Lists and dictionaries

A **list** holds items in order, for example `[70, 85]`. A **dictionary** holds pairs: a key and a value. Our grade book is a dictionary where each key is a student name and each value is a list of scores.

**What to do:** Make a folder `grade-book` and a file `gradebook.py`. Type this.

```python
students = {"Ada": [70, 85], "Bola": [55, 60, 48]}
print(students["Ada"])
students["Chidi"] = [40]
students["Bola"].append(75)
for name in students:
    print(name, students[name])
```

**Expectation:**

```
[70, 85]
Ada [70, 85]
Bola [55, 60, 48, 75]
Chidi [40]
```

## Understand it

- `students["Ada"]` looks up Ada's scores by her name.
- `students["Chidi"] = [40]` adds a new student.
- `.append(75)` adds a score to the end of a list.
- `for name in students:` loops through the keys (the names).

## Try it yourself

1. Add yourself with three made-up scores.
2. Print only the first score for each student: `students[name][0]`.
3. Print how many students there are with `len(students)`.

## Session checkpoint

- [ ] I can explain a list and a dictionary
- [ ] I can add a student and a score
- [ ] I can loop through a dictionary
