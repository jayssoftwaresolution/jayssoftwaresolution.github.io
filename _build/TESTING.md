# Testing report

Redesign, tested December 15, 2026 in Chrome on macOS from a local server. Run the same checks again on the live site after publishing.

| Check | Scope | Result |
|---|---|---|
| axe-core 4.14 (WCAG A and AA through 2.2, plus best practices) | 22 pages at 1440, 820, 390 and 320 px: 88 scans | 0 violations |
| axe-core with menus open and form errors showing | Homepage, contact page | 0 violations |
| Lighthouse, mobile | 22 pages | 100 for performance, accessibility, best practices and SEO on every page, except SEO 63 on the 404 page, which is deliberately kept out of search results |
| Lighthouse, desktop | Homepage | 100 in all four |
| Layout shift | 22 pages | 0 |
| html-validate | 22 pages | 0 errors |
| Sideways scrolling, including 320 px (400% zoom) | 22 pages, four widths | None |
| Internal links and # anchors | All | None broken |
| Requests to other companies | 22 pages | None |
| Keyboard | Homepage tab order, focus visibility, skip link, menus, Escape key | Passed |
| Inquiry form | Empty, invalid email, special characters, preselected service | Passed |
| JavaScript turned off | Homepage | Full navigation stays visible |
| Capability statement | Letter paper | Prints on one page |
| Old homepage anchors (`#services`, `#case-study`, `#accessibility`, `#contact`) | Homepage | Still work |

Not tested: a screen reader, Safari, Firefox, Edge, or a physical phone. Automated results are not proof of WCAG conformance.

## Contrast

| Use | Colors | Ratio |
|---|---|---|
| Body text on paper | `#172033` on `#F5F7FA` | 15.15 |
| Secondary text on paper | `#47536A` on `#F5F7FA` | 7.21 |
| Links on paper | `#2457E6` on `#F5F7FA` | 5.46 |
| Links on pale teal | `#2457E6` on `#DCEFED` | 4.91 |
| Button text | `#FFFFFF` on `#2457E6` | 5.86 |
| Secondary text on navy | `#C6D2E4` on `#0B1F3A` | 10.80 |
| Links on navy | `#9DB8FF` on `#0B1F3A` | 8.44 |
| Hero label | `#7FDCD2` on `#071426` | 11.49 |
| Form errors | `#B3261E` on `#FFFFFF` | 6.53 |
| Form borders (3:1 needed) | `#6B778C` on `#FFFFFF` | 4.52 |
