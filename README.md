# Sublet Zurich

Static website in English and German. `node build.mjs` writes it to `dist/`. No packages are needed.

- `content.mjs`: all wording and guides
- `config.json`: name, domain, prices, operator details, form address
- `assets/consent.js`: cookie choice. Google Tag Manager (`gtm` in `config.json`) loads only after the visitor allows it, and only on the live build
- `form-receiver.gs`: Google Apps Script that stores requests and emails a notice

Going live: fill `operator` and `formEndpoint` in `config.json`, set `live` to `true` and build. The build stops if anything is missing. The live build adds the sitemap, search tags and the `CNAME` file for GitHub Pages.

Every push to `main` builds the site and publishes it with GitHub Pages.
