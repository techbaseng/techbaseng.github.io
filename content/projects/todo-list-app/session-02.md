# To-Do List App Session 2: Add tasks with JavaScript

*Techbase Consultant Services · Session 2 of 5 · Beginner guide*

## The big idea

The app keeps its tasks in an **array** (a list). Every time something changes, we change the array and then redraw the list on the screen. Data first, screen second. Keep this idea and every app gets easier.

## Your first JavaScript

**What to do:** Type this in `app.js`.

```js
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

let tasks = [];

function render() {
  list.textContent = "";
  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.textContent = task.text;
    list.appendChild(item);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  tasks.push({ id: Date.now(), text: value, done: false });
  input.value = "";
  render();
});

render();
```

**Expectation:** Type a task, press Enter or click Add. The task appears in the list and the text box empties.

## Understand it

- `document.getElementById("task-form")` finds an element by its `id`. We store it in a `const` (a value that never gets reassigned).
- `let tasks = []` is our data. `let` is used because we will replace it later.
- `render()` clears the list and draws every task again. `document.createElement("li")` makes a new element and `appendChild` puts it on the page.
- `textContent` puts plain text in an element. It is **safe**: if someone types `<b>hello</b>` they see those exact characters, not bold text. Using `innerHTML` instead can let strangers run code on your page.
- `event.preventDefault()` stops the form from reloading the page.
- `value.trim()` removes spaces at the start and end. `if (!value) return;` ignores empty tasks.
- Each task is an **object**: `{ id, text, done }`. `Date.now()` gives a number that is different every millisecond, so it makes a good unique id.

## Try it yourself

1. Add a `console.log(tasks)` inside the submit handler. Open Chrome's Console (F12) and look at your data growing.
2. Stop tasks longer than 80 characters with an `if` and a message.
3. Make new tasks appear at the top using `unshift` instead of `push`.

## Session checkpoint

- [ ] I can add tasks
- [ ] Empty tasks are ignored
- [ ] I can explain why we redraw the list from the data
