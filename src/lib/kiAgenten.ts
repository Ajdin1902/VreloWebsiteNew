// src/lib/kiAgenten.ts
//
// The KI-Agenten page (Ajdin 2026-12-01): the eight digital assistants in the
// look of the team PDF, ending on the Erstgespräch. Copy and order from
// docs/superpowers/specs/2026-12-01-ki-agenten-acht-assistenten-design.md.
// Rules: no robot name and no „HARMONIE“ until the lawyer has checked them
// (copy, alt texts and file names); no price, no client, no numbers; the
// assistant for the owner sits on top of the others, never „included“.
// `title` and `line` also feed the Leistungen menu (leistungenPages.ts).
import { CHECK_SRC, type CheckSrc } from "@/lib/prozessCheckCta";

export const KI_AGENTEN_PATH = "/leistungen/ki-agenten";

export type Feld = "tiefes-wasser" | "vrelo-petrol" | "gletscher" | "sonnenlicht" | "honig";

export type Assistent = {
  id: "marketing" | "vertrieb" | "buchhaltung" | "buero" | "projektdoku" | "kundenservice" | "personal" | "inhaber";
  job: string;
  kicker: string;
  zitat: string;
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
const KICKER = "Digitale Assistenz";
const alt = (job: string) => `Digitale Assistenz für ${job} bei der Arbeit`;

export const KI_AGENTEN: {
  title: string;
  line: string;
  metaDescription: string;
  src: CheckSrc;
  hero: { eyebrow: string; bild: string; alt: string; zahl: string; zahlText: string; ziel: string };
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
    bild: `${BILD}/team.webp`,
    alt: "Acht digitale Assistenten als Team an einer klaren Quelle",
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
        text: "Du weißt, wo alles steht. Nichts geht ohne dein OK raus.",
        bild: `${BILD}/fuer-dich.webp`,
        alt: "Ein Inhaber sitzt abends entspannt am Küchentisch",
        feld: "vrelo-petrol",
      },
      {
        label: "Für deine Kunden",
        claim: "Gut aufgehoben bis zur Wartung.",
        text: "Antwort in Minuten. Sie wissen immer, wer wann kommt.",
        bild: `${BILD}/fuer-kunden.webp`,
        alt: "Eine Kundin begrüßt einen Monteur an der Haustür",
        feld: "gletscher",
      },
      {
        label: "Für dein Team",
        claim: "Weniger Monotonie, mehr wertvolle Arbeit.",
        text: "Berichte per Chat. Jeder erhält kompetente Unterstützung.",
        bild: `${BILD}/fuer-team.webp`,
        alt: "Eine Mitarbeiterin sitzt entspannt an einem aufgeräumten Schreibtisch im Büro",
        feld: "sonnenlicht",
      },
    ],
  },
  assistenten: {
    heading: "Einer für jede Aufgabe.",
    liste: [
      {
        id: "marketing",
        job: "Marketing",
        kicker: KICKER,
        zitat: "„Ich schreibe deine Beiträge und Anzeigen und schaue, was wirklich Anfragen bringt.“",
        haken: ["Beiträge aus fertigen Aufträgen", "Anzeigen jeden Tag geprüft", "Online erst nach deinem Ja"],
        bild: `${BILD}/marketing.webp`,
        alt: alt("Marketing"),
        feld: "tiefes-wasser",
        bildFeld: "sonnenlicht",
      },
      {
        id: "vertrieb",
        job: "Vertrieb",
        kicker: KICKER,
        zitat: "„Ich beantworte jede Anfrage in Minuten und kümmere mich um jeden neuen Kunden.“",
        haken: ["Antwort in Minuten", "Termine von selbst gebucht", "Kein Angebot vergessen"],
        bild: `${BILD}/vertrieb.webp`,
        alt: alt("Vertrieb"),
        feld: "gletscher",
        bildFeld: "gletscher",
      },
      {
        id: "buchhaltung",
        job: "Buchhaltung",
        kicker: KICKER,
        zitat: "„Ich kümmere mich um deine Zahlen: Angebote, Rechnungen und Zahlungen.“",
        haken: ["Kein Abtippen mehr", "Zahlungen im Blick", "Belege komplett für den Steuerberater"],
        bild: `${BILD}/buchhaltung.webp`,
        alt: alt("Buchhaltung"),
        feld: "vrelo-petrol",
        bildFeld: "sonnenlicht",
      },
      {
        id: "buero",
        job: "Büro",
        kicker: KICKER,
        zitat: "„Ich behalte für alle den Durchblick, auch wenn es stressig wird.“",
        haken: ["Postfach sortiert und verteilt", "Neuer Plan am Krankheitstag", "Auftrag direkt aufs Handy"],
        bild: `${BILD}/buero.webp`,
        alt: alt("das Büro"),
        feld: "sonnenlicht",
        bildFeld: "gletscher",
      },
      {
        id: "projektdoku",
        job: "Projektdoku",
        kicker: KICKER,
        zitat: "„Ich dokumentiere jeden Auftrag sorgfältig, damit nichts verloren geht.“",
        haken: ["Berichte und Fotos per Chat", "Alles am richtigen Auftrag", "Keine Zusatzarbeit geht verloren"],
        bild: `${BILD}/projektdoku.webp`,
        alt: alt("die Projektdoku"),
        feld: "tiefes-wasser",
        bildFeld: "sonnenlicht",
      },
      {
        id: "kundenservice",
        job: "Kundenservice",
        kicker: KICKER,
        zitat: "„Ich betreue jeden Kunden, damit er sich von der Unterschrift bis zur Wartung gut aufgehoben fühlt.“",
        haken: ["Willkommen nach der Unterschrift", "Am Vortag: wer kommt wann", "Bewertung und Wartung im Blick"],
        bild: `${BILD}/kundenservice.webp`,
        alt: alt("den Kundenservice"),
        feld: "gletscher",
        bildFeld: "gletscher",
      },
      {
        id: "personal",
        job: "Personal",
        kicker: KICKER,
        zitat: "„Ich begleite jeden im Team vom ersten Tag an, damit er sich aufs Wichtige konzentrieren kann.“",
        haken: ["Bewerbungen sofort bestätigt", "Unterlagen vor dem ersten Tag", "Fristen und Nachweise im Blick"],
        bild: `${BILD}/personal.webp`,
        alt: alt("das Personal"),
        feld: "vrelo-petrol",
        bildFeld: "sonnenlicht",
      },
      {
        id: "inhaber",
        job: "Für dich",
        kicker: "Dein digitaler Assistent",
        zitat: "„Mit mir weißt du jederzeit, wo dein Betrieb gerade steht.“",
        haken: ["Morgens Überblick, abends Abschluss", "Alle Freigaben an einem Ort", "Fragen per Sprachnachricht"],
        bild: `${BILD}/inhaber.webp`,
        alt: "Dein digitaler Assistent",
        feld: "honig",
        bildFeld: "gletscher",
        oberste: true,
      },
    ],
  },
  letztesWort: {
    heading: "Du hast das letzte Wort.",
    von: "Dein Assistent · 6:12",
    nachricht:
      "Kevin ist krank. Vorschlag: Luka übernimmt die Wärmepumpe bei Maier, die Wartung bei Huber rückt auf Donnerstag.",
    dabei: "Mit dabei: neuer Tagesplan, Nachricht an Huber, Nachricht an Familie Maier.",
    knoepfe: ["Jetzt senden", "Später senden", "Ändern"],
    versprechen: [
      "Nichts geht ohne dein OK raus. Du bestimmst auch, wann.",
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
    reiheAlt: "Die acht digitalen Assistenten nebeneinander",
  },
};
