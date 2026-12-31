# Portfolio Page Session 4: Layout: flexbox, grid and phones

*Techbase Consultant Services · Session 4 of 5 · Absolute beginner guide*

## Putting things in the right place

Right now everything stacks in one long line. Two layout tools will fix that:

- **Flexbox** lays things out in a row or column. Perfect for menus.
- **Grid** lays things out in rows and columns. Perfect for cards.

## The layout styles

**What to do:** Add this to the end of `style.css`.

```css
.site-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.25rem;
  position: sticky;
  top: 0;
  background: var(--white);
  border-bottom: 1px solid #e3e8f5;
}

.logo { font-weight: 800; font-size: 1.3rem; text-decoration: none; }

nav { display: flex; gap: 1rem; }

nav a { text-decoration: none; color: var(--ink); font-weight: 600; }

.section { max-width: 60rem; margin: 0 auto; padding: 3rem 1.25rem; }

.skills { display: flex; flex-wrap: wrap; gap: .5rem; padding: 0; list-style: none; }

.skills li { padding: .35rem .9rem; border-radius: 999px; background: var(--soft); font-weight: 600; }

.cards { display: grid; gap: 1rem; grid-template-columns: 1fr; }

.card { padding: 1.25rem; border-radius: var(--radius); border: 1px solid #e3e8f5; box-shadow: 0 2px 8px rgba(20, 33, 61, .06); }

.card h3 { margin-top: 0; }

@media (min-width: 700px) {
  .cards { grid-template-columns: repeat(3, 1fr); }
}
```

**Expectation:** The logo is on the left and the links on the right in a bar that stays at the top while you scroll. Your skills look like little pills. On a phone, project cards stack in one column. On a wide screen, they sit in three columns.

## Understand it

- `display: flex` turns on flexbox. `justify-content: space-between` pushes the logo and links apart. `align-items: center` lines them up vertically.
- `position: sticky; top: 0` keeps the header visible while scrolling.
- `max-width` plus `margin: 0 auto` makes a column that is centred and never too wide to read.
- `display: grid` with `grid-template-columns` makes the card grid. `gap` adds space between cards.
- The `@media (min-width: 700px)` block only applies on screens at least 700 pixels wide. This is **responsive design**. We style for phones first and add changes for bigger screens. This approach is called **mobile first**.

## Test on a phone size

**What to do:** In Chrome press F12, then click the small phone-and-tablet icon at the top of the developer tools. Choose a phone like iPhone SE. Then drag the width wider and watch the cards change from one column to three.

## Try it yourself

1. Change `repeat(3, 1fr)` to `repeat(2, 1fr)`.
2. Make `gap` bigger.
3. Add a `background` colour to the `.site-header`.

## Session checkpoint

- [ ] My navigation sits in a row at the top
- [ ] Cards are one column on a phone and three columns on a laptop
- [ ] I tested with the phone view
