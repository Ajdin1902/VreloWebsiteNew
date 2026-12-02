import type { ReactNode } from "react";
import type { elektroBauplanPage } from "@/lib/elektroBauplanPage";
import { CTAButton } from "@/components/CTAButton";
import { KARTE, TITEL } from "@/components/ki-agenten/felder";
import { BauplanSeite } from "./BauplanSeite";

// The same page as the others, closing on its own offer (Ajdin 2026-10-30): done-for-you with the
// deposit guarantee. The offer's words are the ones on PDF page 7, so they change only together.
export function ElektroBauplanPage({ data, form }: { data: typeof elektroBauplanPage; form?: ReactNode }) {
  const { schmerz, loesung, inhalt, pdf, angebot } = data;
  return (
    <BauplanSeite
      kicker={data.kicker}
      titel={data.title}
      weg={{ heading: "So läuft es heute", liste: schmerz.zeilen.map((schritt) => ({ schritt })) }}
      formular={{ heading: "Hol dir den Bauplan.", text: pdf.intro }}
      form={form}
      inhalt={{
        heading: loesung.heading,
        text: loesung.sub,
        teile: (
          <ul className="grid gap-2 md:grid-cols-2 md:gap-3">
            {inhalt.punkte.map((text) => (
              <li key={text} className="flex gap-4 rounded-2xl bg-sonnenlicht p-4 md:p-5">
                <span aria-hidden className="w-6 shrink-0 font-extrabold text-ember">
                  ✓
                </span>
                <span className="text-pretty leading-snug">{text}</span>
              </li>
            ))}
          </ul>
        ),
      }}
    >
      <section id="angebot" className="mx-auto max-w-6xl px-6 pb-16 pt-4 md:pb-24">
        <div className={`${KARTE} bg-tiefes-wasser p-6 text-papier md:p-10`}>
          <h2 className={`max-w-4xl text-balance text-3xl md:text-5xl ${TITEL}`}>{angebot.heading}</h2>
          <p data-testid="angebot-beweis" className="mt-5 max-w-3xl text-pretty text-lg font-semibold text-honig md:text-xl">
            {angebot.beweis}
          </p>
          <ol className="mt-8 grid gap-x-8 gap-y-6 md:grid-cols-2">
            {angebot.schritte.map((s, i) => (
              <li key={s.titel} className="flex gap-4">
                <span aria-hidden className={`w-7 shrink-0 text-4xl text-honig ${TITEL}`}>
                  {i + 1}
                </span>
                <p className="text-pretty text-lg leading-snug">
                  <strong className="block font-bold">{s.titel}</strong> <span className="text-gletscher">{s.text}</span>
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-8 rounded-2xl bg-honig p-6 text-tiefes-wasser md:p-8">
            <p className={`text-2xl md:text-3xl ${TITEL}`}>{angebot.garantie.titel}</p>
            <p className="mt-2 text-pretty text-lg leading-snug">{angebot.garantie.text}</p>
          </div>
          <p className="mt-8 text-lg font-semibold text-honig">{angebot.knappheit}</p>
          <p className="mt-1 text-pretty text-lg">{angebot.frage}</p>
          <div className="mt-5">
            <CTAButton href={angebot.cta.href} tone="dark">
              {angebot.cta.text}
            </CTAButton>
          </div>
        </div>
      </section>
    </BauplanSeite>
  );
}
