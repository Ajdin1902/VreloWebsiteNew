// src/lib/home.ts
//
// All homepage copy. Story and order from Ajdin, 2026-12-02:
// docs/superpowers/specs/2026-12-02-homepage-harmonie-design.md.
// Rules (tested): the eight help the people who are there, never instead of
// them; the OK promise names what runs on its own; no price except the server.
// The close comes from KI_AGENTEN.abschluss, the guarantee from GARANTIE.
import type { Assistent, Feld } from "@/lib/kiAgenten";

export const HOME: {
  hero: {
    eyebrow: string;
    titel: string;
    sub: string;
    film: { mp4: string; poster: string; beschreibung: string; ton: string; kennzeichnung: string };
  };
  alltag: { heading: string; karten: { von: string; meldung: string; satz: string; feld: Feld }[]; schluss: string };
  mehrArbeit: {
    heading: string;
    absaetze: [string, string];
    zahl: string;
    zahlText: string;
    quelle: { label: string; href: string };
  };
  harmonie: {
    heading: string;
    lead: string;
    karten: { titel: string; text: string; assistent: Assistent["id"]; feld: Feld }[];
    stimme: { text: string; name: string; betrieb: string; klein: string };
  };
  abteilungen: {
    heading: string;
    zeilen: Record<Assistent["id"], string>;
    link: string;
    ok: { titel: string; text: string };
  };
  referenzen: { heading: string; link: string };
  start: { heading: string; schritte: { titel: string; text: string }[] };
} = {
  hero: {
    eyebrow: "Digitale Assistenten für deinen Betrieb",
    titel: "Mehr Arbeit als Leute? Hol dir acht Helfer dazu.",
    sub: "Acht digitale Assistenten entlasten dich und dein Team, in jeder Abteilung.",
    film: {
      mp4: "/video/harmonie.mp4",
      poster: "/video/harmonie.webp",
      beschreibung:
        "Film, eine Minute, ohne Sprecher: Ein Inhaber sitzt abends noch über Mails, Anrufen und Fragen vom Team. Dann übernehmen acht digitale Assistenten und er hat abends den Kopf frei.",
      ton: "Mit Ton ansehen",
      kennzeichnung: "KI-generiertes Video",
    },
  },
  alltag: {
    heading: "Der Tag geht für Kleinkram drauf.",
    karten: [
      { von: "Aus dem Team", meldung: "Hast du kurz Zeit?", satz: "Dieselben Daten zweimal eintippen.", feld: "gletscher" },
      { von: "Neue E-Mail", meldung: "Wo ist das Angebot?", satz: "Kunden vertrösten, die auf ein Angebot warten.", feld: "sonnenlicht" },
      { von: "Herr Maier", meldung: "Wann kommt der Monteur?", satz: "Den Plan umwerfen, weil jemand krank ist.", feld: "gletscher" },
      { von: "Rechnung offen", meldung: "Zahlung seit 14 Tagen fällig", satz: "Abends Rechnungen schreiben.", feld: "sonnenlicht" },
    ],
    schluss: "Jede Aufgabe für sich ist klein. Zusammen sind es Stunden.",
  },
  mehrArbeit: {
    heading: "Es ist mehr Arbeit da als Menschen.",
    absaetze: [
      "Die Stelle im Büro ist ausgeschrieben. Die Arbeit wartet nicht, bis jemand anfängt.",
      "Und wenn alle Stellen besetzt sind? Solange alles von Hand läuft, bleibt es zu viel.",
    ],
    // Checked 2026-12-02 in the report (December 2025, page 4). The next one is due mid-December 2026.
    zahl: "36 %",
    zahlText: "der Unternehmen können offene Stellen zumindest teilweise nicht besetzen.",
    quelle: {
      label: "DIHK-Fachkräftereport 2025/2026, Umfrage unter fast 22.000 Unternehmen",
      href: "https://www.dihk.de/de/newsroom/dihk-legt-fachkraeftereport-2025-2026-vor-159712",
    },
  },
  harmonie: {
    heading: "So fühlt sich Harmonie bei der Arbeit an.",
    lead: "Dein Team hat den Rücken frei. Du hast abends den Kopf frei.",
    karten: [
      {
        titel: "Immer da.",
        text: "Auch abends, am Wochenende und wenn jemand krank ist.",
        assistent: "kundenservice",
        feld: "vrelo-petrol",
      },
      {
        titel: "Sie arbeiten, wie ihr arbeitet.",
        text: "In euren Programmen, nach euren Abläufen, so wie es dein Team am liebsten hat. Zum Beispiel mit Outlook, HubSpot, DATEV oder Lexware Office.",
        assistent: "buero",
        feld: "sonnenlicht",
      },
      {
        titel: "Kein zusätzliches Gehalt.",
        text: "Du zahlst einmal den Aufbau. Laufend kommen der Server mit rund 30 € im Monat und die KI-Nutzung dazu.",
        assistent: "buchhaltung",
        feld: "gletscher",
      },
    ],
    stimme: {
      text: "„Endlich kann ich, wenn ich nach Hause komme, wirklich Feierabend machen.“",
      name: "Mirsad Dzafic",
      betrieb: "MDZ Hausmeisterservice · Betrieb meines Vaters",
      klein: "Seine Büroarbeit erledigt er heute unterwegs per Chatnachricht.",
    },
  },
  abteilungen: {
    heading: "Für jede Abteilung einer.",
    zeilen: {
      vertrieb: "Kein Angebot bleibt liegen.",
      personal: "Vor dem ersten Tag ist alles bereit.",
      buero: "Postfach und Plan sind sortiert.",
      kundenservice: "Kunden wissen, wer wann kommt.",
      inhaber: "Du weißt, wo alles steht.",
      buchhaltung: "Kein Abtippen mehr.",
      marketing: "Aus Aufträgen werden Beiträge.",
      projektdoku: "Fotos landen am richtigen Auftrag.",
    },
    link: "Das übernehmen die acht im Detail",
    ok: {
      titel: "Nichts geht ohne dein OK raus.",
      text: "Automatisch läuft nur, was du vorher freigegeben hast. Deine Daten verarbeiten die Assistenten innerhalb der EU.",
    },
  },
  referenzen: { heading: "So läuft es in echten Betrieben.", link: "Beide Projekte im Detail ansehen" },
  start: {
    heading: "So fangen wir an.",
    schritte: [
      { titel: "Gespräch", text: "30 Minuten, kostenlos. Du erzählst, was jeden Tag liegen bleibt." },
      { titel: "Fahrplan", text: "Ein bis zwei Werktage später hast du ihn, kostenlos. Er gehört dir, auch ohne mich." },
      { titel: "Dein erster Assistent", text: "Ich baue ihn für deinen Betrieb und richte ihn ein. Du musst nichts lernen." },
    ],
  },
};
