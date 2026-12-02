// Shared copy and level rule for the Bauplan series (one free PDF guide per niche).
// Consumed by the PDF template guard and the web page; no price, duration,
// guarantee or capacity line belongs here (spec 2026-11-06-bauplan-reihe-design §4).

export type StationStand = "laeuft" | "papier" | "kopf";
export type Level = 0 | 1 | 2 | 3 | 4;

export function levelFor(counts: { laeuft: number; papier: number; kopf: number }, fundament: boolean): Level {
  if (counts.laeuft === 0) return counts.papier > counts.kopf ? 1 : 0;
  if (!fundament) return 2;
  return counts.laeuft >= 10 ? 4 : 3;
}

export const LEVELS: { level: Level; name: string; satz: string }[] = [
  { level: 0, name: "Im Kopf", satz: "Schreib auf, was du heute nur im Kopf trägst. Eine Station reicht für den Anfang." },
  { level: 1, name: "Verstreut", satz: "Vieles steht schon auf Papier oder in Dateien. Such dir die eine Station aus, die dich am meisten Zeit kostet." },
  { level: 2, name: "Erste Station läuft", satz: "Eine Station läuft von selbst. Als Nächstes brauchen deine Daten einen festen Platz, damit alles auf denselben Ort zugreift." },
  { level: 3, name: "Ein Ort", satz: "Deine Daten liegen an einem Ort. Jetzt holst du eine Station nach der anderen in dein System." },
  { level: 4, name: "Haus steht", satz: "Fast alles läuft von selbst. Schließ die letzten Lücken und schreib auf, wie die Stationen zusammenhängen." },
];

export const selbstcheck = {
  heading: "Dein Stand je Station",
  intro:
    "Mach pro Station ein Kreuz in einer der drei Spalten: läuft von selbst, auf Papier oder in Dateien, nur im Kopf. Zähl am Ende die Kreuze je Spalte.",
  spalten: ["Läuft von selbst", "Auf Papier oder in Dateien", "Nur im Kopf"] as [string, string, string],
  fundamentFrage: "Liegen deine Kundendaten an einem festen Ort, auf den alles zugreift?",
  blankHinweis: "Eine leere Zeile zählt als \u201Enur im Kopf\u201C.",
};

// Cover of every Bauplan: the reader's one-week path through chapters 2 to 5 (his pace, not
// a Vrelo duration). Rendered as "Tag <n> <titel>".
export const wochenplan = {
  heading: "Dieser Bauplan ist dein erster Schritt.",
  tage: ["Wo du stehst", "Deine Werkzeuge", "Deine Datenwege", "Das Fundament", "Die erste Station"],
  schluss: "Nach einer Woche weißt du, wo du anfängst.",
};

// The other series-wide cover lines: the caption under the niche's auftragsweg flow
// (ties to the circling step of chapter 3) and the line under the week path.
export const deckblatt = {
  kreisSatz: "Jeder Kreis ist eine Stelle, an der Zeit verloren geht. Im Bauplan findest du deine.",
  ziel: "Schritt für Schritt zu deinem KI-Betriebssystem.",
};

// Web page only (Ajdin 2026-12-02): the same two things beside every trade's first task.
export const web = {
  wegSatz: "An jeder markierten Stelle geht Zeit verloren.",
  heading: "Das steht drin.",
  aufgabe: "Damit fängst du an",
  aufgabeSchluss: "Der Bauplan zeigt dir Schritt für Schritt, wie du das einrichtest.",
  programme: {
    titel: "Was deine Programme schon können",
    text: (p: readonly [string, string, string]) => `Zum Beispiel ${p[0]}, ${p[1]} und ${p[2]}. Was sie können, schaltest du ein. Bauen musst du nur, was fehlt.`,
  },
  liste: { titel: "Wo bei euch die Zeit hängen bleibt", text: "Eine Liste zum Ankreuzen, Aufgabe für Aufgabe. Ein Stift reicht." },
};

export const abschluss = {
  heading: "Wenn du Fragen hast, melde dich. Kostenlos.",
  text: [
    "Im Prozess-Audit schauen wir gemeinsam, wo in deinem Betrieb die meiste Zeit hängen bleibt.",
    "Den Anfang macht ein Gespräch von 30 Minuten. Danach bekommst du in jedem Fall deinen Fahrplan.",
  ],
  button: "30 Minuten Gespräch vereinbaren",
};

/** The link in the PDF; the web page books through its own button (src bauplan-<slug>). */
export function abschlussHref(slug: string): string {
  return `https://vrelo-ki.de/kontakt?src=bauplan-${slug}-pdf`;
}
