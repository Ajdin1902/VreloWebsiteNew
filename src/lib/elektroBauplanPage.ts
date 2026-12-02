// src/lib/elektroBauplanPage.ts
// Copy for the Elektro variant of /bauplan/[code]. Source: spec section 5
// (docs/superpowers/specs/2026-10-29-elektro-bauplan-landing-design.md), frozen
// after Ajdin's approval: change only with his OK (2026-12-02: shortened to the order of every Bauplan page). German quotes as escapes.
import type { PdfFormCopy } from "@/components/bauplan/BauplanPdfForm";

export const elektroBauplanPage: {
  kicker: string;
  title: string;
  schmerz: { zeilen: string[] };
  loesung: { heading: string; sub: string };
  inhalt: { heading: string; punkte: string[] };
  pdf: { heading: string; intro: string; form: PdfFormCopy };
  angebot: {
    heading: string;
    beweis: string;
    schritte: { titel: string; text: string }[];
    garantie: { titel: string; text: string };
    knappheit: string;
    frage: string;
    cta: { text: string; href: string };
  };
} = {
  kicker: "Bauplan für Elektrobetriebe",
  title: "Mehr Büro als Baustelle?",
  schmerz: { zeilen: ["Tagsüber auf der Baustelle.", "Abends Angebote und Rechnungen.", "Am Wochenende der Rest."] },
  loesung: {
    heading: "Dein Bauplan zum Selbstbau: der eigene Büroassistent.",
    sub: "Er bereitet Angebote, Rechnungen und Bestellungen vor. DSGVO-konform.",
  },
  inhalt: {
    heading: "Das steht im Bauplan",
    punkte: [
      "Fünf Stufen: Fundament, Betriebsgehirn, Angebote und Rechnungen, Großhandel, Ausbau. Du fängst mit einer an.",
      "Zu jeder Stufe: \u201ESo gehst du vor\u201C, Schritt für Schritt.",
      "Beispiele mit Programmen, die du kennst: sevDesk, Lexware, ELDIS, Datanorm.",
      "Drei Regeln, damit nichts ohne deine Freigabe rausgeht und alles DSGVO-konform bleibt.",
    ],
  },
  pdf: {
    heading: "Den Bauplan als PDF",
    intro: "Kostenlos, sieben Seiten. Ich schicke ihn dir per Mail.",
    form: {
      label: "Deine E-Mail-Adresse",
      button: "PDF zuschicken",
      pending: "Wird gesendet …",
      hinweis: "Du bekommst nur diese eine Mail.",
      success: "Ist unterwegs. Schau auch im Spam-Ordner nach.",
    },
  },
  // The offer (Ajdin 2026-10-30): the page's only sales part, last on the page and on PDF page 7.
  // Public timeline = the first 2 days only. "Geld zurück" holds because the deposit is all he has
  // paid before acceptance (50/50, final invoice after acceptance): never pair it with full prepayment.
  angebot: {
    heading: "Keine Zeit zum Selbstbauen? Ich baue ihn dir mit Geld-zurück-Garantie.",
    // Proof right under the headline (Ajdin 2026-10-30); the number is Mirsad's confirmed one.
    beweis: "Ein Hausmeisterservice arbeitet schon damit: Der Inhaber spart jeden Tag zwei Stunden Büroarbeit.",
    schritte: [
      { titel: "Eine Stunde mit dir.", text: "Wir klären, was dein Assistent können soll. Danach baue ich, du arbeitest weiter." },
      {
        titel: "Erste Ergebnisse nach 2 Tagen.",
        text: "Dein Assistent läuft auf deinem Handy. Du sprichst Notizen, Termine und Mails ein, er legt alles an einem Ort ab.",
      },
      {
        titel: "Danach Schritt für Schritt.",
        text: "Angebote, Rechnungen, Großhandel. Jeden Baustein teste ich selbst, bevor du ihn bekommst.",
      },
      { titel: "Zum Schluss testest du.", text: "Die Schlussrechnung kommt erst, wenn alles für dich passt." },
    ],
    garantie: {
      titel: "Geld-zurück-Garantie",
      text: "Erfüllt der Assistent deine Anforderungen nicht, bekommst du deine Anzahlung zurück.",
    },
    // Real capacity, said publicly (Ajdin 2026-10-30). "noch 3" = free slots right now:
    // lower it with every signed build, or the scarcity turns false (UWG §5).
    knappheit: "Ich habe nur Kapazität für noch 3 Betriebe.",
    frage: "Du hast Fragen? Dann lass uns eine halbe Stunde sprechen.",
    cta: { text: "30 Minuten Gespräch buchen", href: "/kontakt?src=bauplan-elektro" },
  },
};
