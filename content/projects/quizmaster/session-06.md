# QuizMaster Session 6: Categories and Difficulty (Checkpoint 1)

*Techbase Consultant Services · Session 6 of 12 · Absolute-beginner guide*

## How This Guide Teaches You

Every piece of the app is built in tiny steps. Each step has three parts:

1. **Expectation:** what we want to achieve next, and why.
2. **Code:** the code so far. Lines you already typed stay. The newest lines are the new ones.
3. **Explanation:** what each new line means, so you understand it the moment you type it.

Type every line yourself. The complete finished files are at the very bottom so you can check your work.

## What You Will Build

Until now every player gets every question in the same order. In this session the player first lands on a new **Choose Your Quiz** screen. There they pick a category (Science, Maths and so on) and a difficulty. The quiz then uses only the matching questions, in a **different random order every game**. The category buttons are built automatically from your questions data, so a new category in `questions.js` gets its own button with no HTML. You will also store the best score as a **percentage**, so quizzes of different lengths compare fairly. At the end you pass **Checkpoint 1** by adding a new category without help.

## What You Need First

- VS Code with Live Server, Chrome, and GitHub Desktop with the `quizmaster` repository cloned.
- Your finished Session 5 files, with at least 15 questions in `js/questions.js` (your Session 5 homework).

## Quick Recap of Session 5 (10 minutes)

Answer from memory, then check yourself against the Session 5 guide:

1. What is the difference between `setInterval` and `setTimeout`?
2. Why do we call `stopTimer()` when an answer is clicked?
3. Why do we use `Number()` when reading the best score from `localStorage`?
4. Why does the phone show a different best score from the laptop?

Check your homework: the Play Again button, at least 15 questions, and your notebook explanation of `setInterval`.

**A first look at `filter`.** Open the app, press F12, open the **Console**, and type these three lines one at a time:

```js
questions.length
questions.filter(function (q) { return q.category === "Science"; })
questions.filter(function (q) { return q.difficulty === "easy"; }).length
```

What do you think `filter` does? What comes back? (Answer: a **new array** containing only the questions where the function returns `true`. The original list is untouched.)

Now think: *right now every player gets every question in the same order. What would make the game better?* Choosing a topic, choosing a difficulty, and a different order each time.

## Part 1: Plan the New Flow on Paper

Draw the screens with arrows:

**Home** (Start Quiz) → **Setup** (choose category and difficulty, Begin Quiz) → **Quiz** → **Result** → **Home**

The app needs three new memory boxes (variables):

- `selectedCategory`: starts as `"All"`.
- `selectedDifficulty`: starts as `"All"`.
- `activeQuestions`: the filtered and shuffled list used for the game being played.

**Key idea:** `questions` stays the full library and never changes. Each game builds its own `activeQuestions` list from it.

## Part 2: Build the Setup Screen in HTML

Open `index.html`. We add a new section between the Home screen and the Quiz screen, one piece at a time.

### 2.1 The screen and its title

**Expectation:** A new hidden screen with a title.

```html
<!-- Setup screen -->
<section id="setup-screen" class="screen">
  <h2>Choose Your Quiz</h2>
```

**Explanation:** Same pattern as every screen: a `section` with its own id and the class `screen`. It is hidden at the start because it does not have the class `active`.

### 2.2 A place for the category buttons

**Expectation:** A small heading, then an empty box that JavaScript will fill with one button per category.

```html
<!-- Setup screen -->
<section id="setup-screen" class="screen">
  <h2>Choose Your Quiz</h2>

  <h3>Category</h3>
  <div id="category-buttons" class="choice-box"></div>
```

**Explanation:** `<h3>` is a third-level heading, smaller than `h2`. The `div` is an empty box with an id (so JavaScript can find it) and a class `choice-box` (so CSS can style it). It is empty on purpose: JavaScript will fill it, just like the answer options in Session 3.

### 2.3 A place for the difficulty buttons

**Expectation:** The same again for the difficulty.

```html
  <h3>Category</h3>
  <div id="category-buttons" class="choice-box"></div>

  <h3>Difficulty</h3>
  <div id="difficulty-buttons" class="choice-box"></div>
```

**Explanation:** A second heading and a second empty box with its own id. Both boxes share the class `choice-box`, so one CSS rule styles both.

### 2.4 A message, two buttons, and the closing tag

**Expectation:** A spot for an error message (“No questions match”), a Begin button and a Back button.

```html
  <h3>Difficulty</h3>
  <div id="difficulty-buttons" class="choice-box"></div>

  <p id="setup-message"></p>
  <button id="begin-btn">Begin Quiz</button>
  <button id="setup-back-btn">Back</button>
</section>
```

**Explanation:** `setup-message` is an empty paragraph that will show a red warning when needed. `begin-btn` will start the game. `setup-back-btn` goes back to Home. `</section>` closes the Setup screen.

## Part 3: Style the Setup Screen

Add these rules at the end of `css/style.css`.

### 3.1 Headings and the button boxes

**Expectation:** Make the `h3` headings smaller and let the choice buttons sit in tidy, wrapping rows.

```css
.screen h3 {
  margin: 12px 0 8px;
  font-size: 1rem;
}
```

**Explanation:** `.screen h3` means “an `h3` inside a screen”. `margin: 12px 0 8px;` has three numbers: 12 pixels on top, 0 left and right, 8 pixels at the bottom.

```css
.choice-box {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 16px;
}
```

**Explanation:** `display: flex;` arranges the buttons in a row. `flex-wrap: wrap;` lets them drop to the next line when the row is full, which matters on a phone. `justify-content: center;` centres them. `margin-bottom: 16px;` leaves a gap underneath.

### 3.2 The choice buttons

**Expectation:** Choice buttons look like the white answer buttons, and the chosen one turns solid purple.

```css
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
```

**Explanation:** The first rule gives every choice button a white background and a purple outline. The `:hover` rule is a light purple while the mouse is over it. `.choice-btn.selected` (no space) means a button with **both** classes. JavaScript will add `selected` to the chosen button. It is written **after** `:hover` on purpose, so that the chosen button keeps its dark colour when the mouse is over it.

### 3.3 The warning message

```css
#setup-message {
  color: var(--wrong);
  min-height: 1.2em;
}
```

**Explanation:** `#setup-message` finds the message by its id. `color: var(--wrong);` makes it red. `min-height: 1.2em;` keeps a line of space reserved even when the message is empty, so the buttons do not jump when the message appears. `em` is a size unit based on the current font size.

## Part 4: The JavaScript

Open `js/app.js`. Build in stages and test after each one.

### 4.1 Three new memory boxes

**Expectation:** Add the three variables from the plan, under the existing quiz state variables.

```js
let timerId = null;
let selectedCategory = "All";
let selectedDifficulty = "All";
let activeQuestions = [];
```

**Explanation:** The first line is the last of your old variables. `selectedCategory` and `selectedDifficulty` start as the text `"All"`. `activeQuestions` starts as `[]`, an **empty array**: a list with nothing in it yet.

### 4.2 Find every category once

**Expectation:** Read the questions data and collect each category name once, so we can make a button for each. Add this block above `startQuiz`.

```js
// ----- Setup screen -----
function getCategories() {
  const names = [];
}
```

**Explanation:** `getCategories` is a function that will **give back** a list of category names. `const names = [];` starts with an empty array, like an empty basket to fill.

```js
function getCategories() {
  const names = [];
  questions.forEach(function (q) {
  });
}
```

**Explanation:** Go through every question, one at a time. Each time round, the question is called `q`.

```js
function getCategories() {
  const names = [];
  questions.forEach(function (q) {
    if (!names.includes(q.category)) {
      names.push(q.category);
    }
  });
}
```

**Explanation:**

- `names.includes(q.category)` asks the basket “is this category already in you?” and answers `true` or `false`.
- `!` means **not**. So `!names.includes(...)` reads “if the basket does **not** already contain this category”.
- `names.push(q.category);` adds the category to the end of the basket.
- Together: add each category name only the first time we see it. Spelling matters: `"Science"` and `"science"` would count as two different categories.

```js
function getCategories() {
  const names = [];
  questions.forEach(function (q) {
    if (!names.includes(q.category)) {
      names.push(q.category);
    }
  });
  return names;
}
```

**Explanation:** `return names;` hands the finished basket back to whoever called the function.

**Test in the console:** Save, press F12 and type `getCategories()`. You should see a list such as `["Science", "Geography", "Maths", "Technology"]`.

### 4.3 One function that builds a row of buttons

**Expectation:** We need buttons for categories and buttons for difficulties. Instead of writing the same code twice, we write **one** function that builds a row of buttons from any list of labels. Type it a few lines at a time.

```js
function buildChoiceButtons(boxId, labels, onPick) {
  const box = document.getElementById(boxId);
  box.innerHTML = "";
}
```

**Explanation:**

- The function receives **three** things. `boxId` is the id of the box to fill. `labels` is the list of button names. `onPick` is a **function** that will be run when a button is chosen. Yes, you can hand a function to another function. It is like handing someone a note saying “do this when it happens”.
- `document.getElementById(boxId)` finds the box using the id we were given.
- `box.innerHTML = "";` empties it first, so rebuilding does not stack up buttons.

```js
function buildChoiceButtons(boxId, labels, onPick) {
  const box = document.getElementById(boxId);
  box.innerHTML = "";

  labels.forEach(function (label, i) {
    const btn = document.createElement("button");
    btn.textContent = label;
    btn.classList.add("choice-btn");
  });
}
```

**Explanation:** For every label we make a new button, write the label on it and give it the class `choice-btn`. `label` is the text and `i` is its position (0, 1, 2 ...).

```js
  labels.forEach(function (label, i) {
    const btn = document.createElement("button");
    btn.textContent = label;
    btn.classList.add("choice-btn");
    if (i === 0) {
      btn.classList.add("selected");
    }
  });
```

**Explanation:** The first button (position 0, which will always be “All”) starts as the selected one, so there is always a choice on screen.

```js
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
```

**Explanation:** When this button is clicked:

- `box.querySelectorAll(".choice-btn")` finds every choice button **inside this box**, and the inner `forEach` takes `selected` off all of them. (Remember the rule: if a button keeps its old `selected`, every button would look chosen.)
- `btn.classList.add("selected");` marks the clicked one.
- `onPick(label);` runs the function we were handed, passing it the chosen label. That is how the same code can store a category once and a difficulty another time.
- `box.appendChild(btn);` puts the button in the box.

### 4.4 Build the whole Setup screen

**Expectation:** Use `buildChoiceButtons` twice: once for categories and once for difficulties.

```js
function buildSetupScreen() {
  buildChoiceButtons(
    "category-buttons",
    ["All"].concat(getCategories()),
    function (label) {
      selectedCategory = label;
    }
  );
}
```

**Explanation:**

- The first thing handed in is the id of the box.
- `["All"].concat(getCategories())` makes a new list that starts with `"All"` and then adds the categories after it. `concat` joins two arrays.
- The third thing is the function that runs when a category is picked: it stores the label in `selectedCategory`.

```js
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
```

**Explanation:** The same function again, with the difficulty box, a fixed list of four labels, and a function that stores the choice in `selectedDifficulty`.

### 4.5 Filter the questions

**Expectation:** Given the player’s choices, keep only the questions that match. Add this block below `buildSetupScreen`.

```js
// ----- Filter and shuffle -----
function getFilteredQuestions() {
  return questions.filter(function (q) {
  });
}
```

**Explanation:** `questions.filter(...)` goes through every question. For each one it runs our small function. If the function says `true`, the question is **kept**. If it says `false`, it is dropped. The result is a **new array** of the kept questions, and `return` hands it back.

```js
function getFilteredQuestions() {
  return questions.filter(function (q) {
    const categoryOk =
      selectedCategory === "All" || q.category === selectedCategory;
  });
}
```

**Explanation:** `||` means **or**. The category is OK if the player chose `"All"` **or** the question’s category equals the chosen one. `categoryOk` becomes `true` or `false`.

```js
    const categoryOk =
      selectedCategory === "All" || q.category === selectedCategory;
    const difficultyOk =
      selectedDifficulty === "All" ||
      q.difficulty === selectedDifficulty.toLowerCase();
  });
}
```

**Explanation:** The same idea for difficulty. One detail: our buttons say `"Easy"` with a capital E but the data says `"easy"`. `.toLowerCase()` turns the button text into lowercase so they match.

```js
    const difficultyOk =
      selectedDifficulty === "All" ||
      q.difficulty === selectedDifficulty.toLowerCase();
    return categoryOk && difficultyOk;
  });
}
```

**Explanation:** `&&` means **and**. A question is kept only if the category is OK **and** the difficulty is OK. This single line is the whole decision.

**Test in the console:** `getFilteredQuestions()` gives the whole list at first. Then type `selectedCategory = "Science"` and run `getFilteredQuestions()` again: only Science questions come back.

### 4.6 Shuffle the questions

**Expectation:** Mix the questions like a pack of cards so every game is different. Add this below `getFilteredQuestions`.

```js
function shuffle(list) {
  const copy = list.slice(); // work on a copy
  return copy;
}
```

**Explanation:** `list.slice()` makes a **copy** of the array. We shuffle the copy so your original list is never disturbed. `return copy;` hands it back (not shuffled yet).

```js
function shuffle(list) {
  const copy = list.slice(); // work on a copy
  for (let i = copy.length - 1; i > 0; i--) {
  }
  return copy;
}
```

**Explanation:** A `for` loop repeats code. Its three parts, separated by semicolons:

- `let i = copy.length - 1` is where we start: the last position.
- `i > 0` is the condition to keep going: while `i` is bigger than 0.
- `i--` is what happens after each round: take 1 off `i`.

So `i` counts down from the last card to 1.

```js
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
  }
```

**Explanation:** `Math.random()` gives a random number between 0 and just under 1. Multiplying by `(i + 1)` stretches it to between 0 and just under `i + 1`. `Math.floor(...)` rounds **down** to a whole number. So `j` is a random position from 0 to `i`.

```js
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}
```

**Explanation:** Swap two cards. `temp` holds card `i` safely, then card `j` is copied into place `i`, and `temp` goes into place `j`. Doing this from the last card backwards gives a fair shuffle.

**Test in the console:** `shuffle([1, 2, 3, 4, 5])` several times. The order changes each time.

### 4.7 Start a game from the chosen questions

**Expectation:** `startQuiz` must now filter, refuse an empty result, shuffle, and then begin. Replace the old `startQuiz` step by step.

```js
// ----- Start a new game -----
function startQuiz() {
  const filtered = getFilteredQuestions();
  const message = document.getElementById("setup-message");
}
```

**Explanation:** Get the matching questions, and find the red message paragraph on the Setup screen.

```js
function startQuiz() {
  const filtered = getFilteredQuestions();
  const message = document.getElementById("setup-message");

  if (filtered.length === 0) {
    message.textContent = "No questions match. Try another choice.";
    return;
  }
}
```

**Explanation:** If the list is empty (`length` is 0) there is nothing to play. We show a warning and `return` to stop, so the quiz does **not** start.

```js
  message.textContent = "";
  activeQuestions = shuffle(filtered);
  currentIndex = 0;
  score = 0;
  showQuestion(currentIndex);
  showScreen("quiz-screen");
}
```

**Explanation:** Clear any old warning, build this game’s list (`activeQuestions` is the filtered questions in random order), reset the question number and score, show the first question, and show the Quiz screen.

### 4.8 Make the game use activeQuestions (five places)

**Expectation:** The game must now run on `activeQuestions`, not on the full `questions` list. Use **Ctrl+F** in VS Code to search for `questions` and change **only** these five places. Leave `questions` alone inside `getCategories` and `getFilteredQuestions`, because those two really do need the full library.

**Change 1, in `showQuestion`:**

```js
const q = activeQuestions[index];
```

**Explanation:** Was `questions[index]`. The question shown now comes from this game’s own list.

**Change 2, in `showQuestion` (two spots):**

```js
`Question ${index + 1} of ${activeQuestions.length}`
```

and

```js
if (index === activeQuestions.length - 1) {
```

**Explanation:** The total in the heading, and the check for the last question, must count this game’s questions. Were `questions.length`.

**Change 3, in `checkAnswer` and `timeUp` (one line in each):**

```js
const correctIndex = activeQuestions[currentIndex].answer;
```

**Explanation:** Was `questions[currentIndex].answer`. The right answer must come from the same shuffled list the player sees. If one function still used `questions`, the green answer would point at the wrong question.

**Change 4, in the Next button handler:**

```js
if (currentIndex < activeQuestions.length - 1) {
```

**Explanation:** Was `questions.length - 1`. The last question is now the last of this game’s list.

(`showResult` is rewritten in the next step.)

### 4.9 Store the best score as a percentage

**Expectation:** If a quiz can have 3 questions or 15, a best score of “8” means nothing. A percentage is fair. We change the best-score functions and `showResult`.

```js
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
```

**Explanation:** Three small changes. The note’s name (the key) is now `quizmasterBestPercent`, so old Session 5 scores are ignored. The parameter is renamed `newPercent`. And on the Home screen we add a `%` sign after the number, using the `${ }` slot.

Now `showResult`, in steps:

```js
function showResult() {
  stopTimer();
  const total = activeQuestions.length;
  const percent = Math.round((score / total) * 100);
```

**Explanation:** `total` is how many questions this game had. `score / total` gives a fraction such as 0.8, and `* 100` makes it 80. `Math.round(...)` rounds to the nearest whole number, so 66.666 becomes 67.

```js
  const percent = Math.round((score / total) * 100);

  document.getElementById("final-score").textContent =
    `${score} out of ${total} (${percent}%)`;
```

**Explanation:** Shows text such as “4 out of 5 (80%)”.

```js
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
```

**Explanation:** This is the Session 5 logic, but it now compares **percentages**, saves the percentage, and shows a `%` sign. If you did the Session 4 exercise (the `result-message` lines), keep them inside `showResult` and use `percent` from above.

### 4.10 Connect the new buttons

**Expectation:** Start should open the Setup screen. Begin starts the game. Back returns Home. Replace your old Start handler.

```js
// ----- Buttons -----
document.getElementById("start-btn").addEventListener("click", function () {
  selectedCategory = "All";
  selectedDifficulty = "All";
  buildSetupScreen();
  showScreen("setup-screen");
});
```

**Explanation:** Every time the player opens the Setup screen we reset both choices to `"All"` (matching the first button, which `buildChoiceButtons` marks as selected), rebuild the buttons from the data (so any new category appears), and show the screen.

```js
document.getElementById("begin-btn").addEventListener("click", startQuiz);

document.getElementById("setup-back-btn").addEventListener("click", function () {
  showScreen("home-screen");
});
```

**Explanation:** Begin runs `startQuiz` (no brackets, so it runs on click). Back shows the Home screen. The `next-btn` and `home-btn` handlers stay as they were. If you added **Play Again** as homework, it still calls `startQuiz`, so it replays with the same category and difficulty and a fresh shuffle.

## Part 5: Play-Test

1. Choose one category and play it. Check that the heading says “of N” with N matching that category’s questions.
2. Choose a category and a difficulty that have no questions together. The red message “No questions match” should appear and the quiz should not start.
3. Play the same category twice. The order should differ.
4. Finish a game and check the Home screen shows a percentage for the best score.

## Part 6: Checkpoint 1

This is your first formal checkpoint. It is a chance to prove to yourself what you can do. Work **without looking at this guide** and do not ask anyone to type for you.

### Task A: Practical (10 minutes, 6 marks)

**The challenge:** Add a new category of your choice (for example Football or Games), with at least 3 questions, and show it working in the app.

Give yourself one point for each of these:

1. You knew to edit `questions.js` (not the HTML or `app.js`).
2. Your three question objects are typed correctly (commas, brackets, quotes, `answer` index).
3. There are no errors in the console after refreshing.
4. The new category button appeared on the Setup screen by itself.
5. You played the new category through to the Result screen.
6. You can explain **why** the button appeared without you writing any HTML. (Answer: `getCategories` reads the data.)

**Hints if you are stuck** (use one at a time, after 2 minutes each):

1. Where do the questions live?
2. Compare your new object with one that works. What is different?
3. What does the red text in the console say?

### Task B: Questions (5 minutes, 4 marks)

Answer these in your own words, then compare. One point for each correct answer.

| Question | Answer |
| --- | --- |
| What is the difference between an `id` and a `class`? | An `id` belongs to exactly one element. A `class` can be shared by many elements. |
| What is the difference between an array and an object? | An array is a numbered list (starting at 0). An object is a set of labelled boxes (properties). |
| What does `if (answered) { return; }` protect against? | A player clicking several answers on the same question and scoring more than once. |
| What does `filter` do, and what does it give back? | It checks every item with a function and gives back a **new array** of only the items where the function returned `true`. |

### Your score (out of 10)

- **8 to 10:** You are ready for Session 7. This is a real milestone. Well done.
- **5 to 7:** Continue, but start Session 7 with a 10-minute recap of whichever parts you missed (arrays and objects, or functions).
- **Below 5:** Spend the first half of Session 7 redoing the filter and category steps, typing them again, then move on.

Write your score in your notebook. A second small checkpoint comes with the mid-project assessment in Session 8.

## Part 7: Save, Push, and Release v0.6

1. In VS Code choose **File, Save All**.
2. In **GitHub Desktop** open the **Changes** tab. Check `index.html`, `css/style.css`, `js/app.js`, and `js/questions.js` (if you added questions). Click `app.js` and read the green lines.
3. Summary: `Session 6: categories, difficulty, shuffle and checkpoint 1`.
4. Click **Commit to main**, then **Push origin**.
5. **Release v0.6** (the Checkpoint 1 milestone). A release is a named milestone on GitHub. Click **Repository, Open on GitHub**, then on the right of the repository page find **Releases** and click **Create a new release**. Under **Choose a tag** type `v0.6` and choose **Create new tag**. Set the title to `Checkpoint 1` and write one line, such as `Categories, difficulty and shuffle working`, then click **Publish release**.
6. After a minute or two, open the GitHub Pages link on your phone and play a category quiz.

## Homework

1. Make sure you have at least **3 categories**, each with **at least 2 questions at every difficulty** (about 18 questions). Test every combination on the Setup screen.
2. Fill in the `difficulty` field carefully: only `"easy"`, `"medium"`, or `"hard"`, all lowercase.
3. **Challenge:** limit each game to a maximum of 10 questions, so a big library does not mean a long game. (Hint: `shuffle(filtered).slice(0, 10)` gives the first 10 of the shuffled list.)
4. In your notebook, explain `filter` using a real-life example (for example, choosing only the red marbles from a bag).
5. Commit and push with the message `Session 6 homework`.

## Self-Check Questions (Checkpoint 6)

Answer these in your own words at the start of Session 7:

| Question | Answer |
| --- | --- |
| Why do we keep both `questions` and `activeQuestions`? | `questions` is the full library and never changes. `activeQuestions` is the filtered and shuffled list for the game being played. |
| What happens if a category and difficulty combination has no questions, and which line handles it? | The warning “No questions match” appears and the quiz does not start. `if (filtered.length === 0) { ... return; }` in `startQuiz` handles it. |
| Why do we store the best score as a percentage now? | Quizzes can have different numbers of questions, and percentages compare fairly. |

**You are ready to move on if** you can answer two of three in your own words and every category and difficulty combination you test plays without console errors.

## Common Problems and Quick Fixes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| Setup screen shows no buttons | `buildSetupScreen()` not called, or the box IDs are wrong | Check the Start button handler and the IDs `category-buttons` and `difficulty-buttons` |
| Same category appears twice | Spelling or capital letters differ in `questions.js` | Make every category name identical |
| Quiz always says “No questions match” | Difficulty compared without `toLowerCase()`, or data has capitals | Check the comparison and the data spelling |
| Red error about `activeQuestions.length` or `activeQuestions[...]` of undefined | A game started without `activeQuestions` being set | Check `startQuiz` and the Begin Quiz button |
| Red error `Cannot read properties of undefined (reading 'answer')` | One function still uses `questions` instead of `activeQuestions` | Recheck the five places in step 4.8 |
| Questions are always in the same order | `shuffle` not used in `startQuiz` | Use `activeQuestions = shuffle(filtered)` |
| Every filter button looks selected | Old `selected` class not removed | Check the inner `forEach` in `buildChoiceButtons` |
| Choosing a button changes nothing | `onPick` never called, or the wrong variable is set | Check the function passed in `buildSetupScreen` |
| Best score shows `NaN%` | Result computed with an empty list, or old saved text | Check `percent` and clear the `quizmasterBestPercent` key in Local Storage |
| Home screen still shows the old score style | `showBestOnHome` not updated | Replace it with the percentage version |

## Full Code for Session 6

This is the complete finished code at the end of Session 6. It leaves out your own extras (Play Again, an About screen, Back to Home on the Quiz screen). Keep those handlers in your real file.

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

// ----- Run when the page opens -----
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
