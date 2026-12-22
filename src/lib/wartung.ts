// src/lib/wartung.ts
//
// The Wartung tiers (Ajdin 2026-11-11, spec
// docs/superpowers/specs/2026-11-11-leistungen-vorlagen-garantie-design.md §3.5).
// One source for the Betreuung page (no prices there for now, Ajdin
// 2026-12-22) and the FAQ price bullets.
// The tiers differ first by how much the system is improved and extended, then by
// how much of Ajdin's time the client gets. Partner is the anchor (×10).
// Each tier is spelled out row by row, so the step up shows;
// the last row (Ergebnis) tells the reader which tier fits what they want.
// Each cell is a list of short fragments (no full stops): one item renders as
// plain text, several as bullets (Ajdin 2026-11-11).
// Ajdin 2026-12-22: three tiers. The old Minimum (updates only) went into Basis, which
// is called Minimum now. Partner shows no price. The table has no rows for fix times,
// team or report: fix times stand on the cards. What sets the tiers apart is how much
// the system improves and learns to do, so that row comes first.
export type WartungTierId = "minimum" | "standard" | "partner";
export type WartungZeile = "zeit" | "laeuft" | "verbessern" | "ergebnis";
export type WartungTier = {
  id: WartungTierId;
  name: string;
  /** Line under the name: how close I work with them. */
  motto: string;
  /** Monthly net price; none for Partner (on request). */
  preisNetto?: number;
  grenze?: string;
  /** The tier's card on the Betreuung page; everything else stands in the table. */
  kurz: [string, string, string, string];
  zeilen: Record<WartungZeile, string[]>;
};

export const wartungZeilen: { id: WartungZeile; label: string }[] = [
  { id: "verbessern", label: "Neue Fähigkeiten" },
  { id: "zeit", label: "Zeit mit mir" },
  { id: "laeuft", label: "Läuft weiter" },
  { id: "ergebnis", label: "Ergebnis" },
];

export const wartungTiers: WartungTier[] = [
  {
    id: "minimum",
    name: "Minimum",
    motto: "Ich passe im Hintergrund auf",
    preisNetto: 349,
    kurz: ["Updates für Server und Programme", "Ich bekomme Alarm, wenn etwas hängt", "Backup geprüft", "Fehler in 2 Werktagen behoben"],
    zeilen: {
      zeit: ["Alle 4 Wochen 30 Minuten Call, wenn du ihn brauchst", "Fragen per E-Mail"],
      laeuft: ["Updates für Server und Programme", "Dein Server bleibt auf deinem Konto", "Überwachung mit echtem Alarm", "Backup geprüft", "Doku bei jeder Reparatur"],
      verbessern: ["Dein System bleibt, wie es ist"],
      ergebnis: ["Es läuft und ich passe auf", "Richtig, wenn dein System zuverlässig laufen soll"],
    },
  },
  {
    id: "standard",
    name: "Standard",
    motto: "Ich bin regelmäßig an deiner Seite",
    preisNetto: 945,
    kurz: ["Alles aus Minimum", "Jedes Quartal eine neue Fähigkeit", "Drei Änderungen im Monat", "Fehler in 1 Werktag behoben"],
    zeilen: {
      zeit: ["Alle 2 Wochen 30 Minuten Call", "Antwort auf deine Fragen am selben Werktag"],
      laeuft: ["Alles aus Minimum", "KI-Modelle und Prompts aktuell, wenn dein System KI nutzt", "Jedes Quartal ein Backup-Test", "Höhere Priorität"],
      verbessern: ["Jedes Quartal eine neue Fähigkeit, etwa eine Erinnerung oder eine Auswertung", "Drei Änderungen im Monat, etwa ein neues Feld oder eine neue Regel"],
      ergebnis: ["Es kann jedes Quartal mehr", "Richtig, wenn dein System mit deinem Betrieb wachsen soll"],
    },
  },
  {
    id: "partner",
    name: "Partner",
    motto: "Ich bin Teil von deinem Team",
    grenze: "Für höchstens zwei Betriebe",
    kurz: ["Alles aus Standard", "Jeden Monat ein Bautag für Neues", "Jede Woche eine Arbeitssitzung", "Fehler in 12 Stunden behoben"],
    zeilen: {
      zeit: ["Jede Woche eine Arbeitssitzung", "Direkter Draht per Telegram oder WhatsApp", "Ein Tag im Monat mit deinem Team"],
      laeuft: ["Alles aus Standard", "Höchste Priorität"],
      verbessern: ["Jeden Monat ein fester Bautag für neue Fähigkeiten", "Änderungen, sobald sie anstehen"],
      ergebnis: ["Wir automatisieren deinen Betrieb", "Richtig, wenn du Schritt für Schritt alles automatisieren willst, was sich lohnt"],
    },
  },
];

export const WARTUNG_TITEL = "Drei Stufen. Du wählst, wie viel du brauchst.";

/** Beside the cards. Fix times in Werktagen (Ajdin 2026-12-02): hours read as if nights and weekends counted. */
export const WARTUNG_FEHLERZEIT = "Fehler behebe ich Montag bis Freitag, 7 bis 17 Uhr.";

// Ajdin 2026-11-11: three months minimum, then monthly. Every cancellation line says this.
export const WARTUNG_KUENDIGUNG = "Ab dem 3. Monat monatlich kündbar.";

// Ajdin 2026-11-12: without Betreuung nobody updates the system any more; say so
// („von mir“: the server's own OS auto-patching keeps running).
export const WARTUNG_HINWEIS = `${WARTUNG_KUENDIGUNG} Kündigst du, läuft dein System weiter, nur ohne Updates und Anpassungen von mir.`;

const eur = new Intl.NumberFormat("de-DE");

/** The FAQ's price bullets (the only place on the site that shows them). */
export function wartungPreisPunkte(): string[] {
  const [m, s] = wartungTiers;
  const n = (t: WartungTier) => eur.format(t.preisNetto!);
  return [
    `Betreuung, wenn du willst: ${m.name} ${n(m)} oder ${s.name} ${n(s)} Euro im Monat, netto`,
    WARTUNG_KUENDIGUNG.replace(/\.$/, ""),
  ];
}
