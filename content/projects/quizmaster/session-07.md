# QuizMaster Session 7: Question Editor

*Techbase Consultant Services · Session 7 of 12 · Absolute-beginner guide*

## How This Guide Teaches You

Every piece of the app is built in tiny steps. Each step has three parts:

1. **Expectation:** what we want to achieve next, and why.
2. **Code:** the code so far. Lines you already typed stay. The newest lines are the new ones.
3. **Explanation:** what each new line means, so you understand it the moment you type it.

Type every line yourself. The complete finished files are at the very bottom so you can check your work.

## What You Will Build

Right now only you can add questions, by editing the code. In this session you build a **Question Editor**: a form inside the app where anyone can type a question, four options, the correct answer, a category and a difficulty, and press Save. The new question is **saved in the browser** so it is still there after a refresh. It also appears in the quiz and in the category buttons automatically.

## What You Need First

- VS Code with Live Server, Chrome, and GitHub Desktop with the `quizmaster` repository cloned.
- Your finished Session 6 files.

## Quick Recap of Session 6 (10 minutes)

Answer from memory, then check yourself against the Session 6 guide:

1. Why do we keep both `questions` and `activeQuestions`?
2. What happens if a category and difficulty combination has no questions, and which line handles it?
3. Why do we store the best score as a percentage now?

Also check your homework: at least 3 categories with 2 questions at every difficulty (about 18 questions), and play one category on your phone.

Now think: *how could a player add a question without opening VS Code?* The answer is a form inside the app.

## Part 1: Meet the Two New Ideas

Read these before you type. You will meet each again in the code.

- **`localStorage` only stores text.** In Session 5 a number turned into text automatically. A list of question objects cannot. So `JSON.stringify` turns the list into text for saving, and `JSON.parse` turns the text back into a list when loading. Think of writing a list in a notebook and reading it back later.
- **Validation** means checking what the player typed before saving it. If anything is missing, show a friendly message and stop.

**Quick console demo.** Type these lines one at a time and read each result:

```js
const demo = JSON.stringify(questions[0]);
demo
typeof demo
JSON.parse(demo)
```

**Explanation:** `JSON.stringify(questions[0])` turns the first question into one long piece of text. Typing `demo` shows it. `typeof demo` asks “what kind of thing is this?” and answers `"string"` (text). `JSON.parse(demo)` turns the text back into a real question object.

## Part 2: Build the Editor Screen in HTML

Open `index.html`. We build the form one field at a time.

### 2.1 A button on the Home screen

**Expectation:** The player needs a way to open the editor. Add a button under the Start Quiz button in the Home screen.

```html
<button id="start-btn">Start Quiz</button>
<button id="editor-btn">Question Editor</button>
```

**Explanation:** The new line is the second one. It is a normal button with an id, so JavaScript can open the editor when it is clicked.

### 2.2 The editor screen and the question box

**Expectation:** A new hidden screen, starting with a box where the player types the question. Add this after the Setup screen.

```html
<!-- Editor screen -->
<section id="editor-screen" class="screen">
  <h2>Question Editor</h2>

  <div class="editor-field">
    <label for="new-question">Question</label>
    <input type="text" id="new-question" placeholder="Type your question">
  </div>
```

**Explanation:**

- The `div` with the class `editor-field` is a wrapper that groups one label and one box, so CSS can style every field the same way.
- `<label for="new-question">` is the text that names the box. `for="new-question"` ties it to the input with that id. This means tapping the label puts the cursor in the box, which matters on phones.
- `<input type="text" ...>` makes a one-line text box. It has no closing tag. `id="new-question"` is how JavaScript will find it. `placeholder` is grey hint text that disappears when the player starts typing.

### 2.3 The four options

**Expectation:** Four text boxes for the four answers.

```html
  <div class="editor-field">
    <label for="new-option-0">Option A</label>
    <input type="text" id="new-option-0">
  </div>
```

**Explanation:** The same pattern for the first option. Notice the id ends in `0`. The quiz counts positions from 0, so Option A is position 0.

```html
  <div class="editor-field">
    <label for="new-option-0">Option A</label>
    <input type="text" id="new-option-0">
  </div>
  <div class="editor-field">
    <label for="new-option-1">Option B</label>
    <input type="text" id="new-option-1">
  </div>
  <div class="editor-field">
    <label for="new-option-2">Option C</label>
    <input type="text" id="new-option-2">
  </div>
  <div class="editor-field">
    <label for="new-option-3">Option D</label>
    <input type="text" id="new-option-3">
  </div>
```

**Explanation:** Three more copies of the pattern, with ids ending in 1, 2 and 3. The ids are numbered on purpose: later a loop will build each id (`new-option-0`, `new-option-1` ...) instead of us repeating the same line four times.

### 2.4 The correct answer

**Expectation:** A drop-down menu where the player picks which option is correct.

```html
  <div class="editor-field">
    <label for="new-answer">Correct answer</label>
    <select id="new-answer">
      <option value="0">A</option>
      <option value="1">B</option>
      <option value="2">C</option>
      <option value="3">D</option>
    </select>
  </div>
```

**Explanation:**

- `<select>` makes a drop-down menu. Each `<option>` is one choice.
- The words between the `option` tags (A, B, C, D) are what the player sees. The `value` is what JavaScript reads. The value of each choice is the **position number** the quiz uses: A says 0, B says 1, and so on.

### 2.5 The category

**Expectation:** A box for the category that also suggests the existing ones, so players do not create `Science` and `science` by accident.

```html
  <div class="editor-field">
    <label for="new-category">Category</label>
    <input type="text" id="new-category" list="category-list"
           placeholder="Pick one or type a new one">
    <datalist id="category-list"></datalist>
  </div>
```

**Explanation:** `list="category-list"` connects the text box to a `<datalist>` with that id. A datalist offers suggestions as the player types. It is empty in the HTML: JavaScript will fill it with the existing categories. The player can pick a suggestion or type a brand-new category.

### 2.6 The difficulty

**Expectation:** Another drop-down.

```html
  <div class="editor-field">
    <label for="new-difficulty">Difficulty</label>
    <select id="new-difficulty">
      <option value="easy">Easy</option>
      <option value="medium">Medium</option>
      <option value="hard">Hard</option>
    </select>
  </div>
```

**Explanation:** The `value` is the lowercase word the data uses (`"easy"`), while the player sees a capital letter. That keeps the saved data consistent with the questions you wrote by hand.

### 2.7 Message, buttons, and the list of my questions

**Expectation:** A place for messages, the Save and Back buttons, and a list of the player’s own questions. Then close the section.

```html
  <p id="editor-message"></p>
  <button id="save-question-btn">Save Question</button>
  <button id="editor-back-btn">Back</button>

  <h3>My Questions</h3>
  <ul id="custom-list"></ul>
</section>
```

**Explanation:** `editor-message` is an empty paragraph for “Question saved!” or an error. `<ul>` is an **unordered list** (bullets). It is empty: JavaScript will add one `<li>` (list item) for each custom question. `</section>` closes the Editor screen.

## Part 3: Style the Form

Add these rules at the end of `css/style.css`.

### 3.1 The field wrapper and labels

**Expectation:** Left-aligned fields, with the label sitting above its box.

```css
.editor-field {
  text-align: left;
  margin-bottom: 12px;
}

.editor-field label {
  display: block;
  font-weight: bold;
  margin-bottom: 4px;
}
```

**Explanation:** We override the centred text of the page for the form. `.editor-field label` means “a label inside an editor field”. `display: block;` puts the label on its own line above the box, and `font-weight: bold;` makes it stand out.

### 3.2 The boxes

**Expectation:** Full-width boxes with comfortable size and a purple outline when the player is typing in one.

```css
.editor-field input,
.editor-field select {
  width: 100%;
  padding: 10px;
  font-size: 1rem;
  border: 2px solid #ccc;
  border-radius: 8px;
}
```

**Explanation:** The comma lets one rule style two things: every `input` and every `select` inside an editor field. `width: 100%;` fills the card. `font-size: 1rem;` is important: smaller text in an input makes some phones zoom in when it is tapped. `#ccc` is a light grey outline.

```css
.editor-field input:focus,
.editor-field select:focus {
  border-color: var(--primary);
  outline: none;
}
```

**Explanation:** `:focus` means “the box the player is typing in right now”. Its outline turns purple. `outline: none;` removes the browser’s default glow, which we replaced with our own purple border.

### 3.3 Messages and the list

**Expectation:** Red and green messages, and a tidy list.

```css
.msg-error {
  color: var(--wrong);
}

.msg-ok {
  color: var(--correct);
}

#custom-list {
  text-align: left;
  padding-left: 20px;
}

#custom-list li {
  margin-bottom: 6px;
}
```

**Explanation:** `.msg-error` and `.msg-ok` are two classes JavaScript will switch between, turning a message red or green. `#custom-list` aligns the bullets left and indents them 20 pixels. `#custom-list li` means “each list item inside it” and adds a small gap under each.

## Part 4: The JavaScript

Open `js/app.js`. Keep everything from Session 6. Build in stages and test after each one.

### 4.1 Saving and loading the player’s own questions

**Expectation:** Make a place for the player’s own questions, and two functions that save them to the browser’s notebook and read them back. Add this below the best score functions.

```js
// ----- Custom questions (saved in the browser) -----
const CUSTOM_KEY = "quizmasterCustomQuestions";
let customQuestions = [];
```

**Explanation:**

- `CUSTOM_KEY` is the name of the note we will keep in `localStorage`. It is a `const` in capital letters because it never changes. Using one constant means we cannot mistype the name in two places.
- `customQuestions` is an empty list for the **player’s own** questions only. Your built-in questions stay in `questions`. After this session `questions` holds **all** questions (built-in and custom) and `customQuestions` holds only the ones we need to save.

```js
function saveCustomQuestions() {
  localStorage.setItem(CUSTOM_KEY, JSON.stringify(customQuestions));
}
```

**Explanation:** `JSON.stringify(customQuestions)` turns the list into text. `localStorage.setItem(CUSTOM_KEY, ...)` writes that text into the notebook under our note name. Remember: the notebook can only hold text.

```js
function loadCustomQuestions() {
  const saved = localStorage.getItem(CUSTOM_KEY);
  if (saved === null) {
    return;
  }
}
```

**Explanation:** Read the note. If nothing was ever saved, `getItem` gives back `null`, and `return;` stops the function. There is nothing to load.

```js
function loadCustomQuestions() {
  const saved = localStorage.getItem(CUSTOM_KEY);
  if (saved === null) {
    return;
  }
  customQuestions = JSON.parse(saved);
  customQuestions.forEach(function (q) {
    questions.push(q);
  });
}
```

**Explanation:**

- `JSON.parse(saved)` turns the saved text back into a real list of question objects.
- The `forEach` goes through them and `questions.push(q)` adds each one to the main `questions` list, so they join the quiz and the category buttons.
- Both lists hold the **same objects**, not copies. A change to one question is seen in both lists. We rely on this later for deleting.

### 4.2 Helper functions for the editor screen

**Expectation:** Three small helpers: show a message, fill the category suggestions, and show the player’s question list. Add them above `getFilteredQuestions`.

```js
// ----- Editor screen -----
function showEditorMessage(text, isOk) {
  const message = document.getElementById("editor-message");
  message.textContent = text;
}
```

**Explanation:** The function receives the words to show (`text`) and a yes-or-no flag (`isOk`). It finds the message paragraph and writes the words in it.

```js
function showEditorMessage(text, isOk) {
  const message = document.getElementById("editor-message");
  message.textContent = text;
  if (isOk) {
    message.className = "msg-ok";
  } else {
    message.className = "msg-error";
  }
}
```

**Explanation:** `className` sets **all** the classes on an element at once. If `isOk` is true we use the green class, otherwise the red class. So one function can show both success and error messages.

```js
function refreshCategoryList() {
  const list = document.getElementById("category-list");
  list.innerHTML = "";
  getCategories().forEach(function (name) {
    const option = document.createElement("option");
    option.value = name;
    list.appendChild(option);
  });
}
```

**Explanation:** Empty the `datalist`, then for each category name (from your `getCategories` function) create an `<option>`, give it the name as its `value`, and add it to the list. These are the suggestions the player sees when typing a category.

```js
function renderCustomList() {
  const list = document.getElementById("custom-list");
  list.innerHTML = "";

  if (customQuestions.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No questions of your own yet.";
    list.appendChild(empty);
    return;
  }
}
```

**Explanation:** Empty the `ul`. If the player has no questions yet, make one list item with a friendly message, add it, and `return` to stop.

```js
  customQuestions.forEach(function (q) {
    const item = document.createElement("li");
    item.textContent = `${q.question} (${q.category}, ${q.difficulty})`;
    list.appendChild(item);
  });
}
```

**Explanation:** Otherwise, for each custom question, create a list item with text such as “What is 2 + 2? (Maths, easy)” and add it to the list. This closes the `renderCustomList` function.

### 4.3 Save a new question (the heart of the session)

**Expectation:** Read the form, check it, build a question object, and store it. We write it in small pieces. Place it below `renderCustomList`.

```js
function saveNewQuestion() {
  const text = document.getElementById("new-question").value.trim();
  const category = document.getElementById("new-category").value.trim();
  const difficulty = document.getElementById("new-difficulty").value;
  const answer = Number(document.getElementById("new-answer").value);
}
```

**Explanation:**

- `.value` reads what is typed in a box, or what is chosen in a drop-down.
- `.trim()` removes spaces at the start and end. A box with only spaces then counts as empty.
- `difficulty` needs no trim because it comes from a drop-down.
- `Number(...)` turns the drop-down’s text `"2"` into the real number `2`, which the quiz needs for the comparison `chosenIndex === correctIndex`.

```js
  const options = [];
  for (let i = 0; i < 4; i++) {
    options.push(document.getElementById(`new-option-${i}`).value.trim());
  }
```

**Explanation:** `const options = [];` is an empty list. The `for` loop runs 4 times, with `i` being 0, 1, 2, then 3 (the loop stops when `i < 4` becomes false). Each time, the backtick string `` `new-option-${i}` `` builds an id: `new-option-0`, `new-option-1` and so on. We read that box, trim it, and `push` the text onto the list. That is why we numbered the ids: one loop instead of four copies.

```js
  // Validate: nothing may be empty
  if (text === "" || category === "" || options.includes("")) {
    showEditorMessage("Please fill in every box.", false);
    return;
  }
```

**Explanation:** **Validation** means checking before saving. `||` means “or”: stop if the question is empty, **or** the category is empty, **or** any option is empty (`options.includes("")` asks “is there an empty text in the list?”). If so, show a red message and `return` so nothing is saved. Try typing only spaces later: `trim` turns that into empty, so it is caught.

```js
  const newQuestion = {
    category: category,
    difficulty: difficulty,
    question: text,
    options: options,
    answer: answer
  };
```

**Explanation:** We build a question object in the exact same shape as the ones in `questions.js`. In `category: category`, the first word is the property name and the second is our variable holding the value.

```js
  customQuestions.push(newQuestion);
  questions.push(newQuestion);
  saveCustomQuestions();
```

**Explanation:** Add the new question to both lists (the player’s own list, and the main list so it can be played right away), then save the player’s own list to the notebook.

```js
  // Clear the form and refresh the screen
  document.getElementById("new-question").value = "";
  document.getElementById("new-category").value = "";
  for (let i = 0; i < 4; i++) {
    document.getElementById(`new-option-${i}`).value = "";
  }
  document.getElementById("new-answer").value = "0";
  document.getElementById("new-difficulty").value = "easy";

  refreshCategoryList();
  renderCustomList();
  showEditorMessage("Question saved!", true);
}
```

**Explanation:** Setting `.value = ""` empties a box. The loop empties the four option boxes. The two drop-downs go back to their first choice. Then we refresh the category suggestions (a brand-new category will appear), refresh the list, and show a green “Question saved!”. The final `}` closes the function.

### 4.4 Connect the buttons and load the saved questions

**Expectation:** Make the three editor buttons work, and load saved questions as soon as the page opens. Add the handlers under the other button handlers.

```js
document.getElementById("editor-btn").addEventListener("click", function () {
  refreshCategoryList();
  renderCustomList();
  document.getElementById("editor-message").textContent = "";
  showScreen("editor-screen");
});
```

**Explanation:** Opening the editor refreshes the category suggestions and the list, clears any old message, and shows the screen.

```js
document.getElementById("save-question-btn").addEventListener("click", saveNewQuestion);

document.getElementById("editor-back-btn").addEventListener("click", function () {
  showScreen("home-screen");
});
```

**Explanation:** Save runs `saveNewQuestion` (no brackets, so it runs on click). Back shows the Home screen.

Finally, change the last lines of the file (“Run when the page opens”) to:

```js
// ----- Run when the page opens -----
loadCustomQuestions();
showBestOnHome();
```

**Explanation:** `loadCustomQuestions();` is the new line. It runs once when the page opens, adding the saved questions to `questions` before anything else needs them. Call it **only once**, or your questions will appear twice.

## Part 5: Play-Test and Look Inside the Notebook

1. Open the editor and press Save with empty boxes. The red message should appear. Try again with spaces only.
2. Add a real question in a **new** category (for example `Football`). The green “Question saved!” message appears and the question shows in the list.
3. Go Back, then Start Quiz. The new category should be among the category buttons. Play it.
4. **Refresh the page.** Your question should still be there. Where is it stored? (In the browser’s notebook, `localStorage`.)
5. Press F12, open the **Application** tab, then **Local Storage**, and open the key `quizmasterCustomQuestions`. You will see your question as text (JSON). Find the `question`, `options`, and `answer` inside it.

## Part 6: Try One Without Help

Add a **Delete** button next to each custom question in the “My Questions” list.

1. In `renderCustomList`, create a button for each question (`createElement`, text “Delete”) and add it to the list item.
2. Give the button a click handler that calls a new function `deleteCustomQuestion(q)`.
3. In `deleteCustomQuestion`, remove the question from **both** arrays (hint: `indexOf` finds its position and `splice(position, 1)` removes it), then call `saveCustomQuestions()`, `renderCustomList()`, and `refreshCategoryList()`.
4. Optional: style it with a red `.delete-btn` class.

**Challenges:**

- Ask “Are you sure?” with `confirm(...)` before deleting.
- Refuse to save a question whose four options are not all different.

**Answer (look only after you have tried):**

```js
// Inside renderCustomList, inside the forEach:
const delBtn = document.createElement("button");
delBtn.textContent = "Delete";
delBtn.classList.add("delete-btn");
delBtn.addEventListener("click", function () {
  deleteCustomQuestion(q);
});
item.appendChild(delBtn);

// New function
function deleteCustomQuestion(q) {
  const customPos = customQuestions.indexOf(q);
  if (customPos !== -1) {
    customQuestions.splice(customPos, 1);
  }
  const allPos = questions.indexOf(q);
  if (allPos !== -1) {
    questions.splice(allPos, 1);
  }
  saveCustomQuestions();
  renderCustomList();
  refreshCategoryList();
}
```

```css
.delete-btn {
  background-color: var(--wrong);
  padding: 4px 10px;
  margin-left: 8px;
  font-size: 0.85rem;
}

.delete-btn:hover {
  background-color: #b03636;
}
```

It works because the same question object lives in both arrays, so `indexOf` can find it in each. `indexOf` gives `-1` when the item is not found, which is why we check `!== -1` (“is not equal to -1”) before removing.

## Part 7: Save Your Work with GitHub Desktop

1. In VS Code choose **File, Save All**.
2. In **GitHub Desktop** open the **Changes** tab. Three files should have changed: `index.html`, `css/style.css`, and `js/app.js`. Click `app.js` and read the new green lines.
3. Summary: `Session 7: question editor with saved custom questions`.
4. Click **Commit to main**, then **Push origin**.
5. After a minute or two, open the GitHub Pages link on your phone, add a question there, and then open the same link on the laptop. Why doesn’t your phone question show on the laptop? (Each browser has its own notebook. Firebase will fix this in Sessions 9 and 10.)

## Homework

1. Use the editor to create **5 custom questions** (at least one in a new category) and play them.
2. Ask a family member or friend to add a question on your phone and answer one of yours.
3. Finish the delete button and the optional challenges if they were not done.
4. In your notebook, write what `JSON.stringify` and `JSON.parse` do, using the word “notebook” or “text”.
5. Commit and push with the message `Session 7 homework`.

## Self-Check Questions (Checkpoint 7)

Answer these in your own words at the start of Session 8:

| Question | Answer |
| --- | --- |
| Why do we use `.trim()` on what the player typed? | It removes spaces at the start and end, so a box with only spaces counts as empty. |
| Why do we use `JSON.stringify` before saving to `localStorage`? | `localStorage` only stores text. `JSON.stringify` turns a list of objects into text, and `JSON.parse` turns it back. |
| Why does a question added on your phone not appear on your laptop? | `localStorage` belongs to one browser on one device. Each browser has its own notebook. |

**You are ready to move on if** you can answer two of three in your own words and can add a question through the editor, refresh, and still see it.

## Common Problems and Quick Fixes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| Question Editor button does nothing | ID typo, or the `editor-btn` handler is missing | Compare `editor-btn` in the HTML and JS |
| Red error `Cannot read properties of null (reading 'value')` | An input ID in the HTML does not match | Check `new-question`, `new-category`, `new-answer`, `new-difficulty`, and `new-option-0` to `new-option-3` |
| New question has the wrong correct answer | `Number(...)` missing, or the option values are wrong | Check the `<option value="0">` to `"3"` and `Number(...)` |
| Saved question disappears after refresh | `saveCustomQuestions()` or `loadCustomQuestions()` not called | Check the save call and the “Run when the page opens” lines |
| Red error `Unexpected token` when the page opens | Bad text saved in Local Storage | Right-click the key in Application, Local Storage, delete it, and refresh |
| Category appears twice (`Football` and `football`) | Different capital letters typed | Use the suggestions list, or fix the spelling |
| Questions appear twice after refresh | `loadCustomQuestions()` called more than once | Call it only once, at the bottom of the file |
| Delete button deletes nothing | Question only removed from one array, or `splice` has the wrong position | Check both `indexOf` lines |
| Form text looks tiny on a phone | Missing `font-size: 1rem` on inputs | Check the CSS block |

Note: Local Storage on Live Server (`127.0.0.1`) and on GitHub Pages are separate notebooks, so questions added on one will not show on the other.

## Full Code for Session 7

This is the complete finished code at the end of Session 7. It leaves out your own extras (Play Again, an About screen, a 10-question limit, the delete button). Keep those in your real file. **Next session (8) is the mid-project assessment.** There are no new features: it is refactoring, polishing, and a bug hunt, so make sure your Session 7 work is committed and working before you start.

### File: js/app.js

```js
// ----- Screens -----
const screens = document.querySelectorAll(".screen");

function showScreen(screenId) {
  screens.forEach(function (screen) {
    screen.classList.remove("active");
  });
  document.getElementById(screenId).classList.add("active");
}

// ----- Settings -----
const TIME_PER_QUESTION = 15;

// ----- Quiz state -----
let currentIndex = 0;
let score = 0;
let answered = false;
let timeLeft = TIME_PER_QUESTION;
let timerId = null;
let selectedCategory = "All";
let selectedDifficulty = "All";
let activeQuestions = [];

// ----- Timer -----
function updateTimerDisplay() {
  document.getElementById("timer").textContent = `Time: ${timeLeft}`;
}

function stopTimer() {
  clearInterval(timerId);
}

function startTimer() {
  stopTimer();
  timeLeft = TIME_PER_QUESTION;
  updateTimerDisplay();

  timerId = setInterval(function () {
    timeLeft = timeLeft - 1;
    updateTimerDisplay();
    if (timeLeft === 0) {
      timeUp();
    }
  }, 1000);
}

function timeUp() {
  stopTimer();
  answered = true;
  document.getElementById("timer").textContent = "Time's up!";

  const correctIndex = activeQuestions[currentIndex].answer;
  const optionButtons = document.querySelectorAll("#options .option-btn");
  optionButtons[correctIndex].classList.add("correct");
  document.getElementById("next-btn").classList.remove("hidden");
}

// ----- Best score (saved in the browser) -----
function getBestScore() {
  const saved = localStorage.getItem("quizmasterBestPercent");
  if (saved === null) {
    return 0;
  }
  return Number(saved);
}

function saveBestScore(newPercent) {
  localStorage.setItem("quizmasterBestPercent", newPercent);
}

function showBestOnHome() {
  document.getElementById("home-best").textContent = `${getBestScore()}%`;
}

// ----- Custom questions (saved in the browser) -----
const CUSTOM_KEY = "quizmasterCustomQuestions";
let customQuestions = [];

function saveCustomQuestions() {
  localStorage.setItem(CUSTOM_KEY, JSON.stringify(customQuestions));
}

function loadCustomQuestions() {
  const saved = localStorage.getItem(CUSTOM_KEY);
  if (saved === null) {
    return;
  }
  customQuestions = JSON.parse(saved);
  customQuestions.forEach(function (q) {
    questions.push(q);
  });
}

// ----- Setup screen -----
function getCategories() {
  const names = [];
  questions.forEach(function (q) {
    if (!names.includes(q.category)) {
      names.push(q.category);
    }
  });
  return names;
}

function buildChoiceButtons(boxId, labels, onPick) {
  const box = document.getElementById(boxId);
  box.innerHTML = "";

  labels.forEach(function (label, i) {
    const btn = document.createElement("button");
    btn.textContent = label;
    btn.classList.add("choice-btn");
    if (i === 0) {
      btn.classList.add("selected");
    }

    btn.addEventListener("click", function () {
      box.querySelectorAll(".choice-btn").forEach(function (b) {
        b.classList.remove("selected");
      });
      btn.classList.add("selected");
      onPick(label);
    });

    box.appendChild(btn);
  });
}

function buildSetupScreen() {
  buildChoiceButtons(
    "category-buttons",
    ["All"].concat(getCategories()),
    function (label) {
      selectedCategory = label;
    }
  );
  buildChoiceButtons(
    "difficulty-buttons",
    ["All", "Easy", "Medium", "Hard"],
    function (label) {
      selectedDifficulty = label;
    }
  );
}

// ----- Editor screen -----
function showEditorMessage(text, isOk) {
  const message = document.getElementById("editor-message");
  message.textContent = text;
  if (isOk) {
    message.className = "msg-ok";
  } else {
    message.className = "msg-error";
  }
}

function refreshCategoryList() {
  const list = document.getElementById("category-list");
  list.innerHTML = "";
  getCategories().forEach(function (name) {
    const option = document.createElement("option");
    option.value = name;
    list.appendChild(option);
  });
}

function renderCustomList() {
  const list = document.getElementById("custom-list");
  list.innerHTML = "";

  if (customQuestions.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No questions of your own yet.";
    list.appendChild(empty);
    return;
  }

  customQuestions.forEach(function (q) {
    const item = document.createElement("li");
    item.textContent = `${q.question} (${q.category}, ${q.difficulty})`;
    list.appendChild(item);
  });
}

function saveNewQuestion() {
  const text = document.getElementById("new-question").value.trim();
  const category = document.getElementById("new-category").value.trim();
  const difficulty = document.getElementById("new-difficulty").value;
  const answer = Number(document.getElementById("new-answer").value);

  const options = [];
  for (let i = 0; i < 4; i++) {
    options.push(document.getElementById(`new-option-${i}`).value.trim());
  }

  // Validate: nothing may be empty
  if (text === "" || category === "" || options.includes("")) {
    showEditorMessage("Please fill in every box.", false);
    return;
  }

  const newQuestion = {
    category: category,
    difficulty: difficulty,
    question: text,
    options: options,
    answer: answer
  };

  customQuestions.push(newQuestion);
  questions.push(newQuestion);
  saveCustomQuestions();

  // Clear the form and refresh the screen
  document.getElementById("new-question").value = "";
  document.getElementById("new-category").value = "";
  for (let i = 0; i < 4; i++) {
    document.getElementById(`new-option-${i}`).value = "";
  }
  document.getElementById("new-answer").value = "0";
  document.getElementById("new-difficulty").value = "easy";

  refreshCategoryList();
  renderCustomList();
  showEditorMessage("Question saved!", true);
}

// ----- Filter and shuffle -----
function getFilteredQuestions() {
  return questions.filter(function (q) {
    const categoryOk =
      selectedCategory === "All" || q.category === selectedCategory;
    const difficultyOk =
      selectedDifficulty === "All" ||
      q.difficulty === selectedDifficulty.toLowerCase();
    return categoryOk && difficultyOk;
  });
}

function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

// ----- Show one question -----
function showQuestion(index) {
  const q = activeQuestions[index];
  answered = false;

  document.getElementById("question-number").textContent =
    `Question ${index + 1} of ${activeQuestions.length}`;
  document.getElementById("question-category").textContent =
    `${q.category} - ${q.difficulty}`;
  document.getElementById("live-score").textContent = `Score: ${score}`;
  document.getElementById("question-text").textContent = q.question;

  const nextBtn = document.getElementById("next-btn");
  nextBtn.classList.add("hidden");
  if (index === activeQuestions.length - 1) {
    nextBtn.textContent = "See Results";
  } else {
    nextBtn.textContent = "Next";
  }

  const optionsBox = document.getElementById("options");
  optionsBox.innerHTML = "";

  q.options.forEach(function (optionText, i) {
    const btn = document.createElement("button");
    btn.textContent = optionText;
    btn.classList.add("option-btn");
    btn.addEventListener("click", function () {
      checkAnswer(i, btn);
    });
    optionsBox.appendChild(btn);
  });

  startTimer();
}

// ----- Check the chosen answer -----
function checkAnswer(chosenIndex, clickedBtn) {
  if (answered) {
    return;
  }
  answered = true;
  stopTimer();

  const correctIndex = activeQuestions[currentIndex].answer;
  const optionButtons = document.querySelectorAll("#options .option-btn");

  if (chosenIndex === correctIndex) {
    score = score + 1;
    clickedBtn.classList.add("correct");
  } else {
    clickedBtn.classList.add("wrong");
    optionButtons[correctIndex].classList.add("correct");
  }

  document.getElementById("live-score").textContent = `Score: ${score}`;
  document.getElementById("next-btn").classList.remove("hidden");
}

// ----- Result screen -----
function showResult() {
  stopTimer();
  const total = activeQuestions.length;
  const percent = Math.round((score / total) * 100);

  document.getElementById("final-score").textContent =
    `${score} out of ${total} (${percent}%)`;

  let best = getBestScore();
  const message = document.getElementById("high-score-message");

  if (percent > best) {
    saveBestScore(percent);
    best = percent;
    message.textContent = "New high score!";
  } else {
    message.textContent = "";
  }

  document.getElementById("best-score").textContent = `${best}%`;
  showBestOnHome();
  showScreen("result-screen");
}

// ----- Start a new game -----
function startQuiz() {
  const filtered = getFilteredQuestions();
  const message = document.getElementById("setup-message");

  if (filtered.length === 0) {
    message.textContent = "No questions match. Try another choice.";
    return;
  }

  message.textContent = "";
  activeQuestions = shuffle(filtered);
  currentIndex = 0;
  score = 0;
  showQuestion(currentIndex);
  showScreen("quiz-screen");
}

// ----- Buttons -----
document.getElementById("start-btn").addEventListener("click", function () {
  selectedCategory = "All";
  selectedDifficulty = "All";
  buildSetupScreen();
  showScreen("setup-screen");
});

document.getElementById("begin-btn").addEventListener("click", startQuiz);

document.getElementById("setup-back-btn").addEventListener("click", function () {
  showScreen("home-screen");
});

document.getElementById("next-btn").addEventListener("click", function () {
  if (currentIndex < activeQuestions.length - 1) {
    currentIndex = currentIndex + 1;
    showQuestion(currentIndex);
  } else {
    showResult();
  }
});

document.getElementById("home-btn").addEventListener("click", function () {
  showScreen("home-screen");
});

document.getElementById("editor-btn").addEventListener("click", function () {
  refreshCategoryList();
  renderCustomList();
  document.getElementById("editor-message").textContent = "";
  showScreen("editor-screen");
});

document.getElementById("save-question-btn").addEventListener("click", saveNewQuestion);

document.getElementById("editor-back-btn").addEventListener("click", function () {
  showScreen("home-screen");
});

// ----- Run when the page opens -----
loadCustomQuestions();
showBestOnHome();
```

### File: index.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>QuizMaster</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <header class="app-header">
    <h1>QuizMaster</h1>
  </header>

  <main>
    <!-- Home screen -->
    <section id="home-screen" class="screen active">
      <h2>Welcome!</h2>
      <p>Test your brain and beat your best score.</p>
      <p>Best score: <span id="home-best">0</span></p>
      <button id="start-btn">Start Quiz</button>
      <button id="editor-btn">Question Editor</button>
    </section>

    <!-- Setup screen -->
    <section id="setup-screen" class="screen">
      <h2>Choose Your Quiz</h2>

      <h3>Category</h3>
      <div id="category-buttons" class="choice-box"></div>

      <h3>Difficulty</h3>
      <div id="difficulty-buttons" class="choice-box"></div>

      <p id="setup-message"></p>
      <button id="begin-btn">Begin Quiz</button>
      <button id="setup-back-btn">Back</button>
    </section>

    <!-- Editor screen -->
    <section id="editor-screen" class="screen">
      <h2>Question Editor</h2>

      <div class="editor-field">
        <label for="new-question">Question</label>
        <input type="text" id="new-question" placeholder="Type your question">
      </div>

      <div class="editor-field">
        <label for="new-option-0">Option A</label>
        <input type="text" id="new-option-0">
      </div>
      <div class="editor-field">
        <label for="new-option-1">Option B</label>
        <input type="text" id="new-option-1">
      </div>
      <div class="editor-field">
        <label for="new-option-2">Option C</label>
        <input type="text" id="new-option-2">
      </div>
      <div class="editor-field">
        <label for="new-option-3">Option D</label>
        <input type="text" id="new-option-3">
      </div>

      <div class="editor-field">
        <label for="new-answer">Correct answer</label>
        <select id="new-answer">
          <option value="0">A</option>
          <option value="1">B</option>
          <option value="2">C</option>
          <option value="3">D</option>
        </select>
      </div>

      <div class="editor-field">
        <label for="new-category">Category</label>
        <input type="text" id="new-category" list="category-list"
               placeholder="Pick one or type a new one">
        <datalist id="category-list"></datalist>
      </div>

      <div class="editor-field">
        <label for="new-difficulty">Difficulty</label>
        <select id="new-difficulty">
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      <p id="editor-message"></p>
      <button id="save-question-btn">Save Question</button>
      <button id="editor-back-btn">Back</button>

      <h3>My Questions</h3>
      <ul id="custom-list"></ul>
    </section>

    <!-- Quiz screen -->
    <section id="quiz-screen" class="screen">
      <h2 id="question-number">Question 1</h2>
      <p id="question-category" class="question-meta"></p>
      <p id="live-score" class="question-meta">Score: 0</p>
      <p id="timer" class="timer">Time: 15</p>
      <p id="question-text"></p>
      <div id="options"></div>
      <button id="next-btn" class="hidden">Next</button>
    </section>

    <!-- Result screen -->
    <section id="result-screen" class="screen">
      <h2>Quiz Complete!</h2>
      <p>Your score: <span id="final-score">0</span></p>
      <p id="high-score-message"></p>
      <p>Best score: <span id="best-score">0</span></p>
      <button id="home-btn">Back to Home</button>
    </section>
  </main>

  <footer>
    <p>Built by me with Techbase</p>
  </footer>

  <script src="js/questions.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
```

### File: css/style.css

```css
:root {
  --primary: #4a3fd6;
  --primary-dark: #3a30b0;
  --bg: #f0f4ff;
  --card-bg: #ffffff;
  --text: #222222;
  --correct: #2e9e5b;
  --wrong: #d64545;
  --radius: 12px;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background-color: var(--bg);
  color: var(--text);
  text-align: center;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.app-header {
  background-color: var(--primary);
  color: white;
  padding: 16px;
  width: 100%;
}

main {
  padding: 20px;
  width: 100%;
  max-width: 480px;
  flex: 1;
}

/* Hide every screen by default */
.screen {
  display: none;
  background-color: var(--card-bg);
  border-radius: var(--radius);
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

/* Only the active screen is visible */
.screen.active {
  display: block;
}

.screen h2 {
  margin-bottom: 12px;
}

.screen p {
  margin-bottom: 16px;
}

button {
  background-color: var(--primary);
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 20px;
  font-size: 1rem;
  margin: 8px;
  cursor: pointer;
  transition: background-color 0.2s, transform 0.1s;
}

button:hover {
  background-color: var(--primary-dark);
}

button:active {
  transform: scale(0.97);
}

/* Answer options stack vertically */
#options {
  display: flex;
  flex-direction: column;
}

.option-btn {
  width: 100%;
  margin: 6px 0;
  text-align: left;
  background-color: white;
  color: var(--text);
  border: 2px solid var(--primary);
}

.option-btn:hover {
  background-color: #eceaff;
}

.option-btn.correct {
  background-color: var(--correct);
  border-color: var(--correct);
  color: white;
}

.option-btn.wrong {
  background-color: var(--wrong);
  border-color: var(--wrong);
  color: white;
}

footer {
  padding: 16px;
  font-size: 0.8rem;
}

.question-meta {
  color: #777;
  font-size: 0.85rem;
  margin-bottom: 8px;
}

#question-text {
  font-size: 1.2rem;
  font-weight: bold;
}

/* Bigger screens */
@media (min-width: 600px) {
  main {
    padding: 40px 20px;
  }

  .app-header h1 {
    font-size: 2.2rem;
  }
}

.hidden {
  display: none;
}

.timer {
  font-weight: bold;
  font-size: 1.3rem;
  margin-bottom: 12px;
}

.screen h3 {
  margin: 12px 0 8px;
  font-size: 1rem;
}

.choice-box {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 16px;
}

.choice-btn {
  background-color: white;
  color: var(--text);
  border: 2px solid var(--primary);
  margin: 4px;
  padding: 8px 14px;
}

.choice-btn:hover {
  background-color: #eceaff;
}

.choice-btn.selected {
  background-color: var(--primary);
  color: white;
}

#setup-message {
  color: var(--wrong);
  min-height: 1.2em;
}

.editor-field {
  text-align: left;
  margin-bottom: 12px;
}

.editor-field label {
  display: block;
  font-weight: bold;
  margin-bottom: 4px;
}

.editor-field input,
.editor-field select {
  width: 100%;
  padding: 10px;
  font-size: 1rem;
  border: 2px solid #ccc;
  border-radius: 8px;
}

.editor-field input:focus,
.editor-field select:focus {
  border-color: var(--primary);
  outline: none;
}

.msg-error {
  color: var(--wrong);
}

.msg-ok {
  color: var(--correct);
}

#custom-list {
  text-align: left;
  padding-left: 20px;
}

#custom-list li {
  margin-bottom: 6px;
}
```

### File: js/questions.js (your own list will be longer)

```js
// All the quiz questions live here.
// answer = the position (0, 1, 2 or 3) of the correct option.
const questions = [
  {
    category: "Science",
    difficulty: "easy",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: 1
  },
  {
    category: "Geography",
    difficulty: "easy",
    question: "What is the capital city of Nigeria?",
    options: ["Lagos", "Kano", "Abuja", "Ibadan"],
    answer: 2
  },
  {
    category: "Maths",
    difficulty: "easy",
    question: "What is 7 x 8?",
    options: ["54", "56", "63", "48"],
    answer: 1
  },
  {
    category: "Technology",
    difficulty: "medium",
    question: "Which language is used to style web pages?",
    options: ["HTML", "CSS", "Python", "SQL"],
    answer: 1
  },
  {
    category: "Science",
    difficulty: "medium",
    question: "What gas do plants take in from the air?",
    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    answer: 2
  }
];
```
