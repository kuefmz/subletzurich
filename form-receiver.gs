// Google Apps Script: saves each website request to a sheet and emails a notice.
// Setup: create a Google Sheet, open Extensions > Apps Script, paste this file
// and deploy as a web app (execute as: me, access: anyone). Put the /exec link in config.json
// as formEndpoint. Notices go to the script owner. To use another inbox, set INBOX under
// Project Settings > Script properties.
// Must be set up under "Send mail as" in the script owner's Gmail.
const SENDER = "jenifer.ciuciu-kiss@websiteli.ch";
const FIELDS = ["name", "email", "area", "rent", "from", "to", "role", "pack", "note", "language"];

function doPost(e) {
  try {
    const raw = e.postData.contents;
    if (raw.length > 20000) return reply_(false);
    const body = JSON.parse(raw);
    if (body.website || body.privacy !== "yes") return reply_(false);
    const row = FIELDS.map((field) => String(body[field] || "").trim().slice(0, 3000));
    const [name, email, area] = row;
    if (!name || !area || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return reply_(false);

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
      if (sheet.getLastRow() === 0) sheet.appendRow(["received", ...FIELDS]);
      // A leading apostrophe stops a value from running as a formula.
      sheet.appendRow([new Date(), ...row.map((value) => (/^[=+\-@]/.test(value) ? "'" + value : value))]);
    } finally {
      lock.releaseLock();
    }

    // The request is already saved, so a failed notice must not make the visitor send it twice.
    try {
      const inbox = PropertiesService.getScriptProperties().getProperty("INBOX") || Session.getEffectiveUser().getEmail();
      const subject = "New sublet request: " + area.replace(/\s+/g, " ");
      const text = FIELDS.map((field, i) => field + ": " + row[i]).join("\n");
      GmailApp.sendEmail(inbox, subject, text, { from: SENDER, name: "Sublet Zurich", replyTo: email });
    } catch (error) {
      console.error("Saved, but the email notice failed: " + error);
    }
    return reply_(true);
  } catch (error) {
    console.error(error);
    return reply_(false);
  }
}

function reply_(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);
}

// Run once in the editor to grant permissions and list the allowed sender addresses.
function checkSetup() {
  console.log(GmailApp.getAliases());
}
