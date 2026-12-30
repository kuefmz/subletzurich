// Builds the static site into dist/. Run: node build.mjs
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { content, guides } from "./content.mjs";

const config = JSON.parse(readFileSync("config.json", "utf8"));
const { live, domain, name, formEndpoint, gtm, operator, prices } = config;
const base = `https://${domain}/`;

if (live) {
  const missing = Object.entries({ formEndpoint, name: operator.name, email: operator.email }).filter(([, value]) => !value).map(([key]) => key);
  if (missing.length) throw new Error(`Fill these in config.json before going live: ${missing.join(", ")}`);
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
const url = (file) => base + (file === "index.html" ? "" : file);

const windows = [[90, 130], [250, 130], [410, 130], [90, 270], [410, 270]].map(([x, y], i) =>
  `<rect x="${x - 30}" y="${y}" width="28" height="92" fill="#2b3fae"/><rect x="${x + 62}" y="${y}" width="28" height="92" fill="#22328c"/>` +
  [14, 30, 46, 62, 78].map((d) => `<path d="M${x - 26} ${y + d}h20M${x + 66} ${y + d}h20" stroke="#8fa0ff" stroke-width="3"/>`).join("") +
  `<rect x="${x}" y="${y}" width="60" height="92" fill="${i === 2 ? "#ffcb47" : "#4b5a9e"}"/><path d="M${x + 30} ${y}v92M${x} ${y + 40}h60" stroke="#fff" stroke-width="5"/><rect x="${x - 6}" y="${y + 92}" width="72" height="8" fill="#d9c890"/>`).join("");
const house = (label) => `<svg viewBox="0 0 560 440" role="img" aria-label="${esc(label)}"><path d="M20 90 280 10 540 90V440H20Z" fill="#fff6dc"/><path d="M0 96 280 6 560 96 552 116 280 30 8 116Z" fill="#b8341f"/>${windows}<path d="M226 440V290a54 54 0 0 1 108 0V440Z" fill="#1b1f4b"/><path d="M238 440V292a42 42 0 0 1 84 0V440Z" fill="#c93520"/><path d="M280 250a42 42 0 0 1 42 42V440H280Z" fill="#a82a18"/><circle cx="306" cy="356" r="9" fill="#ffcb47"/><path d="M306 356v34h9v-7h-5v-6h5v-7h-5v-14Z" fill="#ffcb47"/><circle cx="306" cy="410" r="13" fill="none" stroke="#ffcb47" stroke-width="5"/><rect x="206" y="428" width="148" height="12" fill="#8d93b8"/></svg>`;

const pages = [];

function page(lang, file, other, { title, description, main, data }) {
  const t = content[lang];
  const otherLang = lang === "en" ? "de" : "en";
  const en = lang === "en" ? file : other;
  const link = (hash) => (file === t.home ? hash : t.home + hash);
  const head = live
    ? `<link rel="canonical" href="${url(file)}">
<link rel="alternate" hreflang="${lang}" href="${url(file)}"><link rel="alternate" hreflang="${otherLang}" href="${url(other)}"><link rel="alternate" hreflang="x-default" href="${url(en)}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url(file)}"><meta property="og:image" content="${base}assets/social.png">`
    : `<meta name="robots" content="noindex">`;
  const html = `<!DOCTYPE html>
<html lang="${lang === "de" ? "de-CH" : "en"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(live || file !== "index.html" ? title : "Sublet help Zurich")}</title>
<meta name="description" content="${esc(description)}">
${head}
<link rel="icon" href="assets/icon.svg" type="image/svg+xml"><link rel="stylesheet" href="assets/style.css">
${data ? `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>` : ""}
</head><body>
<a class="skip" href="#main">${t.skip}</a>
${live ? "" : `<div class="draft">${t.draft}</div>`}
<header><a class="brand" href="${t.home}">${esc(name)}</a>${t.nav.map(([hash, label]) => `<a href="${link(hash)}">${label}</a>`).join("")}<a href="${other}" hreflang="${otherLang}" lang="${otherLang}">${lang === "en" ? "Deutsch" : "English"}</a></header>
<main id="main">${main}</main>
<footer><a href="${t.legal.file}">${t.legal.title}</a>${guides.map((g) => `<a href="${g[lang].file}">${g[lang].title}</a>`).join("")}<button type="button" id="cookie-settings">${t.consent.settings}</button><p>${esc(name)}. ${t.foot}</p></footer>
<div id="consent" role="region" aria-label="${t.consent.settings}" data-gtm="${live ? gtm : ""}" tabindex="-1" hidden><p>${t.consent.text} <a href="${t.legal.file}">${t.legal.title}</a></p><div><button type="button" class="btn" data-consent="no">${t.consent.no}</button><button type="button" class="btn" data-consent="yes">${t.consent.yes}</button></div></div>
<script src="assets/consent.js" defer></script><script src="assets/form.js" defer></script>
</body></html>
`;
  writeFileSync(`dist/${file}`, html);
  pages.push(file);
}

function home(lang) {
  const t = content[lang];
  const f = t.f;
  const input = (id, attrs = "") => `<label for="${id}">${f[id]}<input id="${id}" name="${id}" ${attrs}></label>`;
  return `<section class="hero"><div><h1>${t.h1}</h1><p>${t.lead}</p><a class="btn" href="#ask">${t.cta}</a></div>${house(t.art)}</section>
<section id="how"><h2>${t.how}</h2><div class="three">${t.steps.map(([h, p]) => `<div><h3>${h}</h3><p>${p}</p></div>`).join("")}</div></section>
<section id="prices" class="soft"><h2>${t.prices}</h2><div class="two">${Object.entries(t.packs).map(([id, [title, items, pay]]) => `<div class="pack"><h3>${title}</h3><b>CHF ${prices[id]}</b>${list(items)}<p>${pay}</p><a class="btn" href="#ask" data-pack="${id}">${t.choose} ${title}</a></div>`).join("")}</div></section>
<section><h2>${t.aboutTitle}</h2>${t.about.map((p) => `<p>${p}</p>`).join("")}</section>
<section id="guides" class="soft"><h2>${t.guides}</h2><div class="three guides">${guides.map((g) => `<div><p><a href="${g[lang].file}">${g[lang].title}</a></p><p>${g[lang].description}</p></div>`).join("")}</div></section>
<section><h2>${t.faq}</h2>${t.questions.map(([q, a], i) => `<details${i ? "" : " open"}><summary>${q}</summary><p>${a}</p></details>`).join("")}</section>
<section id="ask" class="soft"><h2>${t.ask}</h2><p>${t.askLead}</p>
<form id="f" data-endpoint="${esc(formEndpoint)}" data-text="${esc(JSON.stringify(t.msg))}">
${input("name", 'required maxlength="120" autocomplete="name"')}
${input("email", 'type="email" required maxlength="254" autocomplete="email"')}
${input("area", 'required maxlength="120"')}
${input("rent", 'type="number" min="0" inputmode="numeric"')}
${input("from", 'type="date" required')}
${input("to", 'type="date" required')}
<label for="role">${f.role}<select id="role" name="role"><option value="tenant">${f.roles[0]}</option><option value="owner">${f.roles[1]}</option></select></label>
<label for="pack">${f.pack}<select id="pack" name="pack"><option value="unsure">${f.unsure}</option>${Object.entries(t.packs).map(([id, [title]]) => `<option value="${id}">${title}</option>`).join("")}</select></label>
<label class="wide" for="note">${f.note}<textarea id="note" name="note" rows="4" maxlength="3000"></textarea></label>
<label class="trap" for="website" aria-hidden="true">Website<input id="website" name="website" tabindex="-1" autocomplete="off"></label>
<label class="wide check" for="privacy"><input id="privacy" name="privacy" type="checkbox" value="yes" required><span>${f.privacy} <a href="${t.legal.file}">${f.privacyLink}</a>${f.privacyEnd}</span></label>
<div class="wide"><button class="btn">${f.send}</button><p id="msg" role="status"></p></div></form></section>`;
}

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
cpSync("assets", "dist/assets", { recursive: true });

for (const lang of ["en", "de"]) {
  const t = content[lang];
  const other = content[lang === "en" ? "de" : "en"];
  const shown = Object.fromEntries(Object.entries(operator).map(([key, value]) => [key, esc(value || `(${t.legal.missing})`)]));
  // The postal address is optional: empty lines are left out.
  shown.lines = [operator.name || `(${t.legal.missing})`, operator.street, operator.postcodeTown].filter(Boolean).map(esc).join("<br>");
  page(lang, t.home, other.home, {
    title: t.title, description: t.description, main: home(lang),
    data: { "@context": "https://schema.org", "@type": "Service", name, url: url(t.home), description: t.description, areaServed: "Zürich", offers: Object.entries(t.packs).map(([id, [title]]) => ({ "@type": "Offer", name: title, price: prices[id], priceCurrency: "CHF" })) },
  });
  page(lang, t.legal.file, other.legal.file, {
    title: `${t.legal.title} | ${name}`, description: t.legal.title,
    main: `<article><h1>${t.legal.title}</h1>${t.legal.body(shown, name, domain)}</article>`,
  });
  for (const g of guides) {
    const a = g[lang];
    page(lang, a.file, g[lang === "en" ? "de" : "en"].file, {
      title: `${a.title} | ${name}`, description: a.description,
      main: `<article><h1>${a.title}</h1>${a.body}</article><section class="soft"><h2>${t.back}</h2><p>${t.lead}</p><a class="btn" href="${t.home}#ask">${t.cta}</a></section>`,
    });
  }
}

if (live) {
  writeFileSync("dist/CNAME", domain + "\n");
  writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${base}sitemap.xml\n`);
  writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((p) => `<url><loc>${url(p)}</loc></url>`).join("")}</urlset>\n`);
}
console.log(`Built ${pages.length} pages (${live ? "live" : "draft"})`);
