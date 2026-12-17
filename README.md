# Jay's Software Solution website

The business site at https://jayssoftwaresolution.github.io/. It is plain HTML, CSS and a small script, hosted on GitHub Pages from the root of `main`.

## Edit and build

You need Node 18 or newer. There is nothing to install.

```sh
node _build/build.mjs
python3 -m http.server 8000   # preview at http://localhost:8000
```

Edit the files in `_build/`, `css/` or `js/`, then build. **Do not edit the generated `.html` files**, because the next build overwrites them. Commit the source and the generated pages together.

| To change | Edit |
|---|---|
| Email, phone, header, footer, page metadata | `_build/layout.mjs` |
| Homepage | `_build/content/home.mjs` |
| Services | `_build/content/services.mjs` |
| Industries | `_build/content/industries.mjs` |
| Contact page and inquiry form | `_build/content/contact.mjs` |
| About, government, capability statement, accessibility, privacy, 404 | `_build/content/pages.mjs` |
| Case studies | `_build/content/case-studies.mjs` |
| Illustrations and logo | `_build/art.mjs` |
| Colors, type, spacing, layout, print | `css/site.css` |

The build also writes `sitemap.xml`, `robots.txt`, `favicon.svg` and `img/mark.svg`. If a page is removed, delete its folder by hand.

## Add a case study

1. Get the client's written permission.
2. Copy the object in `_build/templates/case-study.mjs` into `_build/content/case-studies.mjs`.
3. Fill it in, build, and add a link on the Our Work page.

This repository is public. Keep unfinished drafts and confidential details out of it.

## Design system

- **Idea:** software drawn as an architect's section through a working building. Use the helpers in `art.mjs` for new drawings.
- **Colors:** navy `#0B1F3A`, night `#071426`, blue `#2457E6`, teal `#087F78`, paper `#F5F7FA`, ink `#172033`. All are CSS variables at the top of `site.css`.
- **Type:** Manrope for headings, Source Sans 3 for text, IBM Plex Mono for drawing labels only. The fonts are hosted here under the SIL Open Font License (see `fonts/`).
- **Sections:** `.band` with `--paper`, `--navy`, `--night` or `--blue`.

## Inquiry form

GitHub Pages cannot receive forms. The form checks the fields and opens a ready-to-send message in the visitor's email app, with a copy button as a fallback. It sends nothing to a server.

## Publishing rules

- Publish only facts that can be proven. List no clients, certifications or registrations without evidence.
- Jay leads every project. People who help are independent, U.S.-based and named to the client first. Never call them staff or a team.
- Apple, Meta, Google and PayPal are prior experience, never clients.
- Test changes using the steps in `_build/TESTING.md`.
