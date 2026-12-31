# Redesign notes

Working notes for the merged design, content and UX prompt. Phase 1 (audit) was read-only: nothing was changed to produce this section.

Audit date: 19 December 2026. Built from `main` after PR #55 (Academy sections). Measured with a local build, headless Chromium, widths 320, 360, 768 and 1280.

## 1. Claims from the prompt: true or false

| Claim | Result |
|---|---|
| About page says "shine like a star" and "best accessory" | **True.** `templates/about.html` lines 16 and 17. |
| `why.json` is generic | **True.** Six items; "All-in-one tech & business hub" and "Innovation-driven approach" say nothing specific. "Trusted by institutions" has no named institution beside it. Items are 17 to 24 words (target: 18 or fewer). |
| Blog posts without pictures | **Partly true now.** An earlier PR added real pictures to many posts. **48 posts** still carry `image_todo` (see `docs/IMAGE_TODO.md`). |
| Olympiad Lab warns "desktop or laptop, not a phone" | **True.** In `templates/holiday_task.html` and `content/challenges/challenges.json`. Whether the lab can work on phones is not known: its file must not be edited, so the warning is the honest answer. |
| Float card `.fc-lesson` is hidden below 480 px | **True.** `assets/css/site.css` line 48. |
| Search button only in the Academy topbar | **True.** The company home has no `data-open-search` button. Search works only through Ctrl+K and `/` there, which phones do not have. |
| `team.json` lists WordPress and Framer | **True** for Favour Chibundu (`expertise`). Bios are 52 to 78 words. Whether these are still offered is unconfirmed. |
| Lesson 1 repeats the Welcome block in `#phase1` | **Not yet checked in detail.** "Welcome" appears 4 times on the page. Needs a read of the lesson source before any fix. |
| Phase task boxes end in boilerplate | **True.** "Practise what you just learned" appears 10 times on `techbase-css` lesson 1 and 14 times on lesson 5. It comes from the lesson source files, not the build. A build-level change in `academy_parse.py` is the only reasonable fix. |
| Footer has many links, 4 WhatsApp links | **True.** 34 links in the home footer, 4 of them WhatsApp. Columns: Company 9, Techbase Academy 11, Get in touch 7. |
| "Spark amber `#f5a524`" accent exists | **True** (the prompt's own search was wrong). `--accent: #f5a524` in `assets/css/app.css`, and the Holiday Challenge uses it too. `--fs-xs/sm/md` tokens also exist. |
| CSP bans inline scripts; `data-action` convention | **True** for the CSP: `script-src` is built from file hashes and `style-src` allows `'unsafe-inline'` only for styles. `data-action` is used (copy buttons). |
| Stats band has a hard-coded "5+" | **True.** `templates/home.html` line 60. |

## 2. Measurements

| Page (360 px wide) | Height | Notes |
|---|---|---|
| Home | 13,395 px | Ten sections. First button is visible at 604 px, so the first action is on the first screen. |
| Learn | 9,163 px | First button at 632 px. |
| Services | 10,949 px | |
| Blog list | 31,377 px | Very long: every post is on one page. |

- **Sideways scrolling:** none, on any page, at 320, 360 and 1280 px.
- **Pictures without `alt`:** none.
- **One `h1` per page:** yes, on every page checked.
- **Touch targets under 44 px:** about 30 per page at 360 px. Of the 34 on home, 29 are in the footer (mostly 36 px high), 7 in sections and 1 in the header. This is the biggest accessibility gap found.
- **Style sheets:** `app.css` (56 KB) is loaded everywhere. Company pages add `site.css` (56 KB). Lessons add `lesson.css` (21 KB). `app.css` has 16 `:root` blocks (light, dark and per-course colours) and `site.css` has 3, so tokens are defined in more than one place.
- **Scripts:** `holiday.js` is 41 KB and `admin.js` 34 KB, but they only load on their own pages.
- **Motion:** 4 `prefers-reduced-motion` rules across `site.css` and `app.css`. There is one marquee, floating hero cards, the `.reveal` animation, counters, the testimonial slider and lesson confetti. Each needs a check that it stops under reduced motion.
- **Naming:** "Techbase Academy" appears 36 times, "learning portal" 13, "Techbase STEM Academy" 3, "Free Academy" once.
- **Ages:** "5 to adult" (training), "8 to adult" (Academy), "8 to 16" (Scratch), "6 to 18" (Holiday Challenge). Each is correct in its own place but they are not always scoped.

## 3. Not measured

- **Lighthouse scores.** Lighthouse is not installed in this workspace and cannot be downloaded here. The GitHub "build" check runs `lighthouserc.json` with warn-only thresholds. Before and after numbers need to come from there, or from you running it.
- **Dark mode contrast** pair by pair.
- **Keyboard-only walkthrough** and screen reader behaviour.
- **Real device checks.** Only emulated phone widths.

## 4. Things I will not do without your approval

- Generate artwork for blog covers (the repo policy says to avoid computer-generated pictures).
- Remove or change team skills (WordPress, Framer).
- Merge the company and Academy headers into one. You asked for them to be separate earlier.
- Change any lesson meaning, URL, free-first-lesson rule or sign-in behaviour.

## 5. Owner answers (19 December 2026)

- First batch: **quick wins**.
- Blog covers for the 48 posts without a picture: **generated artwork**. The site already makes a different abstract cover for each post from its slug (`build/content.py`, `make_cover`). Real photos replace it as soon as a picture is added. No change was needed here.
- Team page: **shorten bios, keep skills** (WordPress and Framer stay).

## 6. Batch 1: quick wins (this pull request)

- About page: replaced the "shine like a star" and "best accessory" paragraphs with two concrete ones. Only facts already in the repo.
- Why Techbase (`why.json`): six specific items, each 18 words or fewer. Facts used: 472 lessons, eight courses, in school or online, two named partner schools, team roles.
- Team bios: two sentences each, from the existing text. No pronouns were added for Elvis or Favour because the original text had none.
- Home hero: the support sentence is now 20 words.
- Home on phones: a strip under the photos shows lessons, courses and partners (the floating cards stay hidden below 480 px).
- Company header: a search button (it opens the same search as Ctrl+K).
- Footer: Company links in two columns, the four WhatsApp links as one row of pills, and 44 px tap targets.
- Stats band: the "5+" now counts up like the other numbers.
- Floating hero cards stop moving when the visitor prefers reduced motion.
- Lessons: the sentence "Practise what you just learned about … type the examples by hand … observe what changes" ended about 2,900 phases. The build now turns it into a three-line checklist with the same meaning. Lesson sources are untouched.
- Academy header on 412 px phones no longer overflows by 6 px.

## 7. Batch 2: services, forms, tools and audit fixes

- **Services:** a "Show services for" filter (Everyone, Schools, Parents and youth, Businesses and NGOs). The groups come from each service's own "who it is for" list, saved as `personas` in `services.json`. Each service has an "Enquire about this" button that opens `/contact/?service=<id>&who=<group>`.
- **Contact form:** reads `service` and `who` from the link and picks the matching options. Unknown values are ignored. Added a short "what happens next" list.
- **Forms:** fields are checked when you leave them and the message clears as soon as it is fixed. Phone and email fields open the right phone keyboard.
- **Tools:** each card has a small preview header, and there is an editable starter-prompt box (lesson note, exam questions, marking guide), clearly labelled as examples, not the PromptOS library.
- **Blog:** each year shows the newest six posts with a "Show N more" button. All posts stay in the page, so search engines and no-JavaScript visitors still see everything.
- **Naming:** "Techbase STEM Academy" is now "Techbase Academy" everywhere outside lesson text.
- **Lesson fixes found by the audit:** two lessons (HTML lesson 1, Android lesson 30) showed raw triple-backtick characters because of broken code blocks. Both are repaired. The Android code block is now one block with its file name above it.

## 8. Not changed, and why

- **Duplicate colour tokens** across `app.css` and `site.css`: merging them touches every page and cannot be checked without a visual comparison tool. Left for a separate, small pull request.
- **Four long-title warnings** in the site checker are Python lesson titles over 100 characters. They are the lesson titles themselves, so I did not shorten them.
- **Lighthouse scores:** cannot be run here.
- **"Welcome" repeated in lesson 1:** not a duplicate. It is one heading and one intro paragraph.

## 10. Batch 3: Academy

- **Course filters** on `/learn/`: All, Start here, Web, Coding, Robotics, Mobile apps, Kids, with a "N courses match" line.
- **Search** now groups results (Courses, Pages, Lessons and sessions, Questions, Articles), keeps the last five searches on the device, and offers popular words when nothing matches.
- The "Continue" button on `/learn/` already shows the last lesson title, so it was left as it is.

## 11. Lesson fixes after batch 3

- **Code windows in lessons and projects:** code inside a code window was picking up the inline-code style (an amber tint on a tinted background), so the typed code was hard to read, mostly in project sessions. The code window now keeps its own dark background and light text in both themes. Comment text was lightened to pass the 4.5:1 contrast rule.
- **Reading bar** now shows on every lesson. Interactive lessons fill by phase; project-style lessons fill as you scroll.

## 12. Still to do (later batches)

Academy experience (goal picker, course filters, Continue strip, grouped search results), Lighthouse before and after, screenshots in `docs/redesign/`.

## 13. Batch 4: speed, colours and the "Try it" playground

**Speed scores (Lighthouse, mobile preset, run locally, so only compare before with after).**

| Page | Before (Perf / A11y / Best practice / SEO) | After |
|---|---|---|
| Home | 98 / 100 / 96 / 69 | 98 / 100 / 96 / 100 |
| Services | 88 / 100 / 96 / 69 | 88 / 100 / 96 / 100 |
| Academy | 100 / 100 / 100 / 69 | 100 / 100 / 100 / 100 |
| Blog | 88 / 100 / 96 / 69 | 88 / 100 / 96 / 100 |

- **Real bug found:** 575 pages printed `<meta name="robots" content="None">`, which tells Google not to index them. Fixed in `base.html`, and `check_site.py` now fails the build if it ever happens again. This is what held SEO at 69.
- Logo mark resized from 256 px (18 KB) to 96 px (6 KB). The brand link no longer has an accessible name that differs from its visible text.
- Not changed: Services and Blog still show a 3.6 s largest paint in the test. The cause is the two stylesheets (site.css and app.css) that must load before the page paints. Splitting them safely needs per-page CSS, which is a bigger job. Best-practice 96 comes from blocked network hosts in the test sandbox, not from site errors.

**Duplicate colour definitions.** There are none to merge. The many `:root` blocks in app.css are per-course ink colours, not duplicates, and site.css defines no tokens. Only a handful of hex values match a token; swapping them could shift dark mode, so they were left alone.

**Try it playground.** HTML code blocks in lessons and project sessions get a "Try it" button. It opens an editable copy with Run, Reset and a live preview. The preview reuses the sandboxed frame from the Holiday Challenge (no access to the site, the account or saved progress). Blocks that load their own css or js files get no button, because they cannot run in isolation. Nothing is saved. Lesson text is unchanged.

## 14. Signed-in header on phones

When a learner was signed in, the portal header (logo, search, account chip, menu button) was 35 px too wide on a 360 px phone, so the page scrolled sideways and the menu button was off screen. The earlier phone checks were done signed out, which hid it. The header now fits at 320, 360 and 412 px (the name wraps to two lines on the narrowest phones), and the sweep was repeated signed in on ten pages.

## 17. "Try it" for Python and JavaScript

Python and JavaScript code blocks (about 5,300 across the lessons) now have the same "Try it" button as HTML. It opens an editable copy with Run, Reset and Stop. If the code asks for typing (`input()` or `prompt()`), a box appears for the answers, one per line. JavaScript blocks that work on a web page's own elements (`document`, `window`, `fetch`) get no button, because there is no page to work on.
- Runs in a new sandboxed frame, `/holiday-task/runner/`, which has no access to the site, the account or saved progress.
- JavaScript runs directly in that frame. Python is Pyodide (version 0.26.4) loaded from cdn.jsdelivr.net, in a background worker, only when a learner first presses Run on Python. It is about 10 MB the first time and is then cached by the browser. Stop ends the run. If jsdelivr cannot be reached, the learner sees "Python could not load".
- Tested here using a local copy of the same Pyodide files; the real CDN could not be reached from this workspace.

## 16. Signed-in check on phones

Tested signed in (account chip, popup and menu injected) on 22 pages at 320, 360 and 412 px, in light and dark. No page scrolls sideways and the menu button is always visible. One real bug: the account popup was cut off on the left at 320 and 360 px, and the learner's name inside it was white on white. The popup now sits under the header across the full phone width, and the name uses the normal text colour.

## 15. Services and Blog speed

The slow "largest paint" (3.7 s on Services and Blog) was caused by the fade-in effect: text started invisible and only appeared once the page script ran. The effect is now a slide only, so text is visible from the first paint. Lighthouse (mobile, local): Services 88 to 98 (main text at 1.8 s), Blog 88 to 95. Home, Academy unchanged (98, 100).

## 18. Designed graphics for blog covers

The 48 blog posts without a photo of their own now show designed illustrations instead of the Wikimedia photos. `build/covers.py` draws one scene per topic (AI network, code window, robot, shield, open book and cap, trophy, laptop with chart) as a small SVG. Each post gets its own colours, background pattern, floating shapes, size and mirror, taken from its slug, so no two look the same. The 11 posts with Techbase's own photos are unchanged. The Commons photos are switched off in `build/content.py` (`USE_COMMONS_PHOTOS = False`) but kept in `content/blog_images.json`. The admin "Post pictures" tab still works: a picture added there shows over the graphic. Social share previews still use the older flat cover, because turning an SVG into a normal picture needs a tool the build does not have.

## 19. Academy page: three fixes

- **Page glitch at the top.** The header shrank from 72 to 60 px as soon as the page moved 8 px. Because the header is sticky, that moved the page itself, the scroll position jumped back under 8 px, and the header grew again, so it flickered near the top. The header now keeps one height (only its shadow and blur change). Tested: scrolling near the top is steady on the Academy, Blog and lesson pages.
- **Lessons, Projects, Challenges** on the Academy page showed as blue underlined text because their styles (`projects.css`) were not loaded there. They are now the same card-buttons as on the Projects page.
- **Course cards led back to the same page.** A typo (`href=""`) in the course card links, added with the course filters, made every card point to the Academy page itself. Fixed; each card opens its course.

## 20. Challenges, one-screen play and sectioned certificates

- The challenge task screen now fills exactly the space under the header (`html.hc-fit` in `assets/css/holiday.css`). Footer and top strip hide while a task is open, the "Back to the map" link sits in the top bar, long content scrolls inside the task area only as a fallback, and the "well done" message is a centred pop-up. Under 700 px wide the page flows normally. Tested for every task at 1920x1080, 1366x768, 1280x720, 1366x640, 1024x768 and 768x1024, light and dark.
- "Holiday Challenge" is now the **Olympiad Challenge**, one of the Challenges. The "Open on a desktop or laptop" warning is removed. The Olympiad Lab is a fifth level tile beside Explorers, Builders, Makers and Innovators. Old links (`/holiday-task/`, `/holiday-task/play/`, `/holiday-task/olympiad-practice-lab/`) still work.
- The certificates page has three sections (Lessons, Projects, Challenges) with counts. Lessons has a "Jump to a course" list and, in each course, one certificate per finished lesson. Projects and Olympiad levels have their own certificates. Certificate links look like `#lesson/<course>/lesson_01`, `#project/<slug>`, `#holiday/<level>`.
- To add a new challenge family later: add a card to `content/challenges/challenges.json`.

## 21. Olympiad Challenge rebuilt as a skill ladder
- Four levels with no ages or classes: Foundations, Logic and Patterns, Algorithms, Problem Solving (`content/holiday/tasks.json`, key `bands`, now with `n`).
- A level opens when 80% of the main tasks in the one before are done. The Final Contest (`boss` in the same file) opens when all four are at 80%.
- Final Contest: 20 questions (5 drawn at random from a bank of 10 per level), 30 minutes, answers shown at the end, pass at 60%. Best score saved in `tb-holiday-v1` as `boss`.
- Certificates: one per level (`holiday/<level>`) and one for the Final Contest (`holiday/final`).
- The old single-file Olympiad Lab was removed; its old URL redirects to the Challenge hub.
- To add questions: append to a level's `tasks` or to `boss.bank`. Keep ids to 8 lowercase letters or digits.

## 22. More challenge types
- Four new challenges, each a data file in `content/holiday/arenas/` (same play page and engines as the Olympiad): `teasers` (Brain Teasers), `mazes` (Robot Maze Adventures), `quest` (Code Quest typing), `contests` (web and Python mini-contests). Rounds are free to open in any order.
- New engine `type` (typing game). Maze levels need a model answer (`solution`) and html tasks need a `solution` string; `npm test` checks both.
- To add a challenge: copy a file in `arenas/`, add its id to `ARENA_ORDER` in `build/build.py` and a card in `content/challenges/challenges.json`. Task ids must be unique across all files.
