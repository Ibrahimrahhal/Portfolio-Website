import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';

/* The build puts the rendered page inside #root (scripts/prerender.mjs), so React takes it over. In dev it is empty. */
export function mount(page) {
  const root = document.getElementById('root'), app = <React.StrictMode>{page}</React.StrictMode>;
  if (root.firstElementChild) hydrateRoot(root, app); else createRoot(root).render(app);
}
