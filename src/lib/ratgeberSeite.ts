// src/lib/ratgeberSeite.ts
// Words of the Ratgeber pages around the articles (Ajdin 2026-12-02). No fs here: the filter runs in the browser.
export const RATGEBER_SEITE = {
  meta: {
    title: "Ratgeber",
    description: "Kurze Artikel über KI und Automatisierung im Betrieb: was sie kann, was sie kostet und wo du anfängst.",
  },
  kicker: "Ratgeber",
  titel: "Kurz erklärt, für Betriebe.",
  neu: "Neu",
  alle: (n: number) => `Alle ${n} Artikel zeigen`,
  zurueck: "Alle Artikel",
  leistung: "Das kann ich dir abnehmen",
  bauplan: "Kostenlos für deine Branche",
  weiterlesen: "Weiterlesen",
  abschluss: {
    heading: "Was bleibt bei dir liegen?",
    lead: "Erzähl es mir in 30 Minuten. Danach bekommst du kostenlos deinen Fahrplan.",
  },
};

/** Lets the long compounds in headlines break at the right place on phones. Display only. */
export function umbruch(text: string): string {
  return text.replace(/\b(Prozess|Termin)(?=[a-zäöüß]{8,})/g, "$1\u00AD");
}
