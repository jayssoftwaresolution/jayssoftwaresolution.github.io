import { hero, renovation, elevations, details } from '../art.mjs';
import { cta, emailLink } from '../layout.mjs';
import { services, service } from './services.mjs';
import { inquiry } from './contact.mjs';
import { municipalBand } from './municipal.mjs';

const featured = services.filter((s) => s.home);
const link = (slug, label) => `<a class="more" href="/services/${slug}/">${label || service(slug).name}</a>`;

const pains = [
  ['Your existing software is becoming difficult to maintain.', 'software-modernization'],
  ['Your organization depends on a single external vendor.', 'vendor-transition'],
  ['Nobody fully understands how your application works.', 'software-modernization'],
  ['Employees spend hours moving information between systems.', 'ai-automation'],
  ['Software updates regularly disrupt operations.', 'software-testing'],
  ['Your website is difficult to use or inaccessible.', 'web-accessibility'],
  ['Your infrastructure is expensive and difficult to manage.', 'cloud-devops'],
  ['You need engineering expertise without hiring a full-time team.', 'managed-support'],
];
const stages = [
  ['Survey', ['Understand existing business processes', 'Document critical software behavior']],
  ['Brace', ['Establish automated regression tests', 'Prioritize technical risks']],
  ['Replace', ['Modernize components incrementally', 'Validate changes before deployment']],
  ['Hand over', ['Establish maintainable documentation', 'Agree on ongoing support']],
];
const process = [
  ['01', 'Discovery', 'Understand the organization, its stakeholders and its business objectives.'],
  ['02', 'Assessment', 'Evaluate existing systems, technical risks and opportunities.'],
  ['03', 'Planning', 'Define deliverables, milestones, costs and success criteria.'],
  ['04', 'Implementation', 'Deliver software in increments, with regular demonstrations and testing.'],
  ['05', 'Ongoing Support', 'Provide maintenance, monitoring, training and continuous improvement.'],
];
export const processBand = () => `
<section class="band band--night"><div class="wrap">
  <div class="head"><h2>How we work</h2><p class="lede">Five steps, with a decision point after each one. You can stop after the assessment and keep everything it produced.</p></div>
  <ol class="process">${process.map(([n, t, d]) => `<li><b aria-hidden="true">${n}</b><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
</div></section>`;

const models = [
  ['Fixed-scope projects', 'A defined result, delivered against agreed milestones.', 'the outcome is clear and you need a firm scope for budgeting or procurement.'],
  ['Technical assessments', 'A written review of one system, with risks and options in priority order.', 'you need facts before committing to a larger project or a new vendor.'],
  ['Ongoing maintenance agreements', 'Monthly upkeep, fixes and planning for software already in use.', 'the software matters every day and nobody is assigned to look after it.'],
  ['Fractional engineering leadership', 'Part-time senior guidance on architecture, vendors, hiring and priorities.', 'you have developers or vendors, but no senior engineer on your side of the table.'],
];
export const modelsBand = (cls = 'band--paper') => `
<section class="band ${cls}"><div class="wrap">
  <div class="head"><h2>Four ways to work together</h2><p class="lede">When in doubt, start with an assessment. It is useful on its own and makes the next estimate more reliable.</p></div>
  <ul class="cols cols--4 ${cls ? 'cols--boxed' : ''}">${models.map(([t, d, w]) => `<li><h3>${t}</h3><p>${d}</p><p><strong>Choose this when</strong> ${w}</p></li>`).join('')}</ul>
</div></section>`;

export const directory = (H = 'h3') => `
<div class="directory"><${H}>How your project is staffed</${H}>
<dl>${[
    ['Led by Jay Singh', 'Jay plans the work, makes the technical decisions and is your contact from start to finish.'],
    ['More hands when needed', 'For larger projects, Jay brings in trusted independent engineers and testers, all based in the U.S.'],
    ['No surprises', 'You will know who is joining, and what they will do, before they start.'],
    ['One person accountable', 'Jay reviews the work and stands behind all of it.'],
  ].map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div>`;

export const home = {
  path: '/', title: "Software Consulting in San Jose, CA | Jay's Software Solution",
  description: 'Independent software engineering consultancy in San Jose, CA. Legacy modernization, custom software, automation, AWS, accessibility and support for public agencies and businesses.',
  schema: [{ '@type': 'WebSite', url: 'https://jayssoftwaresolution.github.io/', name: "Jay's Software Solution" }],
  body: `
<section class="band band--night hero"><div class="wrap hero__in">
  <div class="hero__text">
    <p class="hero__kicker">Independent software engineering consultancy · San Jose, CA</p>
    <h1>Modern software for organizations that depend on it.</h1>
    <p class="lede">We help public agencies and growing businesses modernize aging software, automate operations and build reliable digital services.</p>
    <p class="actions">${cta('Discuss Your Project')}<a class="btn btn--ghost" href="/case-studies/">Explore Our Work</a></p>
  </div>
  <div class="hero__art">${hero()}</div>
</div></section>

<section class="band"><div class="wrap split">
  <div>
    <h2 class="vh">Experience behind the work</h2>
    <p class="creds__say">About 10 years of software engineering, including work at Apple, Meta, Google and PayPal.</p>
    <p class="note">This is founder Jay Singh’s previous professional experience, including contract roles. These companies are not clients, partners or endorsers of Jay’s Software Solution.</p>
  </div>
  <dl class="facts">
    <div><dt>Founder-led delivery</dt><dd>The person who scopes your project also leads it.</dd></div>
    <div><dt>Direct access</dt><dd>You talk to a senior engineer, not an account manager.</dd></div>
    <div><dt>Production experience</dt><dd>Years of work on complex software that people use every day.</dd></div>
    <div><dt>Based in San Jose</dt><dd>Available to organizations in the Bay Area and remotely beyond it.</dd></div>
  </dl>
</div></section>

<section class="band band--joined" id="services"><div class="wrap">
  <div class="head"><h2>What we do</h2><p class="lede">Engineering for software that already matters, and for the new software you need next.</p></div>
  <ul class="offers">${featured.map((s) => `<li class="offer">${details[s.slug]()}<h3>${s.name}</h3><p>${s.home}</p><ul class="ticks">${s.outcomes.map((o) => `<li>${o}</li>`).join('')}</ul>${link(s.slug, `Explore ${s.name}`)}</li>`).join('')}</ul>
  <div class="also">
    <div><h3>Leaving a software vendor?</h3><p>Recover your code, accounts and knowledge, and keep the system running through the change.</p>${link('vendor-transition', 'See how a vendor transition works')}</div>
    <div><h3>Updates that keep breaking things?</h3><p>Put automated tests around the tasks you cannot afford to lose, then change the software with confidence.</p>${link('software-testing', 'Explore automated software testing')}</div>
  </div>
</div></section>

<section class="band band--paper"><div class="wrap split">
  <div class="stack"><h2>Does any of this sound familiar?</h2><p class="lede">These are common reasons to bring in an independent engineer. Each one has a practical place to start.</p></div>
  <ul class="pains">${pains.map(([t, s]) => `<li><span>${t}</span>${link(s)}</li>`).join('')}</ul>
</div></section>

<section class="band band--navy"><div class="wrap">
  <div class="head"><h2>Modernize your software without disrupting your business.</h2><p class="lede">You would not close city hall to replace its wiring. Software can be renovated the same way: braced first, then replaced piece by piece while people keep working inside.</p></div>
  <ol class="stages">${stages.map(([t, items], i) => `<li>${renovation(i)}<h3>${t}</h3><ul class="ticks">${items.map((x) => `<li>${x}</li>`).join('')}</ul></li>`).join('')}</ol>
  <div class="split offer-line"><p class="lede">Start with a software modernization assessment: a written review of one application, its risks, and a realistic order of work.</p><p class="actions">${cta('Request a Modernization Assessment', 'software-modernization')}</p></div>
</div></section>

<section class="band"><div class="wrap split">
  <div class="stack">
    <h2>Ready to take control of your software?</h2>
    <p class="lede">We help organizations move away from an existing software vendor and keep long-term control of their applications.</p>
    <p>The work starts with technical due diligence. It ends when your organization holds everything needed to run, change and support the software, with or without us.</p>
    <p class="actions">${cta('Discuss a Vendor Transition', 'vendor-transition')}</p>
  </div>
  <table class="schedule">
    <caption>What you should hold when the transition is done</caption>
    <thead><tr><th scope="col">Work</th><th scope="col">What you keep</th></tr></thead>
    <tbody>${[
      ['Source code assessment', 'A complete repository in your account, proven to build'],
      ['Infrastructure assessment', 'A list of every account, server and renewal date'],
      ['Knowledge transfer', 'Written answers from the outgoing vendor'],
      ['Documentation', 'Architecture, release and recovery guides'],
      ['Deployment automation', 'A release process your organization controls'],
      ['Maintenance planning', 'A prioritized plan for the months after handover'],
      ['Operational continuity', 'An agreed cutover date with a tested fallback'],
      ['Ongoing engineering support', 'An engineer to turn to, if you want one'],
    ].map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody>
  </table>
</div></section>

<section class="band band--paper"><div class="wrap">
  <div class="head"><h2>Who we work for</h2><p class="lede">Organizations where software supports the work, and where there is rarely a large engineering team to look after it.</p></div>
  <ul class="sectors">
    ${[['government', 'Government and public agencies', 'Permit and records systems past their support date, public forms that cannot be completed with a keyboard, and knowledge held only by a vendor.', '/industries/government/', 'Government services'],
      ['energy', 'Energy and utilities', 'Program data spread across spreadsheets, reports assembled by hand, and background jobs that fail without anyone being told.', '/industries/energy-utilities/', 'Energy and utility services'],
      ['business', 'Small and medium-sized businesses', 'Booking and accounting that do not talk to each other, an aging custom application, or a website nobody can update.', '/industries/small-business/', 'Small business services'],
      ['professional', 'Professional services', 'Client intake by email, documents in too many places, and deadlines tracked in one person’s calendar.', '/services/ai-automation/', 'Automation for offices']]
    .map(([a, t, d, h, l]) => `<li>${elevations[a]()}<div class="sectors__text"><h3>${t}</h3><p>${d}</p><a class="more" href="${h}">${l}</a></div></li>`).join('')}
  </ul>
  <p class="note">These are the industries we aim to serve. Our published client work to date is with a small business in San Jose. Our municipal platform, shown below, is a demonstration rather than client work.</p>
</div></section>

${municipalBand()}

<section class="band" id="case-study"><div class="wrap split split--wide">
  ${shots('lazy')}
  <div class="stack">
    <h2>A salon website, managed since 2022</h2>
    <p class="lede">Romi Indian Beauty Salon is a family-owned business in San Jose. We run its entire website, from design and online booking to domain, hosting and accessibility.</p>
    <ul class="ticks"><li>Squarespace design, build and ongoing updates</li><li>Online booking through Square Appointments</li><li>Accessibility barriers fixed in the site itself, without an overlay</li></ul>
    <p class="actions"><a class="btn" href="/case-studies/romi-indian-beauty-salon/">Read the Salon Case Study</a></p>
  </div>
</div></section>

${processBand()}

<section class="band"><div class="wrap split">
  <div class="stack">
    <h2>Work directly with the engineer responsible for your project.</h2>
    <p class="lede">Jaskaran (Jay) Singh is the founder and principal engineer. Jay has about a decade of professional software engineering experience, including hands-on technical leadership and maintaining production applications.</p>
    <p>Larger firms can offer more people. This consultancy offers one accountable lead in San Jose who answers your questions, works on your project and stands behind the result. Nothing is sent offshore, and you are never passed to an account manager.</p>
    <p><a class="more" href="/about/">More about Jay and how the consultancy works</a></p>
  </div>
  ${directory()}
</div></section>

${modelsBand()}

<section class="band band--navy" id="contact"><div class="wrap split">
  <div class="stack">
    <h2>Let’s discuss your next software project.</h2>
    <p class="lede">Describe the situation in your own words. A rough idea is enough to begin.</p>
    <p class="direct">${emailLink()}<br>San Jose, California</p>
  </div>
  ${inquiry('h3')}
</div></section>`,
};

export function shots(loading = 'eager') {
  return `<div class="shots"><img class="shots__wide" src="/img/romi-desktop.webp" srcset="/img/romi-desktop-720.webp 720w, /img/romi-desktop.webp 1440w" sizes="(min-width: 62rem) 46vw, 80vw" width="1440" height="900" loading="${loading}" alt="Romi Indian Beauty Salon homepage, with a Book Appointment button and the heading Eyebrow Threading, Facials and Henna in San Jose."><img class="shots__phone" src="/img/romi-phone.webp" width="390" height="780" loading="${loading}" alt="The same homepage on a phone."></div>`;
}
