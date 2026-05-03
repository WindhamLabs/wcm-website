# Windham Capital Management — static site

Marketing site built with [Eleventy](https://www.11ty.dev/). Content is authored in Markdown under [`src`](src); layouts and chrome live in [`src/_layouts`](src/_layouts) and [`src/_includes`](src/_includes).

## Commands

```bash
npm ci
npm start           # browse http://localhost:8080 — auto-rebuild
npm run build       # write ./dist for production/preview uploads
```

## GitHub Pages

1. Push the `main` branch to GitHub.  
2. **Settings → Pages → Build and deployment**, choose **GitHub Actions**.  
3. The workflow in [`.github/workflows/pages.yml`](.github/workflows/pages.yml) installs dependencies with `npm ci`, runs Eleventy, and publishes `dist/` using `configure-pages`, so **`BASE_PATH` matches subdirectory hosting automatically**.  
4. After you attach `windhamcapital.com` / `www` as a Pages custom domain, update **`metadata.url`** in [`src/_data/metadata.json`](src/_data/metadata.json) to the HTTPS URL you publish and tighten [`src/robots.txt`](src/robots.txt) with a concrete sitemap pointer.

Bundled binaries (logo, favicon, Form ADV PDF) already live under [`src/assets`](src/assets) and [`src/files`](src/files); add more filings by dropping PDFs beside `windham-form-adv-part-2a.pdf` and linking them from Markdown.

## Authoring notes

- Front matter controls layout, SEO title, heroes, **`permalink`** (mirrors legacy Wix paths), **`eleventyNavigation`** (header + Strategies dropdown children), **`hideDisclosure`** (drops the repeated Form ADV teaser on dense legal prose), plus shared site fields in [`metadata.json`](src/_data/metadata.json).  
- Eleventy runs **Nunjucks before Markdown**. Avoid bare `tenant.example.com` strings in `.md`; use `tenant&#46;example&#46;com` instead so Nunjucks does not read `tenant.example` / `tenant.com` expressions. Filters like `{{ '/about/' | url }}` cooperate with **`BASE_PATH`**.  
- The repeated risk / Form ADV paragraph is centralized in [`src/_includes/disclosure.njk`](src/_includes/disclosure.njk) so Compliance edits stay concise.
