# myweb

Personal website of Evers Rivero — [https://luchrv.dev](https://luchrv.dev).

Static site built with Astro 7, Tailwind CSS 4 and self-hosted fonts. The visual design follows the free [Folio](https://themewagon.com/themes/folio-tailwind/) template by Laurent Begey / ThemeWagon, whose attribution is kept in the footer as required by its license.

## Commands

Requires Node.js 22+.

```sh
npm install       # install dependencies
npm run dev       # development server at http://localhost:4321
npm run build     # production build into dist/
npm run preview   # serve dist/ locally
```

## Project layout

```text
src/
├── config/profile.ts        # identity, hero, capabilities, stack, background, contact, analytics
├── content.config.ts        # projects collection schema (Zod)
├── content/projects/        # optional project entries (Markdown/MDX)
├── layouts/SiteLayout.astro # SEO, Open Graph, JSON-LD, fonts, theme bootstrap
├── components/              # header, sections, footer and consent banner
├── scripts/interactions.ts  # theme toggle, mobile menu, scrollspy, reveals, consent
├── styles/main.css          # Tailwind 4 theme tokens and component styles
└── pages/                   # home, legal pages and robots.txt
public/                      # favicon.svg and og-image.png
src/assets/avatar.jpg        # source portrait (optimized at build time)
```

## Content and legal pages

- Edit profile data in `src/config/profile.ts`.
- Add real case studies to `src/content/projects/` to enable the Work section; the section is hidden when the collection is empty.
- Legal pages are served at `/police_privacy.html` and `/police_cookies.html`.

## Analytics and consent

Google Analytics (`G-87R5B38JX4`) is configured in `src/config/profile.ts` and loaded **only after** explicit consent. Visitors can accept or decline in the cookie banner; the footer "Cookie settings" link reopens the choice. Consent is stored in `localStorage` under `consent-v1`. Setting `analytics.enabled` to `false` disables the banner and the analytics loader.

## Deployment

Dokploy builds this repository (`github.com/luchrv/myweb`, branch `main`) from the `Dockerfile` and serves port 80.

```sh
docker build -t myweb .
docker run -p 8080:80 myweb
```

The image is multi-stage: `node:22-alpine` builds the static site and `nginx:alpine` serves `dist/` using `nginx.conf`.
