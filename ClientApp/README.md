# mystic.consulting

The Mystic Consulting LLC website: an Angular single-page app styled with Bootstrap.

## Run it

Needs Node.js 22.22.3+ or 24.15+.

    npm install
    npm start

Then open http://localhost:4200. `npm run build` writes the static site to
`dist/mystic-consulting/browser`.

## Where things are

- `src/app/site.ts`: company name and contact link
- `src/app/home`, `src/app/about`: the two pages
- `src/styles.scss`: Bootstrap settings and brand colours
- `public/images`: logo mark and illustrations (SVG)

To add a page, create its component, add it to `app.routes.ts`, and list the path
in `app.routes.server.ts` so it is built as static HTML.

## Publishing

`.github/workflows/deploy.yml` builds and publishes on every push to `master`.
It needs one setting, changed once: in the GitHub repository, go to
Settings > Pages and set Source to "GitHub Actions". Until then, GitHub keeps
serving the old `index.html` from the repository root.
