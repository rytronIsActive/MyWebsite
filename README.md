# MyWebsite

My resume as a year-in-review story: bold colour cards, big numbers and a
"top 5" or two, inspired by end-of-year music recaps.

**Live site:** https://rytronisactive.github.io/MyWebsite/ (once GitHub Pages is on, see below)

## How it flows

1. **Intro**: "Hi," then "I am Ryan" typed out. Any key or tap skips ahead.
2. **Menu**: "What do you want to know about me?" A search box that searches
   every card (try *PyTorch* or *Java*), a *Play the whole story* button, and a
   tile per section.
3. **Sections** (About, University, Work, Projects, Links): full-screen cards
   with a progress bar, the section title, a Home button, and Back / Next.
   Arrow keys, swipes and taps on the left or right of the card also work.
   Skill tags on a card open the search for that skill.
4. **Links**: LinkedIn, GitHub, email, and a summary card.

## Run it locally

```bash
npm install
npm run dev
```

## Edit the content

Everything is in [`src/data/resume.js`](src/data/resume.js): sections, cards,
bullet points, tags, the big numbers, links and the summary. Change it there
and the pages and search follow.

- **Images or videos for a card:** put the files in `public/media/` and add a
  `media` list to the card (the format is at the top of `resume.js`). The card
  then shows a slideshow instead of the big-number poster.
- **CV download button:** put the PDF in `public/` and set `profile.cvUrl`.
  Note the PDF includes a phone number.
- **Colours:** each card names a theme; the palettes are in
  [`src/themes.js`](src/themes.js).

## Deploy

`.github/workflows/deploy.yml` builds and publishes the site to GitHub Pages
on every push to `main`. Turn it on once: **Settings → Pages → Build and
deployment → Source: GitHub Actions**, then re-run the workflow from the
Actions tab.

Built with React, Vite and Motion. Fonts: Bricolage Grotesque and DM Sans
(self-hosted via Fontsource).
