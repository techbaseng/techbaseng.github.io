# To-Do List App Session 4: Remember your tasks

*Techbase Consultant Services · Session 4 of 5 · Beginner guide*

## The problem

Refresh the page and your tasks vanish. The browser can keep small amounts of data for your page. It is called **localStorage**, and it stores text.

## The new code

**What to do:** Replace `app.js` with this. The new parts are `loadTasks`, `saveTasks` and the `saveTasks();` lines.

```js
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

const STORAGE_KEY = "my-todo-list";
let tasks = loadTasks();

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

render();
```

**Expectation:** Add a few tasks, then refresh the page, or close the tab and open it again. Your tasks are still there.

## Understand it

- `JSON.stringify(tasks)` turns the array into text. `JSON.parse(...)` turns the text back into an array.
- `localStorage.getItem("my-todo-list")` reads. `setItem` writes. The first argument is the **key**, a name for your data.
- `try ... catch` stops the app from breaking if the stored text is damaged. `Array.isArray(saved)` checks we really got a list.
- We call `saveTasks()` right before every `render()` that follows a change.

## Look at your saved data

**What to do:** In Chrome press F12, open the **Application** tab, then **Local Storage** and click your page. You can see `my-todo-list` and its text. Delete it and refresh to start fresh.

**Explanation:** localStorage belongs to one browser on one device. Your friend will not see your tasks. Real apps with accounts store data on a server. That is what Firebase does in the QuizMaster project.

## Try it yourself

1. Change the key to `"school-tasks"` and see the old tasks disappear. Change it back.
2. Add a "Delete everything" button.

## Session checkpoint

- [ ] My tasks survive a refresh
- [ ] I found my data in the Application tab
- [ ] I can say why we use `JSON.stringify`
