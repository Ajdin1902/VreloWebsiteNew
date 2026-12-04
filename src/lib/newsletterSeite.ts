// Copy of /newsletter (Ajdin 2026-12-04): what arrives, the form beside it, one real tip as the sample.
export const NEWSLETTER = {
  eyebrow: "Newsletter",
  titel: "KI verständlich erklärt.",
  text: "Jede Woche eine kurze Mail: eine Neuigkeit zu KI, ein Tipp zum Ausprobieren und wie ich ihn selbst nutze. Zum Schluss kommt das Meme der Woche.",
  form: {
    titel: "Trag dich ein.",
    text: "Deine E-Mail-Adresse genügt. Du kannst dich jederzeit wieder abmelden.",
    geschlossen: "Der Newsletter ist bald verfügbar.",
  },
  // Tip, own use and meme of the issue of 2026-10-29 (content/newsletter/2026-10-29-was-heisst-merak.md), in its own words.
  probe: {
    heading: "So liest sich eine Ausgabe.",
    kicker: "Tipp der Woche · 29. Oktober 2026",
    titel: "Schreib dir heute einen Feierabend-Zettel.",
    text: [
      "Bevor du Schluss machst, notierst du jede offene Sache und dahinter, wann du sie erledigst: „Rechnung Huber, morgen 8 Uhr.“ Wer lieber spricht, diktiert die Liste in ChatGPT oder Claude und lässt sie sich als Plan für morgen sortieren.",
      "Das klingt nach wenig, hat aber einen Grund. Die Psychologen Masicampo und Baumeister haben 2011 gezeigt, dass sich unerledigte Aufgaben so lange in die Gedanken drängen, bis es einen konkreten Plan für sie gibt. Erledigt sein müssen sie dafür noch nicht.",
      "Fünf Minuten am Ende des Tages, damit dein Kopf abends nicht weiterarbeitet.",
    ],
    studie: { label: "Zur Studie", href: "https://pubmed.ncbi.nlm.nih.gov/21688924/" },
    selbst: {
      kicker: "So nutze ich es",
      text: "Mein Feierabend-Zettel ist eine Datei. Am Ende jeder Arbeitssitzung trägt Claude dort ein, was offen ist und was der nächste Schritt ist, oft mit Datum. Am nächsten Morgen liest Claude die Datei zuerst und wir machen genau dort weiter.",
    },
    meme: {
      kicker: "Meme der Woche",
      src: "/images/newsletter/2026-10-29-meme.png",
      alt: "Comic in zwei Bildern. 17:00 Uhr: Jemand klappt zufrieden den Laptop zu. 23:40 Uhr: Er liegt wach im Bett und sein Gehirn fragt: Hast du eigentlich die Rechnung an Huber geschickt?",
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
