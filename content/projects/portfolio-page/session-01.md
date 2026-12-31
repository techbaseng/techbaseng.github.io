# Portfolio Page Session 1: Set up and write your first page

*Techbase Consultant Services · Session 1 of 5 · Absolute beginner guide*

## What we are building

A one-page portfolio that tells people who you are and shows your projects. It will look good on a phone and on a laptop, and by the end you will share a real link.

## Set up

**What to do:**

1. Make a folder called `portfolio` somewhere you can find it.
2. Open VS Code, choose **File, Open Folder** and pick `portfolio`.
3. Create a new file called `index.html`.

**Explanation:** `index.html` is the name browsers look for first. Every website's home page is called this.

## The skeleton of every page

Type this into `index.html`. Use your own name instead of Ada.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ada Okafor | Young Coder</title>
  <meta name="description" content="The portfolio of Ada Okafor, a young coder from Ibadan.">
</head><body>
  <main>
    <section class="hero">
      <p class="eyebrow">Hello, I am</p>
      <h1>Ada Okafor</h1>
      <p class="lead">I am learning to build websites and robots. Welcome to my corner of the internet.</p>
    </section>
  </main>
</body>
</html>
```

## Understand it

- `<!DOCTYPE html>` tells the browser this is a modern web page.
- `<head>` holds information about the page. The `<title>` is the text on the browser tab.
- The `viewport` line makes the page fit phone screens properly. Never leave it out.
- `<body>` holds everything people can see.
- `<h1>` is the main heading. There should be only one on a page.
- `<p>` is a paragraph.

## See it in the browser

**What to do:** Right-click the file in VS Code and choose **Open with Live Server**.

**Expectation:** Your page opens in Chrome and shows "Hello, I am" and your name. Change a word, save with Ctrl+S, and the page updates by itself.

## Try it yourself

1. Change the text of the lead paragraph to describe you.
2. Change the page title and check the browser tab.
3. Try making the heading `<h2>` instead. What changes?

## Session checkpoint

- [ ] My page opens with Live Server
- [ ] It shows my name
- [ ] I can explain what `head` and `body` are for
