# Kim Matthews Portfolio — Project Files

## Folder Structure

```
kim-portfolio/
├── index.html              ← Main page
├── css/
│   ├── reset.css           ← Lightweight CSS reset
│   └── style.css           ← All design tokens + styles
├── js/
│   └── nav.js              ← Mobile hamburger nav
├── assets/
│   └── images/
│       └── liltv.png       ← ⬅ PLACE YOUR TV IMAGE HERE
└── README.md
```

## Setup (VS Code + GitHub)

1. Copy all files into your local repo folder.
2. Place `liltv.png` inside `assets/images/`.
3. Open `index.html` in a browser (or use Live Server in VS Code).
4. Commit and push to GitHub.

## How the Color System Works

All colors live in `:root` at the top of `style.css`.
To change a color everywhere it's used, edit the value once:

```css
:root {
  --twilight: #4A4E70;     /* header, nav, footer */
  --lightest-orange: #fbf1da;  /* hero background */
  /* etc. */
}
```

## How to Add / Reorder Sections

Each content section is a self-contained block in `index.html`.
Copy the template comment block and paste it in any order.
Set the background color inline per section:

```html
<section class="content-section" id="methodology"
         style="--section-bg: var(--hero-orange);"
         aria-label="Methodology">
  <div class="section-inner">
    <h2 class="section-heading">Methodology</h2>
    <div class="section-body">Your content here.</div>
  </div>
</section>
```

To reorder: cut and paste the `<section>` blocks. No CSS changes needed.

## Graphic + Label Placement

Use `.graphic-block` utility classes to position a label
relative to any image or graphic:

```html
<!-- Label below (default) -->
<div class="graphic-block">
  <img src="..." alt="..." />
  <p class="graphic-label">Caption text</p>
</div>

<!-- Label above -->
<div class="graphic-block label-above"> ... </div>

<!-- Label to the right -->
<div class="graphic-block label-right"> ... </div>

<!-- Label to the left -->
<div class="graphic-block label-left"> ... </div>
```

## ♿ Accessibility Flags to Watch

1. **Image alt text** — every `<img>` needs a descriptive alt attribute.
   Decorative images should use `alt=""`.

2. **Color contrast** — Twilight (#4A4E70) on white = 5.74:1 ✅ passes AA.
   If you add text on colored backgrounds, check contrast at
   https://webaim.org/resources/contrastchecker/

3. **Focus styles** — all interactive elements show a visible blue outline
   on keyboard focus. Do not remove `outline` without replacing it.

4. **Nav on mobile** — the hamburger button uses `aria-expanded` and
   `aria-controls` so screen readers announce the nav state correctly.

5. **Skip link** — first tab stop goes straight to main content.
   Keep this in place; it's a WCAG 2.4.1 requirement.

6. **Section headings** — use one `<h1>` per page (hero heading).
   Subsequent sections use `<h2>`. Don't skip heading levels.

7. **YouTube embed (future)** — the iframe will need a `title` attribute
   for screen readers, e.g., `title="Portfolio overview video"`.

## Next Step: TV Screen Calibration

1. Uncomment this line in `.tv-screen-overlay` in `style.css`:
   `/* background: rgba(255,0,0,0.3); */`
2. Open the page in a browser and adjust top/left/width/height
   percentages until the red box sits exactly on the TV screen.
3. Re-comment the debug line, then we add the YouTube embed.

## Hover Popup Video (Coming Next)

Yes — it's fully buildable. The plan:
- User hovers over the TV screen area
- A modal/lightbox opens with the YouTube iframe at full readable size
- Closes on click-outside or Escape key
- Accessible: focus is trapped in the modal; Escape closes it
