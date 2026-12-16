// Shared page shell: head, header, footer, and small reusable components.
import { mark } from './art.mjs';
import { services } from './content/services.mjs';
import { industries } from './content/industries.mjs';

export const site = {
  url: 'https://jayssoftwaresolution.github.io',
  name: "Jay's Software Solution",
  email: 'jayjaskaransingh@gmail.com',
  phone: '669-777-8940',
  tel: '+16697778940',
};

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const list = (items, cls = '') => `<ul${cls ? ` class="${cls}"` : ''}>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
export const cta = (label, service = '') => `<a class="btn" href="/contact/${service ? `?service=${service}` : ''}">${label}</a>`;
export const phoneLink = () => `<a href="tel:${site.tel}">${site.phone.replace(/-/g, '&#8209;')}</a>`;
export const barrierLink = (label) => `<a href="mailto:${site.email}?subject=Accessibility%20barrier">${label}</a>`;
export const emailLink = () => `<a href="mailto:${site.email}">${site.email}</a>`;

const menu = (path, href, label, items, id) => `
<li class="nav__group">
  <a href="${href}"${path.startsWith(href) ? ' aria-current="true"' : ''}>${label}</a>
  <button type="button" class="nav__toggle" aria-expanded="false" aria-controls="${id}" hidden><span class="vh">Show ${label.toLowerCase()} menu</span><svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button>
  <ul class="nav__menu" id="${id}">${items.map((s) => `<li><a href="${href}${s.slug}/"${path === `${href}${s.slug}/` ? ' aria-current="page"' : ''}>${s.name}</a></li>`).join('')}</ul>
</li>`;
const plain = (path, href, label) => `<li><a href="${href}"${path.startsWith(href) ? ' aria-current="true"' : ''}>${label}</a></li>`;

const header = (path) => `
<a class="skip" href="#main">Skip to main content</a>
<header class="top">
  <div class="wrap top__in">
    <a class="brand" href="/">${mark()}<span>${site.name}</span></a>
    <button type="button" class="menu-btn" aria-expanded="false" aria-controls="nav" hidden>Menu</button>
    <nav id="nav" class="nav" aria-label="Main">
      <ul>
        <li class="nav__home"><a href="/"${path === '/' ? ' aria-current="page"' : ''}>Home</a></li>
        ${menu(path, '/services/', 'Services', services, 'menu-services')}
        ${menu(path, '/industries/', 'Industries', industries, 'menu-industries')}
        ${plain(path, '/case-studies/', 'Our Work')}
        ${plain(path, '/about/', 'About')}
        ${plain(path, '/contact/', 'Contact')}
      </ul>
      <a class="btn btn--small" href="/contact/#inquiry">Discuss Your Project</a>
    </nav>
  </div>
</header>`;

const footer = () => `
<footer class="foot">
  <div class="wrap">
    <div class="foot__lead">
      <p class="foot__name">${mark()}<span>${site.name}</span></p>
      <p>Independent software engineering consultancy, founded and run by Jaskaran (Jay) Singh in San Jose, California.</p>
      <p class="foot__contact">${emailLink()}<br>${phoneLink()}</p>
    </div>
    <nav class="foot__nav" aria-label="Footer">
      <div><h2>Services</h2>${list(services.map((s) => `<a href="/services/${s.slug}/">${s.name}</a>`))}</div>
      <div><h2>Industries</h2>${list(industries.map((s) => `<a href="/industries/${s.slug}/">${s.name}</a>`))}</div>
      <div><h2>Company</h2>${list([['/', 'Home'], ['/case-studies/', 'Our Work'], ['/about/', 'About'], ['/capabilities/', 'Capability Statement'], ['/contact/', 'Contact']].map(([h, l]) => `<a href="${h}">${l}</a>`))}</div>
      <div id="accessibility"><h2>This website</h2>${list([['/accessibility/', 'Accessibility Statement'], ['/privacy/', 'Privacy']].map(([h, l]) => `<a href="${h}">${l}</a>`))}<p>Found a barrier? <a href="mailto:${site.email}?subject=Accessibility%20barrier">Email us about it</a>. We respond within 5 business days.</p></div>
    </nav>
    <p class="foot__legal">© 2026 Jaskaran Singh, doing business as ${site.name}</p>
  </div>
</footer>`;

export const crumbs = (trail) => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${trail.map(([h, l]) => (h ? `<li><a href="${h}">${l}</a></li>` : `<li aria-current="page">${l}</li>`)).join('')}</ol></nav>`;

export const pageHero = ({ trail, title, lede, actions = '', art = '', cls = '' }) => `
<section class="band band--night phero ${cls}"><div class="wrap phero__in">
  <div>${trail ? crumbs(trail) : ''}<h1>${title}</h1><p class="lede">${lede}</p>${actions ? `<p class="actions">${actions}</p>` : ''}</div>
  ${art ? `<div class="phero__art">${art}</div>` : ''}
</div></section>`;

export const closing = ({ title = "Let's discuss your next software project.", text = 'Tell us what the software does, what is going wrong, and who depends on it. Jay reads every inquiry.', label = 'Discuss Your Project', service = '' } = {}) => `
<section class="band band--blue closing"><div class="wrap closing__in"><div><h2>${title}</h2><p>${text}</p></div><p>${cta(label, service)}</p></div></section>`;

const org = {
  '@type': 'ProfessionalService', '@id': `${site.url}/#business`, name: site.name, url: `${site.url}/`, email: site.email, telephone: site.tel,
  image: `${site.url}/img/og.png`, description: 'Independent, founder-led software engineering consultancy for public agencies and growing businesses.',
  address: { '@type': 'PostalAddress', addressLocality: 'San Jose', addressRegion: 'CA', addressCountry: 'US' },
  founder: { '@type': 'Person', name: 'Jaskaran Singh', alternateName: 'Jay Singh', jobTitle: 'Founder and principal engineer' },
};
const schema = (p) => {
  const graph = [org];
  if (p.trail) graph.push({ '@type': 'BreadcrumbList', itemListElement: p.trail.map(([h, l], i) => ({ '@type': 'ListItem', position: i + 1, name: l.replace(/&amp;/g, '&'), item: site.url + (h || p.path) })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph.concat(p.schema || []) }).replace(/</g, '\\u003c');
};

export const page = (p) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${site.url}${p.path}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${site.url}${p.path}">
<meta property="og:image" content="${site.url}/img/og.png">
<meta property="og:image:alt" content="Jay's Software Solution. Modern software for organizations that depend on it.">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#071426">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="preload" href="/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/source-sans-3.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css">
<script src="/js/site.js" defer></script>
<script type="application/ld+json">${schema(p)}</script>
</head>
<body${p.bodyClass ? ` class="${p.bodyClass}"` : ''}>
${header(p.path)}
<main id="main">
${p.body}
</main>
${footer()}
</body>
</html>
`;
