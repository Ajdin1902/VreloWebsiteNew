// src/lib/kiAgenten.ts
//
// The KI-Agenten page: the eight digital assistants in the look of the team
// PDF, ending on the Erstgespräch. Copy and order from
// docs/superpowers/specs/2026-12-01-ki-agenten-acht-assistenten-design.md.
// Since 2026-12-02 with their names (Ajdin), in the order that spells HARMONIE.
// Rules: never the replaced names (tested); no price, no client, no numbers;
// the assistant for the owner stands out, never „included“.
// `title` and `line` also feed the Leistungen menu (leistungenPages.ts).
import { CHECK_SRC, type CheckSrc } from "@/lib/prozessCheckCta";

export const KI_AGENTEN_PATH = "/leistungen/ki-agenten";

export type Feld = "tiefes-wasser" | "vrelo-petrol" | "gletscher" | "sonnenlicht" | "honig";

export type Assistent = {
  id: "marketing" | "vertrieb" | "buchhaltung" | "buero" | "projektdoku" | "kundenservice" | "personal" | "inhaber";
  /** Current cast names (Ajdin 2026-12-02); their initials spell HARMONIE in this order. */
  name: string;
  job: string;
  kicker: string;
  haken: [string, string, string];
  bild: string;
  alt: string;
  feld: Feld;
  bildFeld: "gletscher" | "sonnenlicht";
  /** The assistant for the owner: built on the others, shown apart. */
  oberste?: true;
};

export type Ergebnis = { label: string; claim: string; text: string; bild: string; alt: string; feld: Feld };

const BILD = "/images/assistenten";

export const KI_AGENTEN: {
  title: string;
  line: string;
  metaDescription: string;
  src: CheckSrc;
  hero: { eyebrow: string; titel: string; sub: string; wort: string; bild: string; alt: string; zahl: string; zahlText: string; ziel: string };
  ergebnisse: { heading: string; karten: [Ergebnis, Ergebnis, Ergebnis] };
  assistenten: { heading: string; liste: Assistent[] };
  letztesWort: {
    heading: string;
    von: string;
    nachricht: string;
    dabei: string;
    knoepfe: [string, string, string];
    versprechen: [string, string, string];
    klein: string;
  };
  abschluss: { heading: string; lead: string; reihe: string; reiheAlt: string };
} = {
  title: "KI-Agenten",
  line: "Acht digitale Assistenten nehmen deinem Team die stressige Arbeit ab.",
  metaDescription:
    "Acht digitale Assistenten für deinen Betrieb: Marketing, Vertrieb, Buchhaltung, Büro, Projektdoku, Kundenservice, Personal und einer für dich.",
  src: CHECK_SRC.kiAgenten,
  hero: {
    eyebrow: "KI-Agenten",
    titel: "Acht digitale Assistenten für mehr Harmonie bei der Arbeit.",
    sub: "Sie nehmen deinem Team die stressige Arbeit ab.",
    wort: "HARMONIE",
    bild: `${BILD}/team.webp`,
    alt: "Acht digitale Assistenten als Team an einer klaren Quelle, darüber das Wort HARMONIE",
    zahl: "8",
    zahlText: "Helfer für dich und dein Team.",
    ziel: "Ein Ziel: Abends ist dein Kopf frei.",
  },
  ergebnisse: {
    heading: "Wenn alles ineinandergreift.",
    karten: [
      {
        label: "Für dich",
        claim: "Abends ist der Kopf frei.",
        text: "Du weißt, wo alles steht. Nichts geht ohne dein OK raus. Automatisch läuft nur, was du vorher freigegeben hast.",
        bild: `${BILD}/fuer-dich.webp`,
        alt: "Ein digitaler Assistent steht mit einem Tablet neben dem Schreibtisch im Büro",
        feld: "vrelo-petrol",
      },
      {
        label: "Für deine Kunden",
        claim: "Gut aufgehoben bis zur Wartung.",
        text: "Antwort in Minuten. Sie wissen immer, wer wann kommt.",
        bild: `${BILD}/fuer-kunden.webp`,
        alt: "Ein digitaler Assistent mit großen Hörschalen winkt freundlich",
        feld: "gletscher",
      },
      {
        label: "Für dein Team",
        claim: "Weniger Monotonie, mehr wertvolle Arbeit.",
        text: "Berichte per Chat. Jeder erhält kompetente Unterstützung.",
        bild: `${BILD}/fuer-team.webp`,
        alt: "Ein digitaler Assistent prüft mit Lupe und Klemmbrett die Fotos eines Auftrags",
        feld: "sonnenlicht",
      },
    ],
  },
  assistenten: {
    heading: "Einer für jede Aufgabe.",
    liste: [
      {
        id: "vertrieb",
        name: "Hilario",
        job: "Vertrieb",
        kicker: "Digitaler Assistent",
        haken: ["Antwort in Minuten", "Termine von selbst gebucht", "Kein Angebot vergessen"],
        bild: `${BILD}/vertrieb.webp`,
        alt: "Hilario, digitaler Assistent für den Vertrieb",
        feld: "tiefes-wasser",
        bildFeld: "sonnenlicht",
      },
      {
        id: "personal",
        name: "Amabel",
        job: "Personal",
        kicker: "Digitale Assistentin",
        haken: ["Bewerbungen sofort bestätigt", "Unterlagen vor dem ersten Tag", "Fristen und Nachweise im Blick"],
        bild: `${BILD}/personal.webp`,
        alt: "Amabel, digitale Assistentin für das Personal",
        feld: "gletscher",
        bildFeld: "gletscher",
      },
      {
        id: "buero",
        name: "Rada",
        job: "Büro",
        kicker: "Digitale Assistentin",
        haken: ["Postfach sortiert und verteilt", "Neuer Plan am Krankheitstag", "Auftrag direkt aufs Handy"],
        bild: `${BILD}/buero.webp`,
        alt: "Rada, digitale Assistentin für das Büro",
        feld: "vrelo-petrol",
        bildFeld: "sonnenlicht",
      },
      {
        id: "kundenservice",
        name: "Mirna",
        job: "Kundenservice",
        kicker: "Digitale Assistentin",
        haken: ["Willkommen nach der Unterschrift", "Am Vortag: wer kommt wann", "Bewertung und Wartung im Blick"],
        bild: `${BILD}/kundenservice.webp`,
        alt: "Mirna, digitale Assistentin für den Kundenservice",
        feld: "sonnenlicht",
        bildFeld: "gletscher",
      },
      {
        id: "inhaber",
        name: "Odmor",
        job: "Für dich",
        kicker: "Dein digitaler Assistent",
        haken: ["Morgens Überblick, abends Abschluss", "Alle Freigaben an einem Ort", "Fragen per Sprachnachricht"],
        bild: `${BILD}/inhaber.webp`,
        alt: "Odmor, dein digitaler Assistent",
        feld: "honig",
        bildFeld: "gletscher",
        oberste: true,
      },
      {
        id: "buchhaltung",
        name: "Nehira",
        job: "Buchhaltung",
        kicker: "Digitale Assistentin",
        haken: ["Kein Abtippen mehr", "Zahlungen im Blick", "Belege komplett für den Steuerberater"],
        bild: `${BILD}/buchhaltung.webp`,
        alt: "Nehira, digitale Assistentin für die Buchhaltung",
        feld: "vrelo-petrol",
        bildFeld: "sonnenlicht",
      },
      {
        id: "marketing",
        name: "Iskra",
        job: "Marketing",
        kicker: "Digitale Assistentin",
        haken: ["Beiträge aus fertigen Aufträgen", "Anzeigen jeden Tag geprüft", "Online erst nach deinem Ja"],
        bild: `${BILD}/marketing.webp`,
        alt: "Iskra, digitale Assistentin für das Marketing",
        feld: "gletscher",
        bildFeld: "gletscher",
      },
      {
        id: "projektdoku",
        name: "Edib",
        job: "Projektdoku",
        kicker: "Digitaler Assistent",
        haken: ["Berichte und Fotos per Chat", "Alles am richtigen Auftrag", "Keine Zusatzarbeit geht verloren"],
        bild: `${BILD}/projektdoku.webp`,
        alt: "Edib, digitaler Assistent für die Projektdoku",
        feld: "tiefes-wasser",
        bildFeld: "sonnenlicht",
      },
    ],
  },
  letztesWort: {
    heading: "Du hast das letzte Wort.",
    von: "Odmor · 6:12",
    nachricht:
      "Kevin ist krank. Vorschlag: Luka übernimmt die Wärmepumpe bei Maier, die Wartung bei Huber rückt auf Donnerstag.",
    dabei: "Mit dabei: neuer Tagesplan, Nachricht an Huber, Nachricht an Familie Maier.",
    knoepfe: ["Jetzt senden", "Später senden", "Ändern"],
    versprechen: [
      "Nichts geht ohne dein OK raus. Du bestimmst auch, wann. Automatisch läuft nur, was du vorher freigegeben hast.",
      "Deine Daten bleiben bei dir. Die Assistenten verarbeiten sie innerhalb der EU.",
      "Sie arbeiten direkt in deinen Programmen: E-Mail, Kalender, Kunden, Aufträge und Buchhaltung.",
    ],
    klein:
      "Kunden bekommen jede Nachricht im Namen deines Betriebs. Automatische Antworten sind als automatisch gekennzeichnet.",
  },
  abschluss: {
    heading: "Fang mit einem an.",
    lead: "Wir starten dort, wo dich die Arbeit am meisten Zeit kostet.",
    reihe: `${BILD}/reihe.webp`,
    reiheAlt: "Die acht digitalen Assistenten nebeneinander, ihre Anfangsbuchstaben ergeben HARMONIE",
  },
};
