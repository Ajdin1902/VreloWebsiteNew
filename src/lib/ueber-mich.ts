// All copy of /ueber-mich, short (Ajdin 2026-12-02). Shared texts stay in one place:
// the number in ERFAHRUNG, Alen's words in HOME.harmonie.stimme, the guarantee in
// GARANTIE + HOME.start, the close in KI_AGENTEN.
export const UEBER_MICH: {
  hero: { eyebrow: string; titel: string; text: string; fakten: string; linkedin: string };
  /** His reason, close to his own words (Ajdin 2026-12-02). */
  warum: { titel: string; text: string[] };
  /** The consulting side of his group job (Ajdin 2026-12-21); the group stays unnamed. */
  beratung: { titel: string; text: string; schritte: string[] };
  /** 13 years in his father's business, where he automated first (Ajdin 2026-12-21). */
  betrieb: { eyebrow: string; titel: string; text: string; gelerntTitel: string; gelernt: string[]; automatisiertTitel: string; automatisiert: string[]; zahlText: string };
  /** Same promises as the FAQ; the guarantee follows as the third card. */
  zusagen: { titel: string; text: string }[];
  /** What the two words mean; the footer uses both. */
  name: { titel: string; text: string[]; link: { label: string; href: string } };
} = {
  hero: {
    eyebrow: "Über mich",
    titel: "Hallo, ich bin Ajdin.",
    text: "Ich baue KI-Assistenten und Automatisierungen in Regensburg. Damit der Kleinkram erledigt ist und du abends den Kopf frei hast.",
    fakten: "Master of Science in Wirtschaftsinformatik, OTH Regensburg. Und Kaffeeliebhaber.",
    linkedin: "Mein LinkedIn-Profil",
  },
  warum: {
    titel: "Aufgaben, die jemand machen muss, aber niemand machen will.",
    text: [
      "In meinem alten Job habe ich sie jeden Tag gesehen. Mehr als zehn davon habe ich automatisiert.",
      "Ein eigenes Unternehmen wollte ich schon immer. Mit Vrelo habe ich den besten Grund dafür: Ich befreie Betriebe von eintöniger Arbeit und gebe ihnen ihre Zeit zurück.",
    ],
  },
  beratung: {
    titel: "Im Konzern habe ich auch beraten.",
    text: "Kollegen kamen zu mir, wenn ein Ablauf nicht rund lief. Mit ihnen bin ich diese vier Schritte gegangen. Heute gehe ich sie mit dir.",
    schritte: ["Herausfinden, was hakt", "Festlegen, wie wir es angehen", "Messen", "Verbessern"],
  },
  betrieb: {
    eyebrow: "Seit 13 Jahren",
    titel: "Ich kenne die Seite des Inhabers.",
    text: "Mit 12 habe ich im Betrieb meines Vaters angefangen. Seitdem arbeite ich dort mit, neben Schule, Studium und Vollzeitjob.",
    gelerntTitel: "Dort habe ich gelernt, wie ein Betrieb läuft:",
    gelernt: ["Zufriedene Kunden", "Buchhaltung", "Marketing", "Tagesgeschäft", "Mitarbeiter"],
    automatisiertTitel: "Und dort habe ich zum ersten Mal automatisiert:",
    automatisiert: ["Rechnungen automatisch erstellen", "Die Website aufbauen", "Bewertungen sammeln", "Den Auftritt nach außen entwickeln"],
    zahlText: "Büroarbeit weniger, seit meine Automatisierungen dort laufen.",
  },
  zusagen: [
    {
      titel: "Du sprichst immer mit mir.",
      text: "Vom ersten Gespräch bis nach der Übergabe. Wenn es passt, komme ich zu dir in den Betrieb.",
    },
    {
      titel: "Alles gehört dir.",
      text: "Server, Konten, Daten und Doku. Dein System läuft weiter, auch wenn ich im Urlaub oder krank bin.",
    },
  ],
  name: {
    titel: "Vrelo heißt Quelle.",
    text: [
      "Das Wort kommt aus Bosnien und Herzegowina, genau wie mein Name. An einer Quelle kommt das Wasser von selbst aus dem Boden. So soll auch deine tägliche Arbeit laufen.",
      "Das Gefühl danach heißt Merak: Die Arbeit ist erledigt, du trinkst in Ruhe einen Kaffee und dein Kopf ist frei.",
    ],
    link: { label: "Was heißt eigentlich Merak?", href: "/ratgeber/was-heisst-merak" },
  },
};
