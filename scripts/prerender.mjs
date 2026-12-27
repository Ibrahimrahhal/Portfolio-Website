// Runs after `vite build`. Renders both pages to HTML inside dist/, so crawlers that do not run JavaScript
// (most AI ones) get the full text, then writes the structured data, sitemap.xml and llms.txt.
import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const load = (f) => vite.ssrLoadModule(f);
  const [{ default: App }, { Speaking }, seo] = await Promise.all([load('/src/App.jsx'), load('/src/speaking.jsx'), load('/src/seo.js')]);
  for (const [file, name, Page] of [['dist/index.html', 'home', App], ['dist/speaking/index.html', 'speaking', Speaking]]) {
    const html = await readFile(file, 'utf8'), root = '<div id="root"></div>';
    if (!html.includes(root)) throw new Error(`${file}: no empty #root to fill`);
    const body = renderToString(createElement(Page));
    await writeFile(file, html
      .replace(root, () => `<div id="root">${body}</div>`)
      .replace('</head>', () => `  <script type="application/ld+json">${seo.jsonLd(name)}</script>\n  </head>`));
    console.log(`${file}: ${Math.round(body.length / 1024)} kB of content`);
  }
  await writeFile('dist/sitemap.xml', seo.sitemap(new Date().toISOString().slice(0, 10)));
  await writeFile('dist/llms.txt', seo.llms());
} finally {
  await vite.close();
}
