// src/lib/regensburg.ts
// Copy for the local page /automatisierung-regensburg (SEO pass 2026-11-12, homepage look
// and shorter texts 2026-12-04, Ajdin). One honest page, never a template doorway.
// Visits are promised for Regensburg only (Ajdin 2026-11-12). MDZ appears
// only on the homepage's card, with „Betrieb meines Vaters“ beside the name (UWG §5).

export const REGENSBURG_PATH = "/automatisierung-regensburg";

export const REGENSBURG = {
  meta: {
    title: "Automatisierung in Regensburg und der Oberpfalz",
    description:
      "Ich automatisiere wiederkehrende Aufgaben für Betriebe in Regensburg und der Oberpfalz. Erst prüfe ich deine Abläufe, dann baue ich.",
  },
  hero: {
    eyebrow: "Regensburg und Oberpfalz",
    title: "Automatisierung aus Regensburg.",
    line: "Ich schaue mir deine Abläufe an und automatisiere, was dich jeden Tag Zeit kostet.",
  },
  naehe: {
    heading: "Ein Ansprechpartner in deiner Nähe",
    text: "Bist du in Regensburg, komme ich gern zu dir in den Betrieb. Das erste Gespräch dauert 30 Minuten und kostet nichts.",
  },
  bauen: {
    heading: "Was ich mache",
    punkte: [
      { label: "KI-Assistenten", href: "/leistungen/ki-agenten", text: "für den täglichen Kleinkram" },
      { label: "Prozessautomatisierung", href: "/leistungen/prozessautomatisierung", text: "für Rechnungen und Angebote" },
      // The free look at the processes, steps 1 and 2 on /leistungen, no service of its own.
      { label: "Beratung", href: "/leistungen", text: "dazu, wo deine Zeit hingeht" },
    ],
  },
  referenzen: {
    heading: "Schon gebaut in Regensburg",
    link: "Zu den Referenzen",
  },
  footerLabel: "Automatisierung in Regensburg",
};
