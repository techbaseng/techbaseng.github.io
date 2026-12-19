# QuizMaster Session 11: Leaderboard and Security Rules

*Techbase Consultant Services · Session 11 of 12 · Absolute-beginner guide*

## How This Guide Teaches You

Every piece of the app is built in tiny steps. Each step has three parts:

1. **Expectation:** what we want to achieve next, and why.
2. **Code:** the code so far. Lines you already typed stay. The newest lines are the new ones.
3. **Explanation:** what each new line means, so you understand it the moment you type it.

Type every line yourself. The complete finished files, including the security rules, are at the very bottom so you can check your work.

## What You Will Build

Today your quiz gets a **leaderboard**, and we **lock the doors** of your database. Right now anybody who finds your app’s address could read and change everything in it. You will:

- Save every finished game as a score document in a `scores` collection.
- Query Firestore with `orderBy` and `limit` to get the top 10 scores.
- Build a Leaderboard screen that shows rank, nickname, and points.
- Explain what Firestore Security Rules are, and why test mode is not safe.
- Replace test mode with real rules: who may read, who may write, and what the data must look like.
- Understand what rules can and cannot protect against (cheating).

## What You Need First

- VS Code with Live Server, Chrome, GitHub Desktop, and the Firebase console (the `quizmaster-...` project).
- Your finished Session 10 files.
- **Before you start:** open Firestore, then the **Rules** tab, and note the date test mode ends. This session replaces test mode, so it must happen **before that date**. Also check the nicknames in the `players` collection, because they will be shown on a leaderboard. If a nickname is not suitable, delete it in the console and choose another.

## Quick Recap of Session 10 (8 minutes)

Answer from memory, then check yourself against the Session 10 guide:

1. What is a `uid`, and why do we use it as the name of the player’s document?
2. What does `onAuthStateChanged` do?
3. Why do we ask for a nickname instead of a real name?

Also check your homework: 5 quizzes played with stats updating in the `players` document, the phone versus laptop comparison, your redrawn sign-in flow, and your answer to “what should not appear on a leaderboard?” (email, real name, photo).

## Part 1: Design the Leaderboard and Understand Rules

**A fair leaderboard.** Ask yourself: *if one player scores 3 out of 3 and another 19 out of 20, who should be higher?* We agree on three simple rules:

- Each game is capped at **10 questions**, so every full game is out of the same total.
- A game needs **at least 5 questions** to count (a 1-question game would be an easy 100%).
- **Points = correct answers x 10**, so a perfect full game is 100 points.

**What a query is.** In Session 6 you used `questions.filter(...)` in the browser. A **query** asks Firestore to sort and cut the list **before** sending it. Firestore can do this with `orderBy` (sort) and `limit` (how many). It is faster and sends less data.

**What security rules are.** Picture the database as a school building. Test mode is a building where **every door is open**. Security Rules are the guard at each door, with a checklist:

- Who is asking? (signed in or not, and which `uid`)
- What do they want to do? (read, create, update, delete)
- Is the data acceptable? (right fields, sensible numbers)

Rules run on Google’s servers, so a player cannot switch them off from the browser.

**What rules cannot do.** Remember the Session 5 demo where you changed your best score in Local Storage. Rules can stop strangers and bad data, but they cannot know whether a signed-in player really played honestly, because the game runs on the player’s device. Stopping that needs server code, which is beyond this course. It is important to be honest about this limit.

## Part 2: Make a leaderboard Branch

**Expectation:** Protect the live app while we work. In GitHub Desktop, with nothing uncommitted, click **Current Branch**, **New Branch**, name it `leaderboard`, and **Create Branch**.

## Part 3: Add Scores and Top-10 to firebase-config.js

Open `js/firebase-config.js`.

### 3.1 More database tools

**Expectation:** We need tools to build a query and to stamp the time. In the Firestore import list add four names at the end.

```js
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  getDoc,
  setDoc,
  doc,
  deleteDoc,
  query,
  orderBy,
  limit,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
```

**Explanation:** The four new names are `query` (builds a question for the database), `orderBy` (sorts), `limit` (keeps only the first few), and `serverTimestamp` (a time stamped by Google’s clock, not by the player’s phone).

### 3.2 Save a score

**Expectation:** Write a function that stores one finished game as a score document. Add a new section under the Players section.

```js
// ----- Scores -----
export async function saveScoreToCloud(uid, name, correct, total) {
}
```

**Explanation:** An exported `async` function that receives four things: who played (`uid`), their nickname (`name`), how many answers were right (`correct`), and how many questions there were (`total`).

```js
export async function saveScoreToCloud(uid, name, correct, total) {
  await addDoc(collection(db, "scores"), {
    uid: uid,
    name: name,
    points: correct * 10,
    correct: correct,
    total: total,
    createdAt: serverTimestamp()
  });
}
```

**Explanation:**

- `addDoc(collection(db, "scores"), {...})` adds a new document to a `scores` collection (Firestore creates it the first time). The object in curly brackets is the document.
- `points: correct * 10` calculates the points. `*` means multiply.
- `createdAt: serverTimestamp()` asks Google’s clock to stamp the time. A player cannot fake the time, and our rules will check it.
- The score keeps a copy of the nickname so the leaderboard needs only one read.

### 3.3 Load the top 10

**Expectation:** Write a function that asks Firestore for the ten best scores.

```js
export async function loadTopScores() {
  const topQuery = query(
    collection(db, "scores"),
    orderBy("points", "desc"),
    limit(10)
  );
}
```

**Explanation:** `query(...)` builds a question for the database: “from `scores`, sort by `points` highest first (`"desc"` means descending), give me only 10.” We store the question in `topQuery`. Nothing has been asked yet.

```js
export async function loadTopScores() {
  const topQuery = query(
    collection(db, "scores"),
    orderBy("points", "desc"),
    limit(10)
  );
  const snapshot = await getDocs(topQuery);
  const list = [];
  snapshot.forEach(function (document) {
    list.push(document.data());
  });
  return list;
}
```

**Explanation:** Now we ask. `await getDocs(topQuery)` waits for the answer. We go through the documents, `push` each one’s fields into a list, and `return` it, exactly like `loadQuestionsFromCloud` in Session 9.

## Part 4: Update the HTML and CSS

### 4.1 The Leaderboard screen

**Expectation:** A new screen with a title, a message line, a numbered list, and a Back button. Add it after the Editor screen in `index.html`.

```html
<!-- Leaderboard screen -->
<section id="leaderboard-screen" class="screen">
  <h2>Leaderboard</h2>
  <p class="question-meta">Top 10 single-game scores</p>
```

**Explanation:** A normal hidden screen with a heading and a small grey caption.

```html
  <p id="leaderboard-message"></p>
  <ol id="leaderboard-list"></ol>
  <button id="leaderboard-back-btn">Back</button>
</section>
```

**Explanation:** `leaderboard-message` is an empty paragraph for “Loading...” or “No scores yet”. `<ol>` is an **ordered list**: the browser numbers each row for free, and that number is the rank. It is empty, because JavaScript will fill it. Then the Back button, and `</section>` closes the screen.

### 4.2 Buttons to open it

**Expectation:** A way to reach the leaderboard from the Home screen and from the Result screen.

On the **Home screen**, add a button under the Question Editor button:

```html
<button id="leaderboard-btn">Leaderboard</button>
```

On the **Result screen**, add a status line and a button (keep your other buttons):

```html
<p id="leaderboard-status" class="question-meta"></p>
<button id="view-leaderboard-btn">View Leaderboard</button>
```

**Explanation:** The status line will say “Score sent to the leaderboard!”. Each button has its own id so JavaScript can connect it.

### 4.3 Limits on the editor boxes

**Expectation:** The security rules we write later will refuse long questions. Make the form match, so players are stopped politely before the cloud refuses.

```html
<input type="text" id="new-question" maxlength="200" placeholder="Type your question">
<input type="text" id="new-category" maxlength="30" list="category-list"
       placeholder="Pick one or type a new one">
```

**Explanation:** `maxlength="200"` and `maxlength="30"` stop the browser from accepting more letters than that. The only change to these two lines is the new `maxlength` attribute.

### 4.4 Style the list

**Expectation:** Left-aligned rows, with the player’s own rows in bold purple. Add to the end of `css/style.css`.

```css
#leaderboard-list {
  text-align: left;
  padding-left: 28px;
  margin-bottom: 16px;
}
```

**Explanation:** `#leaderboard-list` selects the list by its id. We left-align the text and add 28 pixels of space on the left, which leaves room for the rank numbers.

```css
#leaderboard-list li {
  margin-bottom: 8px;
}

#leaderboard-list li.me {
  font-weight: bold;
  color: var(--primary);
}
```

**Explanation:** `#leaderboard-list li` styles each row. `li.me` means “a list item that has the class `me`”. JavaScript will add `me` to your own rows, so they stand out.

## Part 5: Update app.js

Build in stages and test after each one.

### 5.1 Imports and settings

**Expectation:** Let `app.js` use the two new cloud functions, and name the two leaderboard limits so they live in one place.

```js
import {
  saveQuestionToCloud,
  loadQuestionsFromCloud,
  deleteQuestionFromCloud,
  watchAuth,
  signInAsGuest,
  signInWithGoogle,
  signOutPlayer,
  loadPlayerProfile,
  savePlayerProfile,
  saveScoreToCloud,
  loadTopScores
} from "./firebase-config.js";
```

**Explanation:** The two new names at the end, `saveScoreToCloud` and `loadTopScores`, must match the exported function names exactly.

```js
// ----- Settings -----
const TIME_PER_QUESTION = 15;
const BEST_KEY = "quizmasterBestPercent";
const MAX_QUESTIONS = 10;
const MIN_QUESTIONS_FOR_LEADERBOARD = 5;
```

**Explanation:** `MAX_QUESTIONS` is the cap for one game, and `MIN_QUESTIONS_FOR_LEADERBOARD` is the smallest game that counts. Capital letters mean “setting”. The security rules we write later use the same two numbers (5 and 10), so if you change one here, the rule must change too.

### 5.2 Cap each game at 10 questions

**Expectation:** Every full game should have the same total. In `startQuiz`, change the shuffle line to:

```js
activeQuestions = shuffle(filtered).slice(0, MAX_QUESTIONS);
```

**Explanation:** `shuffle(filtered)` gives the shuffled list. `.slice(0, MAX_QUESTIONS)` keeps only the first 10 of it (from position 0, up to but not including position 10). If you already did this challenge in Session 6, just use the constant.

### 5.3 The Leaderboard section

**Expectation:** Two functions: one that sends a finished game’s score, and one that shows the top 10. Add a new section above the Setup screen section.

```js
// ----- Leaderboard -----
async function submitScore(correct, total) {
  const status = document.getElementById("leaderboard-status");
}
```

**Explanation:** `submitScore` is `async` because it will wait for the cloud. It first finds the status line on the Result screen.

```js
async function submitScore(correct, total) {
  const status = document.getElementById("leaderboard-status");

  if (total < MIN_QUESTIONS_FOR_LEADERBOARD) {
    status.textContent =
      `Play at least ${MIN_QUESTIONS_FOR_LEADERBOARD} questions to join the leaderboard.`;
    return;
  }
}
```

**Explanation:** The first **guard**: if the game was too short (`total` smaller than 5), explain and stop with `return`. Remember a 1-question game would be an easy 100%.

```js
  if (currentPlayer.offline) {
    status.textContent = "Offline: score not sent.";
    return;
  }
```

**Explanation:** The second guard: the temporary offline profile from Session 10 must not send scores.

```js
  status.textContent = "Sending score...";
  try {
    await saveScoreToCloud(currentUser.uid, currentPlayer.name, correct, total);
    status.textContent = "Score sent to the leaderboard!";
  } catch (error) {
    console.log("Could not send score:", error);
    status.textContent = "Could not send your score to the leaderboard.";
  }
}
```

**Explanation:** Tell the player we are sending. `await saveScoreToCloud(...)` waits for the cloud to store it. We pass the `uid`, nickname, correct count and total. If it works we say so. If it fails (no internet, or a rule refuses it), the `catch` shows a friendly message and the app keeps working.

Now the function that shows the leaderboard:

```js
async function showLeaderboard() {
  const list = document.getElementById("leaderboard-list");
  const message = document.getElementById("leaderboard-message");
  list.innerHTML = "";
  message.textContent = "Loading...";
  showScreen("leaderboard-screen");
}
```

**Explanation:** Find the list and the message line, empty the list (`innerHTML = ""` is safe here, because we are only emptying it), show “Loading...”, and show the screen straight away. The player sees the screen at once while we fetch the data.

```js
  try {
    const topScores = await loadTopScores();

    if (topScores.length === 0) {
      message.textContent = "No scores yet. Be the first!";
      return;
    }
    message.textContent = "";
  } catch (error) {
    console.log("Could not load the leaderboard:", error);
    message.textContent = "Could not load the leaderboard.";
  }
```

**Explanation:** Wait for the top 10. If the list is empty, say so and stop. Otherwise clear the “Loading...” message. If anything fails, `catch` shows a friendly message. (This `try` / `catch` goes inside `showLeaderboard`, below the lines above.)

```js
    message.textContent = "";

    topScores.forEach(function (entry) {
      const item = document.createElement("li");
      item.textContent = `${entry.name} - ${entry.points} points`;
      if (currentUser && entry.uid === currentUser.uid) {
        item.classList.add("me");
      }
      list.appendChild(item);
    });
```

**Explanation:** This goes inside the `try`, after the line `message.textContent = "";`. For every score we create a list item, write text such as “QuizNinja - 90 points”, and add it. If the score belongs to the person using the app (`entry.uid === currentUser.uid`), the item gets the class `me`, so it appears bold and purple.

**An important safety rule.** Look at how we put the name on the screen: with `textContent`, **never** `innerHTML`. If a player typed HTML code as a nickname, `innerHTML` could run it on everyone’s screen. `textContent` shows it harmlessly as plain text. The rule to remember: *never put other people’s text into `innerHTML`*.

Your finished `showLeaderboard` is in the Full Code section.

### 5.4 Send the score when a quiz ends

**Expectation:** Add one line in `showResult`, right after `updatePlayerStats(percent);`.

```js
  updatePlayerStats(percent);
  submitScore(score, total);
```

**Explanation:** `score` is the number right and `total` is the number of questions. Both already exist inside `showResult`.

### 5.5 Stamp each question with its owner

**Expectation:** Later our rules will let only the owner delete a question. Each new question must record who made it. In `saveNewQuestion`, add `createdBy` to the object:

```js
  const newQuestion = {
    category: category,
    difficulty: difficulty,
    question: text,
    options: options,
    answer: answer,
    createdBy: currentUser.uid
  };
```

**Explanation:** The new last property is `createdBy: currentUser.uid`. Note that the property before it, `answer: answer`, now needs a comma after it.

### 5.6 Connect the buttons

**Expectation:** Make the three new buttons work. Add under the other button handlers.

```js
document.getElementById("leaderboard-btn").addEventListener("click", showLeaderboard);

document.getElementById("view-leaderboard-btn").addEventListener("click", showLeaderboard);

document.getElementById("leaderboard-back-btn").addEventListener("click", function () {
  showScreen("home-screen");
});
```

**Explanation:** Two buttons run `showLeaderboard` when clicked (no brackets, so it runs on click). The Back button shows the Home screen.

## Part 6: Test Locally Under Test Mode

Test mode is still on, so everything should work at this point.

1. Open the app with Live Server and sign in.
2. Play a game of at least 5 questions. The Result screen should say “Score sent to the leaderboard!”.
3. Press **View Leaderboard**. Your score appears with your nickname, in bold, as rank 1.
4. In the Firebase console open **Firestore, Data, scores** and look at the new document. Find `uid`, `name`, `points`, `correct`, `total`, and `createdAt`.
5. Play a game with fewer than 5 questions (for example a tiny category). The message says to play at least 5 questions.
6. Play again with a lower score and check that the leaderboard sorts higher scores first.

**Do not publish the rules until this works.**

## Part 7: Replace Test Mode with Real Rules

Open the Firebase console, **Firestore database, Rules** tab. The old rule allows reads and writes to everyone until a date. Select **everything** in the editor (Ctrl+A), delete it, and build the new rules in the steps below. Rules are typed in the editor, and you publish them once at the end.

### 7.1 The skeleton

**Expectation:** The outer frame that every Firestore rules file needs.

```
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

  }
}
```

**Explanation:**

- `rules_version = '2';` says which version of the rules language we use.
- `service cloud.firestore {` says “these rules are for Firestore”.
- `match /databases/{database}/documents {` says “the rules inside apply to documents in any database of this project”. `{database}` is a placeholder.
- Everything we write next goes **inside** the second pair of curly brackets. Anything that has no `match` block is **denied**: closed doors are the default.

### 7.2 Two helper functions

**Expectation:** Two checks we will use several times. Write them inside the `match /databases/...` block.

```
    function signedIn() {
      return request.auth != null;
    }
```

**Explanation:** A rules function. `request.auth` is who is asking. `!= null` means “is not nothing”. So `signedIn()` is true when the person is signed in.

```
    function validName(name) {
      return name is string && name.size() >= 2 && name.size() <= 15;
    }
```

**Explanation:** A nickname is valid if it is text (`is string`), **and** (`&&`) has at least 2 characters, **and** at most 15. `.size()` counts characters. This matches the form’s limits.

### 7.3 Rules for questions

**Expectation:** Anyone may read questions, only signed-in players may add them, with the right shape, and only the owner may delete.

```
    match /questions/{questionId} {
      allow read: if true;
```

**Explanation:** `match /questions/{questionId}` applies to every document in the `questions` collection. `allow read: if true;` means anyone, signed in or not, may read questions.

```
      allow create: if signedIn()
        && request.resource.data.keys().hasOnly(
             ['category', 'difficulty', 'question', 'options', 'answer', 'createdBy'])
        && request.resource.data.createdBy == request.auth.uid
```

**Explanation:** A new question may be created only if all of the following are true (each line is joined with `&&`, which means “and”):

- the player is signed in;
- the document has **only** these six fields and no others (`hasOnly`). `request.resource.data` is the document being written;
- `createdBy` equals the signed-in player’s own `uid`, so nobody can add a question in someone else’s name.

```
        && request.resource.data.category is string
        && request.resource.data.category.size() > 0
        && request.resource.data.category.size() <= 30
        && request.resource.data.question is string
        && request.resource.data.question.size() > 0
        && request.resource.data.question.size() <= 200
```

**Explanation:** The category and the question must be text, not empty (`> 0`), and not too long (30 and 200 characters, matching the `maxlength` we added to the form).

```
        && request.resource.data.difficulty in ['easy', 'medium', 'hard']
        && request.resource.data.options is list
        && request.resource.data.options.size() == 4
        && request.resource.data.answer is number
        && request.resource.data.answer >= 0
        && request.resource.data.answer <= 3;
```

**Explanation:** The difficulty must be one of the three allowed words (`in [...]`). The options must be a list of exactly 4 items. The answer must be a number from 0 to 3. The semicolon at the end finishes this `allow create` rule.

```
      allow update: if false;
      allow delete: if signedIn() && resource.data.createdBy == request.auth.uid;
    }
```

**Explanation:** Nobody may edit a question (`if false`). A question may be deleted only by its owner: `resource.data` is the document **already stored**, so we compare its `createdBy` with the signed-in `uid`. The last `}` closes the `questions` block.

### 7.4 Rules for player profiles

**Expectation:** A player may read and write only their own profile, with only the allowed fields.

```
    match /players/{playerId} {
      allow read: if signedIn() && request.auth.uid == playerId;
```

**Explanation:** Each profile document is named after the player’s `uid`, which becomes `{playerId}`. Reading is allowed only if the player is signed in **and** their own `uid` equals the document’s name. So you can read only your own profile.

```
      allow create, update: if signedIn()
        && request.auth.uid == playerId
        && request.resource.data.keys().hasOnly(['name', 'gamesPlayed', 'bestPercent'])
        && validName(request.resource.data.name)
        && request.resource.data.gamesPlayed is number
        && request.resource.data.gamesPlayed >= 0
        && request.resource.data.bestPercent is number
        && request.resource.data.bestPercent >= 0
        && request.resource.data.bestPercent <= 100;

      allow delete: if false;
    }
```

**Explanation:** Creating or updating a profile needs: signed in, writing only to your own document, only the three allowed fields, a valid nickname (our helper), and sensible numbers (games played at least 0, best score between 0 and 100). Nobody can delete a profile.

### 7.5 Rules for scores

**Expectation:** Any signed-in player may read scores. A player may only create a score for themselves, and it must pass honest-looking checks.

```
    match /scores/{scoreId} {
      allow read: if signedIn();

      allow create: if signedIn()
        && request.resource.data.keys().hasOnly(
             ['uid', 'name', 'points', 'correct', 'total', 'createdAt'])
        && request.resource.data.uid == request.auth.uid
        && validName(request.resource.data.name)
```

**Explanation:** Reading the leaderboard needs sign-in. Creating a score needs: signed in, only the six allowed fields, the score’s `uid` equal to your own (so you cannot post a score for someone else), and a valid nickname.

```
        && request.resource.data.total is number
        && request.resource.data.total >= 5
        && request.resource.data.total <= 10
        && request.resource.data.correct is number
        && request.resource.data.correct >= 0
        && request.resource.data.correct <= request.resource.data.total
        && request.resource.data.points == request.resource.data.correct * 10
        && request.resource.data.createdAt == request.time;

      allow update, delete: if false;
    }
```

**Explanation:** The total must be 5 to 10 (matching `MIN_QUESTIONS_FOR_LEADERBOARD` and `MAX_QUESTIONS`). The correct count must be between 0 and the total. The points must equal correct times 10, so you cannot post 9999. `createdAt` must equal `request.time`, the server’s time, which only `serverTimestamp()` produces. Nobody can edit or delete a score.

Finally close the `documents` block and the `service` block. The complete rules file is in the Full Code section.

### 7.6 Publish

Click **Publish**. A red underline or error message before publishing means a typing mistake: read the line number and compare with the finished rules at the bottom.

**Ask yourself:** *If a stranger finds my Firebase address, what can they do now?* They cannot read profiles or scores unless signed in, and they cannot change anything. Questions can still be read by anyone.

## Part 8: Test Under the Rules and Try to Break Them

1. Refresh the app, sign in, and play a game. The score should still be sent and the leaderboard should still load. Add a question in the editor too.
2. **Hack attempt:** in `js/firebase-config.js` change `points: correct * 10` to `points: 9999`. Save, play a game, and watch the Result screen say “Could not send your score...” with `Missing or insufficient permissions` in the console. Why? (The rule says points must equal correct x 10.) **Change it back.**
3. **Think:** could a signed-in player still cheat? Yes: they could still send a perfect 10 out of 10 without really playing. Rules check the **shape** of data, not whether the game was honest.
4. In the Firestore Rules tab, open the **Rules Playground** (if available) and try a simulated unauthenticated read of `/scores/abc`. It should be denied.

## Part 9: Try One Without Help (optional)

Show **medals** for the top three on the Leaderboard.

1. In `showLeaderboard`, give `forEach` a second parameter (the position `i`).
2. Build a `prefix` text: for `i === 0` use “1st”, for `i === 1` use “2nd”, for `i === 2` use “3rd” (an `if` / `else if` chain), and use an empty string for the rest.
3. Show the prefix before the name.

**Challenge (links to the rules):** if you built a **Delete** button in Sessions 7 and 9, show it only for questions you created (`q.createdBy === currentUser.uid`). Rules now stop other players’ deletes anyway, but the app should not offer buttons that will fail. Old questions without `createdBy` can only be removed in the console.

**Answer (look only after you have tried):**

```js
topScores.forEach(function (entry, i) {
  let prefix = "";
  if (i === 0) {
    prefix = "1st ";
  } else if (i === 1) {
    prefix = "2nd ";
  } else if (i === 2) {
    prefix = "3rd ";
  }

  const item = document.createElement("li");
  item.textContent = `${prefix}${entry.name} - ${entry.points} points`;
  if (currentUser && entry.uid === currentUser.uid) {
    item.classList.add("me");
  }
  list.appendChild(item);
});
```

The second parameter of `forEach` is the position, starting at 0. The `if` / `else if` chain picks a different prefix for the first three positions and leaves the rest empty.

## Part 10: Commit, Merge, and Test on the Phone

1. Save all files. In **GitHub Desktop** check the **Changes** tab (`index.html`, `css/style.css`, `js/app.js`, `js/firebase-config.js`). Summary: `Session 11: leaderboard and security rules`.
2. Click **Commit to leaderboard**, then **Publish branch**.
3. Click **Current Branch** and choose `main`. In the **Branch** menu choose **Merge into current branch**, pick `leaderboard`, and confirm. Click **Push origin**. Then delete the `leaderboard` branch (**Branch, Delete**).
4. **Merge today.** The old live version of the app does not add `createdBy`, so adding questions from it is refused by the new rules until the new version is live.
5. After a minute or two, open the GitHub Pages link on your phone. Sign in, play a game, and check the leaderboard shows both devices’ scores.
6. Optional: copy the rules text into a new file called `firestore.rules` in the project folder, so the rules are saved with the project. They are still published through the console.

## Homework

1. Have family or friends (with their own nicknames) play on their phones, so the leaderboard has several players. Remind them to use nicknames.
2. In your notebook, explain in your own words what each of the three `match` blocks (`questions`, `players`, `scores`) protects.
3. Write down one thing the rules **cannot** stop (an honest player cheating) and one idea for how a bigger app could handle it.
4. **Prepare for Session 12 (installing on the phone):** make an app icon, a square picture of at least 512 by 512 pixels (a drawing, emoji on a coloured background, or any free tool such as Canva or Paint). Save it as `icon-512.png` and a 192 by 192 copy as `icon-192.png`, and put both in `assets/images/icons/`.
5. Decide the app’s short name (about 12 letters), the theme colour (use the header’s purple, `#4a3fd6`, unless you prefer another), and which phone you will install it on (Android with Chrome, or iPhone with Safari).
6. Commit and push with the message `Session 11 homework`.

## Self-Check Questions (Checkpoint 11)

Answer these in your own words at the start of Session 12:

| Question | Answer |
| --- | --- |
| Why was test mode not safe? | Anyone who found the app’s address could read and change everything in the database. |
| Which rule stops one player from changing another player’s profile? | In the `players` block, `request.auth.uid == playerId`: the signed-in player’s `uid` must equal the profile document’s name. |
| What can security rules **not** protect against? | An honest-looking but dishonest signed-in player, such as sending a perfect score without really playing, because the game runs on the player’s device. |

**You are ready to move on if** you can answer two of three in your own words and the leaderboard works on both devices with the new rules.

## Common Problems and Quick Fixes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| Rules will not publish | A typing mistake (missing `&&`, bracket, or quote) | Read the error line number; compare with the finished rules below |
| `Missing or insufficient permissions` on adding a question | The `createdBy` line is missing, or an extra field such as `id` is being sent | Check step 5.5, and that `id` is added only after saving |
| `Missing or insufficient permissions` on sending a score | `points` is not `correct * 10`, `total` is outside 5 to 10, or `createdAt` is not `serverTimestamp()` | Check `saveScoreToCloud` and the numbers |
| Profile cannot be saved after the rules | The profile has an extra field or the name length is wrong | Only `name`, `gamesPlayed`, and `bestPercent` are allowed; names must be 2 to 15 characters |
| Leaderboard says “Could not load” | The player is not signed in, or the `scores` read rule is missing | Check the sign-in state and the rules |
| Leaderboard order looks wrong | `orderBy` is missing `"desc"`, or the field name is wrong | Check `loadTopScores` |
| `serverTimestamp is not defined` | Not added to the Firestore import list | Add it |
| Result says “Play at least 5 questions...” every time | The chosen category has fewer than 5 questions | Choose a bigger category or add questions |
| Shared questions no longer load | The `questions` read rule was changed | It should say `allow read: if true;` |
| Delete button fails on older questions | They have no `createdBy` | Expected; remove them in the Firebase console |
| Phone cannot add questions after publishing rules | The live app is still the old version | Merge to `main` and push |
| A nickname with `<b>` or similar characters looks strange | Names must be shown with `textContent` | Never use `innerHTML` for player text |

Notes: Do this session **before the test mode date**, because after that date every read and write is refused until the new rules are published. Names on the leaderboard are visible to signed-in players, so delete any inappropriate name or score in the Firebase console (Firestore, Data). Rules are not retroactive: documents that existed before still exist, even if they would not pass today’s rules. The next session is the last one, so check that your icons exist and that the live app works on your phone.

## Full Code for Session 11

This is the complete finished code at the end of Session 11. It leaves out your own extras (Play Again, an About screen, the Delete button code, Change name, medals). Keep those in your real file.

### Firestore Security Rules (paste into Firestore, Rules, then Publish)

```
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    function signedIn() {
      return request.auth != null;
    }

    function validName(name) {
      return name is string && name.size() >= 2 && name.size() <= 15;
    }

    // ----- Quiz questions -----
    match /questions/{questionId} {
      allow read: if true;

      allow create: if signedIn()
        && request.resource.data.keys().hasOnly(
             ['category', 'difficulty', 'question', 'options', 'answer', 'createdBy'])
        && request.resource.data.createdBy == request.auth.uid
        && request.resource.data.category is string
        && request.resource.data.category.size() > 0
        && request.resource.data.category.size() <= 30
        && request.resource.data.question is string
        && request.resource.data.question.size() > 0
        && request.resource.data.question.size() <= 200
        && request.resource.data.difficulty in ['easy', 'medium', 'hard']
        && request.resource.data.options is list
        && request.resource.data.options.size() == 4
        && request.resource.data.answer is number
        && request.resource.data.answer >= 0
        && request.resource.data.answer <= 3;

      allow update: if false;
      allow delete: if signedIn() && resource.data.createdBy == request.auth.uid;
    }

    // ----- Player profiles -----
    match /players/{playerId} {
      allow read: if signedIn() && request.auth.uid == playerId;

      allow create, update: if signedIn()
        && request.auth.uid == playerId
        && request.resource.data.keys().hasOnly(['name', 'gamesPlayed', 'bestPercent'])
        && validName(request.resource.data.name)
        && request.resource.data.gamesPlayed is number
        && request.resource.data.gamesPlayed >= 0
        && request.resource.data.bestPercent is number
        && request.resource.data.bestPercent >= 0
        && request.resource.data.bestPercent <= 100;

      allow delete: if false;
    }

    // ----- Leaderboard scores -----
    match /scores/{scoreId} {
      allow read: if signedIn();

      allow create: if signedIn()
        && request.resource.data.keys().hasOnly(
             ['uid', 'name', 'points', 'correct', 'total', 'createdAt'])
        && request.resource.data.uid == request.auth.uid
        && validName(request.resource.data.name)
        && request.resource.data.total is number
        && request.resource.data.total >= 5
        && request.resource.data.total <= 10
        && request.resource.data.correct is number
        && request.resource.data.correct >= 0
        && request.resource.data.correct <= request.resource.data.total
        && request.resource.data.points == request.resource.data.correct * 10
        && request.resource.data.createdAt == request.time;

      allow update, delete: if false;
    }
  }
}
```

### File: js/firebase-config.js

```js
// Connects QuizMaster to Firebase: Firestore (data) and Authentication (players)
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  getDoc,
  setDoc,
  doc,
  deleteDoc,
  query,
  orderBy,
  limit,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import {
  getAuth,
  onAuthStateChanged,
  signInAnonymously,
  GoogleAuthProvider,
  signInWithPopup,
  signOut
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

const firebaseConfig = {
  // paste your own config here
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// ----- Questions -----
export async function saveQuestionToCloud(question) {
  const docRef = await addDoc(collection(db, "questions"), question);
  return docRef.id;
}

export async function loadQuestionsFromCloud() {
  const snapshot = await getDocs(collection(db, "questions"));
  const list = [];
  snapshot.forEach(function (document) {
    const data = document.data();
    data.id = document.id;
    list.push(data);
  });
  return list;
}

export async function deleteQuestionFromCloud(id) {
  await deleteDoc(doc(db, "questions", id));
}

// ----- Players -----
export function watchAuth(callback) {
  onAuthStateChanged(auth, callback);
}

export async function signInAsGuest() {
  await signInAnonymously(auth);
}

export async function signInWithGoogle() {
  await signInWithPopup(auth, new GoogleAuthProvider());
}

export async function signOutPlayer() {
  await signOut(auth);
}

export async function loadPlayerProfile(uid) {
  const snapshot = await getDoc(doc(db, "players", uid));
  if (snapshot.exists()) {
    return snapshot.data();
  }
  return null;
}

export async function savePlayerProfile(uid, profile) {
  await setDoc(doc(db, "players", uid), profile);
}

// ----- Scores -----
export async function saveScoreToCloud(uid, name, correct, total) {
  await addDoc(collection(db, "scores"), {
    uid: uid,
    name: name,
    points: correct * 10,
    correct: correct,
    total: total,
    createdAt: serverTimestamp()
  });
}

export async function loadTopScores() {
  const topQuery = query(
    collection(db, "scores"),
    orderBy("points", "desc"),
    limit(10)
  );
  const snapshot = await getDocs(topQuery);
  const list = [];
  snapshot.forEach(function (document) {
    list.push(document.data());
  });
  return list;
}
```

### File: js/app.js

```js
import {
  saveQuestionToCloud,
  loadQuestionsFromCloud,
  deleteQuestionFromCloud,
  watchAuth,
  signInAsGuest,
  signInWithGoogle,
  signOutPlayer,
  loadPlayerProfile,
  savePlayerProfile,
  saveScoreToCloud,
  loadTopScores
} from "./firebase-config.js";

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
const MAX_QUESTIONS = 10;
const MIN_QUESTIONS_FOR_LEADERBOARD = 5;

// ----- Quiz state -----
let currentIndex = 0;
let score = 0;
let answered = false;
let timeLeft = TIME_PER_QUESTION;
let timerId = null;
let selectedCategory = "All";
let selectedDifficulty = "All";
let activeQuestions = [];

// ----- Player state -----
let currentUser = null;
let currentPlayer = null;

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

// ----- Best score -----
function getBestScore() {
  const saved = localStorage.getItem(BEST_KEY);
  if (saved === null) {
    return 0;
  }
  return Number(saved);
}

function showBestOnHome() {
  document.getElementById("home-best").textContent = `${currentPlayer.bestPercent}%`;
}

// ----- Player -----
function enterHome() {
  document.getElementById("player-name-display").textContent = currentPlayer.name;
  document.getElementById("games-played").textContent = currentPlayer.gamesPlayed;
  showBestOnHome();
  showScreen("home-screen");
}

async function handleSignedIn(user) {
  currentUser = user;

  try {
    currentPlayer = await loadPlayerProfile(user.uid);
  } catch (error) {
    console.log("Could not load profile:", error);
    currentPlayer = {
      name: "Guest",
      gamesPlayed: 0,
      bestPercent: getBestScore(),
      offline: true
    };
  }

  if (currentPlayer === null) {
    document.getElementById("player-name").value = "";
    document.getElementById("name-message").textContent = "";
    showScreen("name-screen");
    return;
  }

  enterHome();
}

async function saveName() {
  const name = document.getElementById("player-name").value.trim();
  const message = document.getElementById("name-message");

  if (name.length < 2) {
    message.textContent = "Please type at least 2 letters.";
    message.className = "msg-error";
    return;
  }

  const profile = { name: name, gamesPlayed: 0, bestPercent: getBestScore() };

  try {
    await savePlayerProfile(currentUser.uid, profile);
  } catch (error) {
    console.log("Could not save profile:", error);
    message.textContent = "Could not save. Check your internet and try again.";
    message.className = "msg-error";
    return;
  }

  currentPlayer = profile;
  enterHome();
}

async function updatePlayerStats(percent) {
  currentPlayer.gamesPlayed = currentPlayer.gamesPlayed + 1;
  if (percent > currentPlayer.bestPercent) {
    currentPlayer.bestPercent = percent;
  }

  if (currentPlayer.offline) {
    return;
  }

  try {
    await savePlayerProfile(currentUser.uid, currentPlayer);
  } catch (error) {
    console.log("Could not save stats:", error);
  }
}

async function trySignIn(signInFunction) {
  const message = document.getElementById("signin-message");
  message.textContent = "";

  try {
    await signInFunction();
  } catch (error) {
    console.log("Sign-in problem:", error);
    message.textContent = "Could not sign in. Please try again.";
  }
}

// ----- Leaderboard -----
async function submitScore(correct, total) {
  const status = document.getElementById("leaderboard-status");

  if (total < MIN_QUESTIONS_FOR_LEADERBOARD) {
    status.textContent =
      `Play at least ${MIN_QUESTIONS_FOR_LEADERBOARD} questions to join the leaderboard.`;
    return;
  }
  if (currentPlayer.offline) {
    status.textContent = "Offline: score not sent.";
    return;
  }

  status.textContent = "Sending score...";
  try {
    await saveScoreToCloud(currentUser.uid, currentPlayer.name, correct, total);
    status.textContent = "Score sent to the leaderboard!";
  } catch (error) {
    console.log("Could not send score:", error);
    status.textContent = "Could not send your score to the leaderboard.";
  }
}

async function showLeaderboard() {
  const list = document.getElementById("leaderboard-list");
  const message = document.getElementById("leaderboard-message");
  list.innerHTML = "";
  message.textContent = "Loading...";
  showScreen("leaderboard-screen");

  try {
    const topScores = await loadTopScores();

    if (topScores.length === 0) {
      message.textContent = "No scores yet. Be the first!";
      return;
    }
    message.textContent = "";

    topScores.forEach(function (entry) {
      const item = document.createElement("li");
      item.textContent = `${entry.name} - ${entry.points} points`;
      if (currentUser && entry.uid === currentUser.uid) {
        item.classList.add("me");
      }
      list.appendChild(item);
    });
  } catch (error) {
    console.log("Could not load the leaderboard:", error);
    message.textContent = "Could not load the leaderboard.";
  }
}

// ----- Shared questions (saved in the cloud) -----
let customQuestions = [];

async function loadCustomQuestions() {
  const status = document.getElementById("cloud-status");
  status.textContent = "Loading shared questions...";

  try {
    const cloudQuestions = await loadQuestionsFromCloud();
    customQuestions = cloudQuestions;
    customQuestions.forEach(function (q) {
      questions.push(q);
    });
    status.textContent = `Shared questions loaded: ${cloudQuestions.length}`;
  } catch (error) {
    console.log("Could not load shared questions:", error);
    status.textContent = "Offline: using built-in questions only.";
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

async function saveNewQuestion() {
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
    answer: answer,
    createdBy: currentUser.uid
  };

  showEditorMessage("Saving...", true);
  try {
    newQuestion.id = await saveQuestionToCloud(newQuestion);
  } catch (error) {
    console.log("Could not save question:", error);
    showEditorMessage("Could not save. Check your internet and try again.", false);
    return;
  }

  customQuestions.push(newQuestion);
  questions.push(newQuestion);

  document.getElementById("new-question").value = "";
  document.getElementById("new-category").value = "";
  for (let i = 0; i < 4; i++) {
    document.getElementById(`new-option-${i}`).value = "";
  }
  document.getElementById("new-answer").value = "0";
  document.getElementById("new-difficulty").value = "easy";

  refreshCategoryList();
  renderCustomList();
  showEditorMessage("Question saved to the cloud!", true);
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

  const message = document.getElementById("high-score-message");
  if (percent > currentPlayer.bestPercent) {
    message.textContent = "New high score!";
  } else {
    message.textContent = "";
  }

  updatePlayerStats(percent);
  submitScore(score, total);

  document.getElementById("best-score").textContent = `${currentPlayer.bestPercent}%`;
  document.getElementById("games-played").textContent = currentPlayer.gamesPlayed;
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
  activeQuestions = shuffle(filtered).slice(0, MAX_QUESTIONS);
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

document.getElementById("google-btn").addEventListener("click", function () {
  trySignIn(signInWithGoogle);
});

document.getElementById("guest-btn").addEventListener("click", function () {
  trySignIn(signInAsGuest);
});

document.getElementById("save-name-btn").addEventListener("click", saveName);

document.getElementById("signout-btn").addEventListener("click", async function () {
  if (currentUser.isAnonymous) {
    const sure = confirm("Guest accounts cannot be recovered after signing out. Sign out anyway?");
    if (!sure) {
      return;
    }
  }
  await signOutPlayer();
});

document.getElementById("leaderboard-btn").addEventListener("click", showLeaderboard);

document.getElementById("view-leaderboard-btn").addEventListener("click", showLeaderboard);

document.getElementById("leaderboard-back-btn").addEventListener("click", function () {
  showScreen("home-screen");
});

// ----- Run when the page opens -----
loadCustomQuestions();

watchAuth(function (user) {
  if (user) {
    handleSignedIn(user);
  } else {
    currentUser = null;
    currentPlayer = null;
    showScreen("signin-screen");
  }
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
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🧠</text></svg>">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <header class="app-header">
    <h1>QuizMaster</h1>
  </header>

  <main>
    <!-- Loading screen (shown first) -->
    <section id="loading-screen" class="screen active">
      <p>Loading QuizMaster...</p>
    </section>

    <!-- Sign-in screen -->
    <section id="signin-screen" class="screen">
      <h2>Who is playing?</h2>
      <p>Sign in to save your scores and stats.</p>
      <button id="google-btn">Sign in with Google</button>
      <button id="guest-btn">Play as guest</button>
      <p id="signin-message" class="msg-error"></p>
    </section>

    <!-- Name screen -->
    <section id="name-screen" class="screen">
      <h2>Choose your player name</h2>
      <p>Use a nickname, not your real name. Other players will see it.</p>
      <div class="editor-field">
        <label for="player-name">Player name</label>
        <input type="text" id="player-name" maxlength="15" placeholder="For example: QuizNinja">
      </div>
      <p id="name-message"></p>
      <button id="save-name-btn">Save name</button>
    </section>

    <!-- Home screen -->
    <section id="home-screen" class="screen">
      <h2>Welcome, <span id="player-name-display"></span>!</h2>
      <p>Test your brain and beat your best score.</p>
      <p>Best score: <span id="home-best">0%</span> &middot; Games played: <span id="games-played">0</span></p>
      <button id="start-btn">Start Quiz</button>
      <button id="editor-btn">Question Editor</button>
      <button id="leaderboard-btn">Leaderboard</button>
      <p id="cloud-status" class="question-meta"></p>
      <button id="signout-btn">Sign out</button>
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
        <input type="text" id="new-question" maxlength="200" placeholder="Type your question">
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
        <input type="text" id="new-category" maxlength="30" list="category-list"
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

    <!-- Leaderboard screen -->
    <section id="leaderboard-screen" class="screen">
      <h2>Leaderboard</h2>
      <p class="question-meta">Top 10 single-game scores</p>
      <p id="leaderboard-message"></p>
      <ol id="leaderboard-list"></ol>
      <button id="leaderboard-back-btn">Back</button>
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
      <p id="leaderboard-status" class="question-meta"></p>
      <button id="view-leaderboard-btn">View Leaderboard</button>
      <button id="home-btn">Back to Home</button>
    </section>
  </main>

  <footer>
    <p>Built by me with Techbase</p>
  </footer>

  <script src="js/questions.js"></script>
  <script type="module" src="js/app.js"></script>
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

#leaderboard-list {
  text-align: left;
  padding-left: 28px;
  margin-bottom: 16px;
}

#leaderboard-list li {
  margin-bottom: 8px;
}

#leaderboard-list li.me {
  font-weight: bold;
  color: var(--primary);
}
```

### File: js/questions.js (unchanged)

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
