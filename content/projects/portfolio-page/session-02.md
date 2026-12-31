# Portfolio Page Session 2: Add all your content

*Techbase Consultant Services · Session 2 of 5 · Absolute beginner guide*

## Structure first, style later

Today we write all of the content and links. It will look plain, and that is fine. Good pages are built in layers: first the content (HTML), then the style (CSS).

## The full page

**What to do:** Replace everything in `index.html` with this. Change the text to be about you.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ada Okafor | Young Coder</title>
  <meta name="description" content="The portfolio of Ada Okafor, a young coder from Ibadan.">
</head>
<body>
  <header class="site-header">
    <a class="logo" href="#top">Ada.</a>
    <nav>
      <a href="#about">About</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main id="top">
    <section class="hero">
      <p class="eyebrow">Hello, I am</p>
      <h1>Ada Okafor</h1>
      <p class="lead">I am learning to build websites and robots. Welcome to my corner of the internet.</p>
      <a class="button" href="#projects">See my projects</a>
    </section>

    <section id="about" class="section">
      <h2>About me</h2>
      <p>I am 12 years old and I live in Ibadan. I started coding with Scratch and now I am learning HTML, CSS and JavaScript.</p>
      <ul class="skills">
        <li>HTML</li>
        <li>CSS</li>
        <li>Scratch</li>
        <li>Python</li>
      </ul>
    </section>

    <section id="projects" class="section">
      <h2>My projects</h2>
      <div class="cards">
        <article class="card">
          <h3>Quiz game</h3>
          <p>A quiz about Nigeria with a timer and a score.</p>
          <a href="#">View project</a>
        </article>
        <article class="card">
          <h3>Robot maze</h3>
          <p>A robot that finds its way to the flag using code blocks.</p>
          <a href="#">View project</a>
        </article>
        <article class="card">
          <h3>Weather page</h3>
          <p>A page that shows the weather for my city.</p>
          <a href="#">View project</a>
        </article>
      </div>
    </section>

    <section id="contact" class="section">
      <h2>Say hello</h2>
      <p>Want to build something together? Email me at <a href="mailto:ada@example.com">ada@example.com</a>.</p>
    </section>
  </main>

  <footer class="site-footer">
    <p>&copy; 2026 Ada Okafor. Built with HTML and CSS.</p>
  </footer>
</body>
</html>
```

## Understand it

- `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` and `<footer>` are **semantic tags**. They say what each part of the page is for. Screen readers and search engines use them.
- `<a href="#about">` links to the element that has `id="about"`. Click **About** and the page jumps down to that section.
- `<ul>` is a bulleted list and each `<li>` is one item.
- `<article class="card">` is one project card. We will use the class name `card` for styling.
- `mailto:` in a link opens the visitor's email program.
- `&copy;` shows the © symbol.

## Try it yourself

1. Replace the three project names with your real projects.
2. Add a fourth `<article class="card">` project.
3. Add a link to a page you like using `<a href="https://...">`.

## Session checkpoint

- [ ] Every section from the code is on my page, with my words in it
- [ ] The navigation links jump to the right sections
- [ ] I have at least three projects
