// src/lib/vorlagen.ts
// Copy + routing data for the public /vorlagen hub. Since 2026-12-02 he picks his
// trade (Ajdin); the Baupläne are sent by e-mail (the request notifies Ajdin), the
// Claude-Gehirn stays the ungated gift page. The KI-Betriebssystem card is gone, its
// PDF stays online. The coded /bauplan/<code> outreach pages stay separate and noindex.
import type { BauplanVariant } from "@/lib/bauplan";
import { CHECK_SRC, checkHref, questionCountPhrase } from "@/lib/prozessCheckCta";
import { QUESTION_COUNT } from "@/lib/prozessCheck";

export const VORLAGEN_PATH = "/vorlagen";

// Public Bauplan copies: /vorlagen/<slug> renders the same page as the coded one.
export const vorlageBauplaene: Record<string, { variant: BauplanVariant; title: string; description: string }> = {
  "agentur-bauplan": {
    variant: "agentur",
    title: "Bauplan für Agenturen",
    description:
      "Kostenloser Bauplan für Agenturen: der Weg eines Kunden vom Angebot bis zur Projektdoku, mit Bögen zum Ausfüllen. Als PDF per E-Mail.",
  },
  "elektro-bauplan": {
    variant: "elektro",
    title: "Bauplan für Elektrobetriebe",
    description:
      "Kostenloser Bauplan für Elektrobetriebe: in fünf Stufen zum eigenen Büroassistenten für Angebote, Rechnungen und Bestellungen. Als PDF per E-Mail.",
  },
  "shk-bauplan": {
    variant: "shk",
    title: "Bauplan für SHK-Betriebe",
    description:
      "Kostenloser Bauplan für SHK-Betriebe: vom ersten Anruf bis zur Rechnung, mit einem Weg in fünf Tagen zur ersten Station. Als PDF per E-Mail.",
  },
  "gebaeudereinigung-bauplan": {
    variant: "gebaeudereinigung",
    title: "Bauplan für Gebäudereiniger",
    description:
      "Kostenloser Bauplan für Gebäudereiniger: von der ersten Anfrage bis zur Monatsrechnung, mit einem Weg in fünf Tagen zur ersten Station. Als PDF per E-Mail.",
  },
  "hausmeister-bauplan": {
    variant: "hausmeister",
    title: "Bauplan für Hausmeisterdienste",
    description:
      "Kostenloser Bauplan für Hausmeisterdienste: vom Auftrag der Hausverwaltung bis zum Leistungsnachweis, mit einem Weg in fünf Tagen zur ersten Station. Als PDF per E-Mail.",
  },
  "dach-bauplan": {
    variant: "dach",
    title: "Bauplan für Dachdecker und Spengler",
    description:
      "Kostenloser Bauplan für Dachdecker und Spengler: von der Schadensmeldung bis zur Rechnung, mit einem Weg in fünf Tagen zur ersten Station. Als PDF per E-Mail.",
  },
  "schreiner-bauplan": {
    variant: "schreiner",
    title: "Bauplan für Schreiner und Zimmerer",
    description:
      "Kostenloser Bauplan für Schreiner und Zimmerer: von der Anfrage bis zur Montage, mit einem Weg in fünf Tagen zur ersten Station. Als PDF per E-Mail.",
  },
  "maler-bauplan": {
    variant: "maler",
    title: "Bauplan für Malerbetriebe",
    description:
      "Kostenloser Bauplan für Malerbetriebe: von der Anfrage bis zur Schlussrechnung, mit einem Weg in fünf Tagen zur ersten Station. Als PDF per E-Mail.",
  },
  "fliesen-bauplan": {
    variant: "fliesen",
    title: "Bauplan für Fliesenleger",
    description:
      "Kostenloser Bauplan für Fliesenleger: von den ersten Fotos bis zur fertigen Fuge, mit einem Weg in fünf Tagen zur ersten Station. Als PDF per E-Mail.",
  },
  "galabau-bauplan": {
    variant: "galabau",
    title: "Bauplan für Garten- und Landschaftsbauer",
    description:
      "Kostenloser Bauplan für Garten- und Landschaftsbauer: von der Gartenanfrage bis zur Rechnung, mit einem Weg in fünf Tagen zur ersten Station. Als PDF per E-Mail.",
  },
  "spedition-bauplan": {
    variant: "spedition",
    title: "Bauplan für Speditionen",
    description:
      "Kostenloser Bauplan für Speditionen: von der Transportanfrage bis zur Rechnung, mit einem Weg in fünf Tagen zur ersten Station. Als PDF per E-Mail.",
  },
  "kurier-bauplan": {
    variant: "kurier",
    title: "Bauplan für Kurierdienste",
    description:
      "Kostenloser Bauplan für Kurierdienste: vom Auftrag am Telefon bis zum Zustellnachweis, mit einem Weg in fünf Tagen zur ersten Station. Als PDF per E-Mail.",
  },
  "umzug-bauplan": {
    variant: "umzug",
    title: "Bauplan für Umzugsunternehmen",
    description:
      "Kostenloser Bauplan für Umzugsunternehmen: von der Umzugsanfrage bis zum Festpreisangebot, mit einem Weg in fünf Tagen zur ersten Station. Als PDF per E-Mail.",
  },
  "architektur-bauplan": {
    variant: "architektur",
    title: "Bauplan für Architektur- und Ingenieurbüros",
    description:
      "Kostenloser Bauplan für Architektur- und Ingenieurbüros: von der Anfrage bis zum Honorarangebot, mit einem Weg in fünf Tagen zur ersten Station. Als PDF per E-Mail.",
  },
  "makler-bauplan": {
    variant: "makler",
    title: "Bauplan für Immobilienmakler",
    description:
      "Kostenloser Bauplan für Immobilienmakler: von den Objektunterlagen bis zum Exposé, mit einem Weg in fünf Tagen zur ersten Station. Als PDF per E-Mail.",
  },
  "finanzmakler-bauplan": {
    variant: "finanzmakler",
    title: "Bauplan für Finanz- und Versicherungsmakler",
    description:
      "Kostenloser Bauplan für Finanz- und Versicherungsmakler: von der Schadenmeldung bis zum Jahresgespräch, mit einem Weg in fünf Tagen zur ersten Station. Als PDF per E-Mail.",
  },
};

const CHECK_SATZ = `den Prozess-Check: fünf Minuten, ${questionCountPhrase(QUESTION_COUNT)}. Danach schicke ich dir deinen eigenen Plan. Darin steht, wo ich bei dir anfangen würde.`;

export const VORLAGEN: {
  meta: { title: string; description: string };
  hero: { eyebrow: string; titel: string; sub: string };
  /** The tiles, in reading order: every key of vorlageBauplaene once. Long names carry a soft hyphen for phones. */
  betriebe: { slug: string; name: string }[];
  check: { titel: string; text: string; link: { text: string; href: string } };
  claude: { titel: string; text: string; link: { text: string; href: string } };
  /** The same offer under every public Bauplan of eight pages; its link carries the Bauplan's src. */
  checkBauplan: { titel: string; text: string };
  /** In place of the form once he has sent it, and in his mail. Public pages only, the coded ones ask for nothing. */
  danach: { titel: string; text: string };
  danachElektro: { titel: string; text: string };
  /** The guarantee is for everyone, not only Elektro (Ajdin 2026-12-02). Promise and conditions: garantie.ts. */
  garantie: string;
  /** The close, also under every public Bauplan. */
  abschluss: { heading: string; lead: string };
} = {
  meta: {
    title: "Kostenlose Vorlagen",
    description:
      "Kostenlose Baupläne für Handwerk, Gebäude, Garten, Logistik, Büros, Agenturen und Makler: Du siehst, wo in deinem Betrieb die Zeit verloren geht.",
  },
  hero: {
    eyebrow: "Kostenlose Vorlagen",
    titel: "Was für einen Betrieb hast du?",
    sub: "Such dir deinen aus. Du bekommst kostenlos einen Plan per E-Mail. Er zeigt dir, wo bei euch die Zeit verloren geht.",
  },
  betriebe: [
    { slug: "shk-bauplan", name: "Heizung und Sanitär" },
    { slug: "elektro-bauplan", name: "Elektro" },
    { slug: "maler-bauplan", name: "Maler" },
    { slug: "dach-bauplan", name: "Dachdecker und Spengler" },
    { slug: "schreiner-bauplan", name: "Schreiner und Zimmerer" },
    { slug: "fliesen-bauplan", name: "Fliesenleger" },
    { slug: "galabau-bauplan", name: "Garten und Landschaft" },
    { slug: "gebaeudereinigung-bauplan", name: "Gebäude\u00ADreinigung" },
    { slug: "hausmeister-bauplan", name: "Hausmeister\u00ADdienst" },
    { slug: "spedition-bauplan", name: "Spedition" },
    { slug: "kurier-bauplan", name: "Kurierdienst" },
    { slug: "umzug-bauplan", name: "Umzug" },
    { slug: "agentur-bauplan", name: "Agentur" },
    { slug: "architektur-bauplan", name: "Architekten und Ingenieure" },
    { slug: "makler-bauplan", name: "Immobilien\u00ADmakler" },
    { slug: "finanzmakler-bauplan", name: "Versicherung und Finanzen" },
  ],
  check: {
    titel: "Keine Zeit oder nicht dabei?",
    text: `Dann mach ${CHECK_SATZ}`,
    link: { text: "Prozess-Check starten", href: checkHref(CHECK_SRC.vorlagen) },
  },
  claude: {
    titel: "Du arbeitest mit Claude?",
    text: "Ein fertiger Text für die Claude-App. Claude lernt damit deinen Betrieb kennen und hält sein Wissen selbst aktuell.",
    link: { text: "Zum Claude-Gehirn", href: "/claude-gehirn" },
  },
  checkBauplan: { titel: "Keine Zeit für acht Seiten?", text: `Mach ${CHECK_SATZ}` },
  danach: { titel: "Keine Zeit zum Ausfüllen?", text: "Dann machen wir es zusammen in 30 Minuten." },
  danachElektro: { titel: "Keine Zeit zum Selbstbauen?", text: "Dann sprechen wir 30 Minuten und du sagst mir, was dein Assistent können soll." },
  garantie: "Ich baue es dir auch. Mit Geld-zurück-Garantie.",
  abschluss: { heading: "Lieber gleich reden?", lead: "Du erzählst, was jeden Tag liegen bleibt. Danach bekommst du kostenlos deinen Fahrplan." },
};
