import type { Metadata } from "next";
import { Abschluss } from "@/components/ki-agenten/Abschluss";
import { KARTE as FORM, KICKER, TITEL } from "@/components/ki-agenten/felder";
import { JsonLd } from "@/components/JsonLd";
import { Kopf } from "@/components/leistungen/Kopf";
import { breadcrumbLd, serviceLd } from "@/lib/jsonld";
import { KARTE } from "@/lib/karte";
import { KI_AGENTEN } from "@/lib/kiAgenten";
import { BETREUUNG, getLeistung } from "@/lib/leistungenPages";
import { CHECK_SRC } from "@/lib/prozessCheckCta";
import { canonical } from "@/lib/site";
import { WARTUNG_FEHLERZEIT, WARTUNG_HINWEIS, WARTUNG_KUENDIGUNG, WARTUNG_PREIS_ZUSATZ, WARTUNG_TITEL, wartungPreis, wartungTiers } from "@/lib/wartung";
import { WartungTabelle } from "@/components/leistungen/WartungTabelle";

const leistung = getLeistung("betreuung")!;

export const metadata: Metadata = {
  alternates: { canonical: canonical(leistung.href) },
  title: BETREUUNG.meta.title,
  description: BETREUUNG.meta.description,
};

// Four cards to decide by; the whole table opens on a click (Ajdin 2026-12-02). No tier is marked as the suggested one.
export default function BetreuungPage() {
  const { hero, vergleich, abschluss } = BETREUUNG;
  return (
    <>
      <Kopf hero={hero} src={CHECK_SRC.leistungBetreuung} zusatz={WARTUNG_KUENDIGUNG} />

      <section className="bg-papier text-tiefes-wasser">
        <div className="mx-auto max-w-6xl px-6 pt-8 md:pt-12">
          <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{WARTUNG_TITEL}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 md:mt-10 lg:grid-cols-4">
            {wartungTiers.map((t) => (
              <article key={t.id} data-stufe={t.id} className={`${FORM} flex flex-col bg-tiefes-wasser p-6 text-papier`}>
                <h3 className={`${KICKER} text-honig`}>{t.name}</h3>
                <p className={`mt-3 text-balance text-2xl ${TITEL} leading-[1.05]`}>{t.zeilen.ergebnis[0]}</p>
                <p className="mt-3 text-pretty text-gletscher">{t.zeilen.ergebnis[1]}</p>
                <ul className="mt-5 flex flex-1 flex-col justify-end">
                  {t.kurz.map((p) => (
                    <li key={p} className="flex gap-2 border-t border-gletscher/20 py-2.5 font-semibold leading-snug">
                      <span aria-hidden className="font-extrabold text-honig">
                        ✓
                      </span>
                      <span className="text-pretty">{p}</span>
                    </li>
                  ))}
                </ul>
                <p className={`mt-5 text-4xl lg:text-3xl xl:text-4xl ${TITEL}`}>{wartungPreis(t)}</p>
                <p className="mt-2 text-sm text-gletscher">{t.grenze ?? WARTUNG_PREIS_ZUSATZ}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-pretty">
            {WARTUNG_HINWEIS} {WARTUNG_FEHLERZEIT}
          </p>
          <details className="group mt-6">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-3 rounded-sm font-semibold text-vrelo-petrol hover:text-tiefes-wasser focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vrelo-petrol [&::-webkit-details-marker]:hidden">
              <span className="underline underline-offset-4">{vergleich}</span>
              <span aria-hidden className="text-xl leading-none transition-transform group-open:rotate-45 motion-reduce:transition-none">
                +
              </span>
            </summary>
            <WartungTabelle />
          </details>
        </div>
      </section>

      <Abschluss abschluss={{ ...KI_AGENTEN.abschluss, ...abschluss }} src={CHECK_SRC.leistungBetreuung} telefon={KARTE.phone} />
      <JsonLd data={serviceLd({ slug: leistung.slug, title: leistung.label, metaDescription: BETREUUNG.meta.description })} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Start", path: "/" },
          { name: "Leistungen", path: "/leistungen" },
          { name: leistung.label, path: leistung.href },
        ])}
      />
    </>
  );
}
