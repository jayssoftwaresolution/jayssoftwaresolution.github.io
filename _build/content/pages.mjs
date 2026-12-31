// Everything that is not the homepage or the contact page.
import { hero, details, elevations, renovation, mark } from '../art.mjs';
import { site, cta, list, emailLink, barrierLink, pageHero, closing } from '../layout.mjs';
import { services, service } from './services.mjs';
import { industries } from './industries.mjs';
import { processBand, modelsBand, directory, shots } from './home.mjs';
import { municipalBand, pineShots, studyPath, demoUrl, disclosure } from './municipal.mjs';

const H = ['/', 'Home'];
const cols = (items, n) => `<div class="cols cols--${n}">${items.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`;

/* Services */
const problems = (s) => `<ul class="bigs">${s.problems.map((p) => `<li>${p}</li>`).join('')}</ul>`;
const works = (s) => `<dl class="works">${s.works.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`;

// One extra section for the pages that have something specific to show.
const extras = {
  'software-modernization': `
<section class="band band--navy"><div class="wrap split">
  <div>${renovation(2)}</div>
  <div class="stack"><h2>Start with a modernization assessment</h2><p class="lede">A fixed piece of work on one application, so you can decide with facts.</p>
  <ul class="ticks"><li>What the system does and who depends on it</li><li>Condition of the code, data, dependencies and hosting</li><li>Risks ranked by likelihood and effect</li><li>Options to keep, upgrade, replace or retire</li><li>A realistic order of work for the first stage</li></ul>
  <p class="actions">${cta('Request a Modernization Assessment', 'software-modernization')}</p></div>
</div></section>`,
  'vendor-transition': `
<section class="band band--navy"><div class="wrap split">
  <div class="stack"><h2>What do you control today?</h2><p class="lede">Check what your organization can reach right now, without asking the vendor.</p><p class="note">Nothing you check is stored or sent.</p></div>
  <div class="form"><fieldset class="check" id="control"><legend>We have our own access to:</legend>
    ${['The complete, current source code', 'The hosting or cloud account, as owner', 'The domain name registration', 'Database backups we have restored', 'Written release instructions', 'A list of every paid service the software uses'].map((t, i) => `<label><input type="checkbox" id="c${i}"><span>${t}</span></label>`).join('')}
  </fieldset><p id="control-result" role="status">Each item you cannot check is a good place for a transition to start.</p></div>
</div></section>`,
  'web-accessibility': `
<section class="band band--navy"><div class="wrap split">
  <h2>What this looks like in practice</h2>
  <div><p class="lede">For Romi Indian Beauty Salon in San Jose, we corrected alt text and heading order, removed symbols that screen readers read aloud, and checked each contrast warning against the real background.</p><p class="actions"><a class="btn" href="/case-studies/romi-indian-beauty-salon/">Read the Salon Case Study</a></p></div>
</div></section>`,
};

const servicePage = (s) => {
  const trail = [H, ['/services/', 'Services'], ['', s.name]];
  return {
    path: `/services/${s.slug}/`, title: s.title, description: s.description, trail,
    schema: [
      { '@type': 'Service', name: s.name.replace('&amp;', '&'), description: s.description, provider: { '@id': `${site.url}/#business` }, url: `${site.url}/services/${s.slug}/` },
      { '@type': 'FAQPage', mainEntity: s.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
    body: `
${pageHero({ trail, title: s.h1, lede: s.lede, actions: cta(s.cta, s.slug), art: details[s.slug]() })}
<section class="band"><div class="wrap split"><h2>${s.problemsTitle}</h2>${problems(s)}</div></section>
<section class="band band--paper"><div class="wrap"><div class="head"><h2>What we deliver</h2><p class="lede">Take one of these on its own or combine them. Scope is agreed in writing before work begins.</p></div>${works(s)}</div></section>
<section class="band"><div class="wrap"><div class="head"><h2>Our approach</h2></div><ol class="cols cols--4">${s.approach.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></section>
${extras[s.slug] || ''}
<section class="band ${extras[s.slug] ? '' : 'band--navy'}"><div class="wrap"><div class="head"><h2>What you can expect from it</h2></div>${cols(s.benefits, 3)}</div></section>
<section class="band band--paper"><div class="wrap"><div class="head"><h2>Common questions</h2></div>${cols(s.faqs, 3)}</div></section>
<section class="band"><div class="wrap split">
  <div class="stack"><h2>Relevant technologies</h2><ul class="tags">${s.tech.map((t) => `<li>${t}</li>`).join('')}</ul></div>
  <div class="stack"><h2>Related services</h2><ul class="related">${s.related.map((r) => `<li><a class="more" href="/services/${r}/">${service(r).name}</a></li>`).join('')}</ul></div>
</div></section>
${closing({ title: 'Talk it through with the engineer who would lead it.', text: 'Describe the system and what is getting in the way. You will hear back from Jay directly.', label: s.cta, service: s.slug })}`,
  };
};

const servicesIndex = {
  path: '/services/', title: 'Software Engineering Services | San Jose Software Consulting',
  description: 'Software modernization, custom development, automation, AWS and DevOps, accessibility, testing, vendor transition and managed support, led by a senior engineer.',
  trail: [H, ['', 'Services']],
  get body() { return `
${pageHero({ trail: this.trail, title: 'Software engineering services', lede: 'Eight services that cover the life of a system: building it, improving it, testing it, running it and taking it over from someone else.', actions: cta('Discuss Your Project'), art: hero() })}
<section class="band"><div class="wrap"><h2 class="vh">All services</h2><ul class="offers">${services.map((s) => `<li class="offer">${details[s.slug]()}<h3>${s.name}</h3><p>${s.home || s.short}</p><a class="more" href="/services/${s.slug}/">Explore ${s.name}</a></li>`).join('')}</ul></div></section>
<section class="band band--paper"><div class="wrap split"><h2>Not sure where to start?</h2><div><p class="lede">Start with a technical assessment of one system. You receive a written review of its condition, the main risks, and options in priority order. It is yours to use with us, your own staff or another supplier.</p><p class="actions">${cta('Ask About an Assessment')}</p></div></div></section>
${modelsBand('')}
${closing()}`; },
};

/* Industries */
const needs = (i) => `<div class="head"><h2>Common situations and how we help</h2></div><table class="schedule"><thead><tr><th scope="col">Situation</th><th scope="col">How we help</th></tr></thead><tbody>${i.needs.map(([a, b, s]) => `<tr><th scope="row">${a}</th><td>${b}<br><a class="more" href="/services/${s}/">${service(s).name}</a></td></tr>`).join('')}</tbody></table>`;

const governmentBody = `
<section class="band band--navy"><div class="wrap split">
  <div class="stack"><h2>The federal web accessibility dates</h2><p class="lede">The Department of Justice rule under Title II of the ADA sets WCAG 2.1 Level AA as the standard for state and local government websites and mobile apps.</p><p class="note">In April 2026 the Department extended both dates by one year. This is general information, not legal advice. Check the <a href="https://www.ada.gov/title-ii-web-rule/">ADA.gov page on the Title II web rule</a> for the current status.</p></div>
  <table class="schedule"><caption>Compliance dates as of December 2026</caption><thead><tr><th scope="col">Public entity</th><th scope="col">Date</th></tr></thead><tbody>
    <tr><th scope="row">Population of 50,000 or more</th><td>April 26, 2027</td></tr>
    <tr><th scope="row">Population under 50,000</th><td>April 26, 2028</td></tr>
    <tr><th scope="row">Special district governments</th><td>April 26, 2028</td></tr></tbody></table>
</div></section>
<section class="band"><div class="wrap"><div class="head"><h2>Built to be handed over</h2><p class="lede">Public software should outlast any one supplier, including this one.</p></div>
${cols([
    ['Accessibility', 'Tested by tool and by hand, with a public statement and a way to report barriers.'],
    ['Documentation', 'Architecture, release and recovery steps written for the next engineer, not only for us.'],
    ['Knowledge transfer', 'Working sessions with your staff, with notes you keep.'],
    ['Maintenance and support', 'A written agreement that states hours, contacts and response expectations.'],
    ['Ownership', 'Code, accounts, domains and data held in the agency’s name.'],
    ['Progress you can see', 'Regular demonstrations of working software, tied to milestones you can verify.'],
  ], 3)}</div></section>
${municipalBand()}
<section class="band"><div class="wrap split">
  <div class="stack"><h2>Contracting information</h2><p>We publish only what is verified. We have not yet published public-sector client work. The municipal platform above is a demonstration, not a contract. This site does not claim any government certification, registration or set-aside status. Please confirm current registration and insurance details with us for your solicitation.</p><p class="actions"><a class="btn" href="/capabilities/">View the Capability Statement</a></p></div>
  <dl class="rows"><div><dt>Business</dt><dd>${site.name}</dd></div><div><dt>Structure</dt><dd>Sole proprietorship. Jaskaran Singh, doing business as ${site.name}</dd></div><div><dt>Staffing</dt><dd>Led by Jay Singh. Any subcontractors are U.S.-based and identified to the agency in advance.</dd></div><div><dt>Service area</dt><dd>San Jose and the Bay Area in person, and remote work beyond it</dd></div><div><dt>Contact</dt><dd>${emailLink()}</dd></div></dl>
</div></section>`;

const industryPage = (i) => {
  const trail = [H, ['/industries/', 'Industries'], ['', i.name]];
  return {
    path: `/industries/${i.slug}/`, title: i.title, description: i.description, trail,
    body: `
${pageHero({ trail, title: i.h1, lede: i.lede, actions: cta('Discuss Your Project'), art: elevations[i.art]() })}
<section class="band"><div class="wrap">${needs(i)}</div></section>
${i.slug === 'government' ? governmentBody : `
<section class="band band--navy"><div class="wrap"><div class="split split--even">${i.sections.map(([t, l]) => `<div class="stack"><h2>${t}</h2>${list(l, 'ticks')}</div>`).join('')}</div><p class="aside">${i.closingNote}</p></div></section>
<section class="band"><div class="wrap"><div class="head"><h2>Common questions</h2></div>${cols(i.questions, 3)}</div></section>`}
${closing()}`,
  };
};

const industriesIndex = {
  path: '/industries/', title: 'Industries We Serve | Public Sector, Utilities and Business',
  description: 'Software consulting for public agencies, energy and utility organizations, and established small and medium-sized businesses.',
  trail: [H, ['', 'Industries']],
  get body() { return `
${pageHero({ trail: this.trail, title: 'Industries we serve', lede: 'Different organizations, similar trouble: essential software, a small technical team, and nobody with the time to look after it properly.' })}
<section class="band"><div class="wrap"><h2 class="vh">Industry pages</h2><ul class="cols cols--3 tall">${industries.map((i) => `<li>${elevations[i.art]()}<h3>${i.name}</h3><p>${i.home}</p><a class="more" href="/industries/${i.slug}/">See ${i.name}</a></li>`).join('')}</ul></div></section>
<section class="band band--paper"><div class="wrap split"><h2>Where our experience comes from</h2><div><p class="lede">These are the industries we aim to serve. Our published client work to date is with a small business in San Jose.</p><p>Founder Jay Singh also brings about 10 years of professional software engineering experience from earlier roles. We keep the two separate, so you always know whether you are reading about a client project or prior employment.</p><p><a class="more" href="/case-studies/">See our client work</a></p></div></div></section>
${closing()}`; },
};

/* Work */
const work = {
  path: '/case-studies/', title: "Our Work and Case Studies | Jay's Software Solution",
  description: 'Client work by Jay’s Software Solution, including the Romi Indian Beauty Salon website in San Jose: design, booking, hosting and accessibility.',
  trail: [H, ['', 'Our Work']],
  get body() { return `
${pageHero({ trail: this.trail, title: 'Our work', lede: 'We publish client work only with facts we can stand behind. That makes this a short page for now: one client project and one clearly labelled demonstration.' })}
<section class="band"><div class="wrap split split--wide">${shots()}<div class="stack"><h2>Romi Indian Beauty Salon</h2><p class="lede">A family-owned San Jose salon whose whole website we have managed since April 2022, including an accessibility review and repair in December 2026.</p><p class="actions"><a class="btn" href="/case-studies/romi-indian-beauty-salon/">Read the Salon Case Study</a></p></div></div></section>
<section class="band band--paper"><div class="wrap split split--wide">${pineShots('lazy')}<div class="stack"><h2>Municipal website platform (demonstration)</h2><p class="lede">A working WordPress platform for towns, cities and counties, shown on the fictional Town of Pine Valley.</p><p class="note">${disclosure}</p><p class="actions"><a class="btn" href="${studyPath}">Read the Platform Case Study</a><a class="btn btn--ghost" href="${demoUrl}">Open the Live Demo</a></p></div></div></section>
<section class="band"><div class="wrap split"><h2>How to judge us beyond one case study</h2>${list(['Ask Jay technical questions in the first conversation.', 'Start with a small, fixed assessment and review the written result.', 'Inspect this website. It is hand-built, tested for accessibility and free of trackers.', 'Read the <a href="/accessibility/">accessibility statement</a>, which says what was tested and what was not.'], 'bigs')}</div></section>
${closing()}`; },
};

/* About */
const about = {
  path: '/about/', title: "About Jay Singh, Founder | Jay's Software Solution",
  description: 'Jaskaran (Jay) Singh founded Jay’s Software Solution in San Jose, CA: a consultancy where the engineer you meet leads your project from start to finish.',
  trail: [H, ['', 'About']],
  get body() { return `
${pageHero({ trail: this.trail, title: 'One lead engineer, fully accountable.', lede: 'Jay’s Software Solution is an independent consultancy in San Jose, California, founded and run by Jaskaran (Jay) Singh.' })}
<section class="band"><div class="wrap split"><div class="prose">
  <h2>Background</h2>
  <p>Jay has about 10 years of professional software engineering experience, including work at Apple, Meta, Google and PayPal, some of it in contract roles. That experience covers complex production software and hands-on technical leadership.</p>
  <p class="note">This describes previous professional experience. Those companies are not clients, partners or endorsers of Jay’s Software Solution.</p>
  <h2>Why stay small</h2>
  <p>In a large project team, the people who sell the work, plan it and build it are often different people. Details get lost between them. Here the engineer who hears your problem leads the work on it until it is solved.</p>
  <p>The limits are real too. When a project needs more capacity or a second pair of eyes, Jay brings in independent engineers and testers based in the U.S. They are not employees of the consultancy, and you will know who they are before they start. We also keep documentation current, so another engineer could step in.</p>
</div>${directory('h2')}</div></section>
<section class="band band--paper"><div class="wrap"><div class="head"><h2>What you can hold us to</h2></div>${cols([
    ['Plain answers', 'If a smaller fix or an off-the-shelf product would serve you better, we will say so.'],
    ['Your accounts, your code', 'Repositories, hosting and domains are set up in your organization’s name.'],
    ['Accessible by default', 'Accessibility is part of the work from the start, not an extra line on the estimate.'],
    ['Tested changes', 'Important behavior is checked before release, by automated tests where they make sense.'],
    ['No surprises in scope', 'What is included, what is not, and what it costs are written down before work starts.'],
    ['Claims you can check', 'This site lists no clients, certifications or results that we cannot support.'],
  ], 3)}</div></section>
${processBand()}
${closing()}`; },
};

/* Accessibility */
const accessibility = {
  path: '/accessibility/', title: "Accessibility Statement | Jay's Software Solution",
  description: 'How this website is built and tested for accessibility, what has not been tested yet, and how to report a barrier.',
  trail: [H, ['', 'Accessibility Statement']],
  get body() { return `
${pageHero({ trail: this.trail, title: 'Accessibility statement', lede: 'We want everyone to be able to read this site and contact us. If something gets in your way, we want to know.' })}
<section class="band"><div class="wrap split split--wide"><div class="prose">
  <h2>Our target</h2>
  <p>This website targets the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA. It uses no accessibility overlay, widget or plug-in.</p>
  <h2>How it was tested</h2>
  <ul>
    <li>Automated scans of every page with axe-core, at desktop, tablet and phone widths, and with Lighthouse</li>
    <li>Keyboard checks of the skip link, menus, forms, tab order and focus visibility</li>
    <li>Layout checks at 320 pixels wide, the same width as 400% zoom on a 1280-pixel screen</li>
    <li>Contrast checks on text, buttons and form borders</li>
    <li>A check that animation stops when reduced motion is turned on</li>
  </ul>
  <p>Last tested December 2026. Automated tools find only some accessibility problems, so these results are not proof of full conformance.</p>
  <h2>Known limitations</h2>
  <p>We know of no barriers on this site at the moment. This version has not yet had a full review with a screen reader. If a problem is found, it will be listed here until it is fixed.</p>
</div><div class="directory stack"><h2>Report a barrier</h2>
  <p>Tell us which page you were on and what happened. If you can, mention the browser or assistive technology you use.</p>
  <p>${barrierLink('Email us about a barrier')}</p>
  <p>We will respond within 5 business days.</p></div>
</div></section>`; },
};

/* Privacy */
const privacy = {
  path: '/privacy/', title: "Privacy | Jay's Software Solution",
  description: 'This website uses no cookies, analytics or trackers. What happens when you visit and when you contact us.',
  trail: [H, ['', 'Privacy']],
  get body() { return `
${pageHero({ trail: this.trail, title: 'Privacy', lede: 'This site sets no cookies and has no analytics, advertising or tracking scripts.' })}
<section class="band"><div class="wrap prose">
  <h2>When you visit</h2>
  <p>The site is hosted on GitHub Pages. GitHub may log technical information, such as your IP address, for security purposes. Its practices are described in the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub General Privacy Statement</a>. Fonts, images and scripts are served from this site, not from other companies.</p>
  <h2>When you use the inquiry form</h2>
  <p>The form runs in your browser. It writes an email and opens it in your own email app. Nothing is sent until you send that email, and this website does not store what you type.</p>
  <h2>When you email us</h2>
  <p>We use your contact details and message to reply to you and discuss your project. We do not sell them or add you to a mailing list. Email is handled by Google’s Gmail service.</p>
  <p>You can ask us to delete your correspondence by writing to ${emailLink()}. We may need to keep some records where the law or a contract requires it.</p>
  <h2>Links to other sites</h2>
  <p>Other websites, including those of our clients, have their own privacy practices.</p>
  <p class="note">Last updated December 2026.</p>
</div></section>`; },
};

/* Capability statement: prints on one letter page */
const capabilities = {
  path: '/capabilities/', title: "Capability Statement | Jay's Software Solution",
  description: 'Printable capability statement for public agencies: core competencies, differentiators, experience, service area and contact details.',
  trail: [H, ['', 'Capability Statement']], bodyClass: 'is-capstat',
  get body() { return `
${pageHero({ trail: this.trail, title: 'Capability statement', lede: 'A one-page summary for procurement files.', actions: '<button class="btn" type="button" data-print hidden>Print or Save as PDF</button>' })}
<section class="band"><div class="wrap capstat">
  <div class="capstat__head"><p class="foot__name">${mark()}<span>${site.name}</span></p><p>Capability Statement</p></div>
  <div>
    <section><h2>Overview</h2><p>Independent, founder-led software engineering consultancy in San Jose, California. We modernize, build, test and support software and accessible websites for public agencies and established businesses.</p></section>
    <section><h2>Core competencies</h2>${list([
      '<strong>Software modernization:</strong> assessment, Python and Django upgrades, database migration, characterization testing',
      '<strong>Custom software:</strong> portals, internal tools, dashboards, APIs and integrations',
      '<strong>Websites and accessibility:</strong> WCAG assessments, hands-on remediation, accessible CMS websites',
      '<strong>Cloud and DevOps:</strong> AWS architecture, CI/CD, infrastructure as code, monitoring, backup planning',
      '<strong>Automation:</strong> document processing, reporting and approval workflows with human review',
      '<strong>Software testing:</strong> regression, Playwright browser and visual testing, release validation',
      '<strong>Vendor transition:</strong> due diligence, knowledge transfer, continuity planning',
      '<strong>Managed support:</strong> maintenance, dependency updates, documentation, staff training'], 'ticks')}</section>
    <section><h2>Differentiators</h2>${list([
      'Direct access to the senior engineer who leads the work, with no offshoring',
      'Accessibility problems fixed in the code and content, never covered with an overlay',
      'Incremental delivery with regular demonstrations of working software',
      'Code, accounts and documentation kept in the agency’s control'], 'ticks')}</section>
    <section><h2>Documentation and knowledge transfer</h2><p>Projects include architecture notes, release and recovery steps, and working sessions with agency staff. Maintenance and support are available under a written agreement.</p></section>
  </div>
  <aside aria-label="Business details">
    <div><h2>Relevant experience</h2><p>Founder and principal engineer Jaskaran (Jay) Singh has about 10 years of professional software engineering experience, including work at Apple, Meta, Google and PayPal, some of it in contract roles.</p><p>This is prior professional experience. Those companies are not clients or endorsers of this business.</p></div>
    <div><h2>Client work</h2><p>Romi Indian Beauty Salon, San Jose. Website design, booking integration, hosting management, accessibility remediation and ongoing updates since April 2022.</p></div>
    <div><h2>Business information</h2><dl class="rows">
      <div><dt>Legal structure</dt><dd>Sole proprietorship. Jaskaran Singh, DBA ${site.name}</dd></div>
      <div><dt>Service area</dt><dd>San Jose and the Bay Area in person; remote beyond it</dd></div>
      <div><dt>Staffing</dt><dd>Founder-led. Any subcontractors are U.S.-based and identified in advance.</dd></div>
      <div><dt>Registrations</dt><dd>None claimed here. Contact us to confirm current status.</dd></div>
      <div><dt>Contact</dt><dd>Jay Singh, founder<br>${emailLink()}</dd></div>
      <div><dt>Website</dt><dd><a href="/">jayssoftwaresolution.github.io</a></dd></div>
    </dl></div>
  </aside>
</div></section>
${closing({ title: 'Preparing a solicitation?', text: 'Send us the scope or a request for information, and Jay will tell you plainly whether it is a fit.' })}`; },
};

const notFound = {
  path: '/404.html', file: '404.html', noindex: true, title: "Page Not Found | Jay's Software Solution",
  description: 'The page you were looking for is not here.',
  body: pageHero({ title: 'That page is not here.', lede: 'The address may be mistyped, or the page may have moved. These links cover most of the site.', actions: '<a class="btn" href="/">Go to the Homepage</a><a class="btn btn--ghost" href="/services/">See Our Services</a><a class="btn btn--ghost" href="/contact/">Contact Us</a>', art: renovation(0) }),
};

export const pages = [servicesIndex, ...services.map(servicePage), industriesIndex, ...industries.map(industryPage), work, about, capabilities, accessibility, privacy, notFound];
