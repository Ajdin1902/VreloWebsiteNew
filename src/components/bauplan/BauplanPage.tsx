import type { ReactNode } from "react";
import { KICKER, TITEL } from "@/components/ki-agenten/felder";
import type { bauplanPage } from "@/lib/bauplanPage";
import { BauplanSeite } from "./BauplanSeite";

const SPALTEN = "md:grid-cols-[1.2fr_1.5fr_2.2fr_1.3fr] md:gap-6";

// The Agentur Bauplan. Without children it asks for nothing: the coded page is a gift from an outreach mail.
// The PDF refers to the five stations shown here.
export function BauplanPage({ data, form, children }: { data: typeof bauplanPage; form?: ReactNode; children?: ReactNode }) {
  const { heading, spalten, items, schluss } = data.stationen;
  return (
    <BauplanSeite
      kicker={data.kicker}
      titel={data.title}
      sub={data.herkunft}
      weg={{ heading: data.schmerz.heading, liste: data.schmerz.punkte.map((schritt) => ({ schritt })), satz: data.schmerz.schluss }}
      formular={{ heading: data.pdf.heading, text: "Ich schicke ihn dir per E-Mail." }}
      form={form}
      inhalt={{
        heading,
        teile: (
          <>
            {/* One header row on wide screens; on phones the labels stand inside each station. */}
            <div aria-hidden className={`${SPALTEN} hidden px-6 pb-3 text-vrelo-petrol md:grid`}>
              <span />
              {spalten.map((s) => (
                <span key={s} className={KICKER}>
                  {s}
                </span>
              ))}
            </div>
            <ol className="grid gap-2 md:gap-3">
              {items.map((s) => (
                <li key={s.name} className={`${SPALTEN} grid gap-1.5 rounded-2xl bg-sonnenlicht p-5 md:items-center md:px-6`}>
                  <h3 className={`text-2xl ${TITEL}`}>{s.name}</h3>
                  <p className="text-pretty leading-snug">
                    <span className="md:sr-only">{spalten[0]}: </span>
                    {s.heute}
                  </p>
                  <p className="text-pretty text-lg font-bold leading-snug">
                    <span className="sr-only">{spalten[1]}: </span>
                    {s.dann}
                  </p>
                  <p className="text-pretty leading-snug">
                    <span className="md:sr-only">{spalten[2]}: </span>
                    {s.bleibt}
                  </p>
                </li>
              ))}
            </ol>
          </>
        ),
        schluss,
      }}
    >
      {children}
    </BauplanSeite>
  );
}
