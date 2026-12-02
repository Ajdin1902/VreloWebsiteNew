// Copy of /kontakt (Ajdin 2026-12-02): every „Erstgespräch buchen“ lands here, so booking comes first.
export const KONTAKT = {
  eyebrow: "Kontakt",
  titel: "Lass uns reden.",
  text: "Such dir einen Termin aus, ruf an oder schreib mir.",
  termin: {
    kicker: "Erstgespräch",
    titel: "30 Minuten, kostenlos.",
    punkte: [
      "Wir sprechen per Video. Den Link bekommst du per E-Mail.",
      "Du erzählst, was jeden Tag liegen bleibt.",
      "Ich sage dir ehrlich, ob und wie ich helfen kann.",
    ],
  },
  direkt: {
    titel: "Ajdin Dzafic",
    text: "Du sprichst immer direkt mit mir.",
    // The public address (Impressum + Datenschutz name the same one).
    mail: "kontakt@vrelo-ki.de",
  },
} as const;
