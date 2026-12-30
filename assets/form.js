const form = document.getElementById("f");
if (form) {
  const msg = document.getElementById("msg");
  const text = JSON.parse(form.dataset.text);
  const say = (key, bad) => {
    msg.textContent = text[key];
    msg.className = bad ? "bad" : "";
  };
  for (const link of document.querySelectorAll("[data-pack]"))
    link.addEventListener("click", () => {
      form.elements.pack.value = link.dataset.pack;
    });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (data.website) return;
    const days = (Date.parse(data.to) - Date.parse(data.from)) / 86400000;
    if (days <= 0) return say("order", true);
    if (days < 28) return say("short", true);
    if (!form.dataset.endpoint) return say("draft");

    const button = form.querySelector("button");
    button.disabled = true;
    say("sending");
    try {
      const response = await fetch(form.dataset.endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...data, language: document.documentElement.lang }),
        signal: AbortSignal.timeout(20000),
      });
      // Only a readable "ok" from the script counts as sent.
      if ((await response.json()).ok !== true) throw new Error("not accepted");
      form.reset();
      say("sent");
      // Only read when the visitor allowed Analytics. Holds no form details.
      (window.dataLayer ||= []).push({ event: "request_sent" });
    } catch {
      say("failed", true);
    } finally {
      button.disabled = false;
    }
  });
}
