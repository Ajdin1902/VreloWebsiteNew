import type { Metadata } from "next";
import { WeiterLink } from "@/components/home/WeiterLink";
import { Ablauf } from "@/components/referenzen/Ablauf";
import { GarantieKarte } from "@/components/referenzen/GarantieKarte";
import { Abschluss } from "@/components/ki-agenten/Abschluss";
import { KARTE as FORM, KICKER, TITEL } from "@/components/ki-agenten/felder";
import { JsonLd } from "@/components/JsonLd";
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

// Four tasks by hand and on their own, then one real chain (Ajdin 2026-12-02).
export default function ProzessautomatisierungPage() {
  const { hero, aufgaben, ok, beispiel, eigentum, abschluss } = PROZESS;
  return (
    <>
      <Kopf hero={hero} src={CHECK_SRC.leistungProzessautomatisierung} />

      <section className="bg-papier text-tiefes-wasser">
        <div className="mx-auto max-w-6xl px-6 py-8 md:py-12">
          <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{aufgaben.heading}</h2>
          <div className="mt-6 grid gap-3 sm:gap-4 md:mt-10 md:grid-cols-2">
            {aufgaben.liste.map((a) => (
              <article key={a.titel} className={`${FORM} flex flex-col bg-gletscher`}>
                <div className="flex-1 p-6 md:px-8">
                  <h3 className={`text-2xl md:text-3xl ${TITEL}`}>{a.titel}</h3>
                  <p className={`mt-5 ${KICKER} text-vrelo-petrol`}>{aufgaben.heute}</p>
                  <p className="mt-1 text-pretty text-lg leading-snug">{a.heute}</p>
                </div>
                <div className="bg-sonnenlicht p-6 md:px-8">
                  <p className={`${KICKER} text-ember`}>{aufgaben.dann}</p>
                  <p className="mt-1 text-pretty text-xl font-bold leading-snug">{a.dann}</p>
                </div>
              </article>
            ))}
          </div>
          <p className={`${FORM} mt-3 text-balance bg-vrelo-petrol p-6 text-2xl text-papier sm:mt-4 md:p-8 md:text-4xl ${TITEL} !leading-[1.1]`}>{ok}</p>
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
