// src/lib/leistungenPages.ts
//
// Copy of /leistungen, /leistungen/prozessautomatisierung and /leistungen/betreuung.
// Ajdin 2026-12-02: only three services (KI-Assistenten, Prozessautomatisierung,
// Betreuung & Wartung), short, in the homepage's look. The audit is step 1 and 2 on
// the main page; the small KI services are no longer offered, their old links
// redirect (next.config.ts). /leistungen/ki-agenten has its own copy in kiAgenten.ts,
// the Betreuung tiers live in wartung.ts, Velp's case in referenzen.ts.
import { KI_AGENTEN, KI_AGENTEN_PATH } from "@/lib/kiAgenten";
import { WARTUNG_KUENDIGUNG } from "@/lib/wartung";

export type LeistungSlug = "ki-agenten" | "prozessautomatisierung" | "betreuung";
export type Leistung = { slug: LeistungSlug; href: string; label: string; /** Second line in the menu. */ kurz: string };

/** The three services: menu, sitemap, Ratgeber links and the cards on /leistungen. */
export const leistungen: [Leistung, Leistung, Leistung] = [
  { slug: "ki-agenten", href: KI_AGENTEN_PATH, label: KI_AGENTEN.title, kurz: "Lesen, sortieren, antworten" },
  { slug: "prozessautomatisierung", href: "/leistungen/prozessautomatisierung", label: "Prozessautomatisierung", kurz: "Was jedes Mal gleich abläuft" },
  { slug: "betreuung", href: "/leistungen/betreuung", label: "Betreuung & Wartung", kurz: "Damit alles weiterläuft" },
];

export function getLeistung(slug: string): Leistung | undefined {
  return leistungen.find((l) => l.slug === slug);
}

export const LEISTUNGEN = {
  meta: {
    title: "KI-Assistenten und Prozessautomatisierung",
    description:
      "KI-Automatisierung und Prozessautomatisierung für Betriebe und Unternehmen: Ich baue, was dir Arbeit abnimmt. Auf Wunsch betreue ich es danach.",
  },
  hero: {
    eyebrow: "Leistungen",
    titel: "Was soll dir jemand abnehmen?",
    sub: "Nicht sicher, was passt? Das finden wir im Gespräch heraus.",
  },
  /** The price question of src/lib/faq.ts. */
  kosten: { frage: "Was kostet eine Automatisierung?", link: "Was kostet das? Die Antwort steht in den FAQ" },
  // In the order of `leistungen`.
  karten: [
    {
      titel: "Jemand muss lesen, sortieren oder antworten.",
      text: "E-Mails, Belege und Anfragen bleiben nicht mehr bis abends liegen. Digitale Assistenten bereiten alles vor und du gibst es frei.",
    },
    {
      titel: "Es läuft jedes Mal gleich ab.",
      text: "Angebote, Rechnungen und neue Kunden laufen von allein. Dafür musst du abends nicht mehr an den Rechner.",
    },
    {
      titel: "Danach soll es einfach weiterlaufen.",
      text: "Dein System läuft auch ohne mich. Wenn du willst, mache ich die Updates und behebe Fehler.",
    },
  ],
  // Step 3 on this page: here it is not always an assistant.
  umsetzung: {
    titel: "Umsetzung",
    text: "Du bekommst ein Angebot mit festem Preis. Im Onboarding gibst du mir die Zugänge, dann baue ich in deinen Programmen. Du musst nichts lernen.",
  },
  beweis: { link: "Beide Projekte im Detail ansehen" },
} as const;

export const PROZESS = {
  meta: {
    title: "Prozessautomatisierung für Betriebe und Unternehmen",
    description:
      "Prozessautomatisierung für Betriebe und Unternehmen: Angebote, Rechnungen, neue Kunden und Datenübernahme laufen von allein, in deinen Programmen.",
  },
  hero: {
    eyebrow: "Prozessautomatisierung",
    titel: "Was jedes Mal gleich abläuft, läuft von allein.",
    sub: "In den Programmen, die du schon hast.",
  },
  // One job instead of four before/after cards (Ajdin 2026-12-02). `ok` marks what waits for him.
  auftrag: {
    heading: "Du hakst den Auftrag ab. Der Rest passiert von allein.",
    du: "Das machst du",
    ausloeser: "Auftrag Huber ist fertig.",
    system: "Das passiert von allein",
    danach: [
      { text: "Die Rechnung ist geschrieben." },
      { text: "Sie liegt im Kundenordner." },
      { text: "Sie geht an den Kunden.", ok: true },
      { text: "Zahlt er nicht, geht eine Erinnerung raus.", ok: true },
    ],
    ok: "nach deinem OK",
    auch: "Genauso geht es mit Angeboten, neuen Kunden und allem, was du heute doppelt eintippst.",
  },
  beispiel: { link: "Velp im Detail ansehen" },
  eigentum: {
    titel: "Alles gehört dir.",
    text: "Server und Konten laufen auf deinen Namen, die Daten bleiben bei dir. Den Bau zahlst du einmal. Der Server kostet dich danach rund 30 € im Monat.",
  },
  abschluss: { heading: "Fang mit einer Aufgabe an.", lead: "Wir nehmen die, die dich am meisten Zeit kostet." },
} as const;

export const BETREUUNG = {
  meta: {
    title: "Betreuung und Wartung für Automatisierungen",
    description: `Betreuung und Wartung für Automatisierungen und KI-Assistenten: drei Stufen, von Updates bis zur festen Zusammenarbeit. ${WARTUNG_KUENDIGUNG}`,
  },
  hero: {
    eyebrow: "Betreuung & Wartung",
    titel: "Du merkst nur, dass alles läuft.",
    sub: "Dein System läuft auch ohne. Mit Betreuung bleibt es aktuell und kann auf Wunsch immer mehr.",
  },
  vergleich: "Alle drei Stufen im Vergleich",
  abschluss: { heading: "Erst bauen, dann betreuen.", lead: "Betreuung gibt es für Systeme, die ich gebaut habe. Im Gespräch klären wir, womit wir anfangen." },
} as const;
