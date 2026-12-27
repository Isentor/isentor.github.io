# Maurycy Pytel - Portfolio

Professional portfolio for Maurycy Pytel, covering digital products, WordPress engineering, automation, interactive applications, media production and experience running a Shopify store.

Live site: [isentor.github.io](https://isentor.github.io)

## Status

The English and Polish homepages open with six service areas, then show the projects, public interactive tools and professional experience behind them. Service copy lives in `src/data/portfolio.ts` and `src/data/portfolioPl.ts`, project stories in `src/data/projectStories.ts`. The four case studies cover WordPress rebuilds, a verified publishing integration and the qualification of a multi-agent workflow. Site routes and public project links use stable identifiers in `src/data/site.ts`.

English routes:

- `/`
- `/projects/ai-workflow-orchestration/`
- `/projects/content-publishing-automation/`
- `/projects/grytycy/`
- `/projects/tawerna-gothic/`

Polish routes: /pl/, /pl/projekty/tawerna-gothic/, /pl/projekty/grytycy/, /pl/projekty/automatyzacja-publikacji/, /pl/projekty/orkiestracja-ai/. Each pair shares a page ID and is listed in the sitemap.

## Stack

- Astro
- TypeScript
- Plain CSS
- GitHub Actions
- GitHub Pages

## Local development

Requirements:

- Node.js 24 or newer
- npm

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run check
npm run build
npm run verify
```

The verification script checks all ten generated routes, working case-study links, metadata, heading and skip-link structure, privacy guards and reduced motion support. It also preserves the previously approved Tawerna Gothic platform narrative independently of the added progress sections.

### Browser regression

After building, run `node scripts/verify-site-browser.mjs` with Playwright available. The runner serves `dist` on loopback, follows internal links, checks the shared visual system and saves desktop and mobile screenshots. Set `PORTFOLIO_PLAYWRIGHT` to the absolute Playwright module path when it is installed outside this repo, `PORTFOLIO_BROWSER` for a system Chromium or Edge executable, and `PORTFOLIO_AXE` for an optional local axe-core script. Set `PORTFOLIO_QA_OUTPUT` to a directory outside the repo for the screenshot and JSON output. With no output path the runner uses a temporary directory.

## Production build

```bash
npm run build
```

The generated static site is written to `dist/`. For a local review, run `npm run preview -- --host 127.0.0.1 --port 4321` after building.

## Deployment

Pushes to `main` trigger the GitHub Actions workflow in `.github/workflows/deploy.yml`. The workflow builds the Astro project and deploys the static output to GitHub Pages.
