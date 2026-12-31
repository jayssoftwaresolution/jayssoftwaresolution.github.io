// The Pine Valley municipal platform: a self-funded demonstration, not client work.
// Every figure here comes from the platform repository's test results and docs. Update them together.

export const demoUrl = 'https://jayssoftwaresolutions.wpcomstaging.com/';
export const studyPath = '/case-studies/municipal-platform/';

export function pineShots(loading = 'eager') {
  return `<div class="shots"><img class="shots__wide" src="/img/pinevalley-home-desktop.webp" srcset="/img/pinevalley-home-desktop-720.webp 720w, /img/pinevalley-home-desktop.webp 1440w" sizes="(min-width: 62rem) 46vw, 80vw" width="1440" height="900" loading="${loading}" alt="Homepage of the fictional Town of Pine Valley. A yellow banner at the top says it is a demonstration website and not a real government. Below it are the main menu, a mountain photo and a search box."><img class="shots__phone" src="/img/pinevalley-home-phone.webp" width="390" height="780" loading="${loading}" alt="The same homepage on a phone, with the demonstration banner, a Menu button and the search box."></div>`;
}

const figure = (name, alt, caption) => `<figure class="shot"><img src="/img/pinevalley-${name}.webp" srcset="/img/pinevalley-${name}-720.webp 720w, /img/pinevalley-${name}.webp 1440w" sizes="(min-width: 62rem) 50vw, 90vw" width="1440" height="900" loading="lazy" alt="${alt}"><figcaption>${caption}</figcaption></figure>`;

export const disclosure = 'Pine Valley is a fictional town. This is a demonstration we built and paid for ourselves. It is not client work, and no government uses the platform yet.';

export const municipalStudy = {
  slug: 'municipal-platform', client: 'Municipal Website Platform', image: pineShots,
  title: "Municipal Website Platform Demonstration | Jay's Software Solution",
  description: 'A working WordPress platform for town, city and county websites, shown on the fictional Town of Pine Valley. How it works, how it was tested, and what is not done yet.',
  h1: 'A website platform for towns, cities and counties',
  lede: `${disclosure} <a href="${demoUrl}">Open the live demonstration</a>.`,
  facts: [
    ['Project type', 'Self-funded demonstration. Not client work'],
    ['The town', 'Fictional. Its people, phone numbers, meetings and documents are made up'],
    ['Built', 'December 2026'],
    ['Our role', 'Design, development, testing, documentation and hosting setup'],
    ['Technologies', 'WordPress 7.2, PHP, MariaDB, Docker, Playwright, axe-core, Lighthouse, GitHub Actions'],
    ['Live demo', `<a href="${demoUrl}">Town of Pine Valley demonstration</a>`],
  ],
  sections: [
    ['Why we built it', `<p>Towns are rebuilding their websites. Many now publish requests for proposals that ask for WCAG 2.1 Level AA, the standard in the Department of Justice rule under Title II of the ADA. Small towns also need a site that a clerk can update without a developer.</p><p>We had no municipal client to point to, so we built a working platform first. An evaluation committee can open it, click through it and ask to see the staff screens, instead of relying on our description.</p>`],
    ['What residents can do', `<ul><li>Find the common tasks on the homepage: pay a bill, find a meeting, report a problem</li><li>Find meetings by year, governing body or date, with agendas, minutes and a calendar file</li><li>Search a document library where every file has a permanent link, its type and size, and its accessibility review status</li><li>See emergency alerts at the top of every page until their end time</li><li>Send a contact message, report a concern or report an accessibility barrier, using forms that explain errors and refuse card and Social Security numbers</li><li>Use the menus on a phone and with a keyboard, and use the site with JavaScript turned off</li></ul>${figure('meetings-desktop', 'The Pine Valley meetings page, with filters for keyword, upcoming or past, governing body, date range and year, and a list of meetings with agenda links.', 'The meetings page. Filters work without JavaScript.')}`],
    ['What town staff do', `<p>Staff sign in to a dashboard of everyday tasks, such as <q>Add a meeting and agenda</q> or <q>Publish an emergency alert</q>. Each task is a form that asks for the facts and builds the public page from them, so the layout stays consistent.</p><ul><li>Four roles: Administrator, Town Clerk, Department Editor and Content Contributor. Department Editors can change only their own department</li><li>A record with missing details is saved as a draft, with a message that says what is missing</li><li>Replacing a document keeps its link and keeps the old version, with a note of what changed</li><li>Alerts, events and job openings take themselves down on the date staff choose</li><li>The editor warns about missing image descriptions, skipped headings and vague link text</li></ul>${figure('staff-dashboard', 'The staff dashboard for a town clerk, with buttons such as Publish an emergency alert, Add a meeting and agenda, Add a community event and Post a public notice.', 'What a town clerk sees after signing in.')}<p>A two-minute recorded walkthrough of the staff screens is available on request.</p>`],
    ['How it was tested', `<table class="schedule"><caption>Results on our test copy of the platform</caption><thead><tr><th scope="col">Check</th><th scope="col">Result</th></tr></thead><tbody>
      <tr><th scope="row">Browser tests of staff tasks, permissions, accessibility, links and forms (Playwright)</th><td>81 passed, December 30, 2026</td></tr>
      <tr><th scope="row">PHP unit and integration tests</th><td>29 passed, December 30, 2026</td></tr>
      <tr><th scope="row">Automated accessibility rules for WCAG 2.0 to 2.2, A and AA (axe-core)</th><td>No violations on 32 public pages, sample records and staff screens</td></tr>
      <tr><th scope="row">Lighthouse, simulated phone on a slow connection</th><td>100 for performance and accessibility on five key pages, December 17, 2026. Laboratory figures, not real visitors</td></tr>
      <tr><th scope="row">Release drill: a broken update is refused or rolled back automatically</th><td>Passed, December 17, 2026</td></tr>
      <tr><th scope="row">Backup and restore drill</th><td>Restored copy identical to the original, December 17, 2026</td></tr>
    </tbody></table>
    <p><strong>Not done yet:</strong> testing by a person with a screen reader, magnifier or voice control; an independent accessibility evaluation; a penetration test; a test with many visitors at once; and use by real town staff.</p>
    <p class="note">Automated tools find only some accessibility barriers. We do not claim that the platform conforms to WCAG. That claim needs manual testing and an independent evaluation, which we would complete before any town launches.</p>`],
    ['Built to be handed over', `<ul><li>Open-source licence (GPL). No paid plugins, page builders or licence fees</li><li>One WordPress installation per town, in the town’s own hosting account, so the town can move or leave with its site</li><li>Content is kept separate from design, so a redesign cannot lose meetings or documents</li><li>Written guides for installation, release and rollback, backup and recovery, security and staff training</li><li>Standard WordPress data. Another WordPress developer can take over</li></ul>`],
    ['What a real town would need', `<p>The demonstration does not replace project work. A real launch would include moving the town’s existing pages and documents with redirects, the town’s own branding, hosting in the town’s name, a required second sign-in step for staff, manual and independent accessibility testing, and training for staff.</p><p>We describe each of these, with its status, in our <a href="/contact/">technical capabilities document, available on request</a>.</p>`],
  ],
};

export const municipalBand = (H = 'h2') => `
<section class="band band--paper" id="municipal-platform"><div class="wrap split split--wide">
  ${pineShots('lazy')}
  <div class="stack">
    <${H}>A website platform for local government, working today</${H}>
    <p class="lede">We built a complete website for a made-up town to show what we would deliver to a real one: meetings and agendas, a document library, emergency alerts, accessible forms and simple screens for town staff.</p>
    <p class="note">${disclosure}</p>
    <p class="actions"><a class="btn" href="${studyPath}">Read the Platform Case Study</a><a class="btn btn--ghost" href="${demoUrl}">Open the Live Demo</a></p>
  </div>
</div></section>`;
