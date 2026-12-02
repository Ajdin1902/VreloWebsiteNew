// src/lib/home.ts
//
// All homepage copy. Story and order from Ajdin, 2026-12-02:
// docs/superpowers/specs/2026-12-02-homepage-harmonie-design.md.
// Rules (tested): the eight help the people who are there, never instead of
// them; no price, but the running costs are named.
// The close comes from KI_AGENTEN.abschluss, the guarantee's title from GARANTIE.
import type { Assistent, Feld } from "@/lib/kiAgenten";

export const HOME: {
  hero: {
    eyebrow: string;
    titel: string;
    /** Beside the first button; the guarantee's title follows it (from GARANTIE). */
    zusage: string;
    film: {
      mp4: string;
      poster: string;
      beschreibung: string;
      ton: string;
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
    link: string;
    ok: { titel: string; text: string };
  };
  beispiel: { heading: string; punkte: string[]; quelle: string; mp4: string; poster: string };
  referenzen: { heading: string; link: string };
  ich: { heading: string; text: string[]; link: string };
  start: { heading: string; schritte: { titel: string; text: string }[]; garantie: string };
  /** `fragen` and `kostenFrage` are questions of src/lib/faq.ts: the answers come from there. */
  fragen: { heading: string; fragen: string[]; kostenFrage: string; kostenLink: string };
} = {
  hero: {
    eyebrow: "Digitale KI-Assistenten für deinen Betrieb",
    zusage: "30 Minuten, kostenlos.",
    titel: "Mehr Arbeit als Leute? Hol dir acht Helfer dazu.",
    film: {
      mp4: "/video/harmonie.mp4",
      poster: "/video/harmonie.webp",
      beschreibung:
        "Film, eine Minute, ohne Sprecher: Ein Inhaber sitzt abends noch über Mails, Anrufen und Fragen vom Team. Dann übernehmen acht digitale Assistenten und er hat abends den Kopf frei.",
      ton: "Mit Ton ansehen",
      kennzeichnung: "KI-generiertes Video",
      // From film-real/shots.json (v19); the web cut keeps its timeline.
      untertitel: [
        [0, 4, "Der Tag ist vorbei. Deine Arbeit nicht."],
        [6.5, 10, "Mails, Anrufe, Fragen vom Team."],
        [10, 13.5, "Ein Kunde wartet seit drei Tagen auf Antwort."],
        [13.5, 18, "Was liegen bleibt, nimmst du mit nach Hause."],
        [20, 23, "Du musst das nicht mehr alleine machen."],
        [23, 25.5, "Büro"],
        [25.5, 28, "Vertrieb"],
        [28, 31.5, "Kundenservice"],
        [31.5, 34, "Buchhaltung"],
        [34, 36.5, "Projektdoku"],
        [36.5, 39.2, "Personal"],
        [39.2, 41.8, "Marketing"],
        [41.8, 45.8, "Dein Assistent: Was dich braucht, liegt fertig vor dir."],
        [45.8, 48.8, "Nichts geht ohne dein OK raus."],
        [48.8, 54.3, "Abends ist dein Kopf frei."],
        [54.3, 60.3, "Für mehr Harmonie bei der Arbeit."],
      ],
    },
  },
  alltag: {
    heading: "Der Tag geht für Kleinkram drauf.",
    lead: "Jeder braucht etwas von dir. Was liegen bleibt, nimmst du mit nach Hause.",
    karten: [
      { von: "Aus dem Team", meldung: "Kannst du das noch ins System eintragen?", satz: "Dieselben Daten zweimal eintippen.", feld: "gletscher" },
      { von: "Neue E-Mail", meldung: "Wo ist das Angebot?", satz: "Kunden vertrösten, die auf ein Angebot warten.", feld: "sonnenlicht" },
      { von: "Krankmeldung", meldung: "Bin heute krank.", satz: "Den Plan umwerfen, weil jemand krank ist.", feld: "gletscher" },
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
    erklaerung:
      "Harmonie heißt: Die Arbeit passt wieder zu den Leuten, die da sind. Acht Assistenten übernehmen je eine Abteilung und arbeiten einander zu. Ihre Anfangsbuchstaben ergeben das Wort.",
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
    link: "Das übernehmen die acht im Detail",
    ok: {
      titel: "Nichts geht ohne dein OK raus.",
      text: "Deine Daten verarbeiten die Assistenten innerhalb der EU.",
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
      { titel: "Fahrplan", text: "Ein bis zwei Werktage später hast du ihn, kostenlos. Er gehört dir, auch ohne mich." },
      { titel: "Dein erster Assistent", text: "Du bekommst ein Angebot mit festem Preis. Im Onboarding gibst du mir die Zugänge, dann baue ich ihn für deinen Betrieb. Du musst nichts lernen." },
    ],
    // Ajdin's short form of GARANTIE.text (2026-12-02), same promise: the first result = the first point of the list.
    garantie:
      "Das erste Ergebnis läuft zwei Wochen nach dem Onboarding. Wenn nicht, bekommst du alles zurück, was du bis dahin gezahlt hast.",
  },
  // No price on the homepage: the cost question leads to its FAQ entry.
  fragen: {
    heading: "Was Inhaber vorher fragen.",
    fragen: [
      "Müssen meine Mitarbeiter etwas Neues lernen?",
      "Muss ich meine bestehenden Tools wechseln?",
      "Was passiert mit meinen Daten?",
      "Wie lange dauert die Umsetzung?",
    ],
    kostenFrage: "Was kostet eine Automatisierung?",
    kostenLink: "Was kostet das? Die Antwort steht in den FAQ",
  },
};
