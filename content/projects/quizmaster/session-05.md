# QuizMaster Session 5: Timer, Results, and High Score

*Techbase Consultant Services · Session 5 of 12 · Absolute-beginner guide*

## How This Guide Teaches You

Every piece of the app is built in tiny steps. Each step has three parts:

1. **Expectation:** what we want to achieve next, and why.
2. **Code:** the code so far. Lines you already typed stay. The newest lines are the new ones.
3. **Explanation:** what each new line means, so you understand it the moment you type it.

Type every line yourself. The complete finished files are at the very bottom so you can check your work.

## What You Will Build

Your quiz currently lets a player think forever and forgets their score the moment the page closes. In this session you will add a **15-second countdown** for every question, treat "time is up" like a wrong answer, and **save the best score** inside the browser so it is still there tomorrow. You will also show "New high score!" on the Result screen and the best score on the Home screen.

## What You Need First

- VS Code with Live Server, Chrome, and GitHub Desktop with the `quizmaster` repository cloned.
- Your finished Session 4 files. We keep everything from Session 4 and only add or change a few places.

## Quick Recap of Session 4 (10 minutes)

Answer from memory, then check yourself against the Session 4 guide:

1. What happens, step by step, when you click the right answer?
2. What does `if (answered) { return; }` protect against?
3. Why do we set `score = 0` in `startQuiz`?

Look at your "3 bugs or ideas" list from homework. Expect things like: no timer, no play again, same order every time, score disappears. Today we fix the timer and the remembered score. We keep the rest for later sessions.

Now think: *what stops a player from thinking for ten minutes? How can the game remember my best score when I come back tomorrow?*

## Part 1: Update the HTML

Open `index.html`. We make three small changes.

### 1.1 A best score on the Home screen

**Expectation:** Show the saved best score under the tagline on the Home screen.

```html
<section id="home-screen" class="screen active">
  <h2>Welcome!</h2>
  <p>Test your brain and beat your best score.</p>
  <p>Best score: <span id="home-best">0</span></p>
  <button id="start-btn">Start Quiz</button>
</section>
```

**Explanation:** The new line is `<p>Best score: <span id="home-best">0</span></p>`. The words "Best score:" are fixed. The `span` is a tiny wrapper around the number, with an id, so JavaScript can replace the `0` with the saved best score.

### 1.2 A timer line on the Quiz screen

**Expectation:** Show the countdown on the Quiz screen, under the live score line.

```html
<section id="quiz-screen" class="screen">
  <h2 id="question-number">Question 1</h2>
  <p id="question-category" class="question-meta"></p>
  <p id="live-score" class="question-meta">Score: 0</p>
  <p id="timer" class="timer">Time: 15</p>
  <p id="question-text"></p>
  <div id="options"></div>
  <button id="next-btn" class="hidden">Next</button>
</section>
```

**Explanation:** The new line is `<p id="timer" class="timer">Time: 15</p>`. It has an **id** (`timer`) so JavaScript can change it every second, and a **class** (`timer`) so CSS can style it.

### 1.3 The high-score message on the Result screen

**Expectation:** The Result screen should be able to say "New high score!" and show the best score. If you did the Session 4 exercise, keep your `result-message` line too.

```html
<section id="result-screen" class="screen">
  <h2>Quiz Complete!</h2>
  <p>Your score: <span id="final-score">0</span></p>
  <p id="high-score-message"></p>
  <p>Best score: <span id="best-score">0</span></p>
  <button id="home-btn">Back to Home</button>
</section>
```

**Explanation:** `high-score-message` is an empty paragraph. JavaScript will write "New high score!" in it when the player beats their best. `best-score` is the `span` that will show the saved best score on this screen.

## Part 2: Update the CSS

**Expectation:** Make the countdown bold and a bit bigger. Add this at the end of `css/style.css`.

```css
.timer {
  font-weight: bold;
}
```

**Explanation:** `.timer` finds the element with the class `timer`. `font-weight: bold;` makes it bold.

```css
.timer {
  font-weight: bold;
  font-size: 1.3rem;
  margin-bottom: 12px;
}
```

**Explanation:** `font-size: 1.3rem;` makes it a little larger than normal. `margin-bottom: 12px;` adds a gap underneath.

## Part 3: Build the Timer

Open `js/app.js`. Keep everything from Session 4. We add and change a few places. Test after each step.

### 3.1 A setting and two new memory boxes

**Expectation:** The number of seconds per question should be one easy-to-change setting, and the app must remember how many seconds are left. Add the first block **above** the quiz state, and the other two lines **below** the existing variables.

```js
// ----- Settings -----
const TIME_PER_QUESTION = 15;
```

**Explanation:** `const` creates a box that will never change while the game runs. We write names of settings in CAPITAL LETTERS so everyone can see "this is a setting". If you later change `15` to `10`, the whole game changes.

```js
// ----- Quiz state -----
let currentIndex = 0;
let score = 0;
let answered = false;
let timeLeft = TIME_PER_QUESTION;
```

**Explanation:** `timeLeft` remembers how many seconds remain. It starts at the full time, taken from the setting above.

```js
// ----- Quiz state -----
let currentIndex = 0;
let score = 0;
let answered = false;
let timeLeft = TIME_PER_QUESTION;
let timerId = null;
```

**Explanation:** `timerId` will hold the "ticket number" of our alarm clock, which we need later to switch the alarm off. `null` is JavaScript's word for "nothing here yet".

### 3.2 The timer functions

**Expectation:** Write four small functions: draw the time, stop the clock, start the clock, and handle running out of time. Place them above `showQuestion`.

```js
// ----- Timer -----
function updateTimerDisplay() {
  document.getElementById("timer").textContent = `Time: ${timeLeft}`;
}
```

**Explanation:** A tiny function that only redraws the timer text, for example "Time: 14", from the current `timeLeft`. Having it as its own function means we can call it from many places.

```js
function stopTimer() {
  clearInterval(timerId);
}
```

**Explanation:** `clearInterval(timerId)` switches off the alarm whose ticket number is stored in `timerId`. To see why this matters, first meet the function that starts the alarm.

```js
function startTimer() {
  stopTimer(); // always clear any old timer first
  timeLeft = TIME_PER_QUESTION;
  updateTimerDisplay();
}
```

**Explanation:**

- `stopTimer();` first switches off any old alarm. Without this, old alarms keep ringing and the countdown speeds up.
- `timeLeft = TIME_PER_QUESTION;` puts the full 15 seconds back.
- `updateTimerDisplay();` shows "Time: 15" straight away.

```js
function startTimer() {
  stopTimer(); // always clear any old timer first
  timeLeft = TIME_PER_QUESTION;
  updateTimerDisplay();

  timerId = setInterval(function () {
  }, 1000);
}
```

**Explanation:** `setInterval` is an **alarm that rings again and again**. It takes two things: a function to run, and a gap in **milliseconds** (1000 milliseconds is one second). It gives back a ticket number, which we save in `timerId`. The function inside is empty for now.

```js
  timerId = setInterval(function () {
    timeLeft = timeLeft - 1;
    updateTimerDisplay();
  }, 1000);
}
```

**Explanation:** Every second this function runs. `timeLeft = timeLeft - 1;` takes one second away, then we redraw the number.

```js
  timerId = setInterval(function () {
    timeLeft = timeLeft - 1;
    updateTimerDisplay();
    if (timeLeft === 0) {
      timeUp();
    }
  }, 1000);
}
```

**Explanation:** `if (timeLeft === 0)` asks "has the time run out?" If yes, call `timeUp()`, a function we write now.

```js
function timeUp() {
  stopTimer();
  answered = true;
  document.getElementById("timer").textContent = "Time's up!";
}
```

**Explanation:**

- `stopTimer();` switches the alarm off, so the number does not go below 0.
- `answered = true;` locks the question exactly as a wrong answer does, so clicks no longer count.
- The last line tells the player.

```js
function timeUp() {
  stopTimer();
  answered = true;
  document.getElementById("timer").textContent = "Time's up!";

  const correctIndex = questions[currentIndex].answer;
  const optionButtons = document.querySelectorAll("#options .option-btn");
  optionButtons[correctIndex].classList.add("correct");
  document.getElementById("next-btn").classList.remove("hidden");
}
```

**Explanation:** The same four ideas you met in `checkAnswer`: find the right position, find the buttons, turn the right one green, and show the Next button. No point is added, because the player did not answer in time.

### 3.3 Start the timer for every question

**Expectation:** Each time a question appears, a fresh countdown should begin. Find the **very end** of `showQuestion`, after the `forEach` loop, and add one line.

```js
  q.options.forEach(function (optionText, i) {
    // ...the code that makes the four buttons...
  });

  startTimer();
}
```

**Explanation:** The new line is `startTimer();`. Each question now begins with a clean 15 seconds.

### 3.4 Stop the timer when the player answers

**Expectation:** When a player answers, the countdown must stop. Otherwise it would keep running and later say "Time's up!" on an answered question. In `checkAnswer`, add one line right after `answered = true;`.

```js
function checkAnswer(chosenIndex, clickedBtn) {
  if (answered) {
    return;
  }
  answered = true;
  stopTimer();
```

**Explanation:** The new line is `stopTimer();`. It switches the alarm off the moment an answer is clicked.

**Check:** Start a quiz. The timer counts down from 15. Click an answer: the timer stops. Wait for 0 on another question: it says "Time's up!", the right answer turns green, and Next appears.

## Part 4: Save the Best Score

Now the second big idea of this session: a **notebook inside the browser**. It is called `localStorage`. The page can write a note in it and read the note later, even after the page was closed and the phone restarted. Two things to remember: the notebook belongs to **one browser on one device**, and everything written in it becomes **text**.

### 4.1 Read the saved best score

**Expectation:** Write a function that gives back the saved best score, or 0 if nothing is saved yet. Add it below the timer code.

```js
// ----- Best score (saved in the browser) -----
function getBestScore() {
  const saved = localStorage.getItem("quizmasterBest");
}
```

**Explanation:** `localStorage.getItem("quizmasterBest")` reads the note named `quizmasterBest` from the browser notebook and stores it in `saved`. The note’s name is called a **key**. We pick the name ourselves.

```js
function getBestScore() {
  const saved = localStorage.getItem("quizmasterBest");
  if (saved === null) {
    return 0;
  }
}
```

**Explanation:** The very first time anyone plays, there is no note, and `getItem` gives back `null` (“nothing”). In that case `return 0;` hands back 0 and stops. `return` is how a function **gives back a value** to whoever called it.

```js
function getBestScore() {
  const saved = localStorage.getItem("quizmasterBest");
  if (saved === null) {
    return 0;
  }
  return Number(saved);
}
```

**Explanation:** If a note exists, we give it back. But the notebook only stores text, so `"7"` is text, not the number 7. `Number(saved)` turns the text back into a real number. Without this, comparing scores would not work properly.

### 4.2 Save a new best score

**Expectation:** Write a function that saves a score into the notebook.

```js
function saveBestScore(newScore) {
  localStorage.setItem("quizmasterBest", newScore);
}
```

**Explanation:** `newScore` is the placeholder for the score we hand in. `localStorage.setItem("quizmasterBest", newScore)` writes the note: the first thing is the key (the note’s name), the second is the value to store.

### 4.3 Show the best score on the Home screen

**Expectation:** Write a function that puts the saved best score on the Home screen.

```js
function showBestOnHome() {
  document.getElementById("home-best").textContent = getBestScore();
}
```

**Explanation:** It finds the `span` on the Home screen and sets its text to whatever `getBestScore()` gives back. This is why `return` mattered: the value comes straight out of the function and into the text.

### 4.4 Use the best score in showResult

**Expectation:** When the quiz ends, compare the new score with the best score, save it if it is higher, and celebrate. Replace your `showResult` function step by step.

```js
// ----- Result screen -----
function showResult() {
  stopTimer();
  document.getElementById("final-score").textContent =
    `${score} out of ${questions.length}`;
}
```

**Explanation:** The new first line, `stopTimer();`, makes sure no alarm is still running when the quiz ends. The next lines are the ones from Session 4. We removed the `showScreen` line for a moment. We put it back at the end.

```js
function showResult() {
  stopTimer();
  document.getElementById("final-score").textContent =
    `${score} out of ${questions.length}`;

  let best = getBestScore();
  const message = document.getElementById("high-score-message");
}
```

**Explanation:** `let best = getBestScore();` gets the saved best score. We use `let` because it may change in a moment. `message` is the empty paragraph where we may write “New high score!”.

```js
  let best = getBestScore();
  const message = document.getElementById("high-score-message");

  if (score > best) {
    saveBestScore(score);
    best = score;
    message.textContent = "New high score!";
  } else {
    message.textContent = "";
  }
}
```

**Explanation:**

- `if (score > best)` asks: “did the player beat the best score?” The sign `>` means “greater than”.
- If yes: `saveBestScore(score);` writes the new best into the notebook, `best = score;` updates our local copy, and we show “New high score!”.
- `else` (not a new best): the message is emptied, and the best score does not drop.

```js
  } else {
    message.textContent = "";
  }

  document.getElementById("best-score").textContent = best;
  showBestOnHome();
  showScreen("result-screen");
}
```

**Explanation:** Show the best score on the Result screen, refresh the Home screen’s best score too, and finally show the Result screen. If you did the Session 4 exercise, keep its `result-message` lines inside `showResult` as well.

### 4.5 Show the saved best score when the page opens

**Expectation:** When the page loads, the Home screen should already show the saved best score. At the very bottom of `app.js`, after the button code, add:

```js
// ----- Run when the page opens -----
showBestOnHome();
```

**Explanation:** This line is outside every function, so it runs once, as soon as the page opens.

If you added a “Back to Home” button on the **Quiz screen** as Session 1 homework, add `stopTimer();` as the first line of its click handler. Otherwise the timer keeps running behind the Home screen.

## Part 5: Play-Test, Break It on Purpose, and Look Inside the Notebook

1. **Play-test:** finish a full quiz. A first score beats the saved 0 and shows “New high score!”. Play again with a lower score: no message appears and the best score does not drop.
2. **Break it on purpose:** temporarily delete the `stopTimer();` line at the top of `startTimer`, then answer two questions and watch the countdown. It runs faster and faster because old alarms were never switched off. Think about why, then put the line back. This shows why `clearInterval` matters.
3. **Look inside the notebook:** press F12, open the **Application** tab (click `>>` if you cannot see it), then **Local Storage**, and choose the `localhost` address. You will see the key `quizmasterBest` with your best score. Double-click the value, change it to `99`, refresh, and the Home screen shows 99. Change it back to a normal number. Ask yourself: *could a player cheat this way? What does that tell us about storing scores that really matter?* This question leads to Firebase later.

## Part 6: Try One Without Help

1. Make the timer **turn red** when 5 seconds or fewer remain.
   - In `css/style.css` add `.timer.danger { color: var(--wrong); }`.
   - In `updateTimerDisplay`, use an `if` / `else` on `timeLeft` to add or remove the class `danger` with `classList`.
2. Change `TIME_PER_QUESTION` to 10 and play. Notice that only one number changed.
3. Challenge: show `Time: 5 seconds` with the word “seconds” when more than one second is left, and `Time: 1 second` otherwise.

**Answer (look only after you have tried):**

```js
function updateTimerDisplay() {
  const timerEl = document.getElementById("timer");

  if (timeLeft === 1) {
    timerEl.textContent = "Time: 1 second";
  } else {
    timerEl.textContent = `Time: ${timeLeft} seconds`;
  }

  if (timeLeft <= 5) {
    timerEl.classList.add("danger");
  } else {
    timerEl.classList.remove("danger");
  }
}
```

`<=` means “less than or equal to”. The red colour comes from the `.timer.danger` rule: an element with both classes `timer` and `danger`.

## Part 7: Save Your Work with GitHub Desktop

1. In VS Code choose **File, Save All**.
2. In **GitHub Desktop** open the **Changes** tab. Three files should have changed: `index.html`, `css/style.css` and `js/app.js`. Click `app.js` and read the green lines.
3. Summary: `Session 5: timer, high score and results`.
4. Click **Commit to main**, then **Push origin**.
5. After a minute or two, open your GitHub Pages link on your phone and play a quiz. Compare the best score on the phone with the one on the laptop and think about why they differ.

## Homework

1. Add a **Play Again** button on the Result screen that starts a new quiz without going through the Home screen. (Hint: it needs a button in the HTML and a click handler that calls `startQuiz`.)
2. On your phone, play until you beat the phone’s best score. Write down one sentence on why the phone and laptop have different best scores.
3. In your notebook, write what `setInterval` and `clearInterval` do, using the word “alarm”.
4. Add 5 more questions to reach at least 15, with a mix of categories and difficulties (this prepares Session 6).
5. Commit and push with the message `Session 5 homework`.

**Check your answer for homework 1:** add `<button id="play-again-btn">Play Again</button>` in the Result screen, and in `app.js` add `document.getElementById("play-again-btn").addEventListener("click", startQuiz);`.

## Self-Check Questions (Checkpoint 5)

| Question | Answer |
| --- | --- |
| What is the difference between `setInterval` and `setTimeout`? | `setInterval` repeats again and again at a set gap. `setTimeout` runs only once. |
| Why do we call `stopTimer()` when an answer is clicked? | So the countdown stops. Otherwise it keeps running and could say “Time’s up!” on a question that is already answered. |
| Why do we use `Number()` when reading the best score from `localStorage`? | `localStorage` stores everything as text. `Number()` turns it back into a real number so comparing scores works. |
| Why does the phone show a different best score from the laptop? | `localStorage` belongs to one browser on one device. |

**You are ready to move on if** you can answer three of the four in your own words and the timer works without double-speed or console errors.

## Common Problems and Quick Fixes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| Timer does not appear or stays at 15 | `startTimer()` not called, or the `timer` ID was changed | Check the last line of `showQuestion` and the ID in the HTML |
| Timer counts faster each question | `stopTimer()` missing from the top of `startTimer` | Put it back |
| Timer keeps going after answering | `stopTimer()` missing in `checkAnswer` | Add it after `answered = true;` |
| Timer runs on the Home screen | Back to Home pressed during a quiz without stopping the timer | Add `stopTimer();` to that button’s handler |
| Red error `timeUp is not defined` | A typo in the function name | Compare names exactly, including capital letters |
| “New high score!” appears every time | Best score compared as text, or never saved | Check `Number(saved)` and that `saveBestScore(score)` runs |
| Best score is always 0 after refresh | `setItem` and `getItem` use different key names | Both must say `quizmasterBest` |
| Home screen shows 0 on first load | `showBestOnHome();` missing at the bottom | Add the run-on-open line |
| Best score shows `null` | `getItem` result used without the `null` check | Return 0 when `saved === null` |

## Full Code for Session 5

This is the complete finished code at the end of Session 5. The Part 6 exercise and the homework are not included, so your own version may differ slightly.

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

  const correctIndex = questions[currentIndex].answer;
  const optionButtons = document.querySelectorAll("#options .option-btn");
  optionButtons[correctIndex].classList.add("correct");
  document.getElementById("next-btn").classList.remove("hidden");
}

// ----- Best score (saved in the browser) -----
function getBestScore() {
  const saved = localStorage.getItem("quizmasterBest");
  if (saved === null) {
    return 0;
  }
  return Number(saved);
}

function saveBestScore(newScore) {
  localStorage.setItem("quizmasterBest", newScore);
}

function showBestOnHome() {
  document.getElementById("home-best").textContent = getBestScore();
}

// ----- Show one question -----
function showQuestion(index) {
  const q = questions[index];
  answered = false;

  document.getElementById("question-number").textContent =
    `Question ${index + 1} of ${questions.length}`;
  document.getElementById("question-category").textContent =
    `${q.category} - ${q.difficulty}`;
  document.getElementById("live-score").textContent = `Score: ${score}`;
  document.getElementById("question-text").textContent = q.question;

  const nextBtn = document.getElementById("next-btn");
  nextBtn.classList.add("hidden");
  if (index === questions.length - 1) {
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

  const correctIndex = questions[currentIndex].answer;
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
  document.getElementById("final-score").textContent =
    `${score} out of ${questions.length}`;

  let best = getBestScore();
  const message = document.getElementById("high-score-message");

  if (score > best) {
    saveBestScore(score);
    best = score;
    message.textContent = "New high score!";
  } else {
    message.textContent = "";
  }

  document.getElementById("best-score").textContent = best;
  showBestOnHome();
  showScreen("result-screen");
}

// ----- Start a new game -----
function startQuiz() {
  currentIndex = 0;
  score = 0;
  showQuestion(currentIndex);
  showScreen("quiz-screen");
}

// ----- Buttons -----
document.getElementById("start-btn").addEventListener("click", startQuiz);

document.getElementById("next-btn").addEventListener("click", function () {
  if (currentIndex < questions.length - 1) {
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
```

### File: js/questions.js (unchanged; your homework adds more questions)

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
