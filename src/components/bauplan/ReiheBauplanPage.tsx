import type { ReactNode } from "react";
import type { ReiheNische } from "@/lib/bauplanReihe";
import { deckblatt, inhaltWeb, wochenplan } from "@/lib/bauplanReihe/shared";
import { BauplanAbschluss } from "./BauplanAbschluss";
import { BauplanSeite } from "./BauplanSeite";

// The series: the trade's own pain is the headline. The PDF's question and its statistic stay in the PDF.
export function ReiheBauplanPage({ data, form }: { data: ReiheNische; form?: ReactNode }) {
  return (
    <BauplanSeite
      kicker={data.kicker}
      titel={`${data.schmerz}.`}
      weg={{ heading: "So läuft es heute", liste: data.auftragsweg, satz: deckblatt.kreisSatz }}
      formular={{ heading: "Hol dir den Bauplan.", text: `Kostenlos, ${data.pages} Seiten. Ich schicke ihn dir per E-Mail.` }}
      form={form}
      inhalt={{ heading: "Das steht drin.", punkte: wochenplan.tage.map((titel, i) => ({ titel, text: inhaltWeb[i] })), schluss: wochenplan.schluss }}
    >
      <BauplanAbschluss src={`bauplan-${data.slug}`} />
    </BauplanSeite>
  );
}
