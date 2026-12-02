import type { ReactNode } from "react";
import type { bauplanPage } from "@/lib/bauplanPage";
import { BauplanSeite } from "./BauplanSeite";

// The Agentur Bauplan. Without children it asks for nothing: the coded page is a gift from an outreach mail.
export function BauplanPage({ data, form, children }: { data: typeof bauplanPage; form?: ReactNode; children?: ReactNode }) {
  return (
    <BauplanSeite
      kicker={data.kicker}
      titel={data.title}
      sub={data.herkunft}
      weg={{ heading: data.schmerz.heading, liste: data.schmerz.punkte.map((schritt) => ({ schritt })), satz: data.schmerz.schluss }}
      formular={{ heading: data.pdf.heading, text: "Ich schicke ihn dir per E-Mail." }}
      form={form}
      inhalt={{ heading: data.pdfInhalt.heading, punkte: data.pdfInhalt.punkte.map((text) => ({ text })), schluss: data.pdfInhalt.ergebnis }}
    >
      {children}
    </BauplanSeite>
  );
}
