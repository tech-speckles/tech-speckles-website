# Stage 2 — Company design foundation

## Direction
A restrained, readable engineering-business website. White and pale neutral surfaces, dark charcoal text, muted teal accents. Use a text wordmark for now rather than inventing a logo. No decorative stock images, gradients, animations or external fonts. Real maps and project outputs belong with verified project descriptions.

## Implementation
- New company-only stylesheet: /assets/company.css. Do not load it on legacy Smart Column Cleaner pages; retain /assets/site.css unchanged.
- Maximum content width 1160px including responsive gutters; system font stack, fluid heading sizes, body text 16px minimum.
- Compact text navigation; wraps on narrow screens without requiring a JS menu.
- Shared components: container, header, wordmark, navigation, hero, eyebrow, lead, actions, buttons, section, grid, card, status, split, footer.
- Use semantic HTML landmarks, one page-level h1, descriptive links, a skip link, visible keyboard focus, and aria-current for the active navigation item.
- Responsive two-column grids collapse at 760px.
- Brand voice: neutral company descriptions, first-person singular only for identified founder passages; retain Our Creations as a section name.
- No backend, framework, build process or new runtime dependency.
- Stage 3 will apply the stylesheet to the homepage. Stage 4 will reuse components for supporting pages.

## Review notes
Visual choices (palette, width, typography and wordmark) are provisional and can be refined during homepage review. CSS foundation is not a rendered-page review; test actual desktop and mobile pages, keyboard navigation, contrast and legacy page compatibility before merging. Keep draft documentation out of published output.
