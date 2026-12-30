// Google Tag Manager loads only after the visitor allows it.
const box = document.getElementById("consent");
const KEY = "analytics-consent";
const read = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};
let loaded = false;

function load() {
  if (loaded || !box.dataset.gtm) return;
  loaded = true;
  (window.dataLayer ||= []).push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${box.dataset.gtm}`;
  document.head.append(script);
}

function forget() {
  const host = location.hostname;
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!name.startsWith("_ga")) continue;
    for (const domain of ["", `;domain=${host}`, `;domain=.${host.replace(/^www\./, "")}`])
      document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${domain}`;
  }
}

for (const button of box.querySelectorAll("[data-consent]"))
  button.addEventListener("click", () => {
    const choice = button.dataset.consent;
    try {
      localStorage.setItem(KEY, choice);
    } catch {
      // Without storage the choice applies to this page only.
    }
    box.hidden = true;
    if (choice === "yes") return load();
    forget();
    // A running tag can only be stopped by loading the page again.
    if (loaded) location.reload();
  });

document.getElementById("cookie-settings").addEventListener("click", () => {
  box.hidden = false;
  box.focus();
});

const choice = read();
if (choice === "yes") load();
else if (choice !== "no") box.hidden = false;
