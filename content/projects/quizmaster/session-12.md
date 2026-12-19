# QuizMaster Session 12: PWA Installation and Demo Day

*Techbase Consultant Services · Session 12 of 12 · Absolute-beginner guide*

## How This Guide Teaches You

Every piece of the app is built in tiny steps. Each step has three parts:

1. **Expectation:** what we want to achieve next, and why.
2. **Code:** the code so far. Lines you already typed stay. The newest lines are the new ones.
3. **Explanation:** what each new line means, so you understand it the moment you type it.

Type every line yourself. The complete finished files are at the very bottom so you can check your work.

## What You Will Build

Today your website becomes an **app on your phone**, and then you show it to people. You will:

- Explain what a Progressive Web App (PWA) is and why it feels like a real app.
- Write a web app manifest (`manifest.json`) and link it with the right tags.
- Write a service worker that lets the app open even without internet.
- Install QuizMaster on your phone from your own GitHub Pages link.
- Give a **Demo Day** presentation (a 10-minute demo and a code walkthrough of one feature you choose) and score yourself on a 20-point rubric.
- Publish release `v1.0` and finish your `README.md` with a screenshot.

## What You Need First

- VS Code with Live Server, Chrome (DevTools), GitHub Desktop, and your phone (Android with Chrome, or iPhone with Safari).
- Your finished Session 11 files.

**Before you begin, check:**

- The live GitHub Pages app works on your phone, including sign-in and the leaderboard.
- Your homework icons exist: `icon-192.png` and `icon-512.png`.
- Invite 2 to 5 family members or friends for the last 30 minutes. If time is short, move Demo Day to the next day rather than rushing it.

## Quick Recap of Session 11 (5 minutes)

Answer from memory, then check yourself against the Session 11 guide:

1. Why was test mode not safe?
2. Which rule stops one player from changing another player’s profile?
3. What can security rules **not** protect against?

Also check your homework: a leaderboard with several players, your notebook explanations of the three `match` blocks, the two icon files, and your choices for short name, colour, and phone.

## Part 1: What Is a PWA?

A **Progressive Web App** is a website that can act like an installed app. It needs three ingredients:

- **Manifest** (`manifest.json`): the app’s ID card. It tells the phone the name, icon, colours, and how to open it (without the browser bar).
- **Service worker** (`service-worker.js`): a helper that runs in the background and keeps a copy of the app’s files, so the app can open even when the internet is off.
- **HTTPS**: a secure address. GitHub Pages already gives us this, which is why the app can be installed from its link.

An analogy: the manifest is the **name tag on a locker**, and the service worker is the **caretaker who keeps a spare copy of your things in the locker**, in case the door to the library is closed.

## Part 2: Make a pwa Branch and Check the Icons

**Expectation:** Protect the live app while we experiment, and make sure the icons are ready.

1. In GitHub Desktop, with nothing uncommitted, click **Current Branch**, **New Branch**, name it `pwa`, and **Create Branch**. A mistake in a service worker can make the live app act strangely, so we test on a branch first.
2. Check that `assets/images/icons/icon-192.png` and `assets/images/icons/icon-512.png` exist, are square, and open correctly.

**If you do not have icons yet (fallback):** create a file called `icon-maker.html` **outside** the project folder (for example on the desktop) and open it in Chrome. Click the button; Chrome saves `icon-192.png` and `icon-512.png` (allow multiple downloads if it asks). Move them into `assets/images/icons/`. Do not add `icon-maker.html` to the project.

```html
<!DOCTYPE html>
<html>
<body>
  <h1>Icon maker</h1>
  <button id="make">Make icons</button>
  <script>
    function makeIcon(size) {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");

      ctx.fillStyle = "#4a3fd6";
      ctx.fillRect(0, 0, size, size);

      ctx.font = `${size * 0.6}px serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("🧠", size / 2, size / 2 + size * 0.04);

      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = `icon-${size}.png`;
      link.click();
    }

    document.getElementById("make").addEventListener("click", function () {
      makeIcon(192);
      makeIcon(512);
    });
  </script>
</body>
</html>
```

**Explanation:** The function `makeIcon(size)` makes an invisible drawing board (a `canvas`) of the size you give it, paints it purple (`fillRect`), writes a big brain emoji in the middle (`fillText`), turns the picture into a PNG file (`toDataURL`), and clicks a hidden download link. The button makes two sizes, 192 and 512. This is a one-off helper and not part of your app.

## Part 3: Write the Manifest

Create a new file `manifest.json` in the **project root**, next to `index.html`. This file is written in **JSON**, which you met in Session 7: curly brackets, names in double quotes, and a comma after every item except the last.

### 3.1 The name and description

**Expectation:** Tell the phone the app’s name.

```json
{
  "name": "QuizMaster",
  "short_name": "QuizMaster",
  "description": "A quiz and trivia game. Play, create questions, and climb the leaderboard."
}
```

**Explanation:**

- `{ }` holds the whole manifest, just like an object in JavaScript.
- `"name"` is the full name. `"short_name"` is the shorter name written under the icon on the home screen.
- `"description"` is a one-line summary.
- Every line ends in a comma except the last one. A comma after the last item is a JSON error.

### 3.2 Where the app starts

**Expectation:** Tell the phone which page to open and which files belong to the app.

```json
{
  "name": "QuizMaster",
  "short_name": "QuizMaster",
  "description": "A quiz and trivia game. Play, create questions, and climb the leaderboard.",
  "start_url": "./",
  "scope": "./"
}
```

**Explanation:** `"start_url"` is the page opened when you tap the icon. `"scope"` is the area of the website that counts as “the app”. Both are `./`, which means “the folder where this file lives”. That makes them work in the `/quizmaster/` folder on GitHub Pages, and not just at the top of a website.

### 3.3 How it looks when open

**Expectation:** Make the app open like a real app, without the browser bar.

```json
  "start_url": "./",
  "scope": "./",
  "display": "standalone",
  "orientation": "portrait"
}
```

**Explanation:** `"display": "standalone"` removes the browser’s address bar so it looks like an app. `"orientation": "portrait"` asks the phone to keep it upright. (The new lines go after `scope`, so `scope` now needs a comma after it. The `...` of earlier lines stays.)

### 3.4 The colours

**Expectation:** Colour the phone’s top bar and the opening splash screen.

```json
  "display": "standalone",
  "orientation": "portrait",
  "background_color": "#f0f4ff",
  "theme_color": "#4a3fd6"
}
```

**Explanation:** `"background_color"` is the colour of the opening splash (our light blue page background). `"theme_color"` colours the phone’s top bar (our purple header).

### 3.5 The icons

**Expectation:** Tell the phone where the icons are.

```json
  "theme_color": "#4a3fd6",
  "icons": [
    {
      "src": "assets/images/icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "assets/images/icons/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

**Explanation:** `"icons"` is a list (square brackets) of two objects. Each one has `"src"` (the path to the picture, relative to the manifest file), `"sizes"` (its width and height) and `"type"` (the file kind). The paths must match the real file names exactly, including capital letters. Compare this with an object in `questions.js`: JSON is almost the same idea, but every name is in quotes. The complete file is in the Full Code section.

## Part 4: Link the Manifest in index.html

**Expectation:** Tell the page that the manifest exists, and help iPhones pick the right icon and name. Add these four lines inside `<head>`, under the other `<link>` tags.

```html
<link rel="manifest" href="manifest.json">
```

**Explanation:** `rel="manifest"` says “this file is the app’s manifest”, and `href` is its path.

```html
<link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#4a3fd6">
```

**Explanation:** The `theme-color` meta tag colours the browser’s top bar with our purple, even before the app is installed.

```html
<link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#4a3fd6">
<link rel="apple-touch-icon" href="assets/images/icons/icon-192.png">
<meta name="apple-mobile-web-app-title" content="QuizMaster">
```

**Explanation:** The last two lines are for iPhones: `apple-touch-icon` points to the home screen icon, and `apple-mobile-web-app-title` gives the name under it. Ask yourself what each of the four lines tells the phone.

## Part 5: Write the Service Worker

Create a new file `service-worker.js` in the **project root** (next to `index.html`). It must sit at the top so it can cover the whole app. We build it in three parts.

### 5.1 The list of files to keep

**Expectation:** Decide which files the phone should keep a copy of.

```js
// QuizMaster service worker: keeps a copy of the app for offline use
const CACHE_NAME = "quizmaster-v1";
```

**Explanation:** A **cache** is a storage box the browser keeps for us. `CACHE_NAME` is the name of ours. The `v1` means version 1. When we change the app later, we change it to `v2`, and the old copy gets thrown away.

```js
// QuizMaster service worker: keeps a copy of the app for offline use
const CACHE_NAME = "quizmaster-v1";

const FILES_TO_CACHE = [
  "./",
  "index.html",
  "manifest.json",
  "css/style.css",
  "js/app.js",
  "js/questions.js",
  "js/firebase-config.js",
  "assets/images/icons/icon-192.png",
  "assets/images/icons/icon-512.png"
];
```

**Explanation:** `FILES_TO_CACHE` is a list (array) of every file the app needs to open. `"./"` means the main page address. If even **one** name in this list is misspelled, the whole install fails, so spelling counts.

### 5.2 Install and activate

**Expectation:** When the service worker is first installed, save the files. When a new version starts, delete the old copies.

```js
async function saveFiles() {
  const cache = await caches.open(CACHE_NAME);
  await cache.addAll(FILES_TO_CACHE);
}
```

**Explanation:** A function that waits (`async`) while two things happen: `caches.open(CACHE_NAME)` opens (or creates) our storage box, and `cache.addAll(FILES_TO_CACHE)` downloads every file in the list and stores it in the box.

```js
async function removeOldCaches() {
  const names = await caches.keys();
  for (let i = 0; i < names.length; i++) {
    if (names[i] !== CACHE_NAME) {
      await caches.delete(names[i]);
    }
  }
}
```

**Explanation:** `caches.keys()` gives the names of all the storage boxes this site has. The `for` loop goes through them one by one. `!==` means “is not equal to”, so any box whose name is not the current `CACHE_NAME` is deleted.

```js
self.addEventListener("install", function (event) {
  event.waitUntil(saveFiles());
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(removeOldCaches());
  self.clients.claim();
});
```

**Explanation:**

- `self` means the service worker itself. It has no `document` and no screen: it only **listens for events** (`install`, `activate`, `fetch`).
- `install` runs once, when the worker is first set up. `event.waitUntil(...)` tells the browser “wait until this finishes before moving on”. `self.skipWaiting()` makes a new worker start working straight away.
- `activate` runs when the worker takes over. It cleans old caches. `self.clients.claim()` lets it control the open page immediately.

### 5.3 The fetch rule

**Expectation:** Every time the app asks for a file, try the internet first, save a fresh copy, and use the saved copy if the internet fails.

```js
async function internetFirst(request) {
  try {
    const response = await fetch(request);
  } catch (error) {
  }
}
```

**Explanation:** `request` is the file the app asked for. `fetch(request)` tries to get it from the internet. If the internet fails, the `catch` runs.

```js
async function internetFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const saved = await caches.match(request);
    if (saved) {
      return saved;
    }
    return new Response("You are offline.", { status: 503 });
  }
}
```

**Explanation:**

- If the file arrived properly (`response.ok`), we save a copy in the cache with `cache.put`. `response.clone()` makes a spare copy of the answer, because an answer can only be used once.
- `return response;` gives the file to the app.
- In the `catch` (internet failed), `caches.match(request)` looks for a saved copy. If we have one, we return it. If not, we return a plain “You are offline.” message.

```js
self.addEventListener("fetch", function (event) {
  const request = event.request;
  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);
  const isOurFile = url.origin === self.location.origin;
  const isFirebaseScript =
    url.hostname === "www.gstatic.com" && url.pathname.startsWith("/firebasejs/");

  if (!isOurFile && !isFirebaseScript) {
    return; // leave all other requests (like the database) alone
  }

  event.respondWith(internetFirst(request));
});
```

**Explanation:**

- The `fetch` event runs for **every** request from the app.
- We only handle plain `GET` requests (just asking for files).
- `new URL(request.url)` splits the address into parts. `isOurFile` is true when the file comes from our own website. `isFirebaseScript` is true for the Firebase scripts from `gstatic.com`. Without them the app’s JavaScript cannot even start offline. They are saved the first time you open the app online.
- If it is neither, we `return` and leave it alone. We do **not** touch database requests: Firestore and sign-in have their own offline behaviour.
- Otherwise `event.respondWith(internetFirst(request))` answers with our rule.

## Part 6: Register the Service Worker

**Expectation:** Ask the browser to start the service worker. Add this at the very **end** of `js/app.js`, after the `watchAuth` block.

```js
// ----- Make the app installable and work offline -----
if ("serviceWorker" in navigator) {
}
```

**Explanation:** `"serviceWorker" in navigator` checks that this browser supports service workers. If it does not, nothing happens and the app still works.

```js
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("service-worker.js").catch(function (error) {
      console.log("Service worker failed:", error);
    });
  });
}
```

**Explanation:** Wait until the page has fully loaded (`load`), then `register` our file. If registration fails, `catch` writes the reason in the console. Nothing else in `app.js` changes.

## Part 7: Test on the Laptop

Open the app with Live Server. (`localhost` and `127.0.0.1` count as secure, so service workers work during development.) Press **F12** and open the **Application** tab.

1. **Manifest:** click **Manifest** on the left. You should see the name, colours, and both icons. Red errors here mean a typo in `manifest.json` or a wrong icon path. The panel also shows whether the app can be installed.
2. **Service workers:** the panel should say the worker is **activated and running**. Tick **Update on reload** while testing, so old copies never confuse you.
3. **Cache storage:** open `quizmaster-v1`. You should see the files from `FILES_TO_CACHE`, plus the Firebase scripts from `gstatic.com` that were saved as the app loaded.
4. **Offline test:** open the **Network** tab, switch **No throttling** to **Offline**, and refresh. The app should still open. The Home screen may say “Offline: using built-in questions only” and a saved player profile may be used. That is the offline behaviour we designed. Switch back to **No throttling**.
5. Ask yourself: *Why did it work offline? Which file made that possible?* (`service-worker.js`, which kept a copy.)

**Break it on purpose:** change one file name in `FILES_TO_CACHE` to something that does not exist (for example `css/styles.css`), refresh with **Update on reload** on, and read the red “install” error in the console. Then fix the name. This shows why the spelling matters.

## Part 8: Commit, Merge, and Publish

1. Save all files. In **GitHub Desktop** check the **Changes** tab. Expect `index.html`, `js/app.js`, and the new `manifest.json`, `service-worker.js`, and the two icons. Summary: `Session 12: PWA manifest, icons and service worker`.
2. Click **Commit to pwa**, then **Publish branch**.
3. Click **Current Branch** and choose `main`. In the **Branch** menu choose **Merge into current branch**, pick `pwa`, and confirm. Click **Push origin**. Delete the `pwa` branch (**Branch, Delete**).
4. Wait one to two minutes, then open your GitHub Pages link on the laptop and check the DevTools **Application** tab again (manifest and service worker). Press Ctrl+Shift+R once for a fresh load.

## Part 9: Install QuizMaster on the Phone

Open your own GitHub Pages link on the phone **while online** and let it load fully once. This saves the offline copy.

**Android (Chrome):**

1. Tap the three-dot menu.
2. Tap **Install app** (or **Add to Home screen**), then **Install**.
3. The QuizMaster icon appears on the home screen.

**iPhone (Safari):**

1. Tap the **Share** button.
2. Choose **Add to Home Screen**, check the name, and tap **Add**.

**Check it like a real app:**

- The icon and name look right on the home screen.
- It opens **without the browser bar**, with the purple theme colour at the top.
- Turn on **airplane mode** and open the app again. It should open and you can play with the built-in questions. Turn airplane mode off.
- Take a clean screenshot of the Home or Result screen for the README.

**Things to know:**

- On an iPhone an installed app keeps its **own storage**, separate from Safari. A guest account made in Safari will not be the same inside the installed app, so you may need to sign in again.
- Google sign-in uses a popup, which some phones do not allow inside an installed app. Guest sign-in always works.
- If there is no Install option on Android, check the Common Problems table below.

## Part 10: Rehearse the Demo

Remind yourself: *“You are the expert on your app. Show what you built, explain how it works, and tell us what you learned.”* Practise with your own script, out loud, with a timer. Suggested order (10 minutes in total):

1. **Introduction (1 minute):** what QuizMaster is, who it is for, and why you picked it.
2. **Live demo on the phone (4 minutes):** open the installed app, sign in, choose a category, play a few questions, view the leaderboard, add a new question in the editor.
3. **Code walkthrough (3 minutes):** choose **one feature** (for example the timer, `checkAnswer`, the leaderboard query, or the service worker) and explain it line by line on the laptop.
4. **The big picture (1 minute):** which tools you used (HTML, CSS, JavaScript, GitHub, Firebase, PWA) and what each one did.
5. **What I learned and what next (1 minute):** one hard moment, one thing you are proud of, and one improvement you would make.

**Check the room:** laptop and phone charged, both on the internet, screen mirroring or sharing set up if possible, the app open on the Home screen, and a plan B (screenshots) in case the Wi-Fi drops. Also, remove any inappropriate leaderboard names in the Firebase console beforehand. Remember your Firebase project is on the free **Spark** plan, the web config is public by design, and the rules protect the data. No billing details are needed for this app.

## Part 11: Demo Day and Final Assessment

Welcome your audience, present, and then invite two audience questions. Ask a trusted adult to write down the rubric quietly while you present, or record yourself and score yourself afterwards.

### Final rubric (20 points)

**A. The app works (5 points, 1 point each)**

1. The installed app opens from the home screen.
2. A full quiz plays from start to the Result screen, with correct scoring and the timer.
3. Category and difficulty choices filter the questions.
4. The Question Editor saves a shared question that appears in the quiz.
5. The leaderboard shows your score.

**B. The code is readable and commented (5 points, 1 point each; checked during the walkthrough)**

1. Neat indentation and clear section comments.
2. Meaningful names for variables and functions.
3. No leftover test code or messy experiments.
4. Functions that do one job each (for example the helpers from Session 8).
5. Settings kept as named constants, and files organised in `js`, `css`, and `assets`.

**C. Firebase features work (5 points, 1 point each)**

1. Shared questions load from Firestore.
2. A new question is saved to the cloud (you can show it in the Firebase console).
3. Sign-in and the player profile work.
4. The leaderboard query returns the top scores.
5. You explain the security rules in your own words, including what they cannot stop.

**D. Presentation and explanation (5 points, 1 point each)**

1. A clear introduction: what the app does and who it is for.
2. A smooth live demo.
3. You explain one feature’s code line by line, in your own words.
4. You use correct vocabulary (array, object, function, event, async, collection, rule).
5. You handle audience questions and name a next improvement.

### Scoring

- **18 to 20:** Distinction. You built, understood, and can explain a real app.
- **15 to 17:** Merit. Strong work; name one skill to deepen.
- **11 to 14:** Pass. Choose two focus areas and plan a few extra practice sessions.
- **Below 11:** Not yet. Revisit your weakest category (a rebuild of one feature) and repeat the demo in 2 to 3 weeks.

Afterwards, write down two specific things you did really well, and one thing to try next.

### Course scoreboard (for your records)

| Assessment | Session | Maximum | Your score |
| --- | --- | --- | --- |
| Checkpoint 1: add a category without help | 6 | 10 |  |
| Mid-project: bug hunt and explain my app | 8 | 20 |  |
| Firebase check: explain the sign-in flow | 10 | 6 |  |
| Final: demo and code walkthrough | 12 | 20 |  |

### Certificate text (optional)

> **Certificate of Completion** Awarded to \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ for designing, building, and publishing **QuizMaster**, an installable quiz app made with HTML, CSS, JavaScript, GitHub, Firebase, and Progressive Web App technology. Date: \_\_\_\_\_\_\_\_\_\_\_\_ Signed: Techbase Consultant Services

## Part 12: Finish the README and Release v1.0

**Expectation:** Show your app to the world with a README and a numbered release.

Move the phone screenshot to the laptop (messaging app, email, or cable), save it as `assets/images/screenshot.png`, and update your `README.md`. Use the nickname-only screenshot and make sure no email or private details show.

```markdown
# QuizMaster

A quiz and trivia game with categories, timers, a question editor, player profiles, and an online leaderboard. Built step by step as a capstone project with Techbase.

![QuizMaster screenshot](assets/images/screenshot.png)

**Play it:** https://YOUR-USERNAME.github.io/quizmaster/

## Features
- Choose a category and difficulty
- Timed questions and a live score
- Question Editor: add your own questions, shared with everyone
- Player names, stats, and an online top-10 leaderboard
- Installs on a phone and opens even without internet

## Built with
HTML, CSS, JavaScript, GitHub, Firebase (Firestore and Authentication), and a Progressive Web App (manifest and service worker).

## Install on a phone
- **Android (Chrome):** open the link, tap the menu, then Install app.
- **iPhone (Safari):** open the link, tap Share, then Add to Home Screen.

## What I learned
Write three or four sentences here in your own words.

## Ideas for the future
- Sound effects and animations
- A progress chart and badges
- More question types (pictures, true or false)
```

**Explanation:** A README is the front page of your project on GitHub. `#` makes a title, `##` makes a heading, `-` makes a bullet point, `![...](...)` shows a picture, and `**text**` makes text bold. This is called **Markdown**. Replace `YOUR-USERNAME` with your own.

Then commit with the message `Session 12: README with screenshot`, click **Push origin**, and create the release:

1. Click **Repository, Open on GitHub**, find **Releases** on the right, and click **Create a new release**.
2. Under **Choose a tag** type `v1.0` and choose **Create new tag**.
3. Title: `QuizMaster 1.0`. Description: one or two lines about what the app does.
4. Click **Publish release**.

## Homework and What Comes Next

1. Install QuizMaster on a parent’s or friend’s phone and let them play. Watch where they get stuck: that is real user feedback.
2. Keep adding questions with the editor. Fifteen questions in each category make the game much better.
3. In your notebook, write the three things you are most proud of and one thing you want to build next.
4. Choose a next project. Good follow-ups: **Bonus A** (sound effects and animations) or **Bonus B** (a progress chart and badges) from the course plan, a dark mode, picture questions, or a second small game.
5. In a month, do a short review: write down what you forgot and what you used again. That tells you what to practise next.

## Common Problems and Quick Fixes

| Problem | Likely cause | Fix |
| --- | --- | --- |
| DevTools Manifest panel shows errors or nothing | Typo in `manifest.json` (a comma, a quote) or the `<link>` is missing | Check the JSON carefully and the `<link rel="manifest">` line |
| Icon error or blank icon | Path or file name does not match exactly | Compare `src` values with the real files, including capital letters |
| Service worker not listed | `service-worker.js` is not in the project root, or the registration code is missing | Check the file location and the end of `app.js` |
| Service worker “install” fails | One file in `FILES_TO_CACHE` is missing or misspelled | Check every name; the whole install fails if one is wrong |
| App shows an old version after changes | The browser kept the old worker or cache | Tick **Update on reload**, or click **Unregister** in DevTools, or change `CACHE_NAME` to `quizmaster-v2` |
| App is blank when offline | The app was never opened online first, so nothing was saved | Open it online once, then test offline again |
| No **Install** option on Android | Not opened from the live HTTPS link, manifest errors, or already installed | Use the GitHub Pages link, fix manifest errors, and look in the menu for **Install app** |
| iPhone has no install button | iPhones do not show one | Use Safari, then **Share, Add to Home Screen** |
| Installed app opens in a browser tab, not full screen | `display` is not `standalone`, or the old shortcut remains | Fix the manifest, delete the home screen icon, and add it again |
| Wrong icon on the iPhone | The `apple-touch-icon` line is missing | Add it, then re-add the app |
| Google sign-in does not work in the installed app | Popups are blocked in installed apps on some phones | Use guest sign-in, or sign in with Google in the browser |
| Changes never appear with Live Server | An old service worker is serving saved files | Tick **Bypass for network** or unregister the worker |

**Finally:** this is the finale. Celebrate the result. Make sure the live app works on your phone **before** the audience arrives, including sign-in and the leaderboard, and test the PWA on the real phone with the real network. Wi-Fi at the venue can block things, and mobile data is a good plan B.

## Full Code for Session 12

This is the complete finished code at the end of Session 12, and the end of the course. It leaves out your own extras (Play Again, an About screen, the Delete button code, Change name, medals). Keep those in your real file.

### File: manifest.json (new in this session)

```json
{
  "name": "QuizMaster",
  "short_name": "QuizMaster",
  "description": "A quiz and trivia game. Play, create questions, and climb the leaderboard.",
  "start_url": "./",
  "scope": "./",
  "display": "standalone",
  "orientation": "portrait",
  "background_color": "#f0f4ff",
  "theme_color": "#4a3fd6",
  "icons": [
    {
      "src": "assets/images/icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "assets/images/icons/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### File: service-worker.js (new in this session)

```js
// QuizMaster service worker: keeps a copy of the app for offline use
const CACHE_NAME = "quizmaster-v1";

const FILES_TO_CACHE = [
  "./",
  "index.html",
  "manifest.json",
  "css/style.css",
  "js/app.js",
  "js/questions.js",
  "js/firebase-config.js",
  "assets/images/icons/icon-192.png",
  "assets/images/icons/icon-512.png"
];

async function saveFiles() {
  const cache = await caches.open(CACHE_NAME);
  await cache.addAll(FILES_TO_CACHE);
}

async function removeOldCaches() {
  const names = await caches.keys();
  for (let i = 0; i < names.length; i++) {
    if (names[i] !== CACHE_NAME) {
      await caches.delete(names[i]);
    }
  }
}

self.addEventListener("install", function (event) {
  event.waitUntil(saveFiles());
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(removeOldCaches());
  self.clients.claim();
});

async function internetFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const saved = await caches.match(request);
    if (saved) {
      return saved;
    }
    return new Response("You are offline.", { status: 503 });
  }
}

self.addEventListener("fetch", function (event) {
  const request = event.request;
  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);
  const isOurFile = url.origin === self.location.origin;
  const isFirebaseScript =
    url.hostname === "www.gstatic.com" && url.pathname.startsWith("/firebasejs/");

  if (!isOurFile && !isFirebaseScript) {
    return; // leave all other requests (like the database) alone
  }

  event.respondWith(internetFirst(request));
});
```

### File: js/app.js (service worker registration added at the end)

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

// ----- Make the app installable and work offline -----
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("service-worker.js").catch(function (error) {
      console.log("Service worker failed:", error);
    });
  });
}
```

### File: index.html (four PWA lines added in the head)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>QuizMaster</title>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🧠</text></svg>">
  <link rel="stylesheet" href="css/style.css">
  <link rel="manifest" href="manifest.json">
  <meta name="theme-color" content="#4a3fd6">
  <link rel="apple-touch-icon" href="assets/images/icons/icon-192.png">
  <meta name="apple-mobile-web-app-title" content="QuizMaster">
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

### File: js/firebase-config.js (unchanged from Session 11)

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

### File: css/style.css (unchanged from Session 11)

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

### File: js/questions.js (unchanged; your list is longer)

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
