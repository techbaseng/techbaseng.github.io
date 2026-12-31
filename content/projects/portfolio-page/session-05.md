# Portfolio Page Session 5: Polish and publish

*Techbase Consultant Services · Session 5 of 5 · Absolute beginner guide*

## Finishing touches

Small details make a page feel professional. We will add hover effects and a footer style, then put your page on the internet.

## The final styles

**What to do:** Add these to the end of `style.css`.

```css
.button:hover { transform: translateY(-2px); }

nav a:hover { color: var(--accent); }

.site-footer { padding: 1.5rem; text-align: center; color: var(--muted); background: var(--soft); }
```

**Expectation:** The button lifts a little when you point at it, menu links change colour on hover, and the footer has a soft background.

## Check your page

Before publishing, check these:

- [ ] Your name, your words and your projects are in the page
- [ ] The links in the navigation work
- [ ] It looks fine at phone width in developer tools
- [ ] The page has a `title` and a `description`
- [ ] Every image, if you add any, has an `alt` description

## Publish with GitHub Pages

**What to do:**

1. Sign in to GitHub and choose **New repository**.
2. Name it `your-username.github.io` (use your real username). Make it **Public** and create it.
3. Click **uploading an existing file**, drag in `index.html` and `style.css`, and choose **Commit changes**.
4. Wait about a minute, then open `https://your-username.github.io`.

**Explanation:** GitHub Pages hosts static files for free. A repository named `your-username.github.io` becomes your personal website address.

**Expectation:** Your portfolio is live. Send the link to a friend and ask them to open it on their phone.

## Try it yourself

1. Add a picture of yourself with `<img src="me.jpg" alt="Photo of Ada smiling">` and upload the image too.
2. Add a "Skills I want to learn" list.
3. Make a second page, `projects.html`, and link to it.

## Show it off

Share your link with your family and with Techbase. You built a website!

## Session checkpoint

- [ ] My page is online
- [ ] I opened the live link on my phone
- [ ] I can explain the difference between HTML and CSS
