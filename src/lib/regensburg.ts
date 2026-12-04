// src/lib/regensburg.ts
// Copy for the local page /automatisierung-regensburg (SEO pass 2026-11-12, homepage look
// 2026-12-04, texts kept for Google). One honest page, never a template doorway.
// Visits are promised for Regensburg only (Ajdin 2026-11-12). The text says
// „der Betrieb meines Vaters“, the homepage's card below it names MDZ with the family tie (UWG §5).
import { leistungen } from "@/lib/leistungenPages";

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
    text: "Mein Büro liegt in der Dietrich-Bonhoeffer-Straße in Regensburg. Bist du in Regensburg, komme ich gern zu dir in den Betrieb. Das erste Gespräch dauert 30 Minuten und kostet nichts.",
  },
  bauen: {
    heading: "Was ich baue",
    text: "Zuerst prüfe ich, wo bei dir die Zeit hingeht. Dann automatisiere ich die Aufgabe, die dich am meisten kostet, zum Beispiel Rechnungen oder Angebote. Das System läuft auf deinem eigenen Server und gehört dir.",
    links: leistungen.slice(0, 2).map(({ label, href }) => ({ label, href })),
  },
  referenzen: {
    heading: "Schon gebaut in Regensburg",
    text: "Zwei Betriebe aus Regensburg arbeiten schon mit meinen Systemen. Einer davon ist der Betrieb meines Vaters.",
    link: "Zu den Referenzen",
  },
  footerLabel: "Automatisierung in Regensburg",
};
