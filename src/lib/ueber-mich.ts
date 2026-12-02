// All copy of /ueber-mich, short (Ajdin 2026-12-02). The number and its wording
// come from ERFAHRUNG (one source with /referenzen), the close from KI_AGENTEN.
export const UEBER_MICH: {
  hero: { eyebrow: string; titel: string; text: string; fakten: string };
  frueher: { titel: string; text: string; zitat: string; danach: string };
  heute: { titel: string; text: string; link: string };
  /** What the two words mean; the footer uses both. `clip` = the file name in public/video. */
  name: { clip: "quelle" | "merak"; titel: string; text: string; link?: { label: string; href: string } }[];
} = {
  hero: {
    eyebrow: "Über mich",
    titel: "Hallo, ich bin Ajdin.",
    text: "Ich baue KI-Assistenten und Automatisierungen für Betriebe in Regensburg, der Oberpfalz und darüber hinaus. Du sprichst immer direkt mit mir.",
    fakten: "Master of Science, OTH Regensburg. Und Kaffeeliebhaber.",
  },
  frueher: {
    titel: "Aufgaben, die jemand machen muss, aber niemand machen will.",
    text: "In meinem alten Job habe ich sie jeden Tag gesehen. Mehr als zehn davon habe ich automatisiert.",
    zitat: "„Seitdem dieser Prozess automatisiert läuft, habe ich völlig vergessen, dass es ihn überhaupt gibt.“",
    danach: "Immer wenn ich diesen Satz gehört habe, wusste ich: Genau so soll es sein.",
  },
  heute: {
    titel: "Heute baue ich das für Betriebe wie den meines Vaters.",
    text: "Er war den ganzen Tag auf den Objekten und saß danach noch zwei Stunden im Büro. Jetzt erledigt er das unterwegs per Sprachnachricht.",
    link: "So läuft es bei meinem Vater",
  },
  name: [
    {
      clip: "quelle",
      titel: "Vrelo heißt Quelle.",
      text: "Das Wort kommt aus Bosnien und Herzegowina, genau wie mein Name. An einer Quelle kommt das Wasser von selbst aus dem Boden. So soll auch deine tägliche Arbeit laufen.",
    },
    {
      clip: "merak",
      titel: "Merak ist der Kaffee danach.",
      text: "Die Arbeit ist erledigt, du setzt dich hin und dein Kopf ist frei. Ein deutsches Wort gibt es dafür nicht. Das Gefühl schon.",
      link: { label: "Was heißt eigentlich Merak?", href: "/ratgeber/was-heisst-merak" },
    },
  ],
};
