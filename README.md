# myweb

Personal website and portfolio of Evers Rivero — [https://luchrv.dev](https://luchrv.dev).

Built with [Astro](https://astro.build) (static output), Tailwind CSS 4 and self-hosted fonts. The design adapts the free [Folio](https://themewagon.com/themes/folio-tailwind/) template by Laurent Begey / ThemeWagon (attribution kept in the footer as required by its license).

## Development

Requires Node.js 22+.

```sh
npm install
npm run dev       # local dev server at http://localhost:4321
npm run build     # static production build into dist/
npm run preview   # serve dist/ locally
```

## Content

- `src/data/site.ts` — profile, hero copy, expertise areas, stack, about/experience timeline, contact links and analytics settings.
- `src/content/projects/` — optional case studies as Markdown/MDX. The Work section is rendered only when this collection has entries; see `src/content.config.ts` for the schema.
- `src/pages/police_privacy.astro` and `src/pages/police_cookies.astro` — legal pages served at `/police_privacy.html` and `/police_cookies.html`.

## Analytics and consent

Google Analytics (`G-87R5B38JX4`) is configured in `src/data/site.ts` and loaded **only after** the visitor accepts non-essential cookies. The consent banner lets visitors accept or decline and the footer "Cookie settings" link reopens the preference. Consent is stored in `localStorage` under `consent-v1`. To disable analytics entirely, set `analytics.enabled` to `false` (the banner disappears and no analytics script is injected).

## Deployment

Deployed on Dokploy from `github.com/luchrv/myweb` (branch `main`, Dockerfile build, port 80).

The `Dockerfile` is multi-stage: `node:22-alpine` installs dependencies and runs `npm run build`; `nginx:alpine` serves `dist/` with the configuration in `nginx.conf`.

```sh
docker build -t myweb .
docker run -p 8080:80 myweb
```
