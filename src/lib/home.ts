// src/lib/home.ts
//
// All homepage copy. Story and order from Ajdin, 2026-12-02:
// docs/superpowers/specs/2026-12-02-homepage-harmonie-design.md.
// Rules (tested): the eight help the people who are there, never instead of
// them; no price, but the running costs are named.
// The close's picture comes from KI_AGENTEN.abschluss, the guarantee's title from GARANTIE.
import type { Assistent, Feld } from "@/lib/kiAgenten";
import { SCHRITTE } from "@/lib/prozessCheck";

export const HOME: {
  abschluss: { heading: string; lead: string };
  hero: {
    eyebrow: string;
    titel: string;
    /** Beside the first button; the guarantee's title follows it (from GARANTIE). */
    zusage: string;
    film: {
      mp4: string;
      poster: string;
      beschreibung: string;
      kennzeichnung: string;
      /** [from, to, text] in seconds: the film's burnt-in captions, shown as text on phones. */
      untertitel: [number, number, string][];
    };
  };
  alltag: { heading: string; lead: string; karten: { von: string; meldung: string; satz: string; feld: Feld }[] };
  mehrArbeit: {
    heading: string;
    text: string;
    zahl: string;
    zahlText: string;
    quelle: { label: string; href: string };
  };
  harmonie: {
    heading: string;
    karten: { titel: string; text: string; feld: Feld }[];
    stimme: { text: string; name: string; betrieb: string };
  };
  abteilungen: {
    /** Ends on `wort`, which is marked in amber. */
    heading: string;
    wort: string;
    /** What Harmonie means, said once, right under the heading. */
    erklaerung: string;
    zeilen: Record<Assistent["id"], string>;
    /** Under the cards: the eight are a team that grows, not a package to buy at once. */
    wachsen: string;
    link: string;
    ok: { titel: string; text: string };
  };
  beispiel: { heading: string; punkte: string[]; quelle: string; mp4: string; poster: string };
  referenzen: { heading: string; link: string };
  ich: { heading: string; text: string[]; link: string };
  start: { heading: string; schritte: { titel: string; text: string }[]; garantie: string };
  /** `fragen` are questions of src/lib/faq.ts: the answers come from there. */
  fragen: { heading: string; fragen: string[] };
} = {
  hero: {
    eyebrow: "Digitale KI-Assistenten für deinen Betrieb",
    zusage: "30 Minuten, kostenlos.",
    // Critique 2026-12-05: „acht Helfer“ read like a staffing agency; „digitaler Assistent“ says it is software.
    titel: "Mehr Arbeit als Leute? Hol dir einen digitalen Assistenten dazu.",
    film: {
      mp4: "/video/kurze-frage.mp4",
      poster: "/video/kurze-frage.webp",
      beschreibung:
        "Film, eine halbe Minute: Ein Chef wird ständig unterbrochen, im Büro und abends zu Hause, immer mit „kurze Frage“. Dann hilft ein digitaler Assistent mit. Es wird so ruhig, dass der Chef selbst anruft und fragt, wie es läuft.",
      kennzeichnung: "KI-generiertes Video",
      // From schnitt/film-30s.de_DE.srt (HQ, film-kurze-frage, 31.4 s); the web cut keeps its timeline.
      untertitel: [
        [0, 3.14, "Chef, kurze Frage: Wo liegt das Angebot für Huber?"],
        [3.18, 4.75, "Chef, kurze Frage …"],
        [4.79, 6.39, "[Handy klingelt]"],
        [6.89, 7.95, "Kurze Frage?"],
        [7.99, 9.75, "Ja! Woher weißt du das?"],
        [9.79, 12.94, "[Telefon klingelt]"],
        [15, 16.78, "Wo liegt das Angebot für Huber?"],
        [16.82, 18.2, "Ist schon auf dem Weg zu dir."],
        [18.24, 18.89, "Danke!"],
        [18.93, 20.58, "[Stille. Eine Uhr tickt.]"],
        [21.87, 22.89, "Chef?"],
        [22.93, 24.44, "Kurze Frage …"],
        [25.41, 26.69, "… wie läuft’s?"],
        [27.01, 28.36, "… Läuft."],
      ],
    },
  },
  alltag: {
    heading: "Der Tag geht für Kleinkram drauf.",
    lead: "Jeder braucht etwas von dir. Was liegen bleibt, nimmst du mit nach Hause.",
    // Ajdin 2026-12-05: two cards, not four. The offer (like the film's first line) and the evening invoices.
    karten: [
      { von: "Neue E-Mail", meldung: "Wo ist das Angebot?", satz: "Kunden vertrösten, die auf ein Angebot warten.", feld: "gletscher" },
      { von: "Buchhaltung", meldung: "Drei Rechnungen sind noch nicht geschrieben.", satz: "Abends Rechnungen schreiben.", feld: "sonnenlicht" },
    ],
  },
  mehrArbeit: {
    heading: "Es ist mehr Arbeit vorhanden als Mitarbeiter.",
    text: "Und wenn alle Stellen besetzt sind? Solange alles von Hand läuft, bleibt es zu viel.",
    // Checked 2026-12-02 in the report (December 2025, page 4). The next one is due mid-December 2026.
    zahl: "36 %",
    zahlText: "der Unternehmen können offene Stellen zumindest teilweise nicht besetzen.",
    quelle: {
      label: "DIHK-Fachkräftereport 2025/2026, Umfrage unter fast 22.000 Unternehmen",
      href: "https://www.dihk.de/de/newsroom/dihk-legt-fachkraeftereport-2025-2026-vor-159712",
    },
  },
  harmonie: {
    // „Harmonie“ is said once, at the eight (Ajdin 2026-12-02: it was unclear and came up twice).
    heading: "Helfer, die zu deinem Betrieb passen.",
    karten: [
      {
        titel: "Immer da.",
        text: "Auch abends, am Wochenende und wenn jemand krank ist.",
        feld: "vrelo-petrol",
      },
      {
        titel: "Sie arbeiten, wie ihr arbeitet.",
        text: "In euren Programmen, nach euren Abläufen, so wie es dein Team am liebsten hat. Zum Beispiel mit Outlook, HubSpot, DATEV oder Lexware Office.",
        feld: "sonnenlicht",
      },
      {
        titel: "Kein zusätzliches Gehalt.",
        text: "Du zahlst einmal den Aufbau. Die laufenden Kosten sind ein Bruchteil der Gehaltskosten.",
        feld: "gletscher",
      },
    ],
    // Alen's words (Ajdin 2026-12-02); his longer quote stands at the references.
    stimme: { text: "„Ich muss nicht mehr an alles denken.“", name: "Alen Purisic", betrieb: "Velp · Videoagentur" },
  },
  abteilungen: {
    heading: "Zusammen bringen sie dir HARMONIE.",
    wort: "HARMONIE.",
    erklaerung: "Dein Arbeitsalltag läuft. Dein Kopf ist frei.",
    zeilen: {
      vertrieb: "Kein Angebot bleibt liegen.",
      personal: "Vor dem ersten Tag ist alles bereit.",
      buero: "Postfach und Plan sind sortiert.",
      kundenservice: "Kunden wissen, wer wann kommt.",
      inhaber: "Du weißt, wo alles steht.",
      buchhaltung: "Kein Abtippen mehr.",
      marketing: "Aus Beiträgen werden Aufträge.",
      projektdoku: "Fotos landen am richtigen Auftrag.",
    },
    wachsen: "Du fängst mit einem an. Die anderen kommen dazu, wenn du sie brauchst.",
    link: "Das übernehmen die acht im Detail",
    ok: {
      titel: "Nichts geht ohne dein OK raus.",
      // Ajdin 2026-12-05: only sensitive data is promised to stay in the EU (Bedrock EU); MDZ runs on Anthropic first-party. Same as the FAQ.
      text: "Sensible Daten verarbeiten die Assistenten innerhalb der EU.",
    },
  },
  // The product itself, once: MDZ's assistant in Telegram (the clip of /referenzen).
  beispiel: {
    heading: "Du sagst es. Der Assistent erledigt es.",
    punkte: [
      "Du schreibst oder sprichst, wie mit einem Kollegen.",
      "Er arbeitet in deinen Programmen: E-Mail, Kalender, Aufgaben, Rechnungen.",
      "Du musst kein neues Programm lernen.",
    ],
    quelle: "Aufnahme: der Assistent von MDZ Hausmeisterservice in Telegram.",
    mp4: "/video/ki-assistent.mp4",
    poster: "/video/ki-assistent.webp",
  },
  referenzen: { heading: "So läuft es in echten Betrieben.", link: "Beide Projekte im Detail ansehen" },
  // The numbers are the ones on /ueber-mich.
  ich: {
    heading: "Du sprichst mit dem, der es baut.",
    text: [
      "Ich bin Ajdin Dzafic aus Regensburg. Ich baue KI-Assistenten und Prozessautomatisierung für Betriebe in Regensburg, der Oberpfalz und darüber hinaus.",
      "Über drei Jahre lang habe ich in der Logistik eines internationalen Automobilkonzerns mehr als zehn Automatisierungen gebaut und betreut. Zusammen sparen sie dort jede Woche über 160 Stunden.",
    ],
    link: "Mehr über mich",
  },
  start: {
    heading: "So fangen wir an.",
    schritte: [
      { titel: "Gespräch", text: "30 Minuten, kostenlos. Du erzählst, was jeden Tag liegen bleibt." },
      { titel: "Fahrplan", text: "Ein bis zwei Werktage später siehst du, was sich automatisieren lässt und was dir das bringt. Kostenlos. Er gehört dir, auch ohne mich." },
      { titel: "Dein erster Assistent", text: "Du bekommst ein Angebot mit festem Preis. Im Onboarding gibst du mir die Zugänge, dann baue ich ihn für deinen Betrieb. Du musst nichts lernen." },
    ],
    // Ajdin's short form of GARANTIE.text (2026-12-02), same promise: the first result = the first point of the list.
    garantie:
      "Das erste Ergebnis läuft zwei Wochen nach dem Onboarding. Wenn nicht, bekommst du alles zurück, was du bis dahin gezahlt hast.",
  },
  // No price on the homepage and no link to it (Ajdin 2026-12-02); /leistungen links to the FAQ's price.
  fragen: {
    heading: "Was Inhaber vorher fragen.",
    fragen: [
      "Müssen meine Mitarbeiter etwas Neues lernen?",
      "Muss ich meine bestehenden Tools wechseln?",
      "Was passiert mit meinen Daten?",
      "Wie lange dauert die Umsetzung?",
    ],
  },
  // Ajdin's wording (2026-12-14); the number follows the questionnaire's screens.
  abschluss: {
    heading: "Fang so kostenlos an.",
    lead: `${SCHRITTE} kurze Schritte. 1 detaillierter Vorab-Fahrplan ein paar Minuten später für dich. Kostenlos.`,
  },
};
