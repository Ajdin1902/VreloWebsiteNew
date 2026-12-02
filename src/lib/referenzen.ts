// The named references. Both owners agreed to be named on 2026-11-05. /referenzen
// shows the whole case, the homepage `titel`, the number (MDZ) and Alen's quote.
// Short on purpose: one line before, three results (Ajdin 2026-12-02).
// MDZ is Ajdin's father's business: the family tie stands on
// /referenzen, the Regensburg page and the homepage card (UWG §5).
// Velp lists the HubSpot → Angebot → BoldSign → Drive → ClickUp chain: it runs
// for real customers (Ajdin confirmed 2026-12-02).

export type Referenz = {
  slug: string; // also the anchor suffix on /referenzen
  name: string; // also the logo's alt text
  label: string; // place line, e.g. Regensburg
  logo: { src: string; width: number; height: number };
  familie?: string;
  stimme: { text: string; name: string }; // the owner's approved quote
  zahl?: { wert: string; text: string }; // confirmed by the owner (Velp: Alen, 2026-12-02)
  titel: string;
  vorher: string;
  jetzt: string[];
  clip?: { mp4: string; poster: string };
  ablauf?: { titel: string; werkzeug: string }[]; // tool names only, never tool logos (trademark rule)
};

export function referenzAnchorId(slug: string): string {
  return `referenz-${slug}`;
}

// The same numbers as on /ueber-mich. Ajdin's own job, not a client: the text says so (UWG §5).
export const ERFAHRUNG = {
  zahl: "Über 160 Std.",
  text: "sparen meine Automatisierungen jede Woche in der Logistik eines internationalen Automobilkonzerns. Dort habe ich über drei Jahre als Angestellter gearbeitet.",
};

export const referenzen: Referenz[] = [
  {
    slug: "mdz",
    name: "MDZ Hausmeisterservice",
    label: "Regensburg",
    logo: { src: "/images/referenzen/mdz-logo.webp", width: 720, height: 280 },
    familie: "Betrieb meines Vaters",
    // Mirsad's words; second sentence reworded 2026-11-09, approved by Mirsad.
    stimme: {
      text: "„Meine ganze Büroarbeit wird unterwegs direkt per Chatnachricht erledigt. Endlich kann ich, wenn ich nach Hause komme, wirklich Feierabend machen.“",
      name: "Mirsad Dzafic",
    },
    zahl: { wert: "2 Std./Tag", text: "Büroarbeit weniger" },
    titel: "Das Büro läuft per Sprachnachricht.",
    vorher: "Früher: den ganzen Tag auf den Objekten, danach zwei Stunden Büro.",
    jetzt: [
      "Eine Sprachnachricht genügt: E-Mail, Termin und Aufgabe sind erledigt.",
      "Rechnungen entstehen im Chat, fertig als Word und PDF.",
      "Der Entsorgungsplan kommt jeden Monat von selbst.",
    ],
    clip: { mp4: "/video/ki-assistent.mp4", poster: "/video/ki-assistent.webp" },
  },
  {
    slug: "velp",
    name: "Velp",
    label: "Videoagentur · Regensburg",
    logo: { src: "/images/referenzen/velp-logo.webp", width: 720, height: 354 },
    // Approved by Alen 2026-11-09; last sentence left out 2026-12-02 (Ajdin).
    stimme: {
      text: "„Unsere zentrale Übersicht über alle Kundenprojekte wird automatisch aktualisiert. Nichts bleibt liegen und alle Deadlines werden eingehalten.“",
      name: "Alen Purisic",
    },
    // The number covers the project tasks, not the chain below (Ajdin 2026-12-02).
    zahl: { wert: "Rund 5 Std.", text: "pro Kunde gespart, weil sich die Projektaufgaben selbst anlegen" },
    titel: "Vom Angebot bis zum Kundenordner läuft alles von selbst.",
    vorher: "Früher: jede Info von Hand in drei Programmen nachgetragen.",
    jetzt: [
      "Jeder Schritt wird automatisch dokumentiert.",
      "Der Stand jedes Kunden ist auf einen Blick da.",
      "Die gesparten Stunden fließen in die Arbeit mit den Kunden.",
    ],
    ablauf: [
      { titel: "Kunde will ein Angebot", werkzeug: "HubSpot" },
      { titel: "Angebot", werkzeug: "sevDesk" },
      { titel: "Unterschrift", werkzeug: "BoldSign" },
      { titel: "Kundenordner und Willkommensmail", werkzeug: "Google Drive" },
      { titel: "Kundenkarte mit Aufgaben", werkzeug: "ClickUp" },
    ],
  },
];
