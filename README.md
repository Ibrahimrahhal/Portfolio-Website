# rahhalesta.com

Ibrahim Rahhal's portfolio: a dark, cinematic main page and a speaking page. Built on the Rahhalesta Design System (https://claude.ai/artifact/1AN164iEhZ7EMPtWrDDQu4), Night theme by default.

## Run

```bash
npm install
npm run dev
```

`npm run build` writes a static site to `dist/`. Pushing to `main` deploys it to GitHub Pages.

## Search and AI assistants

- `scripts/prerender.mjs` runs after the Vite build. It puts the rendered text of both pages in the HTML, so crawlers that do not run JavaScript can read them.
- `src/seo.js` builds the structured data, `sitemap.xml` and `llms.txt` from the page copy.
- Titles, descriptions and share tags are in `index.html` and `speaking/index.html`. The share image is `public/og.jpg`.
- The first render must match the prerendered HTML: read `window`, the theme or reduced motion in an effect, not while rendering.

## Where things live

- `src/content.js`, `src/speaking-content.js`: every word on the two pages. Edit copy here.
- `src/corgea.jsx`, `src/wiley.jsx`: the two scroll slideshows, driven by `src/scenes.js`.
- `src/sections.jsx`: the other sections. `src/speaking.jsx`: the /speaking/ page.
- `src/components/index.jsx` — the design system components ported to JSX.
- `src/components/cinematic.jsx` — the Scanner hero canvas, parallax Showcase frames, Lightbox viewer, Counter, Magnetic buttons, numeral SectionHead.
- `public/shots/`: screenshots of the sites built at Wiley.
- `public/story/` — team and podcast photos; `public/photos/` — travel photography (resized to 1080 wide).
- Dev aid: `/?shot=before` jumps to a section on load, for headless screenshots.
- `src/styles/tokens.css` — compiled from the design system's `tokens.json`; `components.css` is its bundle stylesheet; `site.css` is page layout only.
- `src/hooks.js` — reveal-on-scroll, scroll progress, active section, theme.
