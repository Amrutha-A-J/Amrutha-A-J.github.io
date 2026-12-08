# Amrutha Laxman — portfolio

A Next.js App Router portfolio with React and TypeScript. The site is generated as static HTML, with client components for navigation, theme switching, and scroll animations.

## Local development

Use Node.js 22 LTS or newer and install the locked dependencies:

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Content

Edit `public/assets/files/json/resumeData.json` to update the biography, experience, projects, blog posts, contact details, and social links. The content is imported at build time; rebuild after changes. Earlier project images are in `public/assets/img/portfolio/`; Pixelmoose screenshot galleries are in `public/assets/img/pixelmoose/`, and the downloadable résumé is in `public/assets/files/pdf/`.

## SEO

- The complete portfolio is included in the generated HTML, without waiting for a browser fetch.
- `src/app/layout.tsx` defines the title, description, canonical URL, Open Graph, and Twitter metadata.
- `src/app/page.tsx` includes Person and ProfilePage JSON-LD using the portfolio content.
- `src/app/robots.ts` and `src/app/sitemap.ts` generate crawler files.
- `src/app/social-preview.png/route.tsx` generates the social sharing image.
- Fonts are self-hosted through `next/font`, and images have descriptive alternative text.

The canonical domain comes from `main.website` in the content JSON. If the domain changes, update that value, `CNAME`, and `public/CNAME` together. Only actual page URLs belong in the sitemap; homepage section anchors are not separate pages.

## Build and verify

```sh
npm run lint
npm run build
npm run typecheck
npm run preview
```

The static export is written to `out/`. Preview it at http://localhost:4173. No Node.js server is needed in production.

## GitHub Pages deployment

```sh
npm run deploy
```

This builds the site and publishes `out/` to the `gh-pages` branch. In the repository's Pages settings, select deployment from that branch at the root. `public/CNAME` preserves the custom domain, and `public/.nojekyll` allows Next.js `_next/` assets to be served.

The migration does not publish automatically. Existing GitHub Pages domain/DNS configuration must remain in place.

## Résumé PDF

```sh
npm run resume:pdf
```

This uses the existing Puppeteer script to regenerate the downloadable résumé from the content JSON.

## Pixelmoose content

The selected work includes five projects from the solo studio at https://pixelmoose.ca/ and five posts from https://pixelmoose.ca/blog/, checked on October 28, 2026. The project galleries use local copies of the published screenshots. Blog cards link to the original articles; full posts are not duplicated here. Content is curated in the JSON file rather than fetched live, so new posts require a content update and rebuild.

## Footer signature

The footer uses Ami's original pen strokes for "by Ami", alongside regular caption text.
"At pixelmoose.ca" stays on its own second line at every width; the credit is centered on
phones and aligned to the start on desktop. The whole credit links to https://pixelmoose.ca
and has a full accessible name and keyboard focus outline. The inline SVG uses currentColor
so its color follows each site's light and dark theme. DeveloperCredit owns the markup,
with fixed attribution text in the site content or developer-credit configuration module.
