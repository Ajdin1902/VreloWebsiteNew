// Copy of /newsletter (Ajdin 2026-12-04): what arrives, the form beside it, one real tip as the sample.
export const NEWSLETTER = {
  eyebrow: "Newsletter",
  titel: "KI verständlich erklärt.",
  text: "Jede Woche eine kurze Mail:",
  punkte: ["Eine Neuigkeit zu KI", "Ein Tipp und wie ich ihn selbst nutze", "Das Meme der Woche"],
  form: {
    titel: "Trag dich ein.",
    text: "Deine E-Mail-Adresse genügt. Du kannst dich jederzeit wieder abmelden.",
    geschlossen: "Der Newsletter ist bald verfügbar.",
  },
  // Parts of the issue of 2026-11-30 (content/newsletter/2026-12-04-die-baustelle-im-betrieb.md), in its own words.
  probe: {
    heading: "So liest sich eine Ausgabe.",
    kicker: "Tipp der Woche · 30. November 2026",
    titel: "Welche Aufgabe nervt dich am meisten?",
    text: [
      "Nach dieser Frage suchen sich die meisten aus, was sie zuerst abgeben, also automatisieren.",
      "Mehr bringt dir die Aufgabe, die dich am meisten Zeit kostet. Machst du genau die effizienter, spürst du die größte Entlastung. Das Gute: Das lässt sich ausrechnen.",
      "Zähl eine Woche lang mit:",
    ],
    liste: ["Wie oft am Tag machst du diese Aufgabe?", "Wie lange dauert sie?", "Das Ergebnis mal 220 Arbeitstage."],
    beispiel: "Ein Beispiel: sechsmal am Tag Rechnungsdaten abtippen, je fünf Minuten. Das sind 6.600 Minuten im Jahr, rund 110 Stunden. Fast drei Arbeitswochen.",
    selbst: {
      kicker: "So nutze ich es",
      text: "Eine Woche Strichliste kostet Disziplin. Deshalb habe ich den Prozess-Check gebaut. Er sortiert nach Stunden, nicht nach Gefühl.", // without „rund drei Minuten“: the site says five
      link: { label: "Zum Prozess-Check", href: "/prozess-check" },
    },
    meme: {
      kicker: "Meme der Woche",
      src: "/images/newsletter/2026-12-04-meme.png",
      alt: "Comic: Ein Mann sitzt rot vor Wut im Stau vor einer Baustelle, die rechte Spur ist leer. Er ruft: Wieso nutzt keiner den Einfädelungsstreifen?? Darunter: Ich, wenn Betriebe die falsche Spur automatisieren.",
    },
  },
  gesendet: {
    titel: "Fast geschafft.",
    text: "Schau in dein Postfach und bestätige deine Anmeldung. Danach bist du dabei.",
    spam: "Ist die Mail nicht im Posteingang, wirf einen Blick in den Spam-Ordner.",
  },
  bestaetigt: {
    ok: {
      titel: "Bestätigt. Du bist dabei.",
      text: "Ab jetzt kommt jede Woche eine Ausgabe in dein Postfach.",
      spam: "Landet eine Ausgabe im Spam-Ordner, verschieb sie einmal in den Posteingang. Dann kommt die nächste gleich richtig an.",
    },
    invalid: {
      titel: "Dieser Link ist ungültig oder abgelaufen.",
      text: "Trag dich einfach noch einmal ein. Dann bekommst du einen neuen.",
      link: "Zur Newsletter-Anmeldung",
    },
    error: {
      titel: "Da ist etwas schiefgelaufen.",
      text: "Versuch es bitte später noch einmal.",
    },
  },
} as const;
