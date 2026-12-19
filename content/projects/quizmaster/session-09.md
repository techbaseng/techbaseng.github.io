# QuizMaster Session 9: Firebase Setup and Firestore

*Techbase Consultant Services · Session 9 of 12 · Absolute-beginner guide*

## How This Guide Teaches You

Every piece of the app is built in tiny steps. Each step has three parts:

1. **Expectation:** what we want to achieve next, and why.
2. **Code:** the code so far. Lines you already typed stay. The newest lines are the new ones.
3. **Explanation:** what each new line means, so you understand it the moment you type it.

Where a step is clicking in a website instead of typing code, you get the same three parts: what we want, what to click, and why.

## What You Will Build

Today your quiz gets a memory that lives on the internet. A question you add on your phone will appear on your laptop. You will:

- Explain what Firebase and Firestore are, and why the app needs a cloud database.
- Create a Firebase project, register a web app, and create a Firestore database.
- Connect the app to Firebase from a new file, `js/firebase-config.js`.
- Save every question made in the editor to the cloud, and load all shared questions when the app opens.
- Use `async` / `await` and `try` / `catch` for the first time with the internet.
- Work on a `firebase` branch in GitHub Desktop and merge it into `main`.

## What You Need First

- VS Code with Live Server, Chrome, GitHub Desktop, and your Google account signed in at console.firebase.google.com (your Session 8 homework).
- Your finished Session 8 files.
- Stay on the free **Spark** plan and do not add a billing card. Everything in this course fits in the free limits.

## Quick Recap of Session 8 (8 minutes)

Answer from memory, then check yourself against the Session 8 guide:

1. Why does refactoring not change what the app does for the player?
2. What does `try` / `catch` protect against?
3. Which features only work on one device, and why?

Also check your homework: the paper map (browser-only parts starred), your `README.md`, and that you can sign in to the Firebase console.

## Part 1: Understand Firebase on Paper

**Expectation:** Before clicking anything, understand what we are about to build. Draw three boxes: **Phone**, **Laptop**, and a **Cloud** box in the middle. Draw arrows from both devices to the cloud.

**Explanation:**

- `localStorage` is a notebook inside one browser: private, but stuck on one device.
- **Firebase** is Google’s toolbox for apps. **Firestore** is the part that stores data in the cloud.
- Firestore stores data in **collections** (like a folder) that hold **documents** (like one card with fields). Our `questions` collection will hold one document per question, with the same fields as our question objects.
- Think of a shared class register that every teacher can open from any place.

**A new idea: waiting for the internet.** Talking to the cloud takes time, so JavaScript cannot answer immediately. Think of a restaurant: you order food (the request), you get a slip (a promise), and you **wait** for the food (`await`) before eating. A function that waits is marked `async`. The `try` / `catch` from Session 8 handles the case where the kitchen has a problem (no internet). You will meet all three in the code.

## Part 2: Create the Firebase Project

You drive; a parent can sit nearby. Button names may differ slightly; look for the closest match.

**Expectation:** Make a project in Firebase that will hold the app’s data.

1. Open **console.firebase.google.com** and click **Create a project** (or **Add project**).
2. Name it `quizmaster-` plus your name (for example `quizmaster-tunde`). Continue.
3. If asked about **Google Analytics**, turn it **off** (we do not need it). Click **Create project**, wait, then **Continue**.

**Explanation:** A Firebase *project* is your own private area at Google. Everything for this app (the database and its settings) lives inside it. Analytics would collect usage statistics, which we do not need.

**Expectation:** Register the website as an app inside the project, so Firebase gives us the address details to connect.

4. On the project’s home page click the **web** icon, which looks like `</>`.
5. App nickname: `QuizMaster Web`. Leave **Firebase Hosting** unticked (GitHub Pages hosts the app). Click **Register app**.
6. The page shows a block of code with `const firebaseConfig = { ... }`. **Copy only that object** (from `{` to `}`) and paste it somewhere safe for the next part. Then click **Continue to console**.

**Explanation:** The config object is like the app’s address card. It looks like this (yours has real values):

```js
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "quizmaster-tunde.firebaseapp.com",
  projectId: "quizmaster-tunde",
  storageBucket: "quizmaster-tunde.firebasestorage.app",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

**Is this a secret?** No. The web config tells the app *which* project to talk to, and it is meant to be public. What protects the data is **Security Rules** (Session 11). Never share or commit other kinds of keys, such as a service account file or a password.

## Part 3: Create the Firestore Database

**Expectation:** Create the actual database that will hold the questions.

1. In the left menu, open **Build** and choose **Firestore database**.
2. Click **Create database**. If it asks for an edition, choose **Standard**.
3. Choose the location nearest to Nigeria that the list offers. **The location cannot be changed later.**
4. For security rules choose **Start in test mode**, then **Create**.

**Explanation:** Test mode lets anyone with the app’s address read and write for a limited time. The console shows the date it ends. After that date reads and writes are refused, and in Session 11 we replace it with proper rules. **Write that date in your notebook.** Session 11 must happen before it.

## Part 4: Make a firebase Branch

**Expectation:** We will build in a separate branch so `main` and the live app keep working while we experiment.

1. In GitHub Desktop make sure there is nothing uncommitted.
2. Click **Current Branch**, then **New Branch**, name it `firebase`, and click **Create Branch**.

**Explanation:** A branch is a separate line of save points. Anything you break here cannot reach your live app. When it all works, you will merge the branch back into `main`.

## Part 5: Connect the App to Firebase

### 5.1 Create the Firebase file

In VS Code create a new file `js/firebase-config.js`. It will hold everything that talks to Firebase, so the rest of the app stays clean.

**Expectation:** Bring the Firebase tool into our file.

```js
// Connects QuizMaster to Firebase and Firestore
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
```

**Explanation:**

- `import` brings a tool from another file, or from the internet, into this file. The curly brackets list which tools we want.
- `initializeApp` is the tool that starts the connection to your Firebase project.
- The long address after `from` is where Google hosts the tool. It contains a version number, `12.19.0`. **Keep it exactly as written**, even if the Firebase console shows a different version in its sample code, so everyone using this guide uses the same tested version.

**Expectation:** Bring in the database tools too.

```js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
```

**Explanation:** Four tools from the Firestore package:

- `getFirestore` gives us a connection to the database.
- `collection` points to a collection (a folder) by its name.
- `addDoc` adds a new document (one card) to a collection.
- `getDocs` reads every document in a collection.

**Expectation:** Paste your own project’s address card and start the connection.

```js
const firebaseConfig = {
  // paste your own config here
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

console.log("Firebase connected:", app.name);
```

**Explanation:**

- Replace the whole `firebaseConfig` object with the one you copied in Part 2 (from `{` to `}`).
- `initializeApp(firebaseConfig)` starts the connection using that address card and stores it in `app`.
- `getFirestore(app)` gives us `db`, our connection to the database.
- `console.log` writes a message to the Console, so we can see it worked.

**Expectation:** A function that saves one question to the cloud.

```js
// Save one question as a new document
export async function saveQuestionToCloud(question) {
  const docRef = await addDoc(collection(db, "questions"), question);
  return docRef.id;
}
```

**Explanation:**

- `export` shares this function with other files (that is how `app.js` will use it).
- `async` marks a function that **waits** for something slow (the internet).
- `collection(db, "questions")` points to the collection named `questions` (Firestore creates it the first time we save).
- `addDoc(collection, question)` sends the question object to the cloud. `await` pauses **this function** until the cloud answers. The rest of the page keeps working.
- Firestore chooses the new document’s ID itself. `docRef.id` is that ID, and we `return` it.

**Expectation:** A function that reads every question from the cloud.

```js
// Get every question document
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
```

**Explanation:**

- `getDocs(...)` fetches all the documents, and we `await` the answer. The result is called a **snapshot**, a picture of the collection at that moment.
- `const list = [];` is an empty list for our questions.
- `snapshot.forEach(...)` goes through the documents one at a time.
- `document.data()` gives the fields (`category`, `question`, and so on) as an object. We also keep the document’s ID on the object as `id`, so we can find it later (for deleting). Then we `push` it into the list.
- `return list;` hands back the finished list.

### 5.2 Change index.html

**Expectation:** Tell the page that `app.js` is now a **module** (a file that can import other files), and add a status line.

Change the script tags at the bottom:

```html
<script src="js/questions.js"></script>
<script type="module" src="js/app.js"></script>
```

**Explanation:** `type="module"` is the new part. A module can use `import`. Two things to remember: a module must be run through Live Server or GitHub Pages (opening `index.html` by double-clicking will not work), and the variables inside a module are private, so you can no longer type `score` in the console. Use breakpoints instead.

On the Home screen, add a status line under the best score:

```html
<p id="cloud-status" class="question-meta"></p>
```

**Explanation:** An empty paragraph with an id, so JavaScript can say “Loading shared questions...”. It reuses the small grey style of `question-meta`.

**Test now:** Open the page with Live Server, open the Console (F12), and look for `Firebase connected: [DEFAULT]`. If a red error appears, do not go on until it is fixed (see the problems table at the end).

### 5.3 Import the functions in app.js

**Expectation:** Let `app.js` use the two cloud functions. Add this as the **very first line** of `js/app.js`.

```js
import { saveQuestionToCloud, loadQuestionsFromCloud } from "./firebase-config.js";
```

**Explanation:** The names in the curly brackets must match the exported function names **exactly**. `./firebase-config.js` means “the file next to me, in the same folder”.

### 5.4 Swap localStorage for the cloud

**Expectation:** Questions used to be saved in the browser. Now they live in the cloud, so the old save code goes and an async load takes its place. Make these changes in `app.js`.

**Remove:** In the Settings section, delete the `CUSTOM_KEY` line. In the custom questions section, delete the `saveCustomQuestions` function. If you built the Delete button in Session 7, also remove the line `saveCustomQuestions();` from your `deleteCustomQuestion` function now, because that function no longer exists (the exercise below rewires Delete properly).

**Explanation:** We no longer need a note name or a function that writes to the browser’s notebook.

**Replace** `loadCustomQuestions`, step by step:

```js
// ----- Shared questions (saved in the cloud) -----
let customQuestions = [];

async function loadCustomQuestions() {
  const status = document.getElementById("cloud-status");
  status.textContent = "Loading shared questions...";
}
```

**Explanation:** The function is now `async` because it will wait for the internet. First it shows a status message to the player.

```js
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
```

**Explanation:**

- `await loadQuestionsFromCloud()` waits for the cloud’s list. If the internet is fine, we keep the list in `customQuestions` and add each question to the main `questions` list, exactly like Session 7.
- Then the status says how many were loaded.
- If something goes wrong (for example no internet), the `catch` shows a friendly message and the app still plays with the built-in questions. This is the `try` / `catch` safety belt from Session 8.

**Upgrade** `saveNewQuestion`. Its first lines (reading the form, the loop for the options, the validation, and building `newQuestion`) stay the same. Change the first line and replace everything after `newQuestion`:

```js
async function saveNewQuestion() {
```

**Explanation:** The function is now `async`, because it will wait for the cloud.

```js
  showEditorMessage("Saving...", true);
  try {
    newQuestion.id = await saveQuestionToCloud(newQuestion);
  } catch (error) {
    console.log("Could not save question:", error);
    showEditorMessage("Could not save. Check your internet and try again.", false);
    return;
  }
```

**Explanation:** Tell the player we are saving. Then `await saveQuestionToCloud(newQuestion)` waits until the cloud has stored it and gives back its ID, which we keep on the object as `newQuestion.id`. If saving fails, we show a red message and `return`, so nothing is added to the lists.

```js
  customQuestions.push(newQuestion);
  questions.push(newQuestion);

  // (the lines that clear the form stay as they were)

  refreshCategoryList();
  renderCustomList();
  showEditorMessage("Question saved to the cloud!", true);
}
```

**Explanation:** Add the saved question to both lists, clear the form as before, refresh the screen, and show the green message. Notice the line `saveCustomQuestions();` is gone: the cloud save above replaced it.

The lines at the bottom of the file (“Run when the page opens”) stay the same: `loadCustomQuestions();` then `showBestOnHome();`.

**Note:** Old questions saved with `localStorage` in Session 7 are still in the browser but are no longer used. Retype two or three in the editor.

## Part 6: Test the Cloud

1. Open the app with Live Server. The Home screen should say “Shared questions loaded: 0” the first time.
2. Open the Question Editor, add a real question, and watch for “Saving...” then “Question saved to the cloud!”.
3. In the Firebase console open **Firestore database, Data**. You should see a `questions` collection with a document that has fields `category`, `difficulty`, `question`, `options`, and `answer`. Point to each field.
4. Refresh the app. The status line should now say “Shared questions loaded: 1”, and the new question should be in the quiz.
5. **Break it on purpose:** switch off the Wi-Fi (or choose Offline in the Network tab), refresh, and see “Offline: using built-in questions only.” Turn it back on.

## Part 7: Try One Without Help

Make the **Delete** button remove the question from the cloud too, otherwise a deleted question would come back after a refresh.

1. In `js/firebase-config.js` add `doc` and `deleteDoc` to the Firestore import and write a function `deleteQuestionFromCloud(id)`.
2. Import it in `app.js`, and make `deleteCustomQuestion` call it with `q.id` before removing the question from the arrays.
3. Test: delete a question, check the Firebase console, refresh the app.

**Challenges:** show “Loading...” in the editor list while the questions are loading; refuse to save when the Home status says offline.

**Answer (look only after you have tried):**

```js
// firebase-config.js: add doc and deleteDoc to the import list, then:
export async function deleteQuestionFromCloud(id) {
  await deleteDoc(doc(db, "questions", id));
}

// app.js: update the import line
import {
  saveQuestionToCloud,
  loadQuestionsFromCloud,
  deleteQuestionFromCloud
} from "./firebase-config.js";

// app.js: the delete function
async function deleteCustomQuestion(q) {
  try {
    await deleteQuestionFromCloud(q.id);
  } catch (error) {
    console.log("Could not delete question:", error);
    showEditorMessage("Could not delete. Check your internet.", false);
    return;
  }

  const customPos = customQuestions.indexOf(q);
  if (customPos !== -1) {
    customQuestions.splice(customPos, 1);
  }
  const allPos = questions.indexOf(q);
  if (allPos !== -1) {
    questions.splice(allPos, 1);
  }
  renderCustomList();
  refreshCategoryList();
}
```

`doc(db, "questions", id)` points to one specific document by its ID, and `deleteDoc` removes it. We wait (`await`) for the cloud to confirm before changing the lists, so the screen never shows a state the cloud does not have.

## Part 8: Commit, Merge, and Test on the Phone

1. In VS Code choose **File, Save All**.
2. In **GitHub Desktop** open the **Changes** tab. Expect `index.html`, `js/app.js`, and the new `js/firebase-config.js`. Summary: `Session 9: connect to Firebase and save questions in Firestore`.
3. Click **Commit to firebase**, then **Publish branch** (the first time) or **Push origin**.
4. **Merge into main:** click **Current Branch** and choose `main`. Then from the **Branch** menu choose **Merge into current branch**, pick `firebase`, and confirm. Click **Push origin**.
5. Delete the `firebase` branch afterwards: **Branch, Delete**.
6. After a minute or two open the GitHub Pages link on your phone. The status line should show the shared questions. Add a question on the phone, then refresh the laptop and see it there.

**Explanation:** A **merge** joins the save points of one branch into another. Now `main` (and your live app) has the Firebase work.

## Homework

1. Add **10 real questions** through the editor (some from the phone). Check each one in the Firebase console.
2. Ask a family member to add one question from their phone and play it.
3. Draw the new data flow on paper: Editor, Firestore, every device. Mark with a star what is still saved only in the browser (the best score).
4. **Prepare for Session 10:** ask a parent which sign-in to use. Option A: sign in **anonymously** and choose a player name (no email needed). Option B: **Google sign-in** with a Google account that a parent supervises. Write down the decision.
5. Commit and push with the message `Session 9 homework`.

## Self-Check Questions (Checkpoint 9)

Answer these in your own words at the start of Session 10:

| Question | Answer |
| --- | --- |
| What is Firestore, and what is the difference between a collection and a document? | Firestore is Firebase’s cloud database. A collection is like a folder; a document is one card inside it, with fields. |
| Why do we need `await`, and what does `catch` do if the internet is off? | `await` pauses the function until the cloud answers. `catch` shows a friendly message and the app keeps working with the built-in questions. |
| Why does a question added on your phone show up on your laptop now? | Both devices read and write the same cloud database, not their own browser notebooks. |
| What does test mode mean, and why must we replace it? | Anyone with the app’s address can read and write for a limited time, and after the end date reads and writes stop. We replace it with proper Security Rules in Session 11. |

**You are ready to move on if** you can answer three of four in your own words and the app loads shared questions without console errors.

## Common Problems and Quick Fixes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| `Cannot use import statement outside a module` | The `app.js` script tag is missing `type="module"` | Change the tag as in step 5.2 |
| Red error about CORS or `origin 'null'` | The page was opened by double-clicking `index.html` | Open it with Live Server |
| `Failed to load module script` or a 404 for a gstatic URL | Mistyped import URL or version | Copy the URL exactly from this guide |
| `Missing or insufficient permissions` | Database not in test mode, or test mode expired | Check the **Rules** tab in Firestore |
| Status stays on “Loading shared questions...” | Firestore database not created yet, or no internet | Create it in the console and check the network |
| `saveQuestionToCloud is not a function` | The export name differs from the import name | Compare the two spellings exactly |
| `Function addDoc() called with invalid data. Unsupported field value: undefined` | A field is missing in the question object | Check every field is set before saving |
| Delete button crashes with `saveCustomQuestions is not defined` | The old call is still in `deleteCustomQuestion` | Remove it, or complete the exercise |
| A `const` or `let` error saying a name is already declared | The same name is defined twice after merging code | Search for the duplicate and remove one |
| Phone does not show new questions | Changes were not merged to `main` and pushed | Check GitHub Desktop; wait two minutes and hard-refresh |
| Console cannot find `score` or `currentIndex` | Variables are private inside a module | Use breakpoints in the Sources tab |

Notes: Everyone using the app currently reads and writes the same question list. That is fine for now, and Session 11 adds rules to make it safe. Also, test mode ends on the date shown in the console (Rules tab). Session 11 must happen before it, or reads and writes will stop working.

## Full Code for Session 9

This is the complete finished code at the end of Session 9. It leaves out your own extras (Play Again, an About screen, the Delete button, the 10-question limit). Keep those in your real file.

### File: js/firebase-config.js (new in this session)

```js
// Connects QuizMaster to Firebase and Firestore
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

const firebaseConfig = {
  // paste your own config here
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

console.log("Firebase connected:", app.name);

// Save one question as a new document
export async function saveQuestionToCloud(question) {
  const docRef = await addDoc(collection(db, "questions"), question);
  return docRef.id;
}

// Get every question document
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
```

### File: js/app.js

```js
import { saveQuestionToCloud, loadQuestionsFromCloud } from "./firebase-config.js";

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

### File: index.html (module script and status line added)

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
      <p id="cloud-status" class="question-meta"></p>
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
