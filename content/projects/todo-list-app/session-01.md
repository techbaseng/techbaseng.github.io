# To-Do List App Session 1: The page and the styles

*Techbase Consultant Services · Session 1 of 5 · Beginner guide*

## What we are building

A small app for your tasks. You will add tasks, tick them off, delete them, filter them and the app will remember them tomorrow.

Today we only build the screen. The buttons will not do anything yet. In the next sessions JavaScript brings them to life.

## Set up

**What to do:** Make a folder `todo-app`, open it in VS Code and create three files: `index.html`, `style.css` and `app.js`.

## The HTML

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My To-Do List</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="app">
    <h1>My To-Do List</h1>
    <form id="task-form" autocomplete="off">
      <label for="task-input" class="sr-only">New task</label>
      <input id="task-input" type="text" placeholder="What needs doing?" maxlength="80" required>
      <button type="submit">Add</button>
    </form>

    <div class="filters" role="group" aria-label="Show tasks">
      <button type="button" data-filter="all" class="is-active">All</button>
      <button type="button" data-filter="active">To do</button>
      <button type="button" data-filter="done">Done</button>
    </div>

    <ul id="task-list"></ul>

    <p class="footer">
      <span id="count">0 tasks left</span>
      <button type="button" id="clear-done" class="link">Clear finished</button>
    </p>
  </main>
  <script src="app.js"></script>
</body>
</html>
```

## Understand it

- The `<form>` holds the text box and the Add button. Pressing Enter also submits it.
- `id="task-list"` is an empty list. JavaScript will fill it.
- Buttons with `data-filter="..."` are the filters. A `data-` attribute lets us store extra information on an element.
- `class="sr-only"` hides the label visually but keeps it for screen readers. Good for accessibility.
- The `<script src="app.js">` tag is at the bottom on purpose, so the page elements exist before the script looks for them.

## The CSS

**What to do:** Put this in `style.css`.

```css
* { box-sizing: border-box; }
body { margin: 0; min-height: 100vh; font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; background: #eef2ff; color: #14213d; padding: 1.25rem; }
.app { max-width: 30rem; margin: 0 auto; background: #fff; border-radius: 16px; padding: 1.5rem; box-shadow: 0 8px 30px rgba(20, 33, 61, .12); }
h1 { margin-top: 0; }
#task-form { display: flex; gap: .5rem; }
#task-input { flex: 1; min-width: 0; padding: .7rem .9rem; border: 2px solid #d5dbe8; border-radius: 10px; font-size: 1rem; }
#task-input:focus { outline: none; border-color: #2457ff; }
button { cursor: pointer; font: inherit; }
#task-form button { padding: .7rem 1.1rem; border: 0; border-radius: 10px; background: #2457ff; color: #fff; font-weight: 700; }
.filters { display: flex; gap: .4rem; margin: 1rem 0; }
.filters button { padding: .35rem .9rem; border: 1px solid #d5dbe8; border-radius: 999px; background: #fff; }
.filters button.is-active { background: #14213d; color: #fff; border-color: #14213d; }
#task-list { list-style: none; margin: 0; padding: 0; display: grid; gap: .5rem; }
#task-list li { display: flex; align-items: center; gap: .6rem; padding: .65rem .8rem; border: 1px solid #e3e8f5; border-radius: 10px; }
#task-list li.done .text { text-decoration: line-through; color: #8a93a6; }
#task-list .text { flex: 1; overflow-wrap: anywhere; }
#task-list input[type="checkbox"] { width: 1.2rem; height: 1.2rem; }
#task-list .delete { border: 0; background: none; color: #c23b3b; font-size: 1.2rem; line-height: 1; padding: .2rem .4rem; }
.footer { display: flex; justify-content: space-between; align-items: center; color: #5c677d; margin-bottom: 0; }
.link { border: 0; background: none; color: #2457ff; text-decoration: underline; }
.empty { color: #8a93a6; text-align: center; padding: 1rem; border: 0 !important; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
```

**Expectation:** Open the page with Live Server. You see a white card with a title, a text box, an Add button, three filter buttons and "0 tasks left". Nothing works yet.

## Try it yourself

1. Change the accent colour `#2457ff` everywhere to a colour you like.
2. Change the page title and heading.
3. Open the phone view in Chrome developer tools. Does it fit?

## Session checkpoint

- [ ] The page looks like the picture in my head
- [ ] `app.js` exists (it can be empty)
- [ ] It fits a phone
