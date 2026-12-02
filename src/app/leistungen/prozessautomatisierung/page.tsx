import type { Metadata } from "next";
import { WeiterLink } from "@/components/home/WeiterLink";
import { Ablauf } from "@/components/referenzen/Ablauf";
import { GarantieKarte } from "@/components/referenzen/GarantieKarte";
import { Abschluss } from "@/components/ki-agenten/Abschluss";
import { KARTE as FORM, KICKER, TITEL } from "@/components/ki-agenten/felder";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { Kopf } from "@/components/leistungen/Kopf";
import { breadcrumbLd, serviceLd } from "@/lib/jsonld";
import { KARTE } from "@/lib/karte";
import { KI_AGENTEN } from "@/lib/kiAgenten";
import { PROZESS, getLeistung } from "@/lib/leistungenPages";
import { CHECK_SRC } from "@/lib/prozessCheckCta";
import { canonical } from "@/lib/site";
import { referenzAnchorId, referenzen } from "@/lib/referenzen";

const leistung = getLeistung("prozessautomatisierung")!;
const velp = referenzen.find((r) => r.slug === "velp")!;

export const metadata: Metadata = {
  alternates: { canonical: canonical(leistung.href) },
  title: PROZESS.meta.title,
  description: PROZESS.meta.description,
};

// One finished job and what follows by itself, then one real chain (Ajdin 2026-12-02).
export default function ProzessautomatisierungPage() {
  const { hero, auftrag, beispiel, eigentum, abschluss } = PROZESS;
  return (
    <>
      <Kopf hero={hero} src={CHECK_SRC.leistungProzessautomatisierung} />

      <section className="bg-papier text-tiefes-wasser">
        <div className="mx-auto max-w-6xl px-6 py-8 md:py-12">
          <h2 className={`max-w-4xl text-balance text-3xl md:text-5xl ${TITEL}`}>{auftrag.heading}</h2>
          <p className="mt-4 text-pretty text-lg md:text-xl">{auftrag.heute}</p>
          <div className={`${FORM} mt-6 grid bg-gletscher md:mt-10 md:grid-cols-[2fr_3fr]`}>
            <div className="flex flex-col justify-center bg-honig p-6 md:p-10">
              <p className={KICKER}>{auftrag.du}</p>
              <p className="mt-4 flex items-center gap-4">
                <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-tiefes-wasser text-3xl font-extrabold text-honig">
                  ✓
                </span>
                <span className={`text-balance text-2xl md:text-3xl ${TITEL} leading-[1.05]`}>{auftrag.ausloeser}</span>
              </p>
            </div>
            <div className="p-6 md:p-10">
              <p className={`${KICKER} text-vrelo-petrol`}>{auftrag.system}</p>
              {/* The lines come in one after the other, as if the system worked through them. */}
              <ul data-danach className="mt-4 space-y-2 md:space-y-3">
                {auftrag.danach.map((d, i) => (
                  <Reveal as="li" key={d.text} delayMs={i * 250} className="flex items-start gap-3 rounded-2xl bg-papier p-4 text-lg font-bold leading-snug">
                    <span aria-hidden className="text-ember">
                      ✓
                    </span>
                    <span className="flex flex-1 flex-wrap items-center justify-between gap-x-4 gap-y-1">
                      {d.text}
                      {"ok" in d ? <span className="rounded-full bg-sonnenlicht px-3 py-1 text-sm">{auftrag.ok}</span> : null}
                    </span>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-6 max-w-3xl text-pretty text-lg">{auftrag.auch}</p>
        </div>
      </section>

      <section className="bg-papier text-tiefes-wasser">
        <div className="mx-auto max-w-6xl px-6 py-4">
          <div className={`${FORM} bg-tiefes-wasser p-6 text-papier md:p-10`}>
            <p className={`${KICKER} text-honig`}>{`${velp.name} · ${velp.label}`}</p>
            <h2 className={`mt-3 text-balance text-3xl md:text-5xl ${TITEL}`}>{velp.titel}</h2>
            <p className="mt-4 text-pretty text-lg text-gletscher">{velp.vorher}</p>
            <Ablauf schritte={velp.ablauf!} />
            {/* Below the chain: the number belongs to the project tasks that follow step 5. */}
            <div className="mt-8 flex flex-col gap-x-6 gap-y-2 md:flex-row md:items-center">
              <p className={`whitespace-nowrap text-4xl text-honig md:text-5xl ${TITEL}`}>{velp.zahl!.wert}</p>
              <p className="max-w-sm text-pretty text-lg font-semibold leading-snug">{velp.zahl!.text}</p>
            </div>
          </div>
          <p className="mt-6">
            <WeiterLink href={`/referenzen#${referenzAnchorId(velp.slug)}`}>{beispiel.link}</WeiterLink>
          </p>
        </div>
      </section>

      <section className="bg-papier text-tiefes-wasser">
        <div className="mx-auto grid max-w-6xl gap-3 px-6 pt-6 sm:gap-4 lg:grid-cols-2">
          <div className={`${FORM} flex flex-col justify-end bg-gletscher p-6 md:p-10`}>
            <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{eigentum.titel}</h2>
            <p className="mt-5 text-pretty text-lg leading-snug">{eigentum.text}</p>
          </div>
          <GarantieKarte />
        </div>
      </section>

      <Abschluss abschluss={{ ...KI_AGENTEN.abschluss, ...abschluss }} src={CHECK_SRC.leistungProzessautomatisierung} telefon={KARTE.phone} />
      <JsonLd data={serviceLd({ slug: leistung.slug, title: leistung.label, metaDescription: PROZESS.meta.description })} />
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
