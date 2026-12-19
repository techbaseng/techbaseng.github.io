# QuizMaster Session 2: Mobile-First Styling and GitHub Pages

*Techbase Consultant Services · Session 2 of 12 · Absolute-beginner guide*

## How This Guide Teaches You

Every piece of the app is built in tiny steps. Each step has three parts:

1. **Expectation:** what we want to achieve next, and why.
2. **Code:** the code so far. Lines you already typed stay. The newest lines at the bottom are the new ones.
3. **Explanation:** what each new line means, so you understand it the moment you type it.

Type every line yourself. The complete finished files are at the very bottom so you can check your work.

## What You Will Build

In this session QuizMaster stops looking like a plain web page and starts looking like a phone app. You will give the screens a white card look, make the answer buttons stack neatly, and make the app adapt to small and big screens. Then you will put the app on the internet with **GitHub Pages**, a free service that turns your project into a real website, so you can open your own live app on your phone.

## What You Need First

- VS Code with Live Server, Chrome, and GitHub Desktop with the `quizmaster` repository cloned and signed in.
- Your finished Session 1 files. Today we only change `css/style.css`. Your `index.html` and `js/app.js` stay exactly as they were.

## Quick Recap of Session 1 (10 minutes)

Answer from memory, then check yourself against the Session 1 guide:

1. What makes only one screen visible at a time?
2. What does `addEventListener` do?
3. What is the difference between an `id` and a `class`?

Also check three things: your Session 1 homework works, you committed and pushed it (open the **History** tab in GitHub Desktop), and you can answer this in your own words: *"What would I change to make this look like a real phone app?"* Write your ideas on paper and tick them off as you go.

## Part 1: Paint Tins (CSS Variables)

Imagine every wall in a house is painted from one labelled paint tin. If you change the colour in the tin, every wall changes at once. In CSS those tins are called **variables**.

Open `css/style.css`. We will add a block at the very top of the file.

### 1.1 Make the first tin

**Expectation:** Create a place at the top of the file where all our colours and sizes will live, starting with the main purple.

```css
:root {
  --primary: #4a3fd6;
}
```

**Explanation:**

- `:root` is a selector that means "the very top of the page". Anything stored here can be used by every rule in the file.
- `--primary` is the **name** of our variable. A variable name always starts with **two dashes** `--`. We chose `primary` because this is our main colour.
- `#4a3fd6` is the purple colour code you already used in Session 1. Now it is stored in a tin with a name.

### 1.2 Add the rest of the tins

**Expectation:** We need a darker purple for hovering, the page background, the card background, the text colour, a green and a red for right and wrong answers, and a corner roundness.

```css
:root {
  --primary: #4a3fd6;
  --primary-dark: #3a30b0;
  --bg: #f0f4ff;
  --card-bg: #ffffff;
}
```

**Explanation:**

- `--primary-dark` is a darker purple. We will use it when a button is hovered.
- `--bg` is the light blue page background. `bg` is short for "background".
- `--card-bg` is white, for the card behind each screen. `#ffffff` is the code for pure white.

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
```

**Explanation:**

- `--text` is the dark grey used for text.
- `--correct` is green. We will use it for right answers in Session 4.
- `--wrong` is red, for wrong answers.
- `--radius` is not a colour. A variable can hold any value. This one holds `12px`, how round card corners are.

The `:root` block must come before the `*` rule you wrote in Session 1. Save. The page looks exactly the same. That is correct: we only made the tins, we have not painted with them yet.

### 1.3 Paint from a tin

**Expectation:** Use a tin instead of typing a colour code. We will start with the header.

Find your `.app-header` rule from Session 1. It currently looks like this:

```css
.app-header {
  background-color: #4a3fd6;
  color: white;
  padding: 16px;
}
```

Change the `background-color` line so it becomes:

```css
.app-header {
  background-color: var(--primary);
  color: white;
  padding: 16px;
}
```

**Explanation:** `var(--primary)` means "go to the tin named `--primary` and use whatever is inside". You write `var(`, then the variable name, then `)`. The header looks the same, but now it follows the tin. If you ever change `--primary` at the top, the header changes automatically.

## Part 2: Turn the Page into a Phone App

We will now restyle each rule, one at a time. Save and look at Chrome after each one. Keep the `:root` block and the `*` rule at the top of the file.

### 2.1 The page itself

**Expectation:** The page should use our tins and stretch to fill the whole screen height.

Find your `body` rule from Session 1:

```css
body {
  font-family: Arial, sans-serif;
  background-color: #f0f4ff;
  color: #222;
  text-align: center;
}
```

Change the two colour lines to use variables:

```css
body {
  font-family: Arial, sans-serif;
  background-color: var(--bg);
  color: var(--text);
  text-align: center;
}
```

**Explanation:** `var(--bg)` and `var(--text)` replace the two hard-typed colours. Nothing changes visually.

```css
body {
  font-family: Arial, sans-serif;
  background-color: var(--bg);
  color: var(--text);
  text-align: center;
  min-height: 100vh;
}
```

**Explanation:** `min-height` is the smallest height an element may have. `vh` means "1 percent of the screen's height", so `100vh` is the full height of the screen. The page will now be at least as tall as the screen, which lets us push the footer to the bottom later.

```css
body {
  font-family: Arial, sans-serif;
  background-color: var(--bg);
  color: var(--text);
  text-align: center;
  min-height: 100vh;
  display: flex;
}
```

**Explanation:** `display: flex;` turns the body into a **flexbox**. A flexbox is a container that arranges the things inside it (the header, main and footer) in a neat line. By default it puts them side by side, so the page may look strange for a moment. The next line fixes that.

```css
body {
  font-family: Arial, sans-serif;
  background-color: var(--bg);
  color: var(--text);
  text-align: center;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
```

**Explanation:** `flex-direction: column;` stacks the items from top to bottom instead of side by side. Now the header, main area and footer are in a column again.

```css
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
```

**Explanation:** `align-items: center;` centres the items sideways. Because the direction is a column, "sideways" means left and right. The header will shrink to the width of its text, which we fix next.

### 2.2 The header

**Expectation:** The header should stretch across the whole width of the screen.

```css
.app-header {
  background-color: var(--primary);
  color: white;
  padding: 16px;
  width: 100%;
}
```

**Explanation:** `width: 100%;` makes the header as wide as its parent, which is the full screen.

### 2.3 The main area

**Expectation:** On a phone the main area should fill the screen. On a big screen it should stay phone-sized instead of stretching wide. Find your `main` rule.

```css
main {
  padding: 20px;
  width: 100%;
}
```

**Explanation:** `width: 100%;` makes the main area as wide as it is allowed to be.

```css
main {
  padding: 20px;
  width: 100%;
  max-width: 480px;
}
```

**Explanation:** `max-width: 480px;` is a limit: the area may grow up to 480 pixels wide and no further. On a phone (narrower than 480) it fills the screen. On a laptop it stays phone-sized in the middle.

```css
main {
  padding: 20px;
  width: 100%;
  max-width: 480px;
  flex: 1;
}
```

**Explanation:** `flex: 1;` tells `main` (a child of our flexbox body) "take all the leftover space". That pushes the footer to the very bottom of the screen.

### 2.4 Make each screen a white card

**Expectation:** Screens should look like white cards floating on the blue page. Find your `.screen` rule from Session 1.

```css
.screen {
  display: none;
}
```

**Explanation:** This is your Session 1 rule that hides every screen. Keep it. We add to it.

```css
.screen {
  display: none;
  background-color: var(--card-bg);
}
```

**Explanation:** The white tin paints the card.

```css
.screen {
  display: none;
  background-color: var(--card-bg);
  border-radius: var(--radius);
  padding: 24px;
}
```

**Explanation:** `border-radius: var(--radius);` rounds the corners using the 12 pixel tin. `padding: 24px;` adds space inside the card.

```css
.screen {
  display: none;
  background-color: var(--card-bg);
  border-radius: var(--radius);
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
```

**Explanation:** `box-shadow` draws a soft shadow behind the card. The numbers mean: `0` pixels sideways, `4px` down, `12px` of blur, then the shadow colour. `rgba(0, 0, 0, 0.1)` means red 0, green 0, blue 0 (black) at `0.1` strength, which is 10 percent: a faint grey shadow.

Keep your `.screen.active { display: block; }` rule right below it.

**Expectation:** Give the headings and paragraphs inside a screen some breathing space. Add these two rules under `.screen.active`.

```css
.screen h2 {
  margin-bottom: 12px;
}
```

**Explanation:** `.screen h2` has a space between the two names. That means "an `h2` that sits **inside** an element with the class `screen`". `margin-bottom: 12px;` adds 12 pixels of space under each heading.

```css
.screen h2 {
  margin-bottom: 12px;
}

.screen p {
  margin-bottom: 16px;
}
```

**Explanation:** The same idea for every paragraph inside a screen: 16 pixels of space underneath.

### 2.5 Make the buttons feel alive

**Expectation:** Buttons should use our purple tin, change colour smoothly when the mouse is over them, and shrink slightly when pressed. Find your `button` rule from Session 1:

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

Change the first line to use the tin:

```css
button {
  background-color: var(--primary);
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 20px;
  font-size: 1rem;
  margin: 8px;
  cursor: pointer;
}
```

**Explanation:** Same idea as before: the button now follows `--primary`. Nothing looks different yet.

```css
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
```

**Explanation:** `transition` makes changes happen smoothly instead of instantly. We are saying: when the background colour changes, take `0.2s` (0.2 seconds) to do it, and when the size changes (`transform`), take `0.1s`. The comma separates the two promises. Nothing changes yet because nothing triggers a change. The next rule does.

```css
button:hover {
  background-color: var(--primary-dark);
}
```

**Explanation:** Type this as a **new rule below** the `button` rule. `button:hover` means "a button **while the mouse pointer is over it**". The part after the colon (`:hover`) is called a **pseudo-class**: a special state of an element. While hovering, the background becomes the darker purple tin. Move your mouse over a button and watch it change smoothly.

```css
button:hover {
  background-color: var(--primary-dark);
}

button:active {
  transform: scale(0.97);
}
```

**Explanation:** `button:active` means "a button **while it is being pressed**". `transform: scale(0.97);` shrinks it to 97 percent of its size, so it looks pushed down. Click and hold a button to feel it.

### 2.6 Stack the answer options

**Expectation:** The four answer buttons should sit one under the other, each as wide as the card, and look different from the purple action buttons. Type these rules under the button rules.

```css
#options {
  display: flex;
}
```

**Explanation:** `#options` starts with a **hash**. A hash selects the **one element with that id**. So this finds the box that holds the four answer buttons. `display: flex;` makes it a flexbox, which puts the buttons in a row, side by side.

```css
#options {
  display: flex;
  flex-direction: column;
}
```

**Explanation:** `flex-direction: column;` stacks them from top to bottom.

```css
.option-btn {
  width: 100%;
}
```

**Explanation:** `.option-btn` is the class we gave each answer button. `width: 100%;` makes each one as wide as the card.

```css
.option-btn {
  width: 100%;
  margin: 6px 0;
}
```

**Explanation:** `margin: 6px 0;` has two numbers: 6 pixels above and below, 0 on the left and right. That gives a small gap between the answers.

```css
.option-btn {
  width: 100%;
  margin: 6px 0;
  text-align: left;
}
```

**Explanation:** Answers read better starting at the left edge, so we override the centring from `body`.

```css
.option-btn {
  width: 100%;
  margin: 6px 0;
  text-align: left;
  background-color: white;
  color: var(--text);
}
```

**Explanation:** White background and dark text make the answers look different from the purple action buttons. This rule is more specific than the plain `button` rule, so it wins.

```css
.option-btn {
  width: 100%;
  margin: 6px 0;
  text-align: left;
  background-color: white;
  color: var(--text);
  border: 2px solid var(--primary);
}
```

**Explanation:** `border: 2px solid var(--primary);` draws an outline. Its three words are the **width** (2 pixels), the **style** (solid line) and the **colour** (our purple tin).

```css
.option-btn:hover {
  background-color: #eceaff;
}
```

**Expectation:** Hovering over an answer should give a very light purple. **Explanation:** A new rule under `.option-btn`. While the mouse is over an answer button, its background turns light purple (`#eceaff`).

**Expectation:** In Session 4 the game will mark answers right (green) or wrong (red). We prepare those two looks now.

```css
.option-btn.correct {
  background-color: var(--correct);
}
```

**Explanation:** `.option-btn.correct` has no space between the classes, so it means "an element that has **both** `option-btn` and `correct`". Later JavaScript will add the class `correct` to the right answer. It turns green.

```css
.option-btn.correct {
  background-color: var(--correct);
  border-color: var(--correct);
  color: white;
}
```

**Explanation:** The outline also turns green and the text turns white, so the whole button looks solidly green.

```css
.option-btn.wrong {
  background-color: var(--wrong);
  border-color: var(--wrong);
  color: white;
}
```

**Explanation:** The same for a wrong answer, in red. Write `.correct` and `.wrong` **after** `:hover`. When two rules are equally strong, the one written **later** wins, so green and red beat the hover colour.

### 2.7 The footer

**Expectation:** Nothing new here. Your footer rule from Session 1 stays exactly as it was:

```css
footer {
  padding: 16px;
  font-size: 0.8rem;
}
```

**Explanation:** Because `main` now takes the leftover space with `flex: 1`, this footer sits at the bottom of the screen automatically.

### 2.8 Adapt to bigger screens

**Expectation:** On a wide screen (a laptop) the app should have more breathing room and a bigger title. Type this at the **very end** of the file.

```css
/* Bigger screens */
@media (min-width: 600px) {
}
```

**Explanation:** `@media` starts a **media query**: rules that apply only in certain situations. `(min-width: 600px)` means "only when the screen is at least 600 pixels wide". Everything we put between the curly brackets applies only then.

```css
/* Bigger screens */
@media (min-width: 600px) {
  main {
    padding: 40px 20px;
  }
}
```

**Explanation:** On wide screens, `main` gets 40 pixels of padding top and bottom, 20 left and right.

```css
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

**Explanation:** `.app-header h1` means "an `h1` inside the header". On wide screens the app name becomes `2.2rem`, 2.2 times the normal text size.

**Check on a phone-sized view:** In Chrome press **F12**, then click the phone icon (the device toolbar) and choose a phone. Click through all three screens. To see the answer colours now, temporarily change one answer button in `index.html` to `class="option-btn correct"`, look at it, then change it back.

## Part 3: Save Your Work with GitHub Desktop

**Expectation:** Make a save point of today's styling and send it to GitHub.

1. In VS Code choose **File, Save All**.
2. Open **GitHub Desktop**. In the **Changes** tab, click `css/style.css`. Red lines are what was removed and green lines are what was added.
3. In the **Summary** box type `Session 2: mobile-first styling with CSS variables`.
4. Click **Commit to main**, then click **Push origin**.
5. Click **Repository, Open on GitHub** and confirm the updated `style.css` is there.

**Explanation:** Git runs on your computer and makes save points. GitHub is a website that stores a copy of your project, like backing up your game to the cloud. GitHub Desktop is the button panel that moves your save points between the two.

## Part 4: Check the Repository Before Publishing

**Expectation:** Make sure GitHub is able to publish the project.

On github.com open your repository and check two things:

- `index.html` is visible in the **first** list of files, not inside another folder.
- The repository is **Public**. If it says Private, go to **Settings**, scroll to **Danger Zone**, choose **Change visibility**, and make it public.

**Explanation:** Free GitHub Pages only publishes public repositories, and it looks for `index.html` at the top. Never put passwords or private information anywhere in your code, because the whole world can read it.

## Part 5: Publish with GitHub Pages

**Expectation:** Turn your repository into a live website.

1. In the repository go to **Settings**, then **Pages**.
2. Under **Build and deployment**, set Source to **Deploy from a branch**.
3. Choose branch **main** and folder **/ (root)**, then click **Save**.
4. Wait one to two minutes and refresh. The page shows your live link: `https://YOUR-USERNAME.github.io/quizmaster/`.

**Explanation:** A **branch** is one line of save points; `main` is the main one. `/ (root)` means "publish the files at the top of the project". If you see a 404 page, wait a little longer and check that the files are not inside another folder.

## Part 6: Open It on Your Phone

Type the link into your phone's browser and click through all three screens. Ask yourself: *what looks different on the phone than on the laptop? What would I fix?* Take a screenshot. This is your first real deployed app.

## Part 7: Try One Without Help

1. Change only the variables in `:root` to build a new colour theme, for example green and orange. Save and refresh.
2. In GitHub Desktop commit with the message `Session 2: new colour theme` and click **Push origin**.
3. Refresh your live link after a minute to see the change online.

**Hint:** You should not need to touch any rule below `:root`. That is the whole point of variables.

## Homework

1. Open the live link on your phone and keep a screenshot.
2. Create a second colour theme, for example a dark theme, by changing only the variables. Keep it inside a comment block `/* ... */` in `style.css` so it can be swapped in later.
3. Add an emoji, or a small image saved in `assets/images/`, to the Home screen and style it.
4. In your notebook write: *what is a CSS variable, and why did we use them?*
5. Commit and push the homework in GitHub Desktop with the message `Session 2 homework`.

## Self-Check Questions (Checkpoint 2)

| Question | Answer |
| --- | --- |
| What does `var(--primary)` mean? | "Use the value stored in the variable named `--primary`." Change the variable once and everything that uses it changes. |
| What is the difference between Git and GitHub? | Git is the tool on your computer that makes save points. GitHub is the website that stores a copy of those save points online. |
| What does `min-width: 600px` mean in a media query? | The rules inside apply only when the screen is at least 600 pixels wide. |

**You are ready to move on if** you can answer two of the three in your own words and can commit and push a small change with GitHub Desktop by yourself.

## The Save Routine (do this at the end of every session)

1. Save All in VS Code.
2. Look at the **Changes** tab in GitHub Desktop.
3. Type a summary message.
4. Click **Commit to main**.
5. Click **Push origin**.

Press the buttons yourself every time so the routine becomes a habit.

## Common Problems and Quick Fixes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| GitHub Desktop shows no changes | Files not saved, or the wrong folder is open | Save All in VS Code and check the repository path in GitHub Desktop |
| Push origin is greyed out | Nothing committed yet | Commit first, then push |
| GitHub Desktop asks you to sign in | Session expired | File, Options, Accounts, Sign in |
| Pages link shows 404 | Pages not ready or wrong folder | Wait two minutes. Confirm branch `main` and folder `/ (root)` |
| Live page has no styling | Wrong file paths or capital letters | Paths are case-sensitive online: `css/style.css`, not `CSS/Style.css` |
| Changes not showing online | Forgot to push, or browser cache | Push again and hard-refresh (Ctrl+Shift+R) |
| Variable colour not applying | Typo in the name | Names must match exactly, including the two dashes `--` |

## Full Code for Session 2

This is the complete finished code at the end of Session 2. Only `css/style.css` changed. The other two files are shown so you have everything in one place.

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

### File: index.html (unchanged from Session 1)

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

### File: js/app.js (unchanged from Session 1)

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
