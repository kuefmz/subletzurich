# Sublet Zurich

Static website in English and German. `node build.mjs` writes it to `dist/`. No packages are needed.

- `content.mjs`: all wording and guides
- `config.json`: name, domain, prices, operator details, form address
- `assets/consent.js`: cookie choice. Google Tag Manager (`gtm` in `config.json`) loads only after the visitor allows it, and only on the live build
- `form-receiver.gs`: Google Apps Script that stores requests and emails a notice

The site is live (`live: true` in `config.json`). The build stops if the operator name, email or `formEndpoint` is missing. The postal address (`street`, `postcodeTown`) is optional and appears on the legal pages once filled. The live build adds the sitemap and search tags.

Every push to `main` builds the site and publishes it with GitHub Pages.
