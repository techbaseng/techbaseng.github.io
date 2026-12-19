# QuizMaster Session 1: App Shell and Screens

*Techbase Consultant Services · Session 1 of 12 · Absolute-beginner guide*

## How This Guide Teaches You

You will build the app one tiny piece at a time, like a teacher sitting next to you. Every piece has three parts:

1. **Expectation:** what we want to achieve next, and why.
2. **Code:** the code so far. Lines you already typed stay. The newest line (or lines) at the bottom are the new ones.
3. **Explanation:** what every new line means, so you understand it the moment you type it.

Type every line yourself instead of pasting it. When one block of the file is finished, the next block starts fresh: keep everything you already typed and type the new block directly underneath. The complete finished files are at the very bottom of this guide, so you can check your work.

## What You Will Build

A small app called QuizMaster with three screens: a **Home** screen with a Start button, a **Quiz** screen where questions will appear later, and a **Result** screen that shows your score. Only one screen is visible at a time, and buttons move you between them. At the end you will save your work online with GitHub.

## Before We Begin: The Three Languages

A web app is built with three languages that work together, like building a house.

- **HTML** is the walls, rooms and doors. It decides *what is on the page*: headings, text, buttons.
- **CSS** is the paint, floor and furniture. It decides *how things look*: colours, sizes, spacing.
- **JavaScript** is the electricity and the switches. It decides *what happens when you click*.

Today you will write one file in each language: `index.html`, `style.css` and `app.js`.

## What You Need First

- **VS Code:** the program where you type code. We add the **Live Server** extension, which shows your page in the browser and refreshes it every time you save.
- **Google Chrome:** the browser where you will look at your app.
- **GitHub Desktop** with the `quizmaster` repository already cloned. A repository (repo) is a project folder that Git keeps track of. Cloned means a copy of it is already on your computer.

## Part 1: Open Your Project

**Expectation:** Before typing any code, we need the project open in VS Code, with a way to see changes instantly in the browser.

**What to do:**

1. In GitHub Desktop click **Repository**, then **Open in Visual Studio Code**.
2. Look at the Explorer panel on the left of VS Code. You should see `index.html` at the top level, plus a folder `css` containing `style.css` and a folder `js` containing `app.js`.
3. If something is missing, right-click an empty space in the Explorer and choose **New File** or **New Folder**, then type the name.
4. Right-click `index.html` and choose **Open with Live Server**. Chrome opens with a blank page. That is correct.

**Explanation:** Opening the project from GitHub Desktop makes sure you are working inside the cloned folder. `index.html` must sit at the very top of the folder, not inside another folder, because GitHub Pages in Session 2 looks for it there. Live Server is a small helper that reloads the page for you, so you never press refresh by hand.

## Part 2: Build the HTML Skeleton

We are now working in `index.html`. HTML is written with **tags**. A tag is an instruction in angle brackets, like `<p>`. Most tags come in pairs: an **opening tag** `<p>` and a **closing tag** `</p>`. The slash `/` always means "this one ends here".

### 2.1 The first line

**Expectation:** Every web page must start by telling the browser what kind of file it is reading.

```html
<!DOCTYPE html>
```

**Explanation:** `<!DOCTYPE html>` is the browser's greeting. It means "the rest of this file is a modern HTML page". It must be the very first line of the file, with nothing above it.

### 2.2 Open the page

**Expectation:** Now we open the page itself and say which language it is written in.

```html
<!DOCTYPE html>
<html lang="en">
```

**Explanation:** The new line is `<html lang="en">`.

- `<html>` is the opening tag that holds the whole page. Its closing tag `</html>` will be the very last line of the file.
- `lang="en"` is an **attribute**. An attribute is extra information written inside the opening tag in the form name="value". Here it says "this page is in English" (`en`). It helps screen readers and translation tools.

### 2.3 Open the head

**Expectation:** Pages have a hidden area for information about the page. People do not see it, but the browser needs it. It is called the head.

```html
<!DOCTYPE html>
<html lang="en">
<head>
```

**Explanation:** `<head>` opens the head. We will close it soon with `</head>`. Everything we type next, until `</head>`, is behind-the-scenes information.

### 2.4 Tell the browser which letters to use

**Expectation:** The browser must know which letters and symbols it may display, so your text never shows as strange symbols.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
```

**Explanation:** The new line is `<meta charset="UTF-8">`.

- `meta` means "information about the page".
- `charset` is short for "character set", the list of letters and symbols allowed. `UTF-8` is the set that covers almost every language and emoji.
- A `meta` tag has nothing inside it, so it has no closing tag.
- The two spaces at the start of the line are called **indentation**. They show the line sits inside `<head>`. The browser ignores them, but they make code easier for humans to read.

### 2.5 Make the page fit a phone

**Expectation:** Most of your players will use phones. We want the page to fit a phone screen properly.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
```

**Explanation:** The new line is another `meta` tag. `viewport` means "the visible area of the screen". `width=device-width` says "use the real width of this device", and `initial-scale=1.0` says "do not zoom in or out at the start". Without this line, a phone shrinks a computer-sized page into a tiny picture.

### 2.6 Give the page a title

**Expectation:** The browser tab should show the name of our app.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>QuizMaster</title>
```

**Explanation:** `<title>` opens the title and `</title>` closes it. The text between them, `QuizMaster`, is what appears on the browser tab. Notice the pattern: opening tag, content, closing tag.

### 2.7 Connect the CSS file

**Expectation:** We will style the page in a separate CSS file in Part 3. The HTML must be told where that file lives.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>QuizMaster</title>
  <link rel="stylesheet" href="css/style.css">
```

**Explanation:** The new line is `<link rel="stylesheet" href="css/style.css">`.

- `link` connects this page to another file. It has no closing tag.
- `rel="stylesheet"` means "the file I am connecting is a style file".
- `href="css/style.css"` is the **path**, the address of the file: go into the folder `css`, then open `style.css`.

### 2.8 Close the head

**Expectation:** The behind-the-scenes area is complete, so we close it.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>QuizMaster</title>
  <link rel="stylesheet" href="css/style.css">
</head>
```

**Explanation:** `</head>` is the closing tag. The head is now a sandwich: `<head>` on top, four lines of information inside, `</head>` at the bottom. Save with **Ctrl+S**. The page is still blank, but the Chrome tab now says **QuizMaster**. That proves your head works.

### 2.9 Open the body

**Expectation:** Now the part people can actually see. Keep everything you typed above, and type the following block directly underneath `</head>`.

```html
<body>
```

**Explanation:** `<body>` opens the body: everything inside it appears on the page.

### 2.10 Add a header with the app name

**Expectation:** The top banner should show the name of the app.

```html
<body>
  <header class="app-header">
```

**Explanation:** `<header>` is the banner area at the top of a page. `class="app-header"` is another attribute. A **class** is a label you attach to an element so CSS can find it later. Our label is `app-header`. (Many elements can share one class.)

```html
<body>
  <header class="app-header">
    <h1>QuizMaster</h1>
```

**Explanation:** `<h1>` is the biggest heading. Headings go from `h1` (biggest) down to `h6` (smallest). The text between the tags, `QuizMaster`, is what the player sees.

```html
<body>
  <header class="app-header">
    <h1>QuizMaster</h1>
  </header>
```

**Explanation:** `</header>` closes the header. Save and look at Chrome: **QuizMaster** appears as big bold text. That is the first thing you can see on your page.

### 2.11 Open the main area

**Expectation:** Under the banner we need one area that will hold all three screens.

```html
<body>
  <header class="app-header">
    <h1>QuizMaster</h1>
  </header>

  <main>
```

**Explanation:** `<main>` marks the main content of the page. We deliberately do **not** close it yet. All three screens will go inside it, and we close it after the last screen.

### 2.12 The Home screen

**Expectation:** The first screen is the Home screen, with a welcome and a Start button. Type this block directly under `<main>`, indented by four spaces.

```html
    <!-- Home screen -->
```

**Explanation:** A line starting with `<!--` and ending with `-->` is a **comment**. It is a note for humans. The browser ignores it completely. We use comments to label sections.

```html
    <!-- Home screen -->
    <section id="home-screen" class="screen active">
```

**Explanation:**

- `<section>` is one block of content. This one is our Home screen.
- `id="home-screen"` is an **id**: a one-of-a-kind name for this element. Later, JavaScript will use it to find exactly this screen. An id belongs to only one element on the page.
- `class="screen active"` gives it **two classes** separated by a space. `screen` is on every screen. `active` means "this is the screen showing right now". The other screens will not have `active`.

```html
    <!-- Home screen -->
    <section id="home-screen" class="screen active">
      <h2>Welcome!</h2>
```

**Explanation:** `<h2>` is a second-level heading, smaller than `h1`.

```html
    <!-- Home screen -->
    <section id="home-screen" class="screen active">
      <h2>Welcome!</h2>
      <p>Test your brain and beat your best score.</p>
```

**Explanation:** `<p>` is a **paragraph** of ordinary text.

```html
    <!-- Home screen -->
    <section id="home-screen" class="screen active">
      <h2>Welcome!</h2>
      <p>Test your brain and beat your best score.</p>
      <button id="start-btn">Start Quiz</button>
```

**Explanation:** `<button>` makes a clickable button. The text between the tags (`Start Quiz`) is the label on it. `id="start-btn"` is its one-of-a-kind name, so JavaScript can find this exact button and make it do something.

```html
    <!-- Home screen -->
    <section id="home-screen" class="screen active">
      <h2>Welcome!</h2>
      <p>Test your brain and beat your best score.</p>
      <button id="start-btn">Start Quiz</button>
    </section>
```

**Explanation:** `</section>` closes the Home screen. Save and check Chrome. You should see the welcome heading, the sentence and a button. The button does nothing yet because we have not written JavaScript.

### 2.13 The Quiz screen

**Expectation:** The second screen is where questions will appear. For now it only holds placeholders. Type this block under `</section>` of the Home screen.

```html
    <!-- Quiz screen -->
    <section id="quiz-screen" class="screen">
```

**Explanation:** This is the same pattern as the Home screen, with a new id. This section has the class `screen` but **not** `active`, so it will start hidden.

```html
    <!-- Quiz screen -->
    <section id="quiz-screen" class="screen">
      <h2>Question 1</h2>
      <p id="question-text">Your question will appear here.</p>
```

**Explanation:** A heading and a paragraph. The paragraph has an id (`question-text`) because in Session 3 JavaScript will replace its words with real questions.

```html
    <!-- Quiz screen -->
    <section id="quiz-screen" class="screen">
      <h2>Question 1</h2>
      <p id="question-text">Your question will appear here.</p>
      <div id="options">
        <button class="option-btn">Option A</button>
        <button class="option-btn">Option B</button>
        <button class="option-btn">Option C</button>
        <button class="option-btn">Option D</button>
      </div>
```

**Explanation:**

- `<div>` is a plain invisible box used to group things together. Ours has the id `options` and holds the four answer buttons.
- Each answer button has a **class** (`option-btn`) and not an id. Why? We have four buttons that should all look alike, so they share one class. A button that is one-of-a-kind, like the Start button, gets an id.
- `</div>` closes the box.

```html
    <!-- Quiz screen -->
    <section id="quiz-screen" class="screen">
      <h2>Question 1</h2>
      <p id="question-text">Your question will appear here.</p>
      <div id="options">
        <button class="option-btn">Option A</button>
        <button class="option-btn">Option B</button>
        <button class="option-btn">Option C</button>
        <button class="option-btn">Option D</button>
      </div>
      <button id="finish-btn">Finish (test)</button>
    </section>
```

**Explanation:** `finish-btn` is a temporary test button that will jump to the Result screen so we can try the app. It has an id because there is only one of it. `</section>` closes the Quiz screen.

### 2.14 The Result screen

**Expectation:** The third screen shows the score. Type this block under the Quiz screen.

```html
    <!-- Result screen -->
    <section id="result-screen" class="screen">
      <h2>Quiz Complete!</h2>
```

**Explanation:** Same pattern again: a hidden `screen` with its own id and a heading.

```html
    <!-- Result screen -->
    <section id="result-screen" class="screen">
      <h2>Quiz Complete!</h2>
      <p>Your score: <span id="final-score">0</span></p>
```

**Explanation:** The paragraph contains a `<span>`. A span is a tiny wrapper around a few words or one number. Ours wraps only the `0`, and gives it an id so that JavaScript can change just the number and leave the words "Your score:" alone.

```html
    <!-- Result screen -->
    <section id="result-screen" class="screen">
      <h2>Quiz Complete!</h2>
      <p>Your score: <span id="final-score">0</span></p>
      <button id="home-btn">Back to Home</button>
    </section>
```

**Explanation:** A button that will take the player back to the Home screen, then `</section>` closes the Result screen.

### 2.15 Close main and add the footer

**Expectation:** All three screens are done, so we can close `<main>` and add a small footer at the bottom of the page.

```html
  </main>
```

**Explanation:** This closes the `<main>` we opened in step 2.11. Notice it is indented by two spaces, the same as `<main>`.

```html
  </main>

  <footer>
    <p>Built by me with Techbase</p>
  </footer>
```

**Explanation:** `<footer>` is the bottom area of the page. Inside it is one small paragraph.

### 2.16 Connect the JavaScript and finish the file

**Expectation:** Last, we connect the JavaScript file and close everything we opened.

```html
  </main>

  <footer>
    <p>Built by me with Techbase</p>
  </footer>

  <script src="js/app.js"></script>
</body>
</html>
```

**Explanation:**

- `<script src="js/app.js"></script>` connects the JavaScript file. `src` is short for "source", the path to the file. It is placed at the very bottom on purpose: the page must exist before JavaScript tries to find things on it.
- `</body>` closes the body, and `</html>` closes the whole page. This is the promised last line.

**Check:** Press **Ctrl+S** and look at Chrome. All three screens appear stacked on top of each other. This is on purpose. In Part 3, CSS will hide two of them.

## Part 3: Style It with CSS

Open `css/style.css`. A CSS rule has this shape: a **selector** (which elements to style), then curly brackets `{ }` holding **properties**. Each property is written `name: value;` and ends with a semicolon.

### 3.1 Remove the browser's default spacing

**Expectation:** Browsers add their own gaps around things. We want a clean, even start.

```css
* {
  margin: 0;
}
```

**Explanation:**

- `*` is the selector that means "every element on the page".
- `{` opens the rule and `}` closes it.
- `margin` is the space **outside** an element. `0` removes it. The semicolon ends the property.

```css
* {
  margin: 0;
  padding: 0;
}
```

**Explanation:** `padding` is the space **inside** an element, between its edge and its content. `0` removes it too.

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
```

**Explanation:** `box-sizing: border-box;` makes an element's padding and border count inside its width, so sizes behave the way you expect. You do not need to understand more than that for now. Save and look at Chrome: the text now hugs the edges of the page. That is expected, and we will fix it as we go.

### 3.2 Style the page

**Expectation:** Choose a font, a background colour, a text colour and centre the text for the whole page. Type this block under the `*` rule.

```css
body {
  font-family: Arial, sans-serif;
}
```

**Explanation:**

- `body` is a selector that means "the whole visible page". Tag names need no dot.
- `font-family` chooses the font. We ask for Arial. If the device does not have it, the browser uses any plain `sans-serif` font. The comma separates our choices.

```css
body {
  font-family: Arial, sans-serif;
  background-color: #f0f4ff;
}
```

**Explanation:** `background-color` sets the colour behind everything. `#f0f4ff` is a **hex colour code**: a `#` followed by six characters that mix red, green and blue. This one is a very light blue. Save and watch the page turn light blue.

```css
body {
  font-family: Arial, sans-serif;
  background-color: #f0f4ff;
  color: #222;
}
```

**Explanation:** In CSS, `color` means **text colour**. `#222` is a short hex code for dark grey.

```css
body {
  font-family: Arial, sans-serif;
  background-color: #f0f4ff;
  color: #222;
  text-align: center;
}
```

**Explanation:** `text-align: center;` centres all the text.

### 3.3 Style the header

**Expectation:** The banner should stand out with a purple background and white text. Type this block under the `body` rule.

```css
.app-header {
  background-color: #4a3fd6;
}
```

**Explanation:** The selector starts with a **dot**. A dot means "an element that has this class". So `.app-header` finds the header we labelled `class="app-header"` in the HTML. `#4a3fd6` is a purple colour code.

```css
.app-header {
  background-color: #4a3fd6;
  color: white;
}
```

**Explanation:** Colours can also be written as plain English words. `white` makes the header text white.

```css
.app-header {
  background-color: #4a3fd6;
  color: white;
  padding: 16px;
}
```

**Explanation:** `padding: 16px;` adds 16 pixels of space inside the header. A **pixel** (`px`) is one tiny dot on your screen. Save: you now have a purple banner with white text.

### 3.4 Give the main area some room

**Expectation:** The screens should not touch the edges of the page.

```css
main {
  padding: 20px;
}
```

**Explanation:** `main` is a tag name, so there is no dot. This puts 20 pixels of space inside the main area.

### 3.5 Hide every screen, then show only the active one

**Expectation:** Only one screen should be visible at a time. First we hide all of them.

```css
/* Hide every screen by default */
.screen {
  display: none;
}
```

**Explanation:**

- `/* ... */` is a **CSS comment**. The browser ignores it.
- `.screen` finds every element with the class `screen`, which means all three screens.
- `display: none;` hides an element completely and removes its space.

Save. All three screens vanish and only the banner and footer remain. That is correct. Now we bring back one.

```css
/* Hide every screen by default */
.screen {
  display: none;
}

/* Only the active screen is visible */
.screen.active {
  display: block;
}
```

**Explanation:**

- `.screen.active` has **no space** between the two class names. That means "an element that has **both** classes". Only the Home screen has `active`.
- `display: block;` shows the element as a normal block.

Save. Only the Home screen shows. This pair of rules is the secret of the whole app: later, JavaScript will simply move the word `active` from one screen to another.

### 3.6 Style the buttons

**Expectation:** Make every button look friendly and clickable. Add this block under the screen rules.

```css
button {
  background-color: #4a3fd6;
  color: white;
}
```

**Explanation:** `button` selects every button. We reuse the purple background and white text.

```css
button {
  background-color: #4a3fd6;
  color: white;
  border: none;
  border-radius: 8px;
}
```

**Explanation:** `border: none;` removes the default grey outline. `border-radius: 8px;` rounds the corners by 8 pixels.

```css
button {
  background-color: #4a3fd6;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 20px;
  font-size: 1rem;
}
```

**Explanation:** `padding: 12px 20px;` has two numbers: 12 pixels top and bottom, 20 pixels left and right. `font-size: 1rem;` is normal text size. `rem` is a unit that means "the browser's standard text size", so `1rem` is normal, `2rem` is double.

```css
button {
  background-color: #4a3fd6;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 20px;
  font-size: 1rem;
  margin: 8px;
  cursor: pointer;
}
```

**Explanation:** `margin: 8px;` puts 8 pixels of space **outside** each button so buttons do not touch. `cursor: pointer;` turns the mouse arrow into a pointing hand when it is over a button.

### 3.7 Style the footer

**Expectation:** The footer text should be small and have some space around it.

```css
footer {
  padding: 16px;
  font-size: 0.8rem;
}
```

**Explanation:** `font-size: 0.8rem;` makes the footer text 80 percent of normal size. Save and refresh Chrome. Only the Home screen shows, and the page looks tidy.

## Part 4: Make It Work with JavaScript

Open `js/app.js`. JavaScript is written as **instructions**, one after another. Each instruction normally ends with a semicolon `;`.

### 4.1 Let JavaScript see the screens

**Expectation:** Before we can switch screens, JavaScript must find all three of them on the page.

```js
// ----- Screens -----
```

**Explanation:** `//` starts a JavaScript **comment**. Everything after it on that line is ignored. We use it to label sections.

```js
// ----- Screens -----
const screens = document.querySelectorAll(".screen");
```

**Explanation:** Read it from right to left.

- `document` means "the whole page", as JavaScript sees it.
- `.querySelectorAll(".screen")` means "find **all** elements that match this selector". `".screen"` is a piece of text (called a **string**, always inside quotes). The dot means the class `screen`, just like in CSS.
- `=` means "store what is on the right into the box on the left".
- `const screens` creates a **variable**, which is a named box that stores something. `const` means this box will always hold the same thing. `screens` is the name we chose.
- The semicolon ends the instruction.

So `screens` now holds the list of your three screens.

**Check:** Save, press **F12** in Chrome, click the **Console** tab, type `screens` and press Enter. It shows a list of 3 items.

### 4.2 Write the function that switches screens

**Expectation:** We want one reusable command, `showScreen`, that hides every screen and shows only the one we ask for.

```js
function showScreen(screenId) {
}
```

**Explanation:**

- A **function** is a named set of instructions that you can run whenever you want, like a recipe you can cook again and again.
- `function` is the keyword that says "I am creating one". `showScreen` is the name we chose.
- `(screenId)` is a **parameter**: a placeholder. When we use the function we will hand it the name of a screen, and it will sit inside `screenId`.
- `{ }` holds the instructions. They are empty for now.

```js
function showScreen(screenId) {
  screens.forEach(function (screen) {
  });
}
```

**Explanation:** `forEach` means "go through the list one item at a time". For every screen in `screens`, it runs the small function we wrote inside it. Each time round, the current item is called `screen`.

```js
function showScreen(screenId) {
  screens.forEach(function (screen) {
    screen.classList.remove("active");
  });
}
```

**Explanation:** `classList` is the list of class names on an element. `.remove("active")` takes the class `active` away. Because of our CSS, a screen without `active` is hidden. So this line hides every screen, one by one.

```js
function showScreen(screenId) {
  screens.forEach(function (screen) {
    screen.classList.remove("active");
  });
  document.getElementById(screenId).classList.add("active");
}
```

**Explanation:** `document.getElementById(screenId)` finds the **one** element whose id matches the name we hand in. `.classList.add("active")` gives it the class `active`, so it appears. In short: hide everything, then show only the one you asked for.

**Check in the console:** Save, press **F12**, click **Console**, type `showScreen("quiz-screen")` and press Enter. The Quiz screen appears. Try `"result-screen"` and `"home-screen"` too.

### 4.3 Make the buttons work

**Expectation:** Clicking the Start button should take the player to the Quiz screen. Type this block under the function.

```js
// ----- Buttons -----
document.getElementById("start-btn").addEventListener("click", function () {
});
```

**Explanation:**

- `document.getElementById("start-btn")` finds the Start button by its id.
- `.addEventListener("click", function () { ... })` means "listen for a click on this button, and when it happens, run the function inside". A click is called an **event**.
- The function inside is empty for now.

```js
// ----- Buttons -----
document.getElementById("start-btn").addEventListener("click", function () {
  showScreen("quiz-screen");
});
```

**Explanation:** This is the instruction that runs on click. It uses our own function, `showScreen`, and hands it the text `"quiz-screen"`. That text goes into the `screenId` placeholder. Save and click **Start Quiz**: the Quiz screen appears.

```js
// ----- Buttons -----
document.getElementById("start-btn").addEventListener("click", function () {
  showScreen("quiz-screen");
});

document.getElementById("finish-btn").addEventListener("click", function () {
  showScreen("result-screen");
});
```

**Explanation:** The same pattern again. The test Finish button shows the Result screen.

```js
// ----- Buttons -----
document.getElementById("start-btn").addEventListener("click", function () {
  showScreen("quiz-screen");
});

document.getElementById("finish-btn").addEventListener("click", function () {
  showScreen("result-screen");
});

document.getElementById("home-btn").addEventListener("click", function () {
  showScreen("home-screen");
});
```

**Explanation:** Once more. Back to Home shows the Home screen. Click through Home, Quiz, Result and back to Home.

### 4.4 Show a value on the Result screen

**Expectation:** The Result screen should show a number that JavaScript puts there. For now it will be a fake score of 3.

```js
// ----- Test score (will be replaced in Session 4) -----
let score = 3;
```

**Explanation:** `let` also creates a variable, but a box whose value **may change later**. A score will change, so we use `let`. The number `3` has no quotes because it is a number, not text.

```js
// ----- Test score (will be replaced in Session 4) -----
let score = 3;
document.getElementById("final-score").textContent = score;
```

**Explanation:** `getElementById("final-score")` finds the `span` we made on the Result screen. `textContent` is the text inside an element. This line puts the value of `score` there. Click through to the Result screen: it shows 3.

If a button does nothing, press F12, open the Console and read the red error message. It usually names the line with the problem.

## Part 5: Try One Without Help

**Expectation:** Use the same patterns to add something yourself.

1. Add a fourth screen called `about-screen` with a title and a Back button.
2. Add an "About" button on the Home screen that opens it.
3. Change the header colour and the button colour to your favourite colours.

**Hint:** Ask yourself which three places must change when you add a screen. The HTML needs the new section and the new buttons. The CSS needs nothing new, because the `.screen` rules already cover it. The JavaScript needs two click events.

**Answer (look only after you have tried):**

In `index.html`, add this button inside the Home section, under the Start button:

```html
<button id="about-btn">About</button>
```

Add this new section after the Result section, before `</main>`:

```html
<section id="about-screen" class="screen">
  <h2>About QuizMaster</h2>
  <p>A quiz app I am building with Techbase.</p>
  <button id="about-back-btn">Back</button>
</section>
```

In `js/app.js`, add:

```js
document.getElementById("about-btn").addEventListener("click", function () {
  showScreen("about-screen");
});

document.getElementById("about-back-btn").addEventListener("click", function () {
  showScreen("home-screen");
});
```

For colours, change the two `#4a3fd6` values in `css/style.css` to any other colour code.

## Part 6: Save Your Work with GitHub Desktop

Your files so far live only on your computer. A **commit** saves a snapshot of them, like a save point in a video game. A **push** sends that snapshot to GitHub so it is safe online.

**Expectation:** Make your first save point and send it to GitHub.

1. In VS Code choose **File, Save All**. This makes sure nothing is left unsaved.
2. Switch to **GitHub Desktop**. The **Changes** tab on the left lists the files you edited. Click each one: green lines are lines you added.
3. In the **Summary** box at the bottom left, type `Session 1: app shell with three screens`. This short note explains what the save point contains.
4. Click **Commit to main**. The snapshot is created on your computer.
5. Click **Push origin** at the top. The snapshot is copied to GitHub.
6. Click **Repository, Open on GitHub** and check that your files appear on the website.

Open the **History** tab in GitHub Desktop to see your first commit listed.

## Homework

1. Add a logo or an emoji to the header and a short tagline on the Home screen.
2. Add a `Back to Home` button on the Quiz screen.
3. Write 3 sentences in a notebook: what is `showScreen()`, and why is it better than copying the same code three times?
4. Practise the routine once at home: save, then commit in GitHub Desktop, then push. Use a message like `Session 1 homework`.
5. **Prepare for Session 2:** make sure GitHub Desktop is signed in to your GitHub account, and have your phone ready for the next session.

## Self-Check Questions (Checkpoint 1)

Answer these in your own words without looking at the code, then compare with the answers.

| Question | Answer |
| --- | --- |
| What makes only one screen visible at a time? | CSS hides every `.screen` with `display: none`, and only the screen that also has the class `active` gets `display: block`. The `showScreen` function moves the `active` class to the screen you choose. |
| What does `addEventListener` do? | It tells the browser to run a function when an event, such as a click, happens on a chosen element. |
| What is the difference between an `id` and a `class`? | An `id` belongs to exactly one element. A `class` can be shared by many elements. |

**You are ready to move on if** you can answer two of the three in your own words and can fix a broken button with the help of the console.

## Common Problems and Quick Fixes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| All screens show | CSS not linked or wrong path | Check `href="css/style.css"` |
| Nothing happens on click | Script path wrong or an ID typo | Check `src="js/app.js"` and the ID spelling |
| Console says `null` | JavaScript ran before the HTML existed | Keep `<script>` at the bottom of `<body>` |
| Live Server not updating | File not saved | Press Ctrl+S |
| GitHub Desktop shows no changes | Files not saved, or the wrong folder is open | Save All, and check the repository path in GitHub Desktop |
| Push origin is greyed out | Nothing committed yet | Commit first, then push |

## Full Code for Session 1

This is the complete finished code at the end of Session 1. Compare it with your own files. The Part 5 exercise is not included.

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
      <h2>Question 1</h2>
      <p id="question-text">Your question will appear here.</p>
      <div id="options">
        <button class="option-btn">Option A</button>
        <button class="option-btn">Option B</button>
        <button class="option-btn">Option C</button>
        <button class="option-btn">Option D</button>
      </div>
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

  <script src="js/app.js"></script>
</body>
</html>
```

### File: css/style.css

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background-color: #f0f4ff;
  color: #222;
  text-align: center;
}

.app-header {
  background-color: #4a3fd6;
  color: white;
  padding: 16px;
}

main {
  padding: 20px;
}

/* Hide every screen by default */
.screen {
  display: none;
}

/* Only the active screen is visible */
.screen.active {
  display: block;
}

button {
  background-color: #4a3fd6;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 20px;
  font-size: 1rem;
  margin: 8px;
  cursor: pointer;
}

footer {
  padding: 16px;
  font-size: 0.8rem;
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

// ----- Buttons -----
document.getElementById("start-btn").addEventListener("click", function () {
  showScreen("quiz-screen");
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
