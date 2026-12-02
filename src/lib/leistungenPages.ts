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
    sub: "Such dir aus, was am besten passt. Den Rest klären wir im Gespräch.",
  },
  // In the order of `leistungen`.
  karten: [
    {
      titel: "Jemand muss lesen, sortieren oder antworten.",
      text: "E-Mails, Belege, Anfragen. Digitale Assistenten bereiten alles vor und du gibst es frei.",
    },
    {
      titel: "Es läuft jedes Mal gleich ab.",
      text: "Angebote, Rechnungen, neue Kunden. Das läuft von allein, ohne Abtippen.",
    },
    {
      titel: "Danach soll es einfach weiterlaufen.",
      text: "Ich mache die Updates und behebe Fehler. Nur wenn du das willst.",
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
  aufgaben: {
    heading: "Das macht bei dir keiner mehr von Hand.",
    heute: "Heute",
    dann: "Dann",
    liste: [
      { titel: "Angebot", heute: "Kundendaten abtippen und ans Nachfassen denken.", dann: "Das Angebot entsteht aus den Daten, die schon da sind." },
      { titel: "Rechnung", heute: "Schreiben, nummerieren, ablegen.", dann: "Ein Eintrag genügt. Sie liegt fertig im Kundenordner." },
      { titel: "Neuer Kunde", heute: "Ordner anlegen, Aufgaben verteilen, Willkommensmail schreiben.", dann: "Nach der Unterschrift ist alles angelegt." },
      { titel: "Daten übertragen", heute: "Dasselbe in drei Programme eintippen.", dann: "Einmal eingetragen, überall da." },
    ],
  },
  beispiel: { link: "Velp im Detail ansehen" },
  eigentum: {
    titel: "Alles gehört dir.",
    text: "Server und Konten laufen auf deinen Namen, die Daten bleiben bei dir. Du zahlst den Bau einmal, keine Lizenz an mich.",
  },
  abschluss: { heading: "Fang mit einer Aufgabe an.", lead: "Wir nehmen die, die dich am meisten Zeit kostet." },
} as const;

export const BETREUUNG = {
  meta: {
    title: "Betreuung und Wartung für Automatisierungen",
    description: `Betreuung und Wartung für Automatisierungen und KI-Assistenten: vier Stufen, von Updates bis zur festen Zusammenarbeit. ${WARTUNG_KUENDIGUNG}`,
  },
  hero: {
    eyebrow: "Betreuung & Wartung",
    titel: "Du merkst nur, dass alles läuft.",
    sub: "Für Systeme, die ich gebaut habe. Du entscheidest nach dem Bau, ob du das willst.",
  },
  vergleich: "Alle vier Stufen im Vergleich",
  abschluss: { heading: "Erst bauen, dann betreuen.", lead: "Im Gespräch klären wir, womit wir anfangen." },
} as const;
