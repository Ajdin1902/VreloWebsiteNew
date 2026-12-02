import type { ReactNode } from "react";
import { KARTE, KICKER, TITEL } from "@/components/ki-agenten/felder";
import type { ReiheNische } from "@/lib/bauplanReihe";
import { web } from "@/lib/bauplanReihe/shared";
import { BauplanAbschluss } from "./BauplanAbschluss";
import { BauplanCheck } from "./BauplanCheck";
import { BauplanSeite } from "./BauplanSeite";

// The series: the trade's own pain is the headline, its own first task the biggest thing inside
// (Ajdin 2026-12-02). The PDF's question, chapters and statistic stay in the PDF.
export function ReiheBauplanPage({ data, form }: { data: ReiheNische; form?: ReactNode }) {
  return (
    <BauplanSeite
      kicker={data.kicker}
      titel={`${data.schmerz}.`}
      weg={{ heading: "So läuft es heute", liste: data.auftragsweg, satz: web.wegSatz }}
      formular={{ heading: "Hol dir den Bauplan.", text: `Kostenlos, ${data.pages} Seiten. Ich schicke ihn dir per E-Mail.` }}
      form={form}
      inhalt={{
        heading: web.heading,
        teile: (
          <div className="grid gap-3 sm:gap-4 lg:grid-cols-[3fr_2fr]">
            <div data-aufgabe className={`${KARTE} bg-honig p-6 md:p-9`}>
              <p className={KICKER}>{web.aufgabe}</p>
              <h3 className={`mt-4 text-balance text-2xl md:text-4xl ${TITEL}`}>{data.ersteAufgabe.titel}</h3>
              <p className="mt-4 text-pretty text-lg">{data.ersteAufgabe.text}</p>
              <p className="mt-4 text-pretty text-lg font-bold">{web.aufgabeSchluss}</p>
            </div>
            <div className="grid gap-3 sm:gap-4">
              {[
                { titel: web.programme.titel, text: web.programme.text(data.programme) },
                { titel: web.liste.titel, text: web.liste.text },
              ].map((t) => (
                <div key={t.titel} className={`${KARTE} flex flex-col justify-center bg-sonnenlicht p-6 md:p-8`}>
                  <h3 className="text-balance text-xl font-bold leading-snug">{t.titel}</h3>
                  <p className="mt-2 text-pretty text-lg leading-snug">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        ),
      }}
    >
      <BauplanCheck src={`bauplan-${data.slug}`} />
      <BauplanAbschluss src={`bauplan-${data.slug}`} />
    </BauplanSeite>
  );
}
