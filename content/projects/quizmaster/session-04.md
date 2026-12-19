# QuizMaster Session 4: Answering and Scoring

*Techbase Consultant Services · Session 4 of 12 · Absolute-beginner guide*

## How This Guide Teaches You

Every piece of the app is built in tiny steps. Each step has three parts:

1. **Expectation:** what we want to achieve next, and why.
2. **Code:** the code so far. Lines you already typed stay. The newest lines are the new ones.
3. **Explanation:** what each new line means, so you understand it the moment you type it.

Type every line yourself. The complete finished files are at the very bottom so you can check your work. Do not copy them before you have typed each step.

## What You Will Build

This is the biggest session so far, and the first time QuizMaster becomes a real game. You will make the answer buttons clickable, decide whether the chosen answer is right, keep a running score, show green and red feedback, move from question to question, and finish on the Result screen. A **Play again** route (Back to Home, then Start) resets everything properly.

## What You Need First

- VS Code with Live Server, Chrome, and GitHub Desktop with the `quizmaster` repository cloned.
- Your finished Session 3 files, including the questions in `js/questions.js`.

## Quick Recap of Session 3 (10 minutes)

Answer from memory, then check yourself against the Session 3 guide:

1. What is the difference between an array and an object?
2. What do you get from `questions[2].options[3]`?
3. Why must `questions.js` load before `app.js`?

Also open your homework: you should have 10 questions. In the console, check that `questions.length` is `10`, and click through all of them with the Next button.

Now think: *what does a quiz game need that we do not have yet?* Clicking an answer, knowing if it is right, a score, and an ending.

## Part 1: Plan the Game on Paper

Before any code, read this flow and say each step out loud in your own words:

1. **Start button:** set the score to 0 and go to question 1.
2. **Show question:** create the four answer buttons and hide the Next button.
3. **Player clicks an answer:** lock the question (only one try) and compare the chosen position with `answer`.
4. **If right:** the score goes up by 1 and the button turns green. **If wrong:** the button turns red and the correct one turns green.
5. **Show the Next button.** When pressed: go to the next question, or to the Result screen after the last one.

The app needs three "memory boxes" (variables) to do all this:

- `currentIndex`: which question we are on.
- `score`: how many answers were right.
- `answered`: has this question been answered yet? (`true` or `false`)

## Part 2: Update the HTML

Open `index.html`. The Quiz screen needs a live score line, and the Next button must start hidden. We also no longer need the old "Finish (test)" button.

### 2.1 A live score line

**Expectation:** While playing, the player should see "Score: 0", "Score: 1" and so on. Find your Quiz screen. Add one new line under the category line.

```html
<section id="quiz-screen" class="screen">
  <h2 id="question-number">Question 1</h2>
  <p id="question-category" class="question-meta"></p>
  <p id="live-score" class="question-meta">Score: 0</p>
  <p id="question-text"></p>
  <div id="options"></div>
```

**Explanation:** The new line is `<p id="live-score" class="question-meta">Score: 0</p>`. It is a paragraph with an id, so JavaScript can change its words later. It uses the class `question-meta` so it looks like the small grey category line.

### 2.2 A Next button that starts hidden

**Expectation:** The Next button should be invisible until the player has answered. Replace your two test buttons (`next-btn` and `finish-btn`) with one button.

```html
<section id="quiz-screen" class="screen">
  <h2 id="question-number">Question 1</h2>
  <p id="question-category" class="question-meta"></p>
  <p id="live-score" class="question-meta">Score: 0</p>
  <p id="question-text"></p>
  <div id="options"></div>
  <button id="next-btn" class="hidden">Next</button>
</section>
```

**Explanation:** The button now has `class="hidden"`. We will define what `hidden` does in the next part. The `finish-btn` line is gone, because the game will now reach the Result screen by itself after the last question. If you added a "Back to Home" button on the Quiz screen as homework, keep it below the Next button.

The Result screen stays as it is. It already has `<span id="final-score">`.

## Part 3: Update the CSS

**Expectation:** Create a tiny class whose only job is to hide things. Add this at the very end of `css/style.css`.

```css
.hidden {
  display: none;
}
```

**Explanation:** `.hidden` finds any element that has the class `hidden`. `display: none;` makes it invisible and removes its space. JavaScript will add the word `hidden` to hide something and remove it to show the thing again, without ever touching the CSS file.

## Part 4: Write the Game Logic in app.js

You will now rebuild `js/app.js` in stages. Keep the `showScreen` function at the top. Delete the old test lines: `let score = 3;` with its `textContent` line, and the old `finish-btn` handler. Test after every stage.

### 4.1 The three memory variables

**Expectation:** Create the three memory boxes. Replace the old `currentIndex` line under `showScreen` with this block.

```js
// ----- Quiz state -----
let currentIndex = 0;
```

**Explanation:** This is the box you already know: the question number we are on, starting at 0.

```js
// ----- Quiz state -----
let currentIndex = 0;
let score = 0;
```

**Explanation:** `score` remembers how many answers were right. It starts at zero.

```js
// ----- Quiz state -----
let currentIndex = 0;
let score = 0;
let answered = false;
```

**Explanation:** `answered` remembers whether the current question has been answered. Its value `false` is a **boolean**: a value that is only ever `true` or `false`, like a light switch. `false` means "not answered yet". Notice there are no quotes around `false`.

### 4.2 Upgrade showQuestion

**Expectation:** `showQuestion` needs five upgrades: reset the "answered" memory, show the live score, hide the Next button, label the Next button, and make every answer button clickable. We change your Session 3 function a little at a time.

Here is the start of your Session 3 function:

```js
function showQuestion(index) {
  const q = questions[index];
```

**Upgrade 1.** Add one line directly under `const q = ...;`:

```js
function showQuestion(index) {
  const q = questions[index];
  answered = false;
```

**Explanation:** A brand-new question has not been answered yet, so we reset the memory box to `false`. No `let` is needed because the box already exists. We are only changing what is inside it.

**Upgrade 2.** Find your question text line. Add the live score line just above it:

```js
  document.getElementById("live-score").textContent = `Score: ${score}`;
  document.getElementById("question-text").textContent = q.question;
```

**Explanation:** The first line writes "Score: 2", for example, by placing the value of `score` inside the `${ }` slot of a backtick string. The second line is the one you already had.

**Upgrade 3.** Add these two lines under the question text line:

```js
  const nextBtn = document.getElementById("next-btn");
  nextBtn.classList.add("hidden");
```

**Explanation:** The first line finds the Next button and gives it the short name `nextBtn`. The second adds the class `hidden`, so the button is invisible every time a new question appears.

**Upgrade 4.** Add this decision under those two lines:

```js
  const nextBtn = document.getElementById("next-btn");
  nextBtn.classList.add("hidden");
  if (index === questions.length - 1) {
    nextBtn.textContent = "See Results";
  } else {
    nextBtn.textContent = "Next";
  }
```

**Explanation:**

- `if (index === questions.length - 1)` asks a yes-or-no question: "is this the **last** question?" The last index is the total minus 1. `===` means "is exactly equal to". Do not mix it up with a single `=`, which means "store".
- If yes, the button says "See Results".
- `else` means "otherwise". On every other question the button says "Next".

**Upgrade 5.** Now go to the loop that makes the answer buttons. Find these lines from Session 3:

```js
  q.options.forEach(function (optionText, i) {
    const btn = document.createElement("button");
    btn.textContent = optionText;
    btn.classList.add("option-btn");
    btn.dataset.index = i;
    optionsBox.appendChild(btn);
  });
```

Delete the line `btn.dataset.index = i;` and put four new lines in its place:

```js
  q.options.forEach(function (optionText, i) {
    const btn = document.createElement("button");
    btn.textContent = optionText;
    btn.classList.add("option-btn");
    btn.addEventListener("click", function () {
      checkAnswer(i, btn);
    });
    optionsBox.appendChild(btn);
  });
}
```

**Explanation:**

- `btn.addEventListener("click", function () { ... })` says: "when **this** button is clicked, run this code". The `dataset` line is no longer needed because the button now remembers its own position directly.
- `checkAnswer(i, btn);` calls a function we will write in the next step. We hand it two things: `i`, the position of the clicked answer, and `btn`, the button itself.
- The loop creates four buttons. Button 0 remembers `i = 0`, button 1 remembers `i = 1`, and so on. Each one has its own click event.

If you save now, clicking an answer will give a red error because `checkAnswer` does not exist yet. That is expected.

### 4.3 The checkAnswer function (the heart of the game)

**Expectation:** Write the function that runs when the player clicks an answer. It must decide right or wrong, update the score and colour the buttons. Place it below `showQuestion`. We build it one line at a time.

```js
// ----- Check the chosen answer -----
function checkAnswer(chosenIndex, clickedBtn) {
}
```

**Explanation:** `checkAnswer` is a new function with **two** placeholders (parameters), separated by a comma. `chosenIndex` will receive the position of the answer the player clicked (0 to 3). `clickedBtn` will receive the button that was clicked. Remember that `showQuestion` calls it with `checkAnswer(i, btn)`.

```js
function checkAnswer(chosenIndex, clickedBtn) {
  if (answered) {
    return;
  }
}
```

**Explanation:**

- `if (answered)` asks "is `answered` true?" It is the short way of writing `answered === true`.
- `return;` stops the function immediately. Nothing below it runs.
- Together: if the question was already answered, do nothing. Without this guard, a player could click all four answers and keep scoring.

```js
function checkAnswer(chosenIndex, clickedBtn) {
  if (answered) {
    return;
  }
  answered = true;
}
```

**Explanation:** This is the first click on this question, so we lock it: `answered` becomes `true`. From now on the guard above will stop any further clicks.

```js
function checkAnswer(chosenIndex, clickedBtn) {
  if (answered) {
    return;
  }
  answered = true;

  const correctIndex = questions[currentIndex].answer;
  const optionButtons = document.querySelectorAll("#options .option-btn");
}
```

**Explanation:**

- `questions[currentIndex].answer` reads like a sentence: take the current question, then read its `answer` property. That is the position of the right option. We store it in `correctIndex`.
- `document.querySelectorAll("#options .option-btn")` finds **all** elements with the class `option-btn` that are inside the element with the id `options`. The space between the two names means "inside". We get a list of the four answer buttons, in order, stored in `optionButtons`.

```js
function checkAnswer(chosenIndex, clickedBtn) {
  if (answered) {
    return;
  }
  answered = true;

  const correctIndex = questions[currentIndex].answer;
  const optionButtons = document.querySelectorAll("#options .option-btn");

  if (chosenIndex === correctIndex) {
    score = score + 1;
    clickedBtn.classList.add("correct");
  }
}
```

**Explanation:**

- `chosenIndex === correctIndex` compares two numbers. It is `true` only when they are exactly equal, which means the player chose the right answer.
- `score = score + 1;` means: take the old score, add one, store it back.
- `clickedBtn.classList.add("correct");` adds the class `correct` to the clicked button, so your Session 2 CSS turns it green.

```js
  if (chosenIndex === correctIndex) {
    score = score + 1;
    clickedBtn.classList.add("correct");
  } else {
    clickedBtn.classList.add("wrong");
    optionButtons[correctIndex].classList.add("correct");
  }
}
```

**Explanation:**

- `else` runs when the answer was wrong.
- `clickedBtn.classList.add("wrong");` turns the clicked button red.
- `optionButtons[correctIndex]` uses the array idea from Session 3: pick the button at the right position. We add `correct` to it so the right answer glows green and the player learns it.

```js
  } else {
    clickedBtn.classList.add("wrong");
    optionButtons[correctIndex].classList.add("correct");
  }

  document.getElementById("live-score").textContent = `Score: ${score}`;
  document.getElementById("next-btn").classList.remove("hidden");
}
```

**Explanation:** These two lines are **outside** the `if / else`, so they run after either result. The first refreshes the score line. The second removes the class `hidden` from the Next button, so it appears now that the question has been answered.

### 4.4 showResult and startQuiz

**Expectation:** We need a function that shows the final score, and a function that starts a fresh game. Add both below `checkAnswer`.

```js
// ----- Result screen -----
function showResult() {
  document.getElementById("final-score").textContent =
    `${score} out of ${questions.length}`;
  showScreen("result-screen");
}
```

**Explanation:** `showResult()` has empty brackets because it needs nothing handed in. The first statement builds text such as "3 out of 5" and puts it in the `final-score` span. The second shows the Result screen.

```js
// ----- Start a new game -----
function startQuiz() {
  currentIndex = 0;
  score = 0;
  showQuestion(currentIndex);
  showScreen("quiz-screen");
}
```

**Explanation:** `startQuiz` begins a fresh game. `currentIndex = 0;` goes back to question 1. `score = 0;` clears the old score, so a second game does not start with the old one. Then it draws the first question and shows the Quiz screen.

### 4.5 Connect the buttons

**Expectation:** Hook the Start, Next and Home buttons to the new functions. Replace the old button code at the bottom of the file, step by step.

```js
// ----- Buttons -----
document.getElementById("start-btn").addEventListener("click", startQuiz);
```

**Explanation:** Notice there are **no brackets** after `startQuiz`. We hand the function itself to the button so it runs **later**, on click. With brackets (`startQuiz()`) it would run immediately, before anyone clicked.

```js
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
```

**Explanation:** This is your Session 3 Next button with one addition. `else` means: if there is **no** next question, this was the last one, so show the Result screen.

```js
document.getElementById("home-btn").addEventListener("click", function () {
  showScreen("home-screen");
});
```

**Explanation:** Unchanged from Session 1: Back to Home. If you kept other Session 1 buttons (About, an extra Back to Home), keep their handlers too.

## Part 5: Play-Test and Trace

1. Play the whole quiz once, answering correctly each time. The score should go up and the Result screen should say "5 out of 5" (or the number of questions you have).
2. Press Back to Home, start again, and answer wrongly on purpose. The score should start from 0 again. Which line makes sure of that? (`score = 0` in `startQuiz`.)
3. Click several answers on one question. Only the first click should count.
4. **Paper trace.** Here is a worked example. When you click the **right** answer on question 1:
   - The click runs `checkAnswer(i, btn)`.
   - `answered` is `false`, so the function continues, and `answered` becomes `true`.
   - `chosenIndex === correctIndex` is true, so `score` becomes 1.
   - The clicked button gets the class `correct` and turns green.
   - The score line shows "Score: 1" and the Next button appears.

## Part 6: Try One Without Help

1. Add this line under the Result screen's score paragraph in `index.html`: `<p id="result-message"></p>`.
2. In `showResult`, work out the percentage and show a message: for 80% or more, "Great job!"; otherwise, "Keep practising!".
3. Challenge: use three messages instead of two (for example 80% or more, 50% or more, and below 50%) using `else if`.

**Hint:** `const percentage = (score / questions.length) * 100;` followed by an `if` / `else`, then `document.getElementById("result-message").textContent = ...`.

**Answer (look only after you have tried):**

```js
function showResult() {
  document.getElementById("final-score").textContent =
    `${score} out of ${questions.length}`;

  const percentage = (score / questions.length) * 100;
  const message = document.getElementById("result-message");
  if (percentage >= 80) {
    message.textContent = "Great job!";
  } else if (percentage >= 50) {
    message.textContent = "Good effort!";
  } else {
    message.textContent = "Keep practising!";
  }

  showScreen("result-screen");
}
```

`score / questions.length` gives a fraction such as 0.8. Multiplying by 100 turns it into a percentage. `>=` means "greater than or equal to". `else if` adds one more question to ask when the first one is false.

## Part 7: Save Your Work with GitHub Desktop

1. In VS Code choose **File, Save All**.
2. In **GitHub Desktop** open the **Changes** tab. There should be three changed files: `index.html`, `css/style.css` and `js/app.js`. Click `app.js` and read the green and red lines: red is the old test code, green is the real game.
3. Summary: `Session 4: scoring, answer checking and result screen`.
4. Click **Commit to main**, then **Push origin**.
5. After a minute or two, open your GitHub Pages link on your phone and play the full quiz there.

## Homework

1. Play the quiz 3 times and write down **3 bugs or improvement ideas** (for example: no sound, no timer, same order every time, no way to play again).
2. Make sure `questions.js` has at least 10 questions with the right answer in different positions (not always option B). Test each one.
3. In your notebook, write the paper trace of what happens when a **wrong** answer is clicked.
4. Commit and push with the message `Session 4 homework`.

## Self-Check Questions (Checkpoint 4)

| Question | Answer |
| --- | --- |
| Trace through the code on paper: what happens when you click the right answer? | `checkAnswer` runs, `answered` becomes true, `chosenIndex === correctIndex` is true, `score` goes up by 1, the button turns green, the score line updates and the Next button appears. |
| What does `if (answered) { return; }` protect against? | A player clicking several answers on the same question and scoring more than once. |
| Why do we set `score = 0` inside `startQuiz`? | So every new game starts from zero instead of keeping the score of the last game. |

**You are ready to move on if** you can answer two of the three in your own words and can play through the quiz without errors in the console.

## Common Problems and Quick Fixes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| Clicking an answer does nothing | Click event missing inside the `forEach`, or a `checkAnswer` typo | Check the `btn.addEventListener` lines and the function name |
| Next button never appears | `classList.remove("hidden")` missing, or an ID typo | Check `next-btn` in the HTML and in `checkAnswer` |
| Next button shows before answering | `hidden` class missing in the HTML, or not added in `showQuestion` | Check the HTML and the `classList.add("hidden")` line |
| Score keeps growing with many clicks | `answered` check missing | Add `if (answered) { return; }` at the top of `checkAnswer` |
| Score does not reset on the second game | `score = 0` missing in `startQuiz` | Add it back |
| Wrong answer turns green | Wrong answer index in `questions.js` | Remember the answer is a position starting from 0 |
| Red error `Cannot read properties of null` | An ID in the HTML was changed or deleted | Compare IDs in the HTML with the ones in `getElementById` |
| Old buttons stay on screen | `optionsBox.innerHTML = ""` removed | Put it back before the loop |
| Button colours do not show | The `.correct` and `.wrong` CSS from Session 2 is missing | Check `style.css` |

## Full Code for Session 4

This is the complete finished code at the end of Session 4. The Part 6 exercise is not included, so your own version may differ slightly.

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

// ----- Quiz state -----
let currentIndex = 0;
let score = 0;
let answered = false;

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
}

// ----- Check the chosen answer -----
function checkAnswer(chosenIndex, clickedBtn) {
  if (answered) {
    return;
  }
  answered = true;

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
  document.getElementById("final-score").textContent =
    `${score} out of ${questions.length}`;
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
      <button id="start-btn">Start Quiz</button>
    </section>

    <!-- Quiz screen -->
    <section id="quiz-screen" class="screen">
      <h2 id="question-number">Question 1</h2>
      <p id="question-category" class="question-meta"></p>
      <p id="live-score" class="question-meta">Score: 0</p>
      <p id="question-text"></p>
      <div id="options"></div>
      <button id="next-btn" class="hidden">Next</button>
    </section>

    <!-- Result screen -->
    <section id="result-screen" class="screen">
      <h2>Quiz Complete!</h2>
      <p>Your score: <span id="final-score">0</span></p>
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
