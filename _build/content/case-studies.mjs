// Add a case study by copying the object in ../templates/case-study.mjs into this list.
// Publish only facts the client has approved and you can prove.
import { shots } from './home.mjs';

export const caseStudies = [
  {
    slug: 'romi-indian-beauty-salon', client: 'Romi Indian Beauty Salon', image: shots,
    title: 'Case Study: Salon Website, Booking and Accessibility | San Jose',
    description: 'How a family-owned San Jose salon’s website is designed, maintained and made more accessible, with Squarespace and Square Appointments.',
    h1: 'A salon website, managed from end to end',
    lede: 'Romi Indian Beauty Salon is a family-owned business in San Jose. It has been a client since April 2022.',
    facts: [['Client', 'Romi Indian Beauty Salon, San Jose'], ['Relationship', 'Since April 2022, ongoing'], ['Our role', 'Design, build, content, booking, domain, hosting and accessibility'], ['Technologies', 'Squarespace, Square Appointments, WebAIM WAVE'], ['Website', '<a href="https://romiindianbeautysalon.com">romiindianbeautysalon.com</a>']],
    sections: [
      ['Client overview', '<p>The salon offers eyebrow threading, facials and henna. Its website is where customers look up services and book an appointment.</p>'],
      ['Business challenge', '<p>A small business needs a website that works every day without a technical employee to run it. Customers also need a way to book online. A later review found confusing content and parts of the site that were hard to use with assistive technology.</p>'],
      ['Approach', '<p>We took responsibility for the whole website, so the owners have one person to ask. For the accessibility work in December 2026, we combined an automated WAVE scan with a manual review, and fixed problems at the source instead of adding an overlay.</p>'],
      ['Implementation', '<ul><li>Designed, built and wrote the site on Squarespace</li><li>Connected online booking through Square Appointments</li><li>Corrected image alt text and heading order</li><li>Removed decorative symbols that screen readers read aloud</li><li>Rewrote confusing content and made contact details consistent</li><li>Checked contrast warnings against the real background, so only true failures were changed</li></ul>'],
      ['Results', '<p>Customers book appointments online through Square, and the salon has a maintained website with one person responsible for it.</p><p>The site’s automated score in the WebAIM WAVE tool rose from 4 out of 10 to 9 out of 10 after the December 2026 work.</p><p class="note">An automated score measures only what software can detect. It is a sign of progress, not proof that a site meets WCAG or any legal requirement.</p>'],
      ['Ongoing support', '<p>We continue to manage the domain, hosting, content and updates.</p>'],
    ],
  },
];
