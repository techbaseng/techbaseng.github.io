# To-Do List App Session 3: Tick and delete tasks

*Techbase Consultant Services · Session 3 of 5 · Beginner guide*

## Interaction

Each task needs a checkbox and a delete button. Handling a click on every button one by one would be messy, so we use a clever trick called **event delegation**: one listener on the list works out which button was clicked.

## The new code

**What to do:** Replace `app.js` with this.

```js
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

let tasks = [];

function render() {
  list.textContent = "";
  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.dataset.id = task.id;
    if (task.done) item.classList.add("done");

    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.setAttribute("aria-label", "Mark done");

    const text = document.createElement("span");
    text.className = "text";
    text.textContent = task.text;

    const del = document.createElement("button");
    del.type = "button";
    del.className = "delete";
    del.setAttribute("aria-label", "Delete task");
    del.textContent = "×";

    item.append(box, text, del);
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

list.addEventListener("click", (event) => {
  const item = event.target.closest("li[data-id]");
  if (!item) return;
  const id = Number(item.dataset.id);
  if (event.target.matches(".delete")) {
    tasks = tasks.filter((task) => task.id !== id);
  } else if (event.target.matches("input[type='checkbox']")) {
    const task = tasks.find((t) => t.id === id);
    task.done = event.target.checked;
  } else {
    return;
  }
  render();
});

render();
```

**Expectation:** Each task has a checkbox, its text and a red ×. Tick a task and it gets a line through it. Click × and it disappears.

## Understand it

- Inside `render()` we now build a checkbox, the text and a delete button for every task, then add all three to the `li` with `item.append(...)`.
- `item.dataset.id = task.id` stores the task's id on the element, so we know which task a click belongs to.
- In the click listener, `event.target` is what was clicked. `closest("li[data-id]")` climbs up to the task row. `matches(".delete")` asks "is this the delete button?".
- `tasks.filter((task) => task.id !== id)` makes a new array that leaves out the deleted task.
- `tasks.find(...)` finds the task so we can change `done`.
- After changing the data we call `render()` to redraw. Data first, screen second.

## Try it yourself

1. Add a confirm step: `if (!confirm("Delete this task?")) return;`.
2. Make a new task appear with a yellow flash using a CSS class.
3. Double-click a task to edit it. (A stretch goal. Try `dblclick`.)

## Session checkpoint

- [ ] I can tick and untick tasks
- [ ] I can delete tasks
- [ ] I can explain event delegation in one sentence
