# RN. Portfolio (CCT360 Project 2)

I went with **Option A** and extended my Project 1 portfolio ([RamiNairat/project-1](https://github.com/RamiNairat/project-1)). Same idea and colours as before, but rebuilt with Bootstrap 6 and actually interactive now.

- **Live site:** https://raminairat.github.io/
- **Repo:** https://github.com/RamiNairat/RamiNairat.github.io
- **Figma:** https://www.figma.com/design/igFAp0FvqXWxTx35uVETb5/CCT360-Project-2---RN-Portfolio (view access). PNG exports of the wireframes and style guide are in `design/`

Use Live Server or the GitHub Pages link. If you open the files straight from your computer (`file://`), the module scripts get blocked.

## Pages

- `index.html`: the hub. Hero with a carousel, category filters, and 9 project cards that come from `js/data.js`.
- `detail.html`: case study page. It reads `?id=` from the URL and fills in that project. If the id is missing or wrong it just shows the first project.
- `contact.html`: contact form with a character counter, an "Open now / Closed" status and a thank-you dialog.

## What it does

**Bootstrap 6 components:** navbar that turns into a drawer on phones, carousel, cards, dialogs (saved list and form confirmation), accordion for the FAQs, and form fields.

**JavaScript** (all in `js/main.js`, all `addEventListener`, all work with the keyboard):

1. **Dark mode.** Flips `data-bs-theme` on `<html>`, changes the button text and `aria-pressed`, and remembers your choice.
2. **Saved counter.** Save on a card toggles the button text and style, and the badge in the navbar counts them. Clicking Saved opens a dialog with the list. It's stored in `localStorage`, so the count carries over between pages.
3. **Character counter** on the contact message. Max is 500 and it goes red in the last 50.
4. **Read more / Show less** on the detail page.
5. **Open now / Closed status** on the contact page, worked out with `Date` in Toronto time (weekdays 9 to 5).
6. **Category filters** on the hub page, with a count of how many projects are showing.

**Data:** `js/data.js` exports an array of 9 projects. Each one has `id`, `title`, `category`, `description` and `image`, plus my own fields: `alt`, `year`, `role`, `status`, `tools`, `lead`, `challenge`, `solution`, `more`, `keyPoints` and `faq`. `main.js` imports the array and builds the cards with `map` and `join`. None of the cards are typed into the HTML.

**Custom CSS** (`css/style.css`):

- CSS variables for colours and fonts that match my style guide, plus spacing and radius. I also override Bootstrap's `--bs-primary-*` tokens so the primary colour is my navy, with a lighter version for dark mode.
- **My own Grid:** `.stat-grid`, the stats block in the detail page sidebar.
- **My own Flexbox:** the footer (`.site-footer`, `.footer-links`) and the `.card-meta` row on each card.

**Accessibility:** skip link, alt text on every image, a label on every form control, an orange focus outline you can actually see, one `h1` per page with headings in order, no repeated ids, and `aria-current` on the active nav link.

## Files

```
index.html  detail.html  contact.html  README.md
css/bootstrap.min.css  css/style.css
js/bootstrap.bundle.min.js  js/data.js  js/main.js
images/   project cover graphics (SVG)
fonts/    Roboto (woff2)
design/   index-desktop-1440.png, index-mobile-390.png, style-guide.png
          figma-src/ SVG copies of the Figma frames
```

## Image credits

The project cover graphics in `images/` were made for this project (simple SVG illustrations). No stock photos or images from other sites. The font is Roboto, free under the SIL Open Font License, and saved in `fonts/` so the site works offline. Bootstrap 6 (v6.0.0-alpha.1) is MIT licensed.

## AI tools statement

My professor said AI was allowed for this project, and I used Claude (by Anthropic) a lot. Claude wrote most of the HTML, CSS and JavaScript, made the SVG cover graphics, built the Figma file (the wireframes and the style guide) and the PNG exports, and wrote the project descriptions based on my real projects and my Project 1 content. I picked the theme and which projects to include, and I directed the changes along the way (like how the cards look and keeping the Figma basic). Claude also checked every class name against the Bootstrap 6 files from class, so there are no Bootstrap 5 classes in here, and tested the pages for console errors, overflow and accessibility.
