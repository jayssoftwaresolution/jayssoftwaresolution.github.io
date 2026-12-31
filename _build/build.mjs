// Builds the site into the repository root: node _build/build.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { page, site, pageHero, closing } from './layout.mjs';
import { markPath } from './art.mjs';
import { home } from './content/home.mjs';
import { contact } from './content/contact.mjs';
import { pages } from './content/pages.mjs';
import { caseStudies } from './content/case-studies.mjs';
import { municipalStudy } from './content/municipal.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const write = (file, text) => { const f = join(root, file); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, text); };

const caseStudy = (c) => {
  const trail = [['/', 'Home'], ['/case-studies/', 'Our Work'], ['', c.client]];
  const facts = `<div><h2 class="vh">Project facts</h2><dl class="rows">${c.facts.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div>`;
  return { path: `/case-studies/${c.slug}/`, title: c.title, description: c.description, trail, body: `
${pageHero({ trail, title: c.h1, lede: c.lede })}
<section class="band"><div class="wrap ${c.image ? 'split split--wide' : ''}">${c.image ? c.image() : ''}${facts}</div></section>
<section class="band band--paper"><div class="wrap story">${c.sections.map(([t, h]) => `<section><h2>${t}</h2><div class="prose">${h}</div></section>`).join('')}</div></section>
${closing({ title: 'Have a website or system that needs looking after?', text: 'Tell us what you have and what is not working. Jay will suggest a sensible first step.' })}` };
};

const all = [home, contact, ...pages, ...[...caseStudies, municipalStudy].map(caseStudy)];
for (const p of all) write(p.file || `${p.path.slice(1)}index.html`, page(p).replace(/\n\s*\n/g, '\n'));

write('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="#0b1f3a" d="M0 0h32v32H0z"/><path d="${markPath}" fill="none" stroke="#fff" stroke-width="2.8"/></svg>\n`);
write('img/mark.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="${markPath}" fill="none" stroke="#0b1f3a" stroke-width="2.6"/></svg>\n`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.filter((p) => !p.noindex).map((p) => `  <url><loc>${site.url}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nDisallow: /_build/\n\nSitemap: ${site.url}/sitemap.xml\n`);
console.log(`Built ${all.length} pages.`);
