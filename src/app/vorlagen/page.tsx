// src/app/vorlagen/page.tsx
// The free assets: he picks his trade and lands on its Bauplan (Ajdin 2026-12-02).
// ?src= travels on to the next page (WeiterLink). All copy: src/lib/vorlagen.ts.
import type { Metadata } from "next";
import { BauplanAbschluss } from "@/components/bauplan/BauplanAbschluss";
import { WeiterLink } from "@/components/home/WeiterLink";
import { KARTE, KICKER, TITEL } from "@/components/ki-agenten/felder";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { CHECK_SRC } from "@/lib/prozessCheckCta";
import { canonical } from "@/lib/site";
import { VORLAGEN, VORLAGEN_PATH } from "@/lib/vorlagen";

export const metadata: Metadata = {
  alternates: { canonical: canonical(VORLAGEN_PATH) },
  title: VORLAGEN.meta.title,
  description: VORLAGEN.meta.description,
};

const kachel =
  "flex h-full min-h-16 items-center rounded-2xl bg-gletscher px-4 py-3 font-bold leading-tight transition-colors hover:bg-tiefes-wasser hover:text-papier focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vrelo-petrol focus-visible:ring-offset-2 focus-visible:ring-offset-papier md:min-h-24 md:px-5 lg:text-xl";
const knopf =
  "inline-flex min-h-11 items-center rounded-lg bg-amber px-5 py-2.5 text-sm font-semibold text-tiefes-wasser transition-colors hover:bg-honig focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-tiefes-wasser";

export default function VorlagenPage() {
  const { hero, betriebe, check, claude } = VORLAGEN;
  return (
    <>
      <div className="bg-papier text-tiefes-wasser">
        <div className="mx-auto max-w-6xl px-6 pb-4 pt-8 md:pt-16">
          <p className={`${KICKER} text-vrelo-petrol`}>{hero.eyebrow}</p>
          <h1 className={`mt-4 text-balance text-4xl md:text-6xl xl:text-7xl ${TITEL}`}>{hero.titel}</h1>
          <p className="mt-5 max-w-2xl text-pretty text-lg md:text-xl">{hero.sub}</p>

          <ul data-betriebe className="mt-7 grid grid-cols-2 gap-2 sm:gap-3 md:mt-10 md:grid-cols-4">
            {betriebe.map((b) => (
              <li key={b.slug}>
                <WeiterLink href={`${VORLAGEN_PATH}/${b.slug}`} className={kachel}>
                  {b.name}
                </WeiterLink>
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-3 sm:gap-4 md:mt-16 lg:grid-cols-[3fr_2fr]">
            <section id="prozess-check" className={`${KARTE} flex scroll-mt-24 flex-col justify-between gap-6 bg-tiefes-wasser p-6 text-papier md:p-9`}>
              <div>
                <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{check.titel}</h2>
                <p className="mt-4 max-w-xl text-pretty text-lg">{check.text}</p>
              </div>
              <p>
                <WeiterLink href={check.link.href} className={knopf}>
                  {check.link.text}
                </WeiterLink>
              </p>
            </section>
            <section id="claude-gehirn" className={`${KARTE} flex scroll-mt-24 flex-col justify-between gap-6 bg-sonnenlicht p-6 md:p-9`}>
              <div>
                <h2 className={`text-balance text-2xl md:text-3xl ${TITEL}`}>{claude.titel}</h2>
                <p className="mt-4 text-pretty">{claude.text}</p>
              </div>
              <p>
                <WeiterLink href={claude.link.href}>{claude.link.text}</WeiterLink>
              </p>
            </section>
          </div>
        </div>
      </div>

      <BauplanAbschluss src={CHECK_SRC.vorlagen} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Start", path: "/" },
          { name: "Vorlagen", path: VORLAGEN_PATH },
        ])}
      />
    </>
  );
}
