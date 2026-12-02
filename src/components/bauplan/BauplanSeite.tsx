import type { ReactNode } from "react";
import { KARTE, KICKER, TITEL } from "@/components/ki-agenten/felder";

// One layout for all sixteen Baupläne (Ajdin 2026-12-02): what goes wrong today, the
// form right beside it, what is inside, then whatever the caller closes with.
export function BauplanSeite({
  kicker,
  titel,
  sub,
  weg,
  formular,
  form,
  inhalt,
  children,
}: {
  kicker: string;
  titel: string;
  sub?: string;
  weg: { heading: string; liste: { schritt: string; verlust?: string }[]; satz?: string };
  formular: { heading: string; text: string };
  form?: ReactNode;
  inhalt: { heading: string; text?: string; punkte: { titel?: string; text: string }[]; schluss?: string };
  children?: ReactNode;
}) {
  return (
    <div className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 pb-8 pt-8 md:pb-12 md:pt-16">
        <p className={`${KICKER} text-vrelo-petrol`}>{kicker}</p>
        <h1 className={`mt-4 max-w-4xl text-balance text-4xl md:text-6xl ${TITEL}`}>{titel}</h1>
        {sub ? <p className="mt-5 max-w-2xl text-pretty text-lg">{sub}</p> : null}

        <div className="mt-7 grid gap-3 sm:gap-4 md:mt-10 lg:grid-cols-[3fr_2fr]">
          <section id="schmerz" className={`${KARTE} bg-tiefes-wasser p-6 text-papier md:p-9`}>
            <h2 className={`${KICKER} text-honig`}>{weg.heading}</h2>
            <ol className="mt-3">
              {weg.liste.map((s) => (
                <li key={s.schritt} className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-gletscher/20 first:border-t-0 ${weg.liste.length <= 3 ? `py-4 text-2xl md:py-6 md:text-4xl ${TITEL}` : "py-2.5 text-lg font-semibold leading-snug"}`}>
                  <span>{s.schritt}</span>
                  {s.verlust ? (
                    <span className="rounded-full border-2 border-amber px-2.5 py-0.5 text-sm text-honig">
                      <span className="sr-only">Verlust: </span>
                      {s.verlust}
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
            {weg.satz ? <p className="mt-4 text-pretty text-gletscher">{weg.satz}</p> : null}
          </section>

          <section id="pdf" className={`${KARTE} flex scroll-mt-24 flex-col justify-center bg-gletscher p-6 md:p-9`}>
            <h2 className={`text-balance text-3xl md:text-4xl ${TITEL}`}>{formular.heading}</h2>
            <p className="mt-3 text-pretty text-lg">{formular.text}</p>
            {form ? <div className="mt-6">{form}</div> : null}
          </section>
        </div>

        <section id="inhalt" className="mt-10 md:mt-16">
          <h2 className={`max-w-4xl text-balance text-3xl md:text-5xl ${TITEL}`}>{inhalt.heading}</h2>
          {inhalt.text ? <p className="mt-4 max-w-2xl text-pretty text-lg">{inhalt.text}</p> : null}
          <ol className={`mt-6 grid gap-2 md:mt-8 md:gap-3 ${inhalt.punkte.length === 5 ? "lg:grid-cols-5" : "md:grid-cols-2"}`}>
            {inhalt.punkte.map((p, i) => (
              <li key={p.text} className={`flex gap-4 rounded-2xl bg-sonnenlicht p-4 md:p-5 ${p.titel ? "lg:flex-col lg:gap-3" : ""}`}>
                {/* Chapters are numbered, a plain list of contents gets ticks. */}
                <span aria-hidden className={`w-6 shrink-0 text-ember ${p.titel ? `text-3xl ${TITEL}` : "font-extrabold"}`}>
                  {p.titel ? i + 1 : "✓"}
                </span>
                <span className="min-w-0">
                  {p.titel ? <span className="mb-1 block text-lg font-bold leading-snug">{p.titel}</span> : null}
                  <span className="block text-pretty leading-snug">{p.text}</span>
                </span>
              </li>
            ))}
          </ol>
          {inhalt.schluss ? <p className="mt-5 text-pretty text-lg font-bold">{inhalt.schluss}</p> : null}
        </section>
      </div>
      {children}
    </div>
  );
}
