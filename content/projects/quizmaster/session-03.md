# QuizMaster Session 3: Questions as Data

*Techbase Consultant Services · Session 3 of 12 · Absolute-beginner guide*

## How This Guide Teaches You

Every piece of the app is built in tiny steps. Each step has three parts:

1. **Expectation:** what we want to achieve next, and why.
2. **Code:** the code so far. Lines you already typed stay. The newest lines at the bottom are the new ones.
3. **Explanation:** what each new line means, so you understand it the moment you type it.

Type every line yourself. The complete finished files are at the very bottom so you can check your work.

## What You Will Build

So far the quiz question and its four answers were typed by hand in the HTML. That does not work for 100 questions. In this session you will keep all the questions in **one list of data**, and let JavaScript build the screen from that data. When you finish, clicking **Start** shows a real question with four answer buttons, and a temporary **Next** button moves through all five questions.

## What You Need First

- VS Code with Live Server, Chrome, and GitHub Desktop with the `quizmaster` repository cloned.
- Your finished Session 2 files.

## Quick Recap of Session 2 (10 minutes)

Answer from memory, then check yourself against the Session 2 guide:

1. What does `var(--primary)` mean?
2. What is the difference between Git and GitHub?
3. What does `min-width: 600px` mean in a media query?

Also check that your Session 2 homework is done and that your live GitHub Pages link opens.

Now think about this: *in our app the four answers are typed by hand in the HTML. What happens if we have 100 questions?* We would need 100 copies of the HTML. The better idea is to keep questions in one place as data and let JavaScript build the screen.

## Part 1: Create the Questions File

In VS Code, right-click the `js` folder, choose **New File**, and name it `questions.js`. This file will hold only data: no clicking, no screens, just the questions.

### 1.1 An empty list

**Expectation:** Make an empty list that will hold every question in the quiz.

```js
// All the quiz questions live here.
const questions = [
];
```

**Explanation:**

- `//` starts a comment, a note for humans that the browser ignores.
- `const questions` creates a **variable** (a named box) called `questions`.
- `[` and `]` are square brackets. They make an **array**. An array is a numbered list of things, like a row of lockers. The first locker is number **0**, not 1. This is the most important rule in this whole project: **counting starts at 0**.
- The array is empty for now. The semicolon ends the instruction.

### 1.2 The first question is an object

**Expectation:** One question has several parts: a category, the question text, four options and the right answer. We need something that can hold all of those together. That something is an **object**.

```js
// All the quiz questions live here.
const questions = [
  {
  }
];
```

**Explanation:** `{` and `}` are curly brackets. They make an **object**. Think of an object as a labelled form: it has labelled boxes, and each box holds one piece of information. A labelled box is called a **property**. This object will be our first question.

### 1.3 The category

**Expectation:** Say which subject the question belongs to.

```js
// All the quiz questions live here.
const questions = [
  {
    category: "Science",
  }
];
```

**Explanation:** `category: "Science",` is one property.

- `category` is the **label** of the box.
- The colon `:` separates the label from the value.
- `"Science"` is the **value**. Text must be in quotes. Text in quotes is called a **string**.
- The comma ends this property and gets ready for the next one.

### 1.4 The difficulty

**Expectation:** Say how hard the question is.

```js
const questions = [
  {
    category: "Science",
    difficulty: "easy",
  }
];
```

**Explanation:** Another property with a string value. We use "easy", "medium" or "hard" later when we filter questions.

### 1.5 The question itself

**Expectation:** Add the words the player will read.

```js
const questions = [
  {
    category: "Science",
    difficulty: "easy",
    question: "Which planet is known as the Red Planet?",
  }
];
```

**Explanation:** `question` is the label and the sentence is the value. It is a string, so it sits in quotes and the line ends with a comma.

### 1.6 The four options

**Expectation:** A question has four possible answers. A list inside an object is perfect for this, so we use an array again.

```js
const questions = [
  {
    category: "Science",
    difficulty: "easy",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
  }
];
```

**Explanation:** `options: ["Venus", "Mars", "Jupiter", "Saturn"],` is a property whose value is an array of four strings, separated by commas. Remember the locker rule: **Venus is position 0, Mars is position 1, Jupiter is position 2, Saturn is position 3.**

### 1.7 The right answer

**Expectation:** The computer must know which option is correct.

```js
const questions = [
  {
    category: "Science",
    difficulty: "easy",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: 1
  }
];
```

**Explanation:**

- `answer: 1` stores the **position** of the correct option, not the text. Mars is at position 1, so `answer` is `1`.
- `1` has no quotes because it is a number, not text.
- There is **no comma** after it because it is the last property in the object. A comma is only needed between things.

### 1.8 A second question

**Expectation:** A quiz needs many questions. Each question is one object, and the objects are separated by commas.

```js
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
  }
];
```

**Explanation:** Two changes happened. First, the closing `}` of the first question now has a **comma** after it (`},`) because another question follows. Second, the new question is a copy of the pattern with new words. In this one, Abuja is at position 2, so `answer: 2`.

### 1.9 The other three questions

**Expectation:** Finish the list with three more questions, using exactly the same pattern.

Type the Maths, Technology and Science questions from the **Full Code** section at the bottom of this guide. Follow these rules:

- Each question is wrapped in `{ }`.
- Put a **comma after every `}`** except the last one.
- Close the array with `];`.
- Text needs quotes. The number in `answer` does not.

**Check in the console.** First finish Part 2 so the file is loaded. Then open the page with Live Server, press **F12**, click **Console**, and type each line below. Try to predict the result before you press Enter.

| Type this | What you should get |
| --- | --- |
| `questions.length` | `5`, the number of questions in the array. |
| `questions[0]` | The whole first question object. |
| `questions[0].question` | `"Which planet is known as the Red Planet?"` (the dot reads one property). |
| `questions[2].options[1]` | `"56"` (the second option of the third question). |
| `questions[3].category` | `"Technology"` |

## Part 2: Update the HTML

Open `index.html`. The Quiz screen must now have **empty slots** that JavaScript can fill. We rebuild that section in steps, replacing the old Quiz section.

### 2.1 A heading JavaScript can change

**Expectation:** The heading should say "Question 1 of 5" and so on, so JavaScript needs to be able to find it.

```html
<!-- Quiz screen -->
<section id="quiz-screen" class="screen">
  <h2 id="question-number">Question 1</h2>
```

**Explanation:** The section is the same as before. The change is that the `h2` now has an **id**, `question-number`, so JavaScript can find this heading and change its words.

### 2.2 Slots for the category and the question

**Expectation:** Two empty paragraphs: one for "Science - easy" and one for the question text.

```html
<!-- Quiz screen -->
<section id="quiz-screen" class="screen">
  <h2 id="question-number">Question 1</h2>
  <p id="question-category" class="question-meta"></p>
  <p id="question-text"></p>
```

**Explanation:** Both paragraphs are **empty**: nothing sits between the opening and closing tags. JavaScript will write the words. The first has an id so JavaScript can find it, and a class (`question-meta`) so CSS can style it. The second only needs an id.

### 2.3 An empty box for the answers

**Expectation:** The four answer buttons will be created by JavaScript, so the HTML only needs an empty box to put them in.

```html
<!-- Quiz screen -->
<section id="quiz-screen" class="screen">
  <h2 id="question-number">Question 1</h2>
  <p id="question-category" class="question-meta"></p>
  <p id="question-text"></p>
  <div id="options"></div>
```

**Explanation:** The `div` with the id `options` is empty on purpose. The four hand-typed buttons from Session 1 are **gone**. From now on JavaScript makes them, so it works for 5 questions or 500.

### 2.4 Test buttons and closing the screen

**Expectation:** Add a temporary Next button so we can move through the questions, keep the Finish test button, and close the section.

```html
<!-- Quiz screen -->
<section id="quiz-screen" class="screen">
  <h2 id="question-number">Question 1</h2>
  <p id="question-category" class="question-meta"></p>
  <p id="question-text"></p>
  <div id="options"></div>
  <button id="next-btn">Next (test)</button>
  <button id="finish-btn">Finish (test)</button>
</section>
```

**Explanation:** `next-btn` is new. Both buttons are temporary and will be replaced in Session 4. `</section>` closes the Quiz screen.

### 2.5 Load the questions file

**Expectation:** The page must load `questions.js` as well as `app.js`. Find the `<script>` line near the bottom of the page and make it two lines.

```html
  <script src="js/questions.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
```

**Explanation:** The new line is the first one. Scripts run **in order, from top to bottom**. `app.js` uses the `questions` list, so `questions.js` must load first. If you swap them you will get the red error `questions is not defined`.

## Part 3: Update the CSS

### 3.1 Style the category line

**Expectation:** The category ("Science - easy") should look smaller and quieter than the question. Add these rules in `css/style.css`, just above the `/* Bigger screens */` block.

```css
.question-meta {
  color: #777;
}
```

**Explanation:** `.question-meta` finds the paragraph by its class. `#777` is a medium grey.

```css
.question-meta {
  color: #777;
  font-size: 0.85rem;
  margin-bottom: 8px;
}
```

**Explanation:** `font-size: 0.85rem;` makes the text a little smaller than normal. `margin-bottom: 8px;` adds a small gap underneath.

### 3.2 Style the question text

**Expectation:** The question must stand out.

```css
.question-meta {
  color: #777;
  font-size: 0.85rem;
  margin-bottom: 8px;
}

#question-text {
  font-size: 1.2rem;
  font-weight: bold;
}
```

**Explanation:** `#question-text` starts with a hash, so it finds the one element with that **id**. `font-size: 1.2rem;` makes it larger, and `font-weight: bold;` makes it bold.

## Part 4: Make It Work with JavaScript

Open `js/app.js`. Keep everything from Session 1: the `showScreen` function and the button clicks. We add new code and change one button.

### 4.1 A variable to remember where we are

**Expectation:** The app must remember which question the player is on. Add this block below the `showScreen` function.

```js
// ----- Quiz state -----
let currentIndex = 0;
```

**Explanation:**

- "State" means the things the app must remember. The comment labels that section.
- `let currentIndex = 0;` creates a variable called `currentIndex` that stores the number of the current question. It starts at `0`, the first question (counting starts at 0). We use `let`, not `const`, because this number will change as the player moves on.

### 4.2 The showQuestion function

**Expectation:** We want one function that takes a question number and draws that question on the screen. We build it one line at a time below the `currentIndex` line.

```js
// ----- Show one question -----
function showQuestion(index) {
  const q = questions[index];
}
```

**Explanation:**

- `function showQuestion(index)` creates a function named `showQuestion`. `index` is the placeholder for the question number we hand in.
- `questions[index]` uses square brackets after an array to pick **one item by its position**, like opening a locker by its number. If `index` is `0` we get the first question object.
- `const q = ...` stores that question in a short-named box `q`, so we can write `q.category` instead of a long phrase.

```js
function showQuestion(index) {
  const q = questions[index];

  document.getElementById("question-number").textContent =
    `Question ${index + 1} of ${questions.length}`;
}
```

**Explanation:**

- `document.getElementById("question-number").textContent =` finds the heading and gets ready to replace its words. The new words continue on the next line. JavaScript does not mind a line break here.
- The text is inside **backticks** (the key above Tab, not a quote mark). Backticks make a **template string**: text in which you can place values inside `${ }` slots.
- `${index + 1}`: the slot calculates `index + 1`. We add 1 because people count from 1 but JavaScript counts from 0.
- `${questions.length}`: `.length` tells how many items are in an array. Here it is `5`.
- Result: "Question 1 of 5".

```js
function showQuestion(index) {
  const q = questions[index];

  document.getElementById("question-number").textContent =
    `Question ${index + 1} of ${questions.length}`;
  document.getElementById("question-category").textContent =
    `${q.category} - ${q.difficulty}`;
}
```

**Explanation:** The same trick for the category line. `q.category` means "the `category` property of `q`": the dot reads one box from the object. The result looks like "Science - easy".

```js
function showQuestion(index) {
  const q = questions[index];

  document.getElementById("question-number").textContent =
    `Question ${index + 1} of ${questions.length}`;
  document.getElementById("question-category").textContent =
    `${q.category} - ${q.difficulty}`;
  document.getElementById("question-text").textContent = q.question;
}
```

**Explanation:** Puts the question sentence on the screen. No backticks needed because we are using one value as it is.

```js
function showQuestion(index) {
  const q = questions[index];

  document.getElementById("question-number").textContent =
    `Question ${index + 1} of ${questions.length}`;
  document.getElementById("question-category").textContent =
    `${q.category} - ${q.difficulty}`;
  document.getElementById("question-text").textContent = q.question;

  const optionsBox = document.getElementById("options");
  optionsBox.innerHTML = ""; // empty the box first
}
```

**Explanation:**

- `const optionsBox = ...` finds the empty box that will hold the answer buttons and gives it a short name.
- `optionsBox.innerHTML = "";` sets everything **inside** the box to nothing, which empties it. Without this, the buttons from the previous question would stay and pile up.
- Text after `//` on the same line is a comment.

Now the answer buttons. We make one button for each option, using a loop.

```js
  const optionsBox = document.getElementById("options");
  optionsBox.innerHTML = ""; // empty the box first

  q.options.forEach(function (optionText, i) {
  });
}
```

**Explanation:** `q.options` is the array of four strings. `forEach` goes through them **one at a time**. For each one, the small function inside runs with two things: `optionText` (the text, such as "Venus") and `i` (its position: 0, 1, 2, 3). The function is empty for now.

```js
  q.options.forEach(function (optionText, i) {
    const btn = document.createElement("button");
    btn.textContent = optionText;
  });
}
```

**Explanation:**

- `document.createElement("button")` makes a **brand-new button** in memory. It is not on the page yet. We store it in `btn`.
- `btn.textContent = optionText;` writes the answer text on that button.

```js
  q.options.forEach(function (optionText, i) {
    const btn = document.createElement("button");
    btn.textContent = optionText;
    btn.classList.add("option-btn");
    btn.dataset.index = i;
    optionsBox.appendChild(btn);
  });
}
```

**Explanation:**

- `btn.classList.add("option-btn");` gives the button the class `option-btn`, so your Session 2 CSS styles it as an answer button.
- `btn.dataset.index = i;` stores the button's position on the button itself, like a hidden label. In Session 4 we use it to check the answer.
- `optionsBox.appendChild(btn);` puts the new button **inside** the options box. Only now does it appear on the page.

The finished function is in the Full Code section.

**Test in the console:** Save, press **F12**, click **Console**, type `showScreen("quiz-screen")` and press Enter, then type `showQuestion(0)` and press Enter. A question appears with four buttons. Try `showQuestion(3)` too.

### 4.3 Make the Start button show the first question

**Expectation:** Pressing Start should show question 1. Find your Start button code from Session 1:

```js
document.getElementById("start-btn").addEventListener("click", function () {
  showScreen("quiz-screen");
});
```

Add two lines **above** the `showScreen` line:

```js
document.getElementById("start-btn").addEventListener("click", function () {
  currentIndex = 0;
  showQuestion(currentIndex);
  showScreen("quiz-screen");
});
```

**Explanation:**

- `currentIndex = 0;` goes back to the first question every time a quiz starts. No `let` here because the variable already exists. We are only giving it a new value.
- `showQuestion(currentIndex);` fills in the question and builds the four buttons.
- `showScreen("quiz-screen");` then shows the Quiz screen.

### 4.4 A temporary Next button

**Expectation:** Prove the array works by moving through the questions. Add this block below the Start handler.

```js
document.getElementById("next-btn").addEventListener("click", function () {
});
```

**Explanation:** When the Next button is clicked, run the code inside. It is empty for now.

```js
document.getElementById("next-btn").addEventListener("click", function () {
  if (currentIndex < questions.length - 1) {
  }
});
```

**Explanation:** `if` is a **decision**. The computer asks the question in the brackets. If the answer is yes, it runs the code inside the curly brackets. Here we ask: "is the current number smaller than the last index?" `<` means "less than". With 5 questions the last index is 4 (`5 - 1`). This stops us going past the end of the list.

```js
document.getElementById("next-btn").addEventListener("click", function () {
  if (currentIndex < questions.length - 1) {
    currentIndex = currentIndex + 1;
    showQuestion(currentIndex);
  }
});
```

**Explanation:** `currentIndex = currentIndex + 1;` reads: take the old number, add 1, store it back. Then `showQuestion` draws that question. This Next button is only for testing. We replace it in Session 4.

**Check:** Click Start, then keep pressing Next. Each question and its four answer buttons should appear, and the heading should count from 1 of 5 to 5 of 5.

## Part 5: Try One Without Help

1. Add **three more questions** to `questions.js` about a topic you love (football, games, anime, space). Check that the heading changes to "of 8" without touching any other file. Notice why this is better than typing HTML.
2. Deliberately remove a comma between two questions, refresh, and read the red error in the console. Put the comma back.
3. Challenge: add a `hint` property to one question and print it in the console with `console.log(questions[0].hint)`.

**Hints:** For 1, copy a whole `{ ... }` question, paste it before `];`, change the words, and remember the previous question needs a comma after its `}`. For 3, add a line such as `hint: "It is named after a Roman god",` (with a comma) inside the object, then type the `console.log` line in the console.

## Part 6: Save Your Work with GitHub Desktop

1. In VS Code choose **File, Save All**.
2. Open **GitHub Desktop**. In the **Changes** tab you should see four files: `index.html`, `css/style.css` and `js/app.js` (changed) and the new `js/questions.js`. Click `questions.js` and look at the green lines: a whole new file.
3. Summary: `Session 3: questions as data and showQuestion`.
4. Click **Commit to main**, then **Push origin**.
5. After a minute, open your GitHub Pages link on your phone and play through the question screens.

## Homework

1. Write **10 questions in total** in `questions.js`, with at least 3 categories and 2 difficulty levels. Test every one by pressing Next through the whole list.
2. Use the console to hunt typos: type `questions.length` (it should be 10) and open each question with `questions[n]`.
3. In your notebook, draw one question object and label its parts (property, value, array of options, answer index).
4. Write 3 sentences: *why is `answer: 1` the second option and not the first?*
5. Commit and push with the message `Session 3 homework`.

## Self-Check Questions (Checkpoint 3)

| Question | Answer |
| --- | --- |
| What is the difference between an array and an object? Use one of your questions as the example. | An array is a numbered list (the `options` list, or the whole `questions` list). An object is a labelled form of properties (one question with `category`, `question`, `options` and `answer`). |
| If you type `questions[2].options[3]` in the console, what do you get back? | `"48"`, the fourth option of the third question ("What is 7 x 8?"). |
| Why must `questions.js` load before `app.js`? | `app.js` uses the `questions` list. Scripts run top to bottom, so the list must exist first. |

**You are ready to move on if** you can answer two of the three in your own words and can add a new question by yourself with no syntax errors.

## Common Problems and Quick Fixes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| `questions is not defined` | `questions.js` not loaded, or loaded after `app.js` | Check both `<script>` tags and their order |
| Red error with `Unexpected token` | Missing comma between questions or options | Look at the line number in the console, and the line above it |
| Quiz screen is empty | `showQuestion` not called, or wrong IDs | Check the Start handler and the IDs `question-text` and `options` |
| Answer buttons pile up on each question | `#options` not emptied first | Keep `optionsBox.innerHTML = ""` before the loop |
| `Cannot read properties of undefined` | Index larger than the array | Check `currentIndex` against `questions.length - 1` |
| Heading says `undefined` | Typo in a property name | Property names must match exactly (`question`, `options`, `answer`) |
| Phone shows the old version | Pages not rebuilt, or cache | Wait two minutes and hard-refresh |

## Full Code for Session 3

This is the complete finished code at the end of Session 3.

### File: js/questions.js (new in this session)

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
      <p id="question-text"></p>
      <div id="options"></div>
      <button id="next-btn">Next (test)</button>
      <button id="finish-btn">Finish (test)</button>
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
```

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

// ----- Show one question -----
function showQuestion(index) {
  const q = questions[index];

  document.getElementById("question-number").textContent =
    `Question ${index + 1} of ${questions.length}`;
  document.getElementById("question-category").textContent =
    `${q.category} - ${q.difficulty}`;
  document.getElementById("question-text").textContent = q.question;

  const optionsBox = document.getElementById("options");
  optionsBox.innerHTML = ""; // empty the box first

  q.options.forEach(function (optionText, i) {
    const btn = document.createElement("button");
    btn.textContent = optionText;
    btn.classList.add("option-btn");
    btn.dataset.index = i;
    optionsBox.appendChild(btn);
  });
}

// ----- Buttons -----
document.getElementById("start-btn").addEventListener("click", function () {
  currentIndex = 0;
  showQuestion(currentIndex);
  showScreen("quiz-screen");
});

document.getElementById("next-btn").addEventListener("click", function () {
  if (currentIndex < questions.length - 1) {
    currentIndex = currentIndex + 1;
    showQuestion(currentIndex);
  }
});

document.getElementById("finish-btn").addEventListener("click", function () {
  showScreen("result-screen");
});

document.getElementById("home-btn").addEventListener("click", function () {
  showScreen("home-screen");
});

// ----- Test score (will be replaced in Session 4) -----
let score = 3;
document.getElementById("final-score").textContent = score;
```
