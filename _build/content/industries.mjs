// Industry pages. `needs` = [situation, how we help, service slug].
export const industries = [
  {
    slug: 'government', name: 'Government &amp; Public Agencies', art: 'government',
    title: 'Government Software and Website Development | San Jose, CA',
    description: 'Accessible websites, modernization, vendor transition and software support for cities, counties, special districts and public agencies.',
    h1: 'Digital services for cities, counties and districts.',
    lede: 'Public agencies run essential services on small technical teams. We modernize software, repair websites and document systems, so your staff stay in control after the contract ends.',
    home: 'Permit and records systems past their support date, public forms that cannot be completed with a keyboard, and knowledge held only by a vendor.',
    needs: [
      ['Residents cannot complete tasks online', 'Accessible websites and forms, tested by hand as well as by tool, that staff can update.', 'web-accessibility'],
      ['A core system is past its support date', 'An assessment, then staged upgrades that keep counters and field staff working.', 'software-modernization'],
      ['One vendor holds the keys', 'Recovery of code, accounts and documentation before a contract ends or goes out to bid.', 'vendor-transition'],
      ['Staff re-enter data between systems', 'Integrations and reviewed automation for forms, records and reports.', 'ai-automation'],
    ],
  },
  {
    slug: 'energy-utilities', name: 'Energy &amp; Utilities', art: 'energy',
    title: 'Software Consulting for Energy and Utility Organizations',
    description: 'Software modernization, integration, reporting and monitoring for energy and utility organizations that depend on business systems every day.',
    h1: 'Dependable business systems for energy and utilities.',
    lede: 'Customer programs, field work and reporting all rely on software that has to exchange data correctly. We improve the business systems around your operations, one careful step at a time.',
    home: 'Program data spread across spreadsheets, reports assembled by hand, and background jobs that fail without anyone being told.',
    needs: [
      ['Data sits in separate systems', 'APIs and integrations between customer, project, billing and reporting tools.', 'custom-software-development'],
      ['Reports are assembled by hand', 'Automated gathering and checks, with a person approving the final figures.', 'ai-automation'],
      ['Background jobs fail silently', 'Monitoring that confirms the work finished, not only that it started.', 'cloud-devops'],
      ['Upgrades are postponed every year', 'Automated tests that make it practical to update aging applications.', 'software-testing'],
    ],
    sections: [
      ['Where we fit', ['Customer and contractor portals', 'Program, project and document tracking', 'Scheduled data exchange between business systems', 'Reporting and dashboards', 'Cloud hosting, release process and monitoring for those systems']],
      ['Where we do not', ['Control systems, SCADA and protective equipment', 'Safety-critical or real-time grid operations', 'Work that requires a certification we do not hold']],
    ],
    closingNote: 'Saying this early saves everyone time. If your project touches operational technology, we will work only on the business side of the boundary and follow your security team’s rules for it.',
    questions: [
      ['How do you work with our IT and security teams?', 'We follow your access, change control and review process. We ask for named accounts with the least access needed, and changes go through your approval steps.'],
      ['Can you start with one system?', 'Yes, and it is usually the best way to begin. A technical assessment of one application or data exchange gives you a useful result before a larger commitment.'],
      ['What if the integration partner has no API?', 'We look at what is available, such as scheduled file exports or secure transfers, and add checks so that missing or malformed data is noticed.'],
    ],
  },
  {
    slug: 'small-business', name: 'Small &amp; Medium-Sized Businesses', art: 'business',
    title: 'Software Consulting for Small and Medium-Sized Businesses',
    description: 'A senior software engineer for established businesses without an engineering team: websites, booking, internal tools, automation and ongoing support.',
    h1: 'A senior engineer for businesses without an engineering team.',
    lede: 'You should not need to hire a department to fix a website, connect two systems or replace a worn-out application. Work directly with one experienced engineer who explains the options plainly.',
    home: 'Booking, inventory and accounting that do not talk to each other, an aging custom application, or a website nobody can update.',
    needs: [
      ['The website is out of date or hard to use', 'An accessible site with online booking or inquiries that your staff can edit.', 'web-accessibility'],
      ['The developer who built it is gone', 'A review of what you have, recovery of access, and steady maintenance.', 'managed-support'],
      ['Work depends on copying and pasting', 'Connections between the tools you already pay for, and automated reports.', 'ai-automation'],
      ['You have outgrown a spreadsheet', 'A focused internal tool, built in stages so the first version is useful soon.', 'custom-software-development'],
    ],
    sections: [
      ['Good first projects', ['A technical review of an application you rely on', 'Taking back control of a domain, hosting account or codebase', 'An accessibility assessment with the fixes included', 'Automating one report or one repeated data entry task', 'A maintenance agreement for software nobody is looking after']],
      ['What you can expect', ['Plain explanations before technical ones', 'A written scope before work begins', 'A recommendation to buy instead of build when that is the better choice', 'Accounts and code in your company’s name', 'One person to contact']],
    ],
    closingNote: 'Professional services firms, such as accounting, legal, design and consulting practices, often face the same problems with client intake, documents, deadlines and reporting. The same services apply.',
    questions: [
      ['We are not technical. Is that a problem?', 'No. You describe the work and the trouble it causes. We turn that into options with the costs and trade-offs explained.'],
      ['Is our project too small?', 'Ask. A short assessment or a focused fix can be the right size, and if something simpler would solve the problem, we will say so.'],
      ['Have you done this for a business like ours?', 'Our published client work is for a family-owned salon in San Jose, whose website we have managed since April 2022. You can read that case study and judge for yourself.'],
    ],
  },
];
export const industry = (slug) => industries.find((i) => i.slug === slug);
