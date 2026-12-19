# Adding a project to Techbase Academy

A project is a guided build-along made of numbered sessions written in Markdown. The website turns the files into pages, adds the project to the Projects page, the search box and the sitemap, and tracks each learner's progress.

## Steps

1. Make a folder: `content/projects/<project-name>/` (lowercase letters, numbers and dashes only, for example `content/projects/weather-app/`).
2. Put the sessions inside as `session-01.md`, `session-02.md`, `session-03.md` and so on.
3. Optional but recommended: add `project.json` in the same folder for the card text (see below).
4. Commit on a new branch and open a pull request. When it is merged the project appears on `/projects/`.

## How each session file should start

```
# MyProject Session 1: Title of the session

*Techbase Consultant Services · Session 1 of 8 · Absolute-beginner guide*

## First section
```

- The first line becomes the page title (the part after the colon). A plain `# Title` also works.
- The italic line under it is removed from the page body and used as a small label.
- Use `##` for the main sections. They become the "In this session" list on the right.
- Use fenced code blocks with a language (`js`, `html`, `css`, `json`, `python`, `bash`). Each gets colours and a Copy button.
- Paragraphs that start with **Expectation:**, **What to do:** or **Explanation:** are shown as coloured step notes.
- Tables work and scroll sideways on phones.

## project.json (all fields optional)

```json
{
  "title": "QuizMaster",
  "emoji": "🧠",
  "colour": "js",
  "order": 1,
  "level": "Absolute beginner",
  "tagline": "One line for the project card.",
  "description": "Two or three sentences for the project page.",
  "outcomes": ["What learners will be able to do"],
  "needs": ["What learners need before they start"]
}
```

`colour` is one of `html`, `css`, `js`, `python`, `scratch`, `microbit`, `android`, `ai`. `order` sets the position on the Projects page (lowest first).

## Progress

Progress is saved as `project-<project-name>` (for example `project-quizmaster`) in the same place as course progress, so it also saves to a learner's account when they are signed in.

## Challenges

Tasks and games such as the Holiday Challenge are listed in `content/challenges/challenges.json`. Add an entry with a title, a short description, bullet points and the link to open. Old links such as `/holiday-task/` keep working.
