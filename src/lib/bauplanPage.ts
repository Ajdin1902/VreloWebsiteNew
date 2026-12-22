// src/lib/bauplanPage.ts
// Copy for the unlisted /bauplan/[code] page. Source: spec §4 (2026-10-27-agentur-bauplan-design.md).
// Shortened 2026-12-02 to what every Bauplan page shows: the pain, the form, what he gets.
export const bauplanPage: {
  kicker: string;
  title: string;
  schmerz: { heading: string; punkte: string[]; schluss: string };
  herkunft: string;
  stationen: { heading: string; spalten: [string, string, string]; items: { name: string; heute: string; dann: string; bleibt: string }[]; schluss: string };
  pdf: { heading: string; label: string; button: string; pending: string; hinweis: string; success: string };
} = {
  kicker: "Bauplan für Agenturen",
  title: "Deine Agentur lebt von deinen Kunden. Das Drumherum frisst die Zeit dafür.",
  schmerz: {
    heading: "Hier geht deine Zeit hin",
    punkte: [
      "Angebot raus, keiner fasst nach.",
      "Onboarding-Antworten von Hand ins Board.",
      "Jedes Skript fängt bei null an.",
      "Das Board stimmt nur, wenn jemand dran denkt.",
      "Status ständig von Hand dokumentieren.",
      "Neuer Kunde: Nein sagen oder einstellen.",
    ],
    schluss: "Nichts davon bezahlt dein Kunde.",
  },
  herkunft: "Entstanden bei einer Videoagentur in Regensburg, konzipiert für jede Agentur.",
  // The PDF opens with "Auf der Seite hast du den Bauplan gesehen: fünf Stationen …, bei jeder steht,
  // was von allein laufen kann und was bei dir bleibt": this section must stay on the page.
  stationen: {
    heading: "Der Weg eines Kunden.",
    spalten: ["Heute", "Mit dem Bauplan", "Bleibt bei dir"],
    items: [
      {
        name: "Angebot",
        heute: "Von Hand geschrieben, nachgefasst nach Gefühl.",
        dann: "Liegt als Entwurf da. Mit Zustimmung geht nach 5 und 12 Tagen eine Erinnerung raus.",
        bleibt: "Preis, Gespräch, Freigabe",
      },
      {
        name: "Onboarding",
        heute: "Antworten abgetippt.",
        dann: "Der Fragebogen geht nach dem Ja raus. Die Antworten landen im Kundenordner.",
        bleibt: "Das Gespräch",
      },
      { name: "Skripte", heute: "Leere Seite.", dann: "Ein Entwurf aus den Antworten, im Stil deiner Agentur.", bleibt: "Idee und Feinschliff" },
      { name: "Texte", heute: "Jedes Mal neu.", dann: "Entwürfe im Stil deiner Agentur.", bleibt: "Die Entscheidung, was rausgeht" },
      {
        name: "Projektdoku",
        heute: "Board von Hand, Fristen im Kopf.",
        dann: "Jede Phase legt ihre Aufgaben mit Frist an. Ist alles erledigt, rückt die Karte weiter.",
        bleibt: "Feedback und Abnahme",
      },
    ],
    schluss: "Im PDF überträgst du das auf deine Agentur. Eine ruhige Stunde und ein Stift reichen.",
  },
  pdf: {
    heading: "Hol dir den Bauplan als PDF. Kostenlos.",
    label: "Deine E-Mail-Adresse",
    button: "Bauplan zuschicken",
    pending: "Wird gesendet …",
    hinweis: "Du bekommst nur diese eine Mail.",
    success: "Ist unterwegs. Schau auch im Spam-Ordner nach.",
  },
};
