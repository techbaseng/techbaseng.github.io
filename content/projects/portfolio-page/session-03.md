# Portfolio Page Session 3: Make it beautiful with CSS

*Techbase Consultant Services · Session 3 of 5 · Absolute beginner guide*

## Meet CSS

CSS tells the browser how things should look: colours, fonts, spacing and layout.

## Connect a stylesheet

**What to do:**

1. Create a new file called `style.css` next to `index.html`.
2. In `index.html`, inside `<head>`, make sure this line is there:

```html
<link rel="stylesheet" href="style.css">
```

**Explanation:** This line connects the two files. If your styles do nothing, check the file name and spelling first.

## Your first styles

**What to do:** Type this in `style.css`.

```css
:root {
  --ink: #14213d;
  --muted: #5c677d;
  --accent: #2457ff;
  --soft: #eef2ff;
  --white: #ffffff;
  --radius: 14px;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  color: var(--ink);
  line-height: 1.6;
  background: var(--white);
}

a { color: var(--accent); }

.hero {
  padding: 4rem 1.25rem;
  text-align: center;
  background: var(--soft);
}

.eyebrow { margin: 0; color: var(--muted); font-weight: 600; }

.hero h1 { margin: .25rem 0; font-size: clamp(2.2rem, 8vw, 3.6rem); }

.lead { max-width: 34rem; margin: 0 auto 1.5rem; color: var(--muted); font-size: 1.15rem; }

.button {
  display: inline-block;
  padding: .75rem 1.5rem;
  border-radius: 999px;
  background: var(--accent);
  color: var(--white);
  font-weight: 700;
  text-decoration: none;
  transition: transform .15s ease;
}
```

**Expectation:** Your hero is a calm blue-grey band with a big centred name and a round blue button. (If your page has no button yet, add `<a class="button" href="#projects">See my projects</a>` under the lead paragraph.)

## Understand it

- `:root { --accent: ... }` creates **CSS variables**. Change a colour in one place and the whole page updates. `var(--accent)` uses it.
- `* { box-sizing: border-box; }` makes sizes easier to predict. Every beginner should start with it.
- `body` styles the whole page: font, text colour and line height.
- `clamp(2.2rem, 8vw, 3.6rem)` makes the heading grow and shrink with the screen, but never smaller or bigger than the limits.
- `rem` is a size based on the base font size, so text stays comfortable for everyone.

## Try it yourself

1. Change `--accent` to a colour you like. Try `#e63946` or `#2a9d8f`.
2. Change the border radius of the button to `4px`. What changes?
3. Change the heading font size to a fixed `3rem`. Shrink the browser. What is different from `clamp`?

## Session checkpoint

- [ ] My stylesheet is connected
- [ ] I changed a variable and saw the whole page update
- [ ] I can explain what `box-sizing` does
