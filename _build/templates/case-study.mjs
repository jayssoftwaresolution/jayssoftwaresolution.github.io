// Template for a new case study. Copy this object into content/case-studies.mjs.
// Do not commit unfinished drafts: this repository is public.
export default {
  slug: 'client-name',
  client: 'Client name (with written permission)',
  title: 'Case Study: Result in Plain Words | Location',
  description: 'One sentence, about 150 characters.',
  h1: 'The result, in plain words',
  lede: 'Who the client is and how long you have worked together.',
  // image: () => '<img src="/img/client.webp" width="1440" height="900" alt="What the screenshot shows">',
  facts: [['Client', ''], ['Relationship', ''], ['Our role', ''], ['Technologies', '']],
  sections: [
    ['Client overview', '<p></p>'],
    ['Business challenge', '<p></p>'],
    ['Approach', '<p></p>'],
    ['Implementation', '<ul><li></li></ul>'],
    ['Results', '<p>State how each figure was measured.</p>'],
    ['Ongoing support', '<p></p>'],
  ],
};
