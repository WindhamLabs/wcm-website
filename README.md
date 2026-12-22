# Windham Capital Management (static site)

Marketing site built with [Eleventy](https://www.11ty.dev/). Content is authored in Markdown under [`src`](src); layouts and chrome live in [`src/_layouts`](src/_layouts) and [`src/_includes`](src/_includes).

## Commands

```bash
npm ci
npm start           # browse http://localhost:8080; auto-rebuild
npm run build       # write ./dist for production/preview uploads
```

## GitHub Pages

1. Push the `main` branch to GitHub.  
2. **Settings → Pages → Build and deployment**, choose **GitHub Actions**.  
3. The workflow in [`.github/workflows/pages.yml`](.github/workflows/pages.yml) installs dependencies with `npm ci`, runs Eleventy, and publishes `dist/` using `configure-pages`, so **`BASE_PATH` matches subdirectory hosting automatically**.  
4. After you attach `windhamcapital.com` / `www` as a Pages custom domain, check that **`metadata.url`** in [`src/_data/metadata.json`](src/_data/metadata.json) is the HTTPS URL you publish. [`src/sitemap.njk`](src/sitemap.njk) builds `sitemap.xml` from it, and [`src/robots.txt`](src/robots.txt) points to `https://www.windhamcapital.com/sitemap.xml`.

Bundled binaries (logo, favicon) live under [`src/assets`](src/assets). Put downloadable PDFs under `src/files` and link them from Markdown. The Form ADV brochure was removed on 2026-12-22: Windham's SEC registration ended on 2024-12-05.

## Authoring notes

- Front matter controls layout, SEO title, heroes, **`permalink`**, **`eleventyNavigation`** (header + Strategies dropdown children), **`hideDisclosure`** (drops the repeated risk line on dense legal prose), **`heroImageClass: hero-image--split`** (puts a tall photograph beside the hero text instead of stretching it), **`ctaName`** (adds the closing "Contact us to learn more about our …" panel on a strategy page), plus shared site fields in [`metadata.json`](src/_data/metadata.json).  
- Eleventy runs **Nunjucks before Markdown**. Avoid bare `tenant.example.com` strings in `.md`; use `tenant&#46;example&#46;com` instead so Nunjucks does not read `tenant.example` / `tenant.com` expressions. Filters like `{{ '/about/' | url }}` cooperate with **`BASE_PATH`**.  
- The About page's timeline reads its entries from [`src/_data/history.json`](src/_data/history.json): a year, a kind (`Firm` gets a filled dot, `Award` an open one) and the text. [`src/_includes/history-timeline.njk`](src/_includes/history-timeline.njk) draws it.  
- The repeated risk line is centralized in [`src/_includes/disclosure.njk`](src/_includes/disclosure.njk) so Compliance edits stay concise.
