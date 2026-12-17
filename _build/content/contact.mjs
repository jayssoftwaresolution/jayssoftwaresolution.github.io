import { services } from './services.mjs';
import { site, emailLink, phoneLink, pageHero } from '../layout.mjs';

const opt = (v) => `<option>${v}</option>`;
const field = (id, label, control, { optional = false, wide = false, required = false } = {}) =>
  `<div class="field${wide ? ' wide' : ''}"><label for="${id}">${label}${optional ? ' <small>(optional)</small>' : ''}</label>${control}${required ? `<p class="err" id="${id}-err" aria-live="polite"></p>` : ''}</div>`;

// Writes an email in the visitor's own mail app. GitHub Pages has no form backend,
// so nothing here pretends to submit to a server.
export const inquiry = (H = 'h2') => {
  const sub = H === 'h2' ? 'h3' : 'h4';
  return `
<form class="form" id="inquiry-form" data-to="${site.email}">
  <${H} id="inquiry">Project inquiry</${H}>
  <p>This form writes an email for you to review and send from your own email app. All fields are required unless marked optional.</p>
  <noscript><p><strong>This form needs JavaScript.</strong> You can email ${emailLink()} or call ${phoneLink()} instead.</p></noscript>
  <div class="form__grid">
    ${field('name', 'Your name', '<input id="name" name="name" type="text" autocomplete="name" required data-missing="Enter your name." aria-describedby="name-err">', { required: true })}
    ${field('email', 'Email address', '<input id="email" name="email" type="email" autocomplete="email" required data-missing="Enter your email address." aria-describedby="email-err">', { required: true })}
    ${field('organization', 'Organization', '<input id="organization" name="organization" type="text" autocomplete="organization">', { optional: true })}
    ${field('service', 'Service of interest', `<select id="service" name="service"><option value="">Not sure yet</option>${services.map((s) => `<option value="${s.slug}">${s.name}</option>`).join('')}</select>`, { optional: true })}
    ${field('budget', 'Project budget range', `<select id="budget" name="budget"><option value="">Prefer not to say</option>${['Under $10,000', '$10,000 to $25,000', '$25,000 to $50,000', '$50,000 to $100,000', '$100,000 to $250,000', 'Over $250,000', 'Not set yet'].map(opt).join('')}</select>`, { optional: true })}
    ${field('timeline', 'Timeline', `<select id="timeline" name="timeline"><option value="">Prefer not to say</option>${['As soon as possible', 'Within 3 months', 'Within 6 months', 'Within a year', 'Just exploring'].map(opt).join('')}</select>`, { optional: true })}
    ${field('message', 'What would you like to fix or build?', '<textarea id="message" name="message" rows="5" required data-missing="Describe what you would like to fix or build." aria-describedby="message-err"></textarea>', { required: true, wide: true })}
  </div>
  <button class="btn" type="submit">Write My Email</button>
  <div class="draft" id="draft" hidden>
    <${sub} id="draft-title" tabindex="-1">Your email is ready to send</${sub}>
    <p>Your email app should have opened with this message. If it did not, copy the text and send it to ${emailLink()}.</p>
    <label for="draft-text">Your message</label>
    <textarea id="draft-text" readonly rows="9"></textarea>
    <button class="btn btn--small" type="button" id="draft-copy">Copy Message</button>
    <p id="draft-status" role="status"></p>
  </div>
</form>`;
};

export const contact = {
  path: '/contact/', title: "Contact a San Jose Software Consultant | Jay's Software Solution",
  description: 'Discuss a software, modernization, accessibility or support project directly with the engineer who will lead the work. Email, phone or project inquiry form.',
  trail: [['/', 'Home'], ['', 'Contact']],
  get body() { return `
${pageHero({ trail: this.trail, title: 'Let’s discuss your next software project.', lede: 'Your message goes straight to Jay Singh, the engineer who would lead the work.' })}
<section class="band band--paper"><div class="wrap split split--wide">
  ${inquiry()}
  <div class="prose">
    <h2>Prefer to write or call?</h2>
    <dl class="rows"><div><dt>Email</dt><dd>${emailLink()}</dd></div><div><dt>Phone</dt><dd>${phoneLink()}</dd></div><div><dt>Location</dt><dd>San Jose, California</dd></div></dl>
    <h2>What helps us answer well</h2>
    <ul><li>What the software does and who uses it</li><li>What is going wrong, or what you want to change</li><li>Any date that cannot move</li><li>Whether another vendor is involved</li></ul>
    <p>Please leave out passwords, personal records and confidential documents. If sensitive material is needed later, we will agree on a secure way to share it.</p>
    <h2>Public agencies</h2>
    <p>You are welcome to send a solicitation or request for information. The <a href="/capabilities/">capability statement</a> prints cleanly or saves as a PDF.</p>
  </div>
</div></section>`; },
};
