# QuizMaster Session 10: Player Profiles

*Techbase Consultant Services · Session 10 of 12 · Absolute-beginner guide*

## How This Guide Teaches You

Every piece of the app is built in tiny steps. Each step has three parts:

1. **Expectation:** what we want to achieve next, and why.
2. **Code:** the code so far. Lines you already typed stay. The newest lines are the new ones.
3. **Explanation:** what each new line means, so you understand it the moment you type it.

Where a step is clicking in a website instead of typing code, you get the same three parts: what we want, what to click, and why.

## What You Will Build

Right now everyone who opens the app is the same person. Today the app learns **who you are**. You will:

- Explain what Firebase Authentication does and what a user ID (`uid`) is.
- Turn on sign-in in the Firebase console (guest sign-in, and Google sign-in if a parent agreed).
- Add Sign-in, Choose-a-Name, and Sign-out features to the app.
- Store a player profile (name, games played, best score) in Firestore under your `uid`.
- Update the profile at the end of every quiz.
- Pass the **Firebase check**: explain the sign-in flow in your own words.

## What You Need First

- VS Code with Live Server, Chrome, GitHub Desktop, and the Firebase console (the `quizmaster-...` project from Session 9).
- Your finished Session 9 files.
- A parent nearby when you set up Google sign-in. Child safety rule: use a Google account that a parent supervises, and a **nickname only** as your player name. Never use a real name, email, or photo in the app.

## Quick Recap of Session 9 (8 minutes)

Answer from memory, then check yourself against the Session 9 guide:

1. What is Firestore, and what is the difference between a collection and a document?
2. Why do we need `await`, and what does `catch` do if the internet is off?
3. Why does a question added on your phone show up on your laptop?
4. What does test mode mean, and why must we replace it?

Also check your homework: 10 new questions in the Firebase console, the data-flow drawing, and the sign-in decision a parent made (**guest**, **Google**, or both).

Now think: *right now everyone who opens the app is the same person. How could the app know who you are?*

## Part 1: Accounts on Paper

**Expectation:** Understand the sign-in story before writing code. Draw a flow with five boxes and label the arrows as you go:

**Player taps Sign in → Firebase Authentication checks who it is → gives the app a user with a unique `uid` → the app asks Firestore for `players/uid` → the app shows the player’s name.**

**Explanation:**

- Think of a school ID card. **Authentication** is the gate that issues the card, and the `uid` is the card’s number. Nobody else has the same number.
- **Guest (anonymous) sign-in** gives a number without any email. The catch: it is tied to **one browser**. A phone and a laptop make two different guests, and a guest who signs out or clears browser data **cannot get that account back**.
- **Google sign-in** ties the number to a Google account, so the same player on the phone and the laptop is the same person with the same stats.
- **Nickname rule:** the player name is a **nickname**, never a real name, email, or photo. It will be shown to other players on the leaderboard in Session 11.

## Part 2: Turn On Sign-in in the Firebase Console

You drive, with a parent close by. Button names can differ slightly.

**Expectation:** Tell Firebase which kinds of sign-in your app is allowed to use.

1. In the left menu open **Build, Authentication** and click **Get started**.
2. Open the **Sign-in method** tab.
3. Click **Anonymous**, switch it on, and **Save**.
4. **If a parent agreed to Google sign-in:** click **Google**, switch it on, choose the project’s public-facing name, add the parent’s email as the support email, and **Save**.
5. Open **Settings**, then **Authorized domains**. `localhost` is already there. Click **Add domain** and add `YOUR-USERNAME.github.io` (your GitHub Pages domain, without `https://` or any path). If you use Google sign-in with Live Server and see an “unauthorized domain” error, also add `127.0.0.1`.
6. Later, the **Users** tab will list every account with its User UID. We check it in the test step.

**Explanation:** Each sign-in method must be switched on, otherwise the app gets the error `auth/operation-not-allowed`. The **authorized domains** list is Firebase’s list of websites allowed to use sign-in. Your live app lives at `YOUR-USERNAME.github.io`, so it must be on the list.

## Part 3: Make a profiles Branch

**Expectation:** Protect the live app while we experiment. In GitHub Desktop, with nothing uncommitted, click **Current Branch**, then **New Branch**, name it `profiles`, and click **Create Branch**.

**Explanation:** A broken sign-in will not reach the live app while we work here.

## Part 4: Extend firebase-config.js

Open `js/firebase-config.js`. We add the sign-in tools and two profile functions. Keep your own `firebaseConfig` object.

### 4.1 More imports

**Expectation:** Bring in the extra database tools and the sign-in tools.

```js
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  getDoc,
  setDoc,
  doc,
  deleteDoc
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
```

**Explanation:** Four new names in the Firestore list: `getDoc` reads **one** document, `setDoc` writes one whole document, `doc` points to one specific document, and `deleteDoc` removes one. (If you finished the Session 9 Delete exercise, `doc` and `deleteDoc` are already in your list. Keep each name once.)

```js
import {
  getAuth,
  onAuthStateChanged,
  signInAnonymously,
  GoogleAuthProvider,
  signInWithPopup,
  signOut
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";
```

**Explanation:** A second package, for **Authentication**. `getAuth` gives us the sign-in connection. `onAuthStateChanged` tells us when someone signs in or out. `signInAnonymously` is guest sign-in. `GoogleAuthProvider` and `signInWithPopup` give Google sign-in in a small pop-up window. `signOut` signs out.

### 4.2 Start the sign-in connection

**Expectation:** Make `auth`, our connection to sign-in, next to `db`.

```js
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
```

**Explanation:** The third line is new. `getAuth(app)` connects the sign-in service of your Firebase project, just as `getFirestore(app)` connected the database. (You can delete the old `console.log("Firebase connected")` line, or keep it.)

### 4.3 The player functions

**Expectation:** Add small functions that `app.js` will call. Place them under the three question functions, in a new section.

```js
// ----- Players -----
export function watchAuth(callback) {
  onAuthStateChanged(auth, callback);
}
```

**Explanation:** `onAuthStateChanged` is like a **doorbell**: Firebase calls the function we give it (`callback`) **whenever** a player signs in or out, and once when the page opens. Notice this function is **not** `async`, because it does not wait: it just sets up the doorbell.

```js
export async function signInAsGuest() {
  await signInAnonymously(auth);
}

export async function signInWithGoogle() {
  await signInWithPopup(auth, new GoogleAuthProvider());
}

export async function signOutPlayer() {
  await signOut(auth);
}
```

**Explanation:** Three one-line functions, each waiting for Firebase. Guest sign-in needs only `auth`. Google sign-in opens a small Google window (`new GoogleAuthProvider()` says “use Google”). Sign-out ends the session.

```js
export async function loadPlayerProfile(uid) {
  const snapshot = await getDoc(doc(db, "players", uid));
  if (snapshot.exists()) {
    return snapshot.data();
  }
  return null;
}
```

**Explanation:**

- `doc(db, "players", uid)` points to one document in the `players` collection, named after the player’s own `uid`. So each player’s profile is separate and cannot be mixed up with another’s.
- `getDoc(...)` reads it. `snapshot.exists()` asks “is there really a document?” If yes we return its fields. If not we return `null`, which is how the app will know the player is new and must choose a name.

```js
export async function savePlayerProfile(uid, profile) {
  await setDoc(doc(db, "players", uid), profile);
}
```

**Explanation:** `setDoc` writes the whole profile document, creating it if it does not exist yet.

## Part 5: Update the HTML

Open `index.html`. We add three new screens at the top of `<main>`, before the Home screen, and update the Home screen.

### 5.1 A loading screen

**Expectation:** When the page opens, the app does not yet know who you are. It needs a waiting screen that shows first.

```html
<!-- Loading screen (shown first) -->
<section id="loading-screen" class="screen active">
  <p>Loading QuizMaster...</p>
</section>
```

**Explanation:** A normal screen, but this one has the class `active`, so it is the one showing when the page opens. In a moment we will **remove** `active` from the Home screen so that Loading shows first.

### 5.2 The sign-in screen

**Expectation:** A screen where the player chooses how to sign in.

```html
<!-- Sign-in screen -->
<section id="signin-screen" class="screen">
  <h2>Who is playing?</h2>
  <p>Sign in to save your scores and stats.</p>
  <button id="google-btn">Sign in with Google</button>
  <button id="guest-btn">Play as guest</button>
  <p id="signin-message" class="msg-error"></p>
</section>
```

**Explanation:** Two buttons with ids, and an empty red message paragraph (it reuses the `msg-error` class from Session 7) for “Could not sign in”. If a parent chose only one option, delete the other button.

### 5.3 The name screen

**Expectation:** A first-time player picks a nickname.

```html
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
```

**Explanation:** It reuses the form-field styling from the editor. `maxlength="15"` stops the browser from accepting more than 15 letters. `name-message` is an empty paragraph for messages.

### 5.4 Update the Home screen

**Expectation:** Show the player’s name and stats on the Home screen, add a Sign out button, and make sure Loading shows first. Replace your Home screen with this (keep your own extras such as the tagline, emoji, or an About button).

```html
<section id="home-screen" class="screen">
  <h2>Welcome, <span id="player-name-display"></span>!</h2>
  <p>Test your brain and beat your best score.</p>
  <p>Best score: <span id="home-best">0%</span> &middot; Games played: <span id="games-played">0</span></p>
  <button id="start-btn">Start Quiz</button>
  <button id="editor-btn">Question Editor</button>
  <p id="cloud-status" class="question-meta"></p>
  <button id="signout-btn">Sign out</button>
</section>
```

**Explanation:**

- The class is now `screen` only: **`active` was removed**, so the Loading screen shows first.
- `<span id="player-name-display">` is an empty wrapper that JavaScript fills with the nickname.
- `&middot;` is a code for a small centred dot, used as a separator.
- `games-played` shows how many quizzes this player has finished.
- `signout-btn` is new.

## Part 6: Update app.js

Build in stages and test after each one.

### 6.1 Imports

**Expectation:** Let `app.js` use the new functions. Replace the first line of `app.js` (the old `import` line) with:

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
  savePlayerProfile
} from "./firebase-config.js";
```

**Explanation:** The names must match the exported function names in `firebase-config.js` **exactly**. The first three are the question functions from Session 9. The other six are the player functions.

### 6.2 The player variables

**Expectation:** Remember who is signed in. Add this under the Quiz state section.

```js
// ----- Player state -----
let currentUser = null;   // who is signed in (from Firebase)
let currentPlayer = null; // { name, gamesPlayed, bestPercent }
```

**Explanation:** Two memory boxes. `currentUser` is the account Firebase gives us (it has the `uid`). `currentPlayer` is the profile from Firestore (name, games played, best score). Both start as `null`, meaning “nobody yet”.

### 6.3 The best score now belongs to the player

**Expectation:** Stop saving the best score in the browser. It now lives in the player’s profile.

In the Best score section, **delete** the `saveBestScore` function, and change `showBestOnHome` to read from the player. Keep `getBestScore`: we use it once, so a new player starts with the best score already saved in this browser.

```js
function showBestOnHome() {
  document.getElementById("home-best").textContent = `${currentPlayer.bestPercent}%`;
}
```

**Explanation:** It reads `bestPercent` from the current player’s profile instead of from the browser’s notebook.

### 6.4 The player functions

**Expectation:** Write the functions that move the player from sign-in to the Home screen. Add a new section below the Best score section.

```js
// ----- Player -----
function enterHome() {
  document.getElementById("player-name-display").textContent = currentPlayer.name;
  document.getElementById("games-played").textContent = currentPlayer.gamesPlayed;
  showBestOnHome();
  showScreen("home-screen");
}
```

**Explanation:** Fill the Home screen with the player’s name, games played and best score, then show it.

```js
async function handleSignedIn(user) {
  currentUser = user;
}
```

**Explanation:** This function will run whenever someone signs in. It is `async` because it will wait for the profile. First it remembers the account.

```js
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
}
```

**Explanation:** `await loadPlayerProfile(user.uid)` asks Firestore for this player’s profile. If the network fails, `catch` creates a temporary “Guest” profile marked `offline: true`. We will refuse to save that temporary profile later, so a real profile in the cloud is never overwritten with zeros.

```js
  if (currentPlayer === null) {
    document.getElementById("player-name").value = "";
    document.getElementById("name-message").textContent = "";
    showScreen("name-screen");
    return;
  }

  enterHome();
}
```

**Explanation:** If `loadPlayerProfile` gave back `null`, there is no profile yet, so the player is new: clear the name box, show the Name screen, and `return`. Otherwise go to the Home screen.

```js
async function saveName() {
  const name = document.getElementById("player-name").value.trim();
  const message = document.getElementById("name-message");

  if (name.length < 2) {
    message.textContent = "Please type at least 2 letters.";
    message.className = "msg-error";
    return;
  }
}
```

**Explanation:** Read the nickname and trim spaces. `name.length` is the number of letters. If it is shorter than 2, show a red message and stop.

```js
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
```

**Explanation:** Build a new profile (a brand-new player has played 0 games and starts with the best score already saved in this browser). Save it under the player’s `uid` and wait. If saving fails, show a red message and stop. If it works, keep the profile in memory and go Home.

```js
async function updatePlayerStats(percent) {
  currentPlayer.gamesPlayed = currentPlayer.gamesPlayed + 1;
  if (percent > currentPlayer.bestPercent) {
    currentPlayer.bestPercent = percent;
  }

  if (currentPlayer.offline) {
    return; // never overwrite a real profile with a guest one
  }

  try {
    await savePlayerProfile(currentUser.uid, currentPlayer);
  } catch (error) {
    console.log("Could not save stats:", error);
  }
}
```

**Explanation:** After each quiz: add 1 to games played, raise the best score if beaten, skip saving if the profile is the temporary offline one, and otherwise save the updated profile to the cloud.

```js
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
```

**Explanation:** `trySignIn` receives **a function** as its argument (just like `onPick` in Session 6). So one helper serves both buttons: we hand it `signInWithGoogle` or `signInAsGuest`. It clears the old message, tries to sign in, and shows a friendly message if it fails.

### 6.5 Update showResult

**Expectation:** The best score and games played now come from the player. Replace `showResult` with:

```js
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

  document.getElementById("best-score").textContent = `${currentPlayer.bestPercent}%`;
  document.getElementById("games-played").textContent = currentPlayer.gamesPlayed;
  showBestOnHome();
  showScreen("result-screen");
}
```

**Explanation:** The high-score check compares with the player’s profile. `updatePlayerStats(percent)` updates and saves the stats. Then the screens show the player’s numbers. The old `getBestScore`/`saveBestScore` logic is gone from here.

### 6.6 Connect the buttons and watch the sign-in state

**Expectation:** Make the new buttons work, and start the doorbell. Add these under the other button handlers.

```js
document.getElementById("google-btn").addEventListener("click", function () {
  trySignIn(signInWithGoogle);
});

document.getElementById("guest-btn").addEventListener("click", function () {
  trySignIn(signInAsGuest);
});

document.getElementById("save-name-btn").addEventListener("click", saveName);
```

**Explanation:** Each sign-in button hands the right function to `trySignIn`. Notice we wrap it in `function () { ... }` so it runs on click and not immediately. Save Name runs `saveName`.

```js
document.getElementById("signout-btn").addEventListener("click", async function () {
  if (currentUser.isAnonymous) {
    const sure = confirm("Guest accounts cannot be recovered after signing out. Sign out anyway?");
    if (!sure) {
      return;
    }
  }
  await signOutPlayer();
});
```

**Explanation:** `currentUser.isAnonymous` is `true` for a guest. For guests we ask `confirm(...)`, a pop-up with OK and Cancel that gives back `true` or `false`. `!sure` means “not sure”, so on Cancel we `return` and stay signed in. Otherwise we sign out.

Finally, **replace the last lines of the file** (“Run when the page opens”). **Remove** the old `showBestOnHome();` call, because there is no player yet when the page opens:

```js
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

**Explanation:** `watchAuth(...)` rings the doorbell function when the page opens and whenever the sign-in state changes. If there is a `user`, we run `handleSignedIn`. If not, we forget the player and show the Sign-in screen. This means a refresh does not make the player sign in again: Firebase remembers who is signed in.

## Part 7: Test the Players

1. Open the app with Live Server. It should show Loading, then the Sign-in screen.
2. Sign in as a guest (or with Google). The Name screen appears. Type a nickname and press Save.
3. The Home screen shows “Welcome, \[nickname\]!” with your best score carried over and Games played at 0.
4. Finish one quiz. The Result screen and Home screen should show Games played 1.
5. In the Firebase console open **Authentication, Users** (you should see one user with a User UID) and **Firestore, Data**, then the `players` collection. The document name is the same `uid`. Find `name`, `gamesPlayed`, and `bestPercent`.
6. Refresh the page. You should go straight to the Home screen without signing in again. Why? (Firebase remembers who is signed in.)
7. Press **Sign out**. For a guest, read the warning and cancel; then sign out properly when you are ready to test the sign-in screen again.

## Part 8: Try One Without Help

Let the player **change their name**.

1. Add a **Change name** button on the Home screen.
2. Its click handler shows the Name screen with the current name already in the box.
3. Change `saveName` so a player who already has a profile keeps their games played and best score, and only the name changes.

**Challenges:** greet the player with “Good morning”, “Good afternoon”, or “Good evening” (hint: `new Date().getHours()`); stop the name “Guest” from being used.

**Answer (look only after you have tried):**

```js
// In saveName, replace the line that builds the profile:
let profile;
if (currentPlayer !== null) {
  profile = {
    name: name,
    gamesPlayed: currentPlayer.gamesPlayed,
    bestPercent: currentPlayer.bestPercent
  };
} else {
  profile = { name: name, gamesPlayed: 0, bestPercent: getBestScore() };
}

// New button handler
document.getElementById("change-name-btn").addEventListener("click", function () {
  document.getElementById("player-name").value = currentPlayer.name;
  document.getElementById("name-message").textContent = "";
  showScreen("name-screen");
});
```

```html
<button id="change-name-btn">Change name</button>
```

A brand-new player has `currentPlayer === null`, so they get a fresh profile. A returning player has a profile, so we copy their stats and only change the name.

## Part 9: Firebase Check

This is the main assessment of this session. Explain the sign-in flow **without looking at the code**, first by drawing it on paper, then aloud (to a parent, or recorded on your phone).

**Prompt:** *“What happens between tapping Play as guest and seeing your name on the Home screen?”*

Give yourself one point for each step you covered (6 in total):

1. You tap the button and our function calls Firebase Authentication.
2. Firebase creates the account and gives back a user with a unique `uid`.
3. `onAuthStateChanged` (the doorbell) tells our app that someone has signed in.
4. The app asks Firestore for the document `players/uid`.
5. If there is no document, the app asks for a name; if there is one, it goes straight to Home.
6. The app shows the name from the profile.

**Scoring:** 5 to 6 means you are ready. 3 to 4: redraw the flow and practise it as homework. 0 to 2: repeat the story with the school ID card analogy and check yourself again at the start of Session 11.

## Part 10: Commit, Merge, and Test on the Phone

1. Save all files. In **GitHub Desktop** check the **Changes** tab (`index.html`, `js/app.js`, `js/firebase-config.js`). Summary: `Session 10: sign-in, player names and stats`.
2. Click **Commit to profiles**, then **Publish branch**.
3. Click **Current Branch** and choose `main`. In the **Branch** menu choose **Merge into current branch**, pick `profiles`, and confirm. Then click **Push origin**.
4. Delete the `profiles` branch (**Branch, Delete**).
5. After a minute or two, open the GitHub Pages link on your phone and sign in. With Google you should see the same name and stats as on the laptop. As a guest you will see a fresh account, which is expected.

## Homework

1. Play 5 quizzes and watch `gamesPlayed` and `bestPercent` change in the `players` document in the Firebase console.
2. On the phone, check whether the stats match the laptop, and write one sentence on why (Google: same account; guest: a different account per browser).
3. Redraw the sign-in flow neatly on paper. This is also your revision for the Firebase check.
4. Think about Session 11: what should a leaderboard show, and which things should **not** appear on it (for example email or real name)?
5. Commit and push with the message `Session 10 homework`.

## Self-Check Questions (Checkpoint 10)

Answer these in your own words at the start of Session 11:

| Question | Answer |
| --- | --- |
| What is a `uid`, and why do we use it as the name of the player’s document? | A `uid` is a unique user ID that Firebase gives each account. Using it as the document name keeps each player’s profile separate. |
| What does `onAuthStateChanged` do? | It works like a doorbell: Firebase calls our function whenever a player signs in or out, and once when the page opens. |
| Why do we ask for a nickname instead of a real name? | The name will be shown to other players on a leaderboard, so it must not reveal a real name, email, or photo. |

**You are ready to move on if** you can answer two of three in your own words and the app signs in and shows your stats without console errors.

## Common Problems and Quick Fixes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| `auth/operation-not-allowed` in the console | The sign-in method is not switched on | Enable **Anonymous** (or Google) under Authentication, Sign-in method |
| `auth/unauthorized-domain` | The domain is not in the Authorized domains list | Add the domain (`YOUR-USERNAME.github.io`, or `127.0.0.1` for Live Server) |
| Google sign-in popup is blocked or closes at once | The phone browser blocks popups | Allow popups for the site, or use the guest option on that device |
| Stuck on “Loading QuizMaster...” | `watchAuth` not called, or a module error | Check the console and the last lines of `app.js` |
| `Missing or insufficient permissions` | Test mode has expired | Check the **Rules** tab in Firestore |
| Red error `Cannot read properties of null (reading 'bestPercent')` | `showBestOnHome()` still runs at startup | Delete the old call at the end of `app.js` |
| Name screen appears again after saving | The profile save failed | Read the console error and check the network and rules |
| Home shows `undefined` for a stat | Field name mismatch (`gamesPlayed`, `bestPercent`, `name`) | Compare spellings in `saveName`, `enterHome`, and the Firebase console |
| `The requested module ... does not provide an export named ...` | The name is missing from `firebase-config.js` or misspelled | Compare the export and import names |
| Duplicate import error in `firebase-config.js` | `doc` or `deleteDoc` was added twice | Keep each name once in the Firestore import |
| Guest account gone after clearing browser data | Guest accounts live only in that browser | Expected; use Google sign-in for an account that lasts |

Notes: Guest accounts cannot be recovered after sign-out or cleared data, which is a good lesson on why real accounts exist. Test mode still applies: reads and writes stop on the date shown in Firestore’s Rules tab. Session 11 replaces test mode with proper rules, so it must happen before then. If the date is close, bring Session 11 forward. The variables `currentUser` and `currentPlayer` are private to `app.js`, so use breakpoints in the Sources tab to inspect them.

## Full Code for Session 10

This is the complete finished code at the end of Session 10. It leaves out your own extras (Play Again, an About screen, the Delete button code, the 10-question limit, the Change-name exercise). Keep those in your real file. If you chose only one sign-in option, remove the matching button and handler.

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
  deleteDoc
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
  savePlayerProfile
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
    answer: answer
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
  <script type="module" src="js/app.js"></script>
</body>
</html>
```

### File: css/style.css (unchanged from Session 8)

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
