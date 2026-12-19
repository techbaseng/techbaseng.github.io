# QuizMaster Session 8: Refactor, Polish, and Debug (Mid-Project Assessment)

*Techbase Consultant Services · Session 8 of 12 · Absolute-beginner guide*

## How This Guide Teaches You

Every piece of the app is built in tiny steps. Each step has three parts:

1. **Expectation:** what we want to achieve next, and why.
2. **Code:** the code so far. Lines you already typed stay. The newest lines are the new ones.
3. **Explanation:** what each new line means, so you understand it the moment you type it.

Type every line yourself. The complete finished files are at the very bottom so you can check your work.

## What You Will Do

The app already works. Today you make the code **cleaner, safer, and easier to fix**, and then you prove you understand it. You will:

- Read your own code like a reviewer and spot repeated code.
- **Refactor**: remove duplication with helper functions, without changing what the app does for the player.
- Replace repeated text values with named constants.
- Protect the app from damaged saved data with `try` / `catch`.
- Use `console.log` and a DevTools breakpoint to follow a program step by step.
- Pass the **mid-project assessment**: a 3-bug hunt and a 10-minute “explain my app” talk.
- Publish release `v0.8` on GitHub.

This session has no new features. It has more reading and thinking than typing, and that is the point.

## What You Need First

- VS Code with Live Server, Chrome (with DevTools), and GitHub Desktop with the `quizmaster` repository cloned.
- Your finished Session 7 work, **committed and working**. Open GitHub Desktop: the Changes list should be empty.

## Quick Recap of Session 7 (5 minutes)

Answer from memory, then check yourself against the Session 7 guide:

1. Why do we use `.trim()` on what the player typed?
2. Why do we use `JSON.stringify` before saving to `localStorage`?
3. Why does a question added on your phone not appear on your laptop?

Also check your homework: 5 custom questions, the Delete button, and your notebook explanation of `JSON.stringify` and `JSON.parse`.

## Part 1: Review Your Own Code

**Expectation:** Before changing anything, read like a reviewer. Open `js/app.js` and scroll from top to bottom, answering out loud:

- Which sections do you see? (The `// -----` comments are the table of contents.)
- Is any code repeated? Look closely at `timeUp` and `checkAnswer`. Both mark the right answer green, lock the question, stop the timer, and show the Next button.
- Which text values are typed more than once? (`"quizmasterBestPercent"` and `"quizmasterCustomQuestions"`.)

**Explanation:** **Refactoring** means changing how code is written **without changing what it does**. After every refactor the app must behave exactly as before. That is how we know we did not break anything.

## Part 2: Remove Duplicate Code with Helper Functions

### 2.1 One function to show the right answer

**Expectation:** Both a right click and a time-out must show the correct answer in green. Write that once. Add a new section above the Timer section.

```js
// ----- Ending a question -----
function revealCorrectAnswer() {
  const correctIndex = activeQuestions[currentIndex].answer;
}
```

**Explanation:** A new function with empty brackets (it needs nothing handed in). It reads the position of the right answer for the current question.

```js
function revealCorrectAnswer() {
  const correctIndex = activeQuestions[currentIndex].answer;
  const optionButtons = document.querySelectorAll("#options .option-btn");
  optionButtons[correctIndex].classList.add("correct");
}
```

**Explanation:** Find the four answer buttons, pick the one at the right position, and give it the class `correct` so it turns green. These three lines used to appear in both `checkAnswer` and `timeUp`.

### 2.2 One function to finish a question

**Expectation:** The same four things happen at the end of every question: lock it, stop the timer, refresh the score line, show Next. Write them once.

```js
function endQuestion() {
  answered = true;
  stopTimer();
  document.getElementById("live-score").textContent = `Score: ${score}`;
  document.getElementById("next-btn").classList.remove("hidden");
}
```

**Explanation:** Line by line: `answered = true;` locks the question. `stopTimer();` switches the alarm off. The third line shows the current score. The fourth shows the Next button. This is the **one place** that ends a question.

### 2.3 A shorter timeUp

**Expectation:** Replace your old `timeUp` function with a short one that uses the helpers.

```js
function timeUp() {
  document.getElementById("timer").textContent = "Time's up!";
  revealCorrectAnswer();
  endQuestion();
}
```

**Explanation:** Say “Time’s up!”, show the right answer, end the question. Notice it does not need `stopTimer()` or `answered = true` any more, because `endQuestion` does both.

### 2.4 A shorter checkAnswer

**Expectation:** Replace your old `checkAnswer` too. Do it in two steps.

```js
// ----- Check the chosen answer -----
function checkAnswer(chosenIndex, clickedBtn) {
  if (answered) {
    return;
  }
}
```

**Explanation:** The guard from Session 4 stays: ignore extra clicks.

```js
function checkAnswer(chosenIndex, clickedBtn) {
  if (answered) {
    return;
  }

  if (chosenIndex === activeQuestions[currentIndex].answer) {
    score = score + 1;
  } else {
    clickedBtn.classList.add("wrong");
  }

  revealCorrectAnswer();
  endQuestion();
}
```

**Explanation:**

- If the chosen position equals the right one, add 1 to the score. Otherwise only the clicked button turns red (`wrong`).
- Then, for **both** outcomes, show the right answer in green and end the question.
- A right click and a wrong click both show the correct answer in green, so that part moved into `revealCorrectAnswer`. Only a wrong click also marks the chosen button red.

Now ask yourself: *if we want to change what happens at the end of a question, how many places do we edit?* Only one: `endQuestion`.

**Check:** Play a full quiz. Answer right, answer wrong, and let the timer run out once. Everything should look exactly as before. If it does, the refactor worked.

## Part 3: Named Constants and Safe Loading

### 3.1 Constants for the saved-note names

**Expectation:** The names of our two `localStorage` notes are typed by hand in more than one place. If we spell one wrong, the score is saved but never found. Define each name once. Replace your Settings section with:

```js
// ----- Settings -----
const TIME_PER_QUESTION = 15;
const BEST_KEY = "quizmasterBestPercent";
const CUSTOM_KEY = "quizmasterCustomQuestions";
```

**Explanation:** Two new constants, in capital letters because they never change. `BEST_KEY` is the name of the best-score note and `CUSTOM_KEY` the name of the custom-questions note. Now delete the old `const CUSTOM_KEY = ...` line from the custom questions section, because it is defined here now. (Having it twice would give the red error `CUSTOM_KEY has already been declared`.)

Now use the constant in the two best-score functions:

```js
function getBestScore() {
  const saved = localStorage.getItem(BEST_KEY);
  if (saved === null) {
    return 0;
  }
  return Number(saved);
}

function saveBestScore(newPercent) {
  localStorage.setItem(BEST_KEY, newPercent);
}
```

**Explanation:** The typed text `"quizmasterBestPercent"` is replaced by `BEST_KEY` in both. If you ever mistype `BEST_KEY`, the console gives a clear error instead of silently losing your score.

### 3.2 Safe loading with try and catch

**Expectation:** What if the saved custom questions get damaged (for example someone edits them by hand)? `JSON.parse` would crash and the whole app would fail to open. We make loading safe. Replace `loadCustomQuestions` step by step.

```js
function loadCustomQuestions() {
  const saved = localStorage.getItem(CUSTOM_KEY);
  if (saved === null) {
    return;
  }
}
```

**Explanation:** Same start as Session 7: read the note, and stop if there is none.

```js
  try {
    const parsed = JSON.parse(saved);
  } catch (error) {
    console.log("Could not read saved questions:", error);
    customQuestions = [];
  }
```

**Explanation:** `try` means “attempt this”. If something inside it breaks, JavaScript jumps to `catch` instead of crashing the app, like a seatbelt. `error` holds the description of what went wrong. In the `catch` we write it to the console and start with an empty list instead.

```js
function loadCustomQuestions() {
  const saved = localStorage.getItem(CUSTOM_KEY);
  if (saved === null) {
    return;
  }

  try {
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      customQuestions = parsed;
      customQuestions.forEach(function (q) {
        questions.push(q);
      });
    }
  } catch (error) {
    console.log("Could not read saved questions:", error);
    customQuestions = [];
  }
}
```

**Explanation:** `Array.isArray(parsed)` checks that what we loaded really is a list. Only then do we use it. The rest is the Session 7 logic.

**Test it:** Press F12, open Application, Local Storage, and change the value of `quizmasterCustomQuestions` to `hello`. Refresh. The app still opens, with a message in the console. Then delete that key.

## Part 4: Naming Review with Rename Symbol

**Expectation:** Good names make code readable. We will improve two unclear names without hunting through the file.

**What to do:**

1. In `buildChoiceButtons`, find the inner loop that uses the single letter `b`:

```js
box.querySelectorAll(".choice-btn").forEach(function (b) {
  b.classList.remove("selected");
});
```

2. Click on the letter `b` (the one in `function (b)`), press **F2**, type `otherBtn`, and press Enter.

```js
box.querySelectorAll(".choice-btn").forEach(function (otherBtn) {
  otherBtn.classList.remove("selected");
});
```

**Explanation:** **F2** is VS Code’s *Rename Symbol*. It changes the name **everywhere that name is used**, all at once, so you cannot miss one. `otherBtn` tells a reader “one of the other buttons”, which is much clearer than `b`.

3. Now choose **one more** name you find unclear (for example `temp` in `shuffle`) and rename it the same way. Say out loud why the new name is better.

## Part 5: Small Polish

### 5.1 A fade-in for screens

**Expectation:** Make each new screen fade in gently instead of popping up. Add to the end of `css/style.css`.

```css
.screen.active {
  animation: fadeIn 0.3s ease;
}
```

**Explanation:** `.screen.active` is the screen currently showing. `animation: fadeIn 0.3s ease;` says “play an animation called `fadeIn` that lasts 0.3 seconds, starting and ending gently (`ease`)”. We still have to define what `fadeIn` is.

```css
.screen.active {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
```

**Explanation:** `@keyframes fadeIn` defines the animation by its start (`from`) and end (`to`). It starts fully see-through (`opacity: 0`) and 8 pixels lower (`translateY(8px)`, which moves it down), and ends fully visible (`opacity: 1`) and in its normal place (`transform: none`). The browser fills in the smooth steps between.

### 5.2 A tab icon

**Expectation:** Show a small emoji on the browser tab. In `index.html`, add one line inside `<head>`, under the title.

```html
<title>QuizMaster</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🧠</text></svg>">
```

**Explanation:** `<link rel="icon" ...>` tells the browser which picture to put on the tab. Here the picture is a tiny drawing written directly inside the address (a data link), so no separate image file is needed. The drawing is a single brain emoji. Skip this if you are short on time.

## Part 6: The Debugging Toolkit

Two tools you will need for the bug hunt. We use `checkAnswer` as the example.

### 6.1 Tool 1: console.log

**Expectation:** Peek at the values inside a function while the app runs. Add this line at the top of `checkAnswer`, play one question, and read the console.

```js
console.log("chosen:", chosenIndex, "correct:", activeQuestions[currentIndex].answer);
```

**Explanation:** `console.log(...)` writes its items to the Console (F12). Here it prints the label “chosen:”, the position you clicked, the label “correct:”, and the right position. Seeing both numbers side by side tells you straight away whether the comparison should have succeeded.

### 6.2 Tool 2: a breakpoint

**Expectation:** Freeze the app on one line and look around.

1. Press F12 and open the **Sources** tab. Press Ctrl+P, type `app.js`, and press Enter.
2. Click the **line number** of the `if (chosenIndex === ...)` line. A blue marker appears.
3. Click an answer. The page freezes on that line.
4. Hover over `score`, `chosenIndex`, and `clickedBtn` to see their values. Open the **Scope** panel on the right.
5. Press **F10** to run one line at a time and **F8** to continue.
6. Click the line number again to remove the breakpoint.

**Explanation:** A breakpoint pauses the program so you can watch it one line at a time, like pressing pause on a video. Then delete the `console.log` line. The bug-hunting routine is: **see the symptom, guess where, check with `console.log` or a breakpoint, fix, test again.**

## Part 7: Mid-Project Assessment

This is not about getting everything right. It shows you what you know and what to practise. Real developers fix other people’s bugs every day. Allow about 35 minutes.

### Part A: Bug hunt (25 minutes, 12 marks)

**Setting it up.** You need three bugs planted in a **copy** of your app. The best way is to ask a friend or a tutor to plant them without telling you where. If you are working alone, plant them yourself a day earlier, then forget which ones you chose (or write them on paper and hide it).

1. Make sure your current work is committed in GitHub Desktop (the Changes list is empty).
2. In GitHub Desktop click **Current Branch**, then **New Branch**, name it `bug-hunt`, and click **Create Branch**. A **branch** is a separate line of save points. The live site only follows `main`, so nothing you break here can reach GitHub Pages or your phone.
3. Plant **three bugs**, one easy, one medium, one hard, from the bug bank below. Save all files.
4. Commit with the neutral message `Session 8 test copy`. Do not open the History tab, because it would show the changes.

**Bug bank** (your code may differ slightly):

| Level | Where | Change to plant | What you will see |
| --- | --- | --- | --- |
| Easy | `index.html` | Change `id="next-btn"` to `id="nxt-btn"` | Begin Quiz seems to do nothing; console says `Cannot read properties of null (reading 'classList')` |
| Easy | `style.css` | Change `.screen.active` to `.screen .active` (add a space) | Blank page under the header; no screen shows |
| Medium | `app.js`, `getFilteredQuestions` | Remove `.toLowerCase()` | Any difficulty except All says “No questions match” |
| Medium | `app.js`, `showQuestion` | Change `activeQuestions.length - 1` to `activeQuestions.length` in the label check | The last question still says “Next” instead of “See Results” |
| Medium | `app.js`, `getBestScore` | Change `getItem(BEST_KEY)` to `getItem("quizmasterBest")` | “New high score!” appears every game and the Home screen always says 0% |
| Hard | `app.js`, `saveNewQuestion` | Remove `Number(` and its closing bracket so `answer` stays text | Custom questions are always marked wrong; `typeof customQuestions[0].answer` shows `"string"` |
| Hard | `app.js`, `endQuestion` | Delete `stopTimer();` | After answering, the timer keeps counting and shows “Time’s up!” |

**Running the hunt:**

1. The `bug-hunt` branch is current. Open the app with Live Server and use it like a player.
2. Write down each **symptom** you notice. Find the cause with the console, breakpoints, and search (**Ctrl+Shift+F** searches every file). Fix it. Allow about 8 minutes per bug.
3. **Hints** (use one at a time, only when stuck for 2 minutes): (1) which screen or feature, (2) which file or function, (3) which line.

**Scoring (12 marks, 4 per bug):**

- Noticed the symptom and described it clearly: 1
- Found the cause (the line): 1 without hints, half with hints
- Fixed it correctly and tested it: 1
- Explained why it happened in your own words: 1

If you could not find a bug after three hints, look it up in the bank, understand it, and score only the symptom and explanation marks.

### Part B: Explain my app (10 minutes, 8 marks)

Stand at your laptop as if teaching a friend (or record yourself on your phone). Cover each prompt, then mark yourself.

| Prompt | Marks |
| --- | --- |
| “Show me the files in the project and what each one does.” | 2 |
| “Walk me through what happens from clicking Begin Quiz to seeing the first question.” (Mention filtering, shuffling, `activeQuestions`, `showQuestion`, and the timer.) | 2 |
| “Pick any one function and explain it line by line.” | 2 |
| Uses correct words (array, object, function, event, variable, `localStorage`) | 1 |
| “What would you improve, and what can’t the app do yet?” (A good answer: sharing questions between devices.) | 1 |

### Your total score (out of 20)

- **16 to 20:** Excellent. You are ready for Firebase. Be proud.
- **11 to 15:** On track. Revise your weakest area in the first 10 minutes of Session 9.
- **Below 11:** Spend the first half of Session 9 on a guided rebuild of the weak area (functions, arrays and objects, or the DOM). Do not rush into Firebase.

Write down both parts of your score and compare it with your Checkpoint 1 score from Session 6. Note your strongest and weakest skills.

## Part 8: Clean Up, Commit, and Release v0.8

1. In GitHub Desktop, click **Current Branch** and switch back to **main**. If it asks about your changes, choose to leave them on the `bug-hunt` branch. Then use **Branch, Delete** to remove `bug-hunt` (it was never published, so only the local copy is deleted).
2. Make sure `main` has the refactored code (Parts 2 to 5). In VS Code choose **File, Save All**.
3. In **GitHub Desktop** open the **Changes** tab, read the changes, and write the summary `Session 8: refactor, constants, safe loading and polish`.
4. Click **Commit to main**, then **Push origin**.
5. **Release v0.8:** click **Repository, Open on GitHub**, find **Releases** on the right, and click **Create a new release**. Under **Choose a tag** type `v0.8` and choose **Create new tag**. Set the title to `Mid-project` and the description to one line, such as `Refactored, safer loading, mid-project assessment passed`. Click **Publish release**.
6. Open the GitHub Pages link on your phone and play one quiz to confirm everything still works.

## Homework

1. Ask a parent to help you sign in at console.firebase.google.com with the Google account you will use, and check that it opens. **Do not create anything yet.** This avoids delays in Session 9.
2. Draw a **map of your app** on paper: boxes for the files, the screens, and arrows showing how data moves from `questions.js` through `activeQuestions` to the quiz. Mark with a star everything that is saved only in the browser (best score, custom questions).
3. Write a first README: a new file `README.md` in the project with the app’s name, a two-line description, how to play, and three features. (We add a screenshot in Session 12.)
4. **Challenge:** in `saveNewQuestion`, refuse to save a question whose four options are not all different. (Hint: `indexOf` compared with the current position finds repeats.)
5. Fix any bug you did not finish from the hunt, in your main code. Commit and push with the message `Session 8 homework`.

## Self-Check Questions (Checkpoint 8)

Answer these in your own words at the start of Session 9:

| Question | Answer |
| --- | --- |
| Why does refactoring not change what the app does for the player? | Refactoring only changes how the code is written (for example, moving repeated lines into one helper). The same steps still happen, so the player sees the same behaviour. |
| What does `try` / `catch` protect against? | A crash when something inside `try` breaks (such as damaged saved data). JavaScript jumps to `catch` and the app keeps running. |
| Which features of the app only work on one device, and why? | The best score and the custom questions, because they are saved in `localStorage`, which belongs to one browser on one device. |

**You are ready to move on if** you can answer two of three in your own words and your paper map marks the browser-only parts correctly.

## Common Problems and Quick Fixes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| App stopped working after the refactor | A helper was typed with a different name, or `endQuestion()` is missing from `checkAnswer` | Compare function names; check the console |
| Red error `BEST_KEY is not defined` | The Settings section does not have the new constants | Add them above the Quiz state section |
| `CUSTOM_KEY has already been declared` | The old `const CUSTOM_KEY` line is still in the custom section | Delete the old line |
| Next button never appears | `endQuestion` not called, or the ID changed | Check the call in `checkAnswer` and `timeUp` |
| Both a wrong and a right button turn red | `.wrong` added to the wrong button | Only `clickedBtn` gets `wrong`; `revealCorrectAnswer` adds `correct` |
| Breakpoint never pauses | Wrong file open, or the line has no code | Make sure it is `js/app.js` and click a line inside a function |
| GitHub Desktop warns about changes when switching branch | Uncommitted changes | Commit them first, or choose to leave them on the current branch |
| Phone shows the old app | Pages needs a minute, or cache | Wait two minutes and hard-refresh |

Planting bugs on a branch is also your first lesson in branching, which we use again for Firebase in Session 9.

## Full Code for Session 8

This is the complete finished code at the end of Session 8. It leaves out your own extras (Play Again, an About screen, the Delete button, the 10-question limit). Keep those in your real file.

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
const BEST_KEY = "quizmasterBestPercent";
const CUSTOM_KEY = "quizmasterCustomQuestions";

// ----- Quiz state -----
let currentIndex = 0;
let score = 0;
let answered = false;
let timeLeft = TIME_PER_QUESTION;
let timerId = null;
let selectedCategory = "All";
let selectedDifficulty = "All";
let activeQuestions = [];

// ----- Ending a question -----
function revealCorrectAnswer() {
  const correctIndex = activeQuestions[currentIndex].answer;
  const optionButtons = document.querySelectorAll("#options .option-btn");
  optionButtons[correctIndex].classList.add("correct");
}

function endQuestion() {
  answered = true;
  stopTimer();
  document.getElementById("live-score").textContent = `Score: ${score}`;
  document.getElementById("next-btn").classList.remove("hidden");
}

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
  document.getElementById("timer").textContent = "Time's up!";
  revealCorrectAnswer();
  endQuestion();
}

// ----- Best score (saved in the browser) -----
function getBestScore() {
  const saved = localStorage.getItem(BEST_KEY);
  if (saved === null) {
    return 0;
  }
  return Number(saved);
}

function saveBestScore(newPercent) {
  localStorage.setItem(BEST_KEY, newPercent);
}

function showBestOnHome() {
  document.getElementById("home-best").textContent = `${getBestScore()}%`;
}

// ----- Custom questions (saved in the browser) -----
let customQuestions = [];

function saveCustomQuestions() {
  localStorage.setItem(CUSTOM_KEY, JSON.stringify(customQuestions));
}

function loadCustomQuestions() {
  const saved = localStorage.getItem(CUSTOM_KEY);
  if (saved === null) {
    return;
  }

  try {
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      customQuestions = parsed;
      customQuestions.forEach(function (q) {
        questions.push(q);
      });
    }
  } catch (error) {
    console.log("Could not read saved questions:", error);
    customQuestions = [];
  }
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
      box.querySelectorAll(".choice-btn").forEach(function (otherBtn) {
        otherBtn.classList.remove("selected");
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

  if (chosenIndex === activeQuestions[currentIndex].answer) {
    score = score + 1;
  } else {
    clickedBtn.classList.add("wrong");
  }

  revealCorrectAnswer();
  endQuestion();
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

### File: index.html (tab icon added in the head)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>QuizMaster</title>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🧠</text></svg>">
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

### File: css/style.css (fade-in added at the end)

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

.screen.active {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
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
