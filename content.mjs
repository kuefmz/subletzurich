// All wording, in both languages. Prices and operator details come from config.json.
export const content = {
  en: {
    home: "index.html",
    title: "Sublet your flat in Zurich while you are away | Sublet Zurich",
    description: "Fixed-price help to sublet your furnished home in the Zurich area: landlord consent, advert, viewings and key handover.",
    skip: "Skip to content", draft: "Draft for review. The form does not send anything yet.",
    nav: [["#how", "How it works"], ["#prices", "Prices"], ["#guides", "Guides"], ["#ask", "Ask for help"]],
    h1: "Going away? I’ll help you sublet your home.",
    lead: "For furnished flats and houses in the Zurich area, from one month to a year. You pay one fixed fee, and you choose who moves in.",
    cta: "Ask for help", art: "House front with blue shutters, one window lit, and a door with a key in it",
    how: "How it works",
    steps: [
      ["Tell me about your home", "Send your dates, area and rent. I reply with whether I can help and what is needed first."],
      ["Get consent, then advertise", "If you rent, I draft the letter to your landlord. Once you have written consent, the advert goes up."],
      ["Choose your tenant", "I sort the replies and give you a shortlist of three. You decide and sign the contract directly with them."],
    ],
    prices: "Two fixed prices", choose: "Choose",
    packs: {
      remote: ["Remote", ["Advert text for your home", "Draft letter to your landlord", "Shortlist of three applicants", "Contract checklist"], "You pay when you receive the shortlist."],
      full: ["Full", ["Everything in Remote", "Photos of your home", "Viewings while you are busy or away", "Key handover with a written record"], "You pay when the sublease is signed."],
    },
    aboutTitle: "One person in Zurich, start to finish",
    about: ["I’m Jenifer and I live in Zurich. You deal with me from the first message to the key handover, and I go to the viewings myself.", "The contract stays between you and your subtenant. The rent and the deposit never pass through me."],
    guides: "Before you sublet",
    faq: "Common questions",
    questions: [
      ["Do I need my landlord’s permission?", "Yes, if you are a tenant. The landlord can refuse only on limited grounds, but subletting without asking can put your lease at risk."],
      ["Does the new tenant pay you too?", "No. The only fee is the one you pay."],
      ["What if you don’t find anyone?", "With Full, you pay nothing unless a sublease is signed. With Remote, you pay nothing unless you receive a shortlist."],
      ["Who is responsible if something breaks?", "As a tenant, you stay responsible to your landlord. A deposit, a written handover record and liability insurance for your subtenant reduce the risk."],
      ["Do you handle holiday lets?", "No. This is for your own home while you are away for a month or longer."],
    ],
    ask: "Ask for help", askLead: "Asking costs nothing and does not commit you to anything.",
    f: { name: "Your name", email: "Email", area: "Town or district", rent: "Monthly rent in CHF (optional)", from: "Away from", to: "Back on", role: "You are", roles: ["The tenant", "The owner"], pack: "Package", unsure: "Not sure yet", note: "Anything else (optional)", privacy: "I have read the", privacyLink: "privacy notice", privacyEnd: ".", send: "Send request" },
    msg: { order: "Your return date must be after the date you leave.", short: "I help with stays of one month or longer. Please check your dates.", draft: "This is a draft, so nothing was sent. Requests will arrive once the form is connected.", sending: "Sending…", sent: "Thank you, your request has arrived. I’ll reply by email.", failed: "Your request could not be sent. Your answers are still here, so please try again in a moment." },
    consent: { text: "May I use Google Analytics cookies to see how this site is used?", yes: "Allow", no: "Decline", settings: "Cookie settings" },
    foot: "General information, not legal advice.", back: "Need a hand with this?",
    legal: { file: "legal.html", title: "Legal and privacy", missing: "To be added before launch",
      body: (o, name, domain) => `<h2>Who runs this site</h2><p>${o.lines}<br>Email: <a href="mailto:${o.email}">${o.email}</a></p>
<h2>Privacy</h2><p>${o.name} is responsible for the personal data collected on ${domain}.</p>
<h3>What is collected and why</h3><p>When you send a request, I receive the details you enter in the form. I use them to answer you, prepare an offer and carry out the service. I do not sell them or use them for advertising.</p>
<h3>Who processes it</h3><p>Requests are stored in Google Sheets and sent to my inbox by Google. The website is hosted by GitHub, which records technical data such as your IP address. Both companies may process data outside Switzerland, including in the United States.</p>
<h3>How long it is kept</h3><p>If we do not work together, I delete your request within 12 months. If we do, I keep what the law requires for business records.</p>
<h3>Your rights</h3><p>You can ask for a copy of your data, or ask me to correct or delete it, by writing to the email address above.</p>
<h3>Cookies</h3><p>If you allow it, Google Tag Manager and Google Analytics load and set cookies, so I can see how many people visit, which pages they read and whether a request was sent. Google receives technical data such as your IP address, device type and the page you came from. What you type into the form is not sent to Analytics. Nothing from Google Analytics loads until you agree. Your choice is saved in your browser, and you can change it at any time with “Cookie settings” at the bottom of each page.</p>` },
  },
  de: {
    home: "de.html",
    title: "Wohnung in Zürich untervermieten, während Sie weg sind | Sublet Zurich",
    description: "Hilfe zum Fixpreis beim Untervermieten Ihrer möblierten Wohnung im Raum Zürich: Zustimmung, Inserat, Besichtigungen und Schlüsselübergabe.",
    skip: "Zum Inhalt", draft: "Entwurf zur Durchsicht. Das Formular sendet noch nichts.",
    nav: [["#how", "So funktioniert es"], ["#prices", "Preise"], ["#guides", "Ratgeber"], ["#ask", "Anfragen"]],
    h1: "Sie sind weg? Ich helfe beim Untervermieten.",
    lead: "Für möblierte Wohnungen und Häuser im Raum Zürich, von einem Monat bis zu einem Jahr. Sie zahlen einen Fixpreis und entscheiden selbst, wer einzieht.",
    cta: "Hilfe anfragen", art: "Hausfassade mit blauen Fensterläden, einem beleuchteten Fenster und einer Tür mit Schlüssel",
    how: "So funktioniert es",
    steps: [
      ["Erzählen Sie mir von Ihrer Wohnung", "Senden Sie mir Daten, Ort und Miete. Ich antworte, ob ich helfen kann und was zuerst nötig ist."],
      ["Zustimmung holen, dann inserieren", "Wenn Sie zur Miete wohnen, entwerfe ich den Brief an Ihre Vermieterschaft. Sobald die schriftliche Zustimmung da ist, geht das Inserat online."],
      ["Untermieter auswählen", "Ich sortiere die Anfragen und schlage Ihnen drei Personen vor. Sie entscheiden und schliessen den Vertrag direkt ab."],
    ],
    prices: "Zwei Fixpreise", choose: "Auswählen:",
    packs: {
      remote: ["Aus der Ferne", ["Inseratetext für Ihre Wohnung", "Entwurf des Briefs an die Vermieterschaft", "Auswahl von drei Interessierten", "Checkliste für den Vertrag"], "Sie zahlen, wenn Sie die Auswahl erhalten."],
      full: ["Komplett", ["Alles aus dem ersten Paket", "Fotos Ihrer Wohnung", "Besichtigungen, wenn Sie keine Zeit haben oder schon weg sind", "Schlüsselübergabe mit Protokoll"], "Sie zahlen, wenn der Untermietvertrag unterschrieben ist."],
    },
    aboutTitle: "Eine Ansprechperson in Zürich, von Anfang bis Ende",
    about: ["Ich bin Jenifer und wohne in Zürich. Sie haben von der ersten Nachricht bis zur Schlüsselübergabe mit mir zu tun, und ich mache die Besichtigungen selbst.", "Der Vertrag besteht nur zwischen Ihnen und der Person, die einzieht. Miete und Kaution laufen nie über mich."],
    guides: "Vor dem Untervermieten",
    faq: "Häufige Fragen",
    questions: [
      ["Brauche ich die Zustimmung der Vermieterschaft?", "Ja, wenn Sie zur Miete wohnen. Sie darf nur aus bestimmten Gründen verweigert werden. Wer nicht fragt, riskiert aber den eigenen Mietvertrag."],
      ["Zahlt die einziehende Person auch etwas an Sie?", "Nein. Es gibt nur die Gebühr, die Sie bezahlen."],
      ["Was ist, wenn Sie niemanden finden?", "Beim Paket Komplett zahlen Sie nichts, solange kein Untermietvertrag unterschrieben ist. Beim Paket Aus der Ferne zahlen Sie nichts, solange Sie keine Auswahl erhalten haben."],
      ["Wer haftet, wenn etwas kaputtgeht?", "Als Mieterin oder Mieter bleiben Sie gegenüber der Vermieterschaft verantwortlich. Eine Kaution, ein Übergabeprotokoll und eine Haftpflichtversicherung der Untermieterin oder des Untermieters verringern das Risiko."],
      ["Helfen Sie auch bei Ferienwohnungen?", "Nein. Das Angebot gilt für Ihr eigenes Zuhause, wenn Sie einen Monat oder länger weg sind."],
    ],
    ask: "Hilfe anfragen", askLead: "Die Anfrage kostet nichts und verpflichtet Sie zu nichts.",
    f: { name: "Ihr Name", email: "E-Mail", area: "Ort oder Quartier", rent: "Monatsmiete in CHF (freiwillig)", from: "Weg ab", to: "Zurück am", role: "Sie sind", roles: ["Mieterin oder Mieter", "Eigentümerin oder Eigentümer"], pack: "Paket", unsure: "Noch offen", note: "Sonst noch etwas (freiwillig)", privacy: "Ich habe die", privacyLink: "Datenschutzerklärung", privacyEnd: " gelesen.", send: "Anfrage senden" },
    msg: { order: "Das Rückkehrdatum muss nach dem Abreisedatum liegen.", short: "Ich helfe ab einer Dauer von einem Monat. Bitte prüfen Sie die Daten.", draft: "Das ist ein Entwurf, es wurde nichts gesendet. Anfragen kommen an, sobald das Formular verbunden ist.", sending: "Wird gesendet…", sent: "Vielen Dank, Ihre Anfrage ist angekommen. Ich antworte per E-Mail.", failed: "Die Anfrage konnte nicht gesendet werden. Ihre Angaben sind noch da, bitte versuchen Sie es gleich noch einmal." },
    consent: { text: "Darf ich mit Cookies von Google Analytics messen, wie diese Website genutzt wird?", yes: "Erlauben", no: "Ablehnen", settings: "Cookie-Einstellungen" },
    foot: "Allgemeine Informationen, keine Rechtsberatung.", back: "Soll ich Ihnen das abnehmen?",
    legal: { file: "impressum.html", title: "Impressum und Datenschutz", missing: "Wird vor dem Start ergänzt",
      body: (o, name, domain) => `<h2>Wer diese Website betreibt</h2><p>${o.lines}<br>E-Mail: <a href="mailto:${o.email}">${o.email}</a></p>
<h2>Datenschutz</h2><p>Verantwortlich für die Personendaten, die auf ${domain} erhoben werden, ist ${o.name}.</p>
<h3>Was erhoben wird und wozu</h3><p>Wenn Sie eine Anfrage senden, erhalte ich die Angaben aus dem Formular. Ich brauche sie, um zu antworten, ein Angebot zu machen und den Auftrag auszuführen. Ich verkaufe sie nicht und nutze sie nicht für Werbung.</p>
<h3>Wer die Daten bearbeitet</h3><p>Anfragen werden in Google Sheets gespeichert und von Google an mein Postfach gesendet. Die Website liegt bei GitHub. GitHub erfasst technische Daten wie Ihre IP-Adresse. Beide Firmen können Daten ausserhalb der Schweiz bearbeiten, auch in den USA.</p>
<h3>Wie lange sie bleiben</h3><p>Kommt kein Auftrag zustande, lösche ich Ihre Anfrage innert 12 Monaten. Sonst bewahre ich auf, was für Geschäftsunterlagen gesetzlich verlangt ist.</p>
<h3>Ihre Rechte</h3><p>Sie können per E-Mail an die obige Adresse eine Kopie Ihrer Daten verlangen oder sie berichtigen oder löschen lassen.</p>
<h3>Cookies</h3><p>Wenn Sie zustimmen, werden Google Tag Manager und Google Analytics geladen und setzen Cookies. So sehe ich, wie viele Personen die Website besuchen, welche Seiten sie lesen und ob eine Anfrage gesendet wurde. Google erhält technische Daten wie Ihre IP-Adresse, den Gerätetyp und die Seite, von der Sie kommen. Ihre Eingaben im Formular gehen nicht an Analytics. Ohne Ihre Zustimmung wird nichts von Google Analytics geladen. Ihre Wahl wird in Ihrem Browser gespeichert. Sie können sie jederzeit unten auf jeder Seite unter «Cookie-Einstellungen» ändern.</p>` },
  },
};

const court = "https://www.gerichte-zh.ch/de/themen/miete/rechte-und-pflichten/untermiete/voraussetzungen";
const owners = "https://magazin.hev-gr.ch/artikel/dauerthema-untervermietung-mietwohnung";
const city = "https://www.stadt-zuerich.ch/de/aktuell/medienmitteilungen/2026/09/regelung-fuer-kurzzeitig-vermietete-wohnungen-tritt-in-kraft.html";

export const guides = [
  {
    en: { file: "landlord-consent.html", title: "How to ask your landlord for consent to sublet", description: "What a tenant in Zurich must tell the landlord before subletting, when consent can be refused, and a letter to copy.",
      body: `<p>If you rent your home, you need your landlord’s consent before you sublet it. Ask in writing, and wait for a written answer before you sign anything.</p>
<h2>What to tell your landlord</h2><ul><li>Who will move in, and how many people</li><li>The start and end dates</li><li>The rent you will charge, and what it includes</li><li>What the home will be used for</li><li>That you are coming back, and when</li></ul>
<h2>When consent can be refused</h2><p>The landlord cannot refuse just because they don’t like the idea. <a href="${court}">The Zurich courts list three grounds</a>:</p><ul><li>You do not disclose the terms of the sublease.</li><li>The terms are abusive compared with your own lease, for example because you would make an unjustified profit.</li><li>The sublease would cause the landlord significant disadvantages.</li></ul><p>If you think a refusal is wrong, you can go to the conciliation authority. Subletting anyway can cost you your lease if the landlord was entitled to refuse.</p>
<h2>A letter to copy</h2><blockquote><p>Dear Sir or Madam,</p><p>I will be away from (date) to (date) and would like to sublet my flat at (address) for that time. I will move back in on (date).</p><p>The subtenant will be (name), with (number) people living in the flat. The monthly rent will be CHF (amount), including (furniture, utilities, internet). It will be used only as a home.</p><p>Please confirm your consent in writing by (date).</p><p>Kind regards,<br>(your name)</p></blockquote>` },
    de: { file: "zustimmung-untermiete.html", title: "Untermiete: So holen Sie die Zustimmung ein", description: "Was Sie Ihrer Vermieterschaft vor der Untermiete mitteilen müssen, wann sie ablehnen darf, und ein Brief zum Kopieren.",
      body: `<p>Wenn Sie zur Miete wohnen, brauchen Sie vor dem Untervermieten die Zustimmung Ihrer Vermieterschaft. Fragen Sie schriftlich, und warten Sie die schriftliche Antwort ab, bevor Sie etwas unterschreiben.</p>
<h2>Was Sie mitteilen sollten</h2><ul><li>Wer einzieht und wie viele Personen es sind</li><li>Beginn und Ende der Untermiete</li><li>Den Untermietzins und was darin enthalten ist</li><li>Wofür die Wohnung genutzt wird</li><li>Dass und wann Sie zurückkommen</li></ul>
<h2>Wann die Zustimmung verweigert werden darf</h2><p>Eine Ablehnung nach Belieben ist nicht erlaubt. <a href="${court}">Die Zürcher Gerichte nennen drei Gründe</a>:</p><ul><li>Sie geben die Bedingungen der Untermiete nicht bekannt.</li><li>Die Bedingungen sind im Vergleich zum Hauptmietvertrag missbräuchlich, zum Beispiel wegen eines ungerechtfertigten Gewinns.</li><li>Der Vermieterschaft entstehen wesentliche Nachteile.</li></ul><p>Halten Sie eine Ablehnung für falsch, können Sie sich an die Schlichtungsbehörde wenden. Wer trotz berechtigter Ablehnung untervermietet, riskiert die Kündigung.</p>
<h2>Ein Brief zum Kopieren</h2><blockquote><p>Sehr geehrte Damen und Herren</p><p>Ich bin vom (Datum) bis (Datum) abwesend und möchte meine Wohnung an der (Adresse) in dieser Zeit untervermieten. Am (Datum) ziehe ich wieder ein.</p><p>Untermieterin oder Untermieter ist (Name). In der Wohnung leben dann (Anzahl) Personen. Der Untermietzins beträgt CHF (Betrag) pro Monat, inklusive (Möbel, Nebenkosten, Internet). Die Wohnung wird nur zum Wohnen genutzt.</p><p>Bitte bestätigen Sie mir Ihre Zustimmung schriftlich bis am (Datum).</p><p>Freundliche Grüsse<br>(Ihr Name)</p></blockquote>` },
  },
  {
    en: { file: "sublet-rent.html", title: "How much rent can you charge a subtenant?", description: "How to set a fair sublet rent for a furnished flat in Zurich, with a worked example.",
      body: `<p>As a tenant, you can pass on your own rent and add a fair supplement for what you provide. You may not make <a href="${court}">a profit that your services don’t justify</a>.</p>
<h2>What counts as a fair supplement</h2><p>The owners’ association HEV reports that <a href="${owners}">up to 20% is generally accepted</a> when you provide furniture, cleaning or special equipment. That is a ceiling, not a standard rate. A few basic pieces of furniture justify less than a fully equipped home.</p>
<h2>A worked example</h2><ul><li>Your net rent: CHF 2,000</li><li>Utilities you pay: CHF 200</li><li>Furniture supplement of 15% on the net rent: CHF 300</li><li><strong>Sublet rent: CHF 2,500 a month</strong></li></ul>
<h2>Keep it easy to check</h2><ul><li>List the rent, utilities and supplement separately in the contract.</li><li>Attach an inventory of the furniture.</li><li>Give your landlord the same figures when you ask for consent.</li></ul><p>If you own the home, other rules apply to the rent.</p>` },
    de: { file: "untermietzins.html", title: "Wie viel Untermiete dürfen Sie verlangen?", description: "So legen Sie einen fairen Untermietzins für eine möblierte Wohnung in Zürich fest, mit Rechenbeispiel.",
      body: `<p>Als Mieterin oder Mieter dürfen Sie Ihre eigene Miete weitergeben und einen fairen Zuschlag für Ihre Leistungen verlangen. <a href="${court}">Ein Gewinn, der nicht durch Ihre Leistungen gerechtfertigt ist</a>, ist nicht erlaubt.</p>
<h2>Was als fairer Zuschlag gilt</h2><p>Laut dem Hauseigentümerverband HEV sind <a href="${owners}">bis zu 20 Prozent in der Regel zulässig</a>, wenn Sie Möbel, Reinigung oder besondere Geräte bieten. Das ist eine Obergrenze, kein Normalpreis. Ein paar einfache Möbel rechtfertigen weniger als eine voll ausgestattete Wohnung.</p>
<h2>Ein Rechenbeispiel</h2><ul><li>Ihre Nettomiete: CHF 2000</li><li>Nebenkosten: CHF 200</li><li>Möbelzuschlag von 15 Prozent auf die Nettomiete: CHF 300</li><li><strong>Untermietzins: CHF 2500 pro Monat</strong></li></ul>
<h2>So bleibt es nachvollziehbar</h2><ul><li>Führen Sie Miete, Nebenkosten und Zuschlag im Vertrag einzeln auf.</li><li>Legen Sie eine Liste der Möbel bei.</li><li>Nennen Sie der Vermieterschaft dieselben Zahlen, wenn Sie um Zustimmung bitten.</li></ul><p>Gehört Ihnen die Wohnung, gelten für die Miete andere Regeln.</p>` },
  },
  {
    en: { file: "sublet-checklist.html", title: "Checklist: sublet your home before you go away", description: "What to do from eight weeks before you leave until the day you hand over the keys.",
      body: `<p>Start about eight weeks before you leave. That leaves time for your landlord to answer and for people to visit while you are still there.</p>
<h2>Eight weeks before</h2><ul><li>Ask your landlord for written consent.</li><li>Work out the rent and what it includes.</li><li>Ask your insurer what is covered while someone else lives there.</li></ul>
<h2>Six weeks before</h2><ul><li>Tidy up and take photos in daylight.</li><li>Publish the advert with exact dates, rent and furniture.</li><li>Ask applicants for proof of income, a debt enforcement extract and ID at the viewing.</li></ul>
<h2>Three weeks before</h2><ul><li>Sign a written contract with a fixed end date.</li><li>Agree the deposit and where it is held.</li><li>Ask your subtenant for proof of liability insurance.</li><li>Tell your landlord the subtenant’s name.</li></ul>
<h2>Handover day</h2><ul><li>Walk through together and note existing damage, with photos.</li><li>Record the meter readings and the number of keys.</li><li>Both sign the record and keep a copy.</li><li>Leave a contact in Zurich for emergencies.</li></ul>
<h2>Only letting for short stays?</h2><p>Since September 2026 the city of Zurich <a href="${city}">restricts homes that are regularly let commercially for less than a year</a>. Occasionally letting your own home while you are away is exempt.</p>` },
    de: { file: "checkliste-untermiete.html", title: "Checkliste: Wohnung untervermieten vor der Abreise", description: "Was zu tun ist, von acht Wochen vor der Abreise bis zur Schlüsselübergabe.",
      body: `<p>Beginnen Sie etwa acht Wochen vor der Abreise. So bleibt Zeit für die Antwort der Vermieterschaft und für Besichtigungen, solange Sie noch da sind.</p>
<h2>Acht Wochen vorher</h2><ul><li>Bitten Sie die Vermieterschaft um schriftliche Zustimmung.</li><li>Berechnen Sie den Untermietzins und was darin enthalten ist.</li><li>Fragen Sie Ihre Versicherung, was gedeckt ist, wenn jemand anderes dort wohnt.</li></ul>
<h2>Sechs Wochen vorher</h2><ul><li>Räumen Sie auf und machen Sie Fotos bei Tageslicht.</li><li>Veröffentlichen Sie das Inserat mit genauen Daten, Miete und Möbeln.</li><li>Verlangen Sie von Interessierten einen Einkommensnachweis, einen Betreibungsauszug und bei der Besichtigung einen Ausweis.</li></ul>
<h2>Drei Wochen vorher</h2><ul><li>Unterschreiben Sie einen schriftlichen Vertrag mit festem Enddatum.</li><li>Vereinbaren Sie die Kaution und wo sie hinterlegt wird.</li><li>Verlangen Sie einen Nachweis der Haftpflichtversicherung.</li><li>Teilen Sie der Vermieterschaft den Namen der einziehenden Person mit.</li></ul>
<h2>Am Tag der Übergabe</h2><ul><li>Gehen Sie gemeinsam durch die Wohnung und halten Sie bestehende Schäden mit Fotos fest.</li><li>Notieren Sie Zählerstände und Anzahl Schlüssel.</li><li>Beide unterschreiben das Protokoll und behalten eine Kopie.</li><li>Nennen Sie eine Kontaktperson in Zürich für Notfälle.</li></ul>
<h2>Nur kurze Aufenthalte?</h2><p>Seit September 2026 <a href="${city}">schränkt die Stadt Zürich Wohnungen ein, die regelmässig gewerblich für weniger als ein Jahr vermietet werden</a>. Wer das eigene Zuhause während einer Abwesenheit gelegentlich vermietet, ist ausgenommen.</p>` },
  },
];
