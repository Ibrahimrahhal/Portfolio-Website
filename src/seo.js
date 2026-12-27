// What search engines and AI assistants read: structured data, sitemap and llms.txt.
// Built from the same copy as the pages, so they cannot drift apart. Used at build time by scripts/prerender.mjs.
import { code, links, notes, now, ventures, wiley } from './content.js';
import { speaking } from './speaking-content.js';

export const SITE = 'https://www.rahhalesta.com';
const plain = (s) => s.replaceAll('\u00a0', ' ');
const ME = `${SITE}/#ibrahim`, WEB = `${SITE}/#website`;

const person = {
  '@type': 'Person', '@id': ME,
  name: 'Ibrahim Rahhal',
  url: `${SITE}/`,
  image: `${SITE}/story/speaking.webp`,
  jobTitle: 'Founding Engineer',
  description: speaking.bio.text,
  worksFor: { '@type': 'Organization', name: 'Corgea', url: 'https://corgea.com', description: 'AI cybersecurity startup that finds and fixes security problems in code.' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Jordan' },
  homeLocation: { '@type': 'City', name: 'Amman', containedInPlace: { '@type': 'Country', name: 'Jordan' } },
  knowsLanguage: ['en', 'ar'],
  knowsAbout: ['AI penetration testing', 'AI agents', 'Application security', 'Static application security testing', 'Front-end engineering', 'Engineering management', 'React', 'webpack'],
  sameAs: [links.linkedin, links.github, links.npm, notes.medium],
};
const website = { '@type': 'WebSite', '@id': WEB, url: `${SITE}/`, name: 'Ibrahim Rahhal', inLanguage: 'en', publisher: { '@id': ME } };
const list = (name, items) => ({ '@type': 'ItemList', name, itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })) });

const home = [
  website, person,
  { '@type': 'ProfilePage', '@id': `${SITE}/#page`, url: `${SITE}/`, name: 'Ibrahim Rahhal, founding engineer at Corgea', isPartOf: { '@id': WEB }, mainEntity: { '@id': ME } },
  list('Products by Ibrahim Rahhal', ventures.products.map((p) => ({ '@type': 'WebApplication', name: p.name, url: p.href, description: p.text }))),
  { '@type': 'PodcastSeries', name: ventures.podcast.name, alternateName: ventures.podcast.arabic, inLanguage: 'ar', description: 'Arabic tech podcast co-hosted by Ibrahim Rahhal.', author: { '@id': ME } },
  list('Articles by Ibrahim Rahhal', notes.posts.map((p) => ({ '@type': 'Article', headline: p.title, url: p.href, description: p.dek, author: { '@id': ME } }))),
];
const talks = [
  website, person,
  { '@type': 'WebPage', '@id': `${SITE}/speaking/#page`, url: `${SITE}/speaking/`, name: 'Invite Ibrahim Rahhal to speak', isPartOf: { '@id': WEB }, about: { '@id': ME } },
  { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Ibrahim Rahhal', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: 'Speaking', item: `${SITE}/speaking/` }] },
  { '@type': 'FAQPage', '@id': `${SITE}/speaking/#faq`, mainEntity: speaking.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];
export const jsonLd = (page) => JSON.stringify({ '@context': 'https://schema.org', '@graph': page === 'speaking' ? talks : home }).replaceAll('<', '\\u003c');

export const sitemap = (date) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', '/speaking/'].map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${date}</lastmod></url>`).join('\n')}
</urlset>
`;

const link = (label, href, text) => `- ${href ? `[${label}](${href})` : label}${text ? `: ${text}` : ''}`;
export const llms = () => plain(`# Ibrahim Rahhal

> ${speaking.bio.text}

Website: ${SITE}/

## Facts

${speaking.bio.facts.map((f) => `- ${f.label}: ${f.value}`).join('\n')}
- Studied at: University of Jordan

## Now: founding engineer at Corgea (2024 to today)

${now.lead}

- Products: ${now.products.join(', ')}
${link('AI Pentest', now.href, `${now.pickText} ${now.award}.`)}
${link(now.video.title, `https://www.youtube.com/watch?v=${now.video.id}`, now.video.text)}

## Before: Wiley, Amman (2020 to 2024)

${wiley.projects.map((p) => link(p.name, p.href, p.role)).join('\n')}
- Engineering manager: ${wiley.manager.text}

## Products and podcast

${ventures.products.map((p) => link(p.name, p.href, `${p.status}. ${p.text}`)).join('\n')}
${link(`${ventures.podcast.name} (${ventures.podcast.arabic})`, '', `${ventures.podcast.label} ${ventures.podcast.platforms}`)}

## Speaking

${link('Invite Ibrahim to speak', `${SITE}/speaking/`, speaking.hero.where)}

## Articles

${notes.posts.map((p) => link(p.title, p.href, `${p.dek} (${p.date})`)).join('\n')}

## Open source

${code.repos.map((r) => link(r.name, r.href, r.text)).join('\n')}

## Profiles

${link('LinkedIn', links.linkedin)}
${link('GitHub', links.github)}
${link('npm', links.npm)}
${link('Medium', notes.medium)}
`);
