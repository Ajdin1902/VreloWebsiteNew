// src/lib/bauplanPage.ts
// Copy for the unlisted /bauplan/[code] page. Source: spec §4 (2026-10-27-agentur-bauplan-design.md).
// Shortened 2026-12-02 to what every Bauplan page shows: the pain, the form, what is inside.
export const bauplanPage: {
  kicker: string;
  title: string;
  schmerz: { heading: string; punkte: string[]; schluss: string };
  herkunft: string;
  pdfInhalt: { heading: string; punkte: string[]; ergebnis: string };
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
  pdfInhalt: {
    heading: "Das steckt drin.",
    punkte: [
      "Vier Prinzipien, drei Beispiele: Videodreh, Website, Kampagne.",
      "Bögen zum Ausfüllen: Input, Output, wer, was.",
      "Deine Programme und wie sie zusammenhängen.",
      "Der Prüfschritt vor jedem Entwurf.",
      "Der ganze Weg auf einer Seite.",
      "8 Seiten zum Ausdrucken.",
    ],
    ergebnis: "Am Ende: eine dokumentierte Quelle deiner Abläufe. Eine ruhige Stunde und ein Stift reichen.",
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
