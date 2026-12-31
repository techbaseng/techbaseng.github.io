# To-Do List App Session 5: Filters, the counter and the finished app

*Techbase Consultant Services · Session 5 of 5 · Beginner guide*

## The last pieces

The page already has three filter buttons, a counter and a "Clear finished" button. Now we connect them.

## The complete app

**What to do:** Replace `app.js` with this final version.

```js
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const count = document.getElementById("count");
const clearDone = document.getElementById("clear-done");
const filterButtons = document.querySelectorAll("[data-filter]");

const STORAGE_KEY = "my-todo-list";
let tasks = loadTasks();
let filter = "all";

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render() {
  list.textContent = "";
  const shown = tasks.filter((task) => {
    if (filter === "active") return !task.done;
    if (filter === "done") return task.done;
    return true;
  });

  if (shown.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "Nothing here yet.";
    list.appendChild(empty);
  }

  shown.forEach((task) => {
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

  const left = tasks.filter((task) => !task.done).length;
  count.textContent = left + (left === 1 ? " task left" : " tasks left");
  filterButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === filter);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  tasks.push({ id: Date.now(), text: value, done: false });
  input.value = "";
  saveTasks();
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
  saveTasks();
  render();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filter = button.dataset.filter;
    render();
  });
});

clearDone.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.done);
  saveTasks();
  render();
});

render();
```

**Expectation:** The counter says how many tasks are left. The **All / To do / Done** buttons filter the list and the active one is highlighted. "Clear finished" removes every ticked task. An empty list shows "Nothing here yet."

## Understand it

- `filter` is a variable that remembers which button is active. `render()` uses `tasks.filter(...)` to pick which tasks to show.
- `classList.toggle("is-active", true or false)` adds or removes a class depending on the condition. We use it to highlight the active filter.
- `left === 1 ? " task left" : " tasks left"` is a **conditional expression**: a one-line if/else.
- The data (`tasks`) always holds every task. The filter only changes what is drawn.

## Test like a programmer

1. Add three tasks and tick one. Does the counter say 2?
2. Click **Done**. Only the ticked task shows.
3. Click **Clear finished**. Does it disappear from **All**?
4. Refresh. Is everything still right?
5. Type `<b>test</b>` as a task. It should show those exact letters.

## Make it yours

1. Add a due date to each task.
2. Add a priority (low, medium, high) with a coloured dot.
3. Add a dark mode button that saves your choice in localStorage.

## Publish it

Upload `index.html`, `style.css` and `app.js` to a GitHub repository and turn on GitHub Pages, as in the Portfolio Page project. Open the link on your phone and install it as a shortcut.

## Session checkpoint

- [ ] Filters, counter and Clear finished all work
- [ ] My app is published
- [ ] I tried at least one "make it yours" idea
