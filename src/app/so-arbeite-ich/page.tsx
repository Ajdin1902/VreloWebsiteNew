import type { Metadata } from "next";
import Image from "next/image";
import { WeiterLink } from "@/components/home/WeiterLink";
import { Abschluss } from "@/components/ki-agenten/Abschluss";
import { FELD, KARTE, KICKER, TITEL } from "@/components/ki-agenten/felder";
import { faqHref } from "@/lib/faq";
import { GARANTIE } from "@/lib/garantie";
import type { Feld } from "@/lib/kiAgenten";
import { KI_AGENTEN } from "@/lib/kiAgenten";
import { portraits } from "@/lib/portraits";
import { KARTE as VISITENKARTE } from "@/lib/karte";
import { CHECK_SRC } from "@/lib/prozessCheckCta";
import { canonical } from "@/lib/site";
import { SO_ARBEITE_ICH as S } from "@/lib/soArbeiteIch";

// How I work, short (Ajdin 2026-12-21): headlines carry the page, cards on blank paper,
// colour and pictures only inside cards. Spec docs/superpowers/specs/2026-12-21-gut-zu-wissen-so-arbeite-ich-design.md.
export const metadata: Metadata = {
  alternates: { canonical: canonical("/so-arbeite-ich") },
  title: "So arbeite ich",
  description:
    "Wie ich arbeite: der Weg vom Erstgespräch bis zur Abnahme, die Garantie, wie du zahlst und was immer dabei ist.",
};

const REIHE = "mx-auto max-w-6xl px-6";
const H2 = `text-balance text-3xl md:text-5xl ${TITEL}`;
const SUB = "mt-3 max-w-2xl text-pretty text-lg md:text-xl";
const SCHRITT_FELDER: Feld[] = ["gletscher", "sonnenlicht", "vrelo-petrol", "tiefes-wasser"];

export default function SoArbeiteIchPage() {
  return (
    <div className="bg-papier pb-4 text-tiefes-wasser">
      <section className={`${REIHE} grid items-center gap-8 pb-8 pt-8 md:grid-cols-[1fr_20rem] md:gap-12 md:pb-12 md:pt-16 lg:grid-cols-[1fr_24rem]`}>
        <div>
          <h1 className={`max-w-4xl text-balance text-5xl md:text-7xl ${TITEL}`}>{S.kopf.titel}</h1>
          <p className={SUB}>{S.kopf.sub}</p>
        </div>
        {/* Ajdin 2026-12-21: the Fahrplan example on the right, in a card (pictures only inside cards). */}
        <div className={`${KARTE} bg-gletscher p-4 md:p-5`}>
          <Image
            src={S.kopf.bild.src}
            alt={S.kopf.bild.alt}
            width={S.kopf.bild.width}
            height={S.kopf.bild.height}
            priority
            sizes="(min-width: 1024px) 24rem, (min-width: 768px) 20rem, 90vw"
            className="h-72 w-full rounded-xl bg-white object-cover object-top shadow-sm md:h-96"
          />
        </div>
      </section>

      <section aria-labelledby="weg" className={`${REIHE} py-8 md:py-12`}>
        <h2 id="weg" className={H2}>{S.weg.titel}</h2>
        <p className={SUB}>{S.weg.sub}</p>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 md:mt-10 lg:grid-cols-4">
          {S.weg.schritte.map((s, i) => {
            const f = FELD[SCHRITT_FELDER[i % SCHRITT_FELDER.length]];
            return (
              <li key={s.titel} className={`${KARTE} flex flex-col p-5 md:p-6 ${f.bg} ${f.text}`}>
                <div className="flex items-start justify-between gap-2">
                  <p aria-hidden className={`text-4xl ${TITEL} ${f.initiale}`}>{i + 1}</p>
                  {"kostenlos" in s ? (
                    <p className={`${KICKER} rounded-full bg-honig px-3 py-1 text-tiefes-wasser`}>{S.weg.marke}</p>
                  ) : null}
                </div>
                <h3 className={`mt-3 text-2xl ${TITEL}`}>{s.titel}</h3>
                <p className="mt-2 text-pretty">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </section>

      {/* The target of every guarantee card on the site: the conditions stay here, one click away (UWG § 5). Never inside Reveal. */}
      <section id="garantie" aria-labelledby="garantie-titel" className={`${REIHE} scroll-mt-24 py-8 md:py-12`}>
        <h2 id="garantie-titel" className={H2}>{S.garantie.titel}</h2>
        <div className="mt-6 grid gap-3 sm:gap-4 md:mt-10 md:grid-cols-3">
          {S.garantie.karten.map((k, i) => (
            <div key={k.titel} className={`${KARTE} p-6 md:p-8 ${i === 0 ? "bg-honig" : "bg-gletscher"}`}>
              <h3 className={`text-balance text-2xl md:text-3xl ${TITEL}`}>{k.titel}</h3>
              <p className="mt-3 text-pretty text-lg leading-snug">{k.text}</p>
            </div>
          ))}
        </div>
        <ul className="mt-5 space-y-1 text-sm text-stumm">
          {GARANTIE.bedingungen.map((b) => (
            <li key={b}>{b}.</li>
          ))}
        </ul>
        <p className="mt-4">
          <WeiterLink href={faqHref(GARANTIE.faqFrage)}>{S.garantie.faqLink}</WeiterLink>
        </p>
      </section>

      <section aria-labelledby="zahlung" className={`${REIHE} py-8 md:py-12`}>
        <h2 id="zahlung" className={H2}>{S.zahlung.titel}</h2>
        <div className="mt-6 grid gap-3 sm:gap-4 md:mt-10 md:grid-cols-2">
          {S.zahlung.modelle.map((m, i) => {
            const f = FELD[i === 0 ? "vrelo-petrol" : "tiefes-wasser"];
            return (
              <div key={m.titel} className={`${KARTE} p-6 md:p-10 ${f.bg} ${f.text}`}>
                <h3 className={`text-3xl md:text-4xl ${TITEL}`}>{m.titel}</h3>
                <p className={`mt-3 text-pretty text-lg ${f.muted}`}>{m.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="bonus" className={`${REIHE} py-8 md:py-12`}>
        <h2 id="bonus" className={H2}>{S.bonus.titel}</h2>
        <p className={SUB}>{S.bonus.sub}</p>
        <div className="mt-6 grid gap-3 sm:gap-4 md:mt-10 md:grid-cols-2">
          <div className={`${KARTE} relative min-h-64`}>
            <Image src={S.bonus.bild.src} alt={S.bonus.bild.alt} fill sizes="(min-width: 768px) 36rem, 90vw" className="object-cover" />
          </div>
          <ul className="grid gap-3 sm:gap-4">
            {S.bonus.punkte.map((p) => (
              <li key={p.titel} className={`${KARTE} bg-sonnenlicht p-6`}>
                <p className={`${KICKER} inline-block rounded-full bg-vrelo-petrol px-3 py-1 text-papier`}>{S.bonus.marke}</p>
                <h3 className={`mt-3 text-2xl ${TITEL}`}>{p.titel}</h3>
                <p className="mt-2 text-pretty">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-sm text-stumm">{S.bonus.hinweis}</p>
      </section>

      <section aria-labelledby="person" className={`${REIHE} grid gap-3 py-8 sm:gap-4 md:grid-cols-[18rem_1fr] md:py-12`}>
        <div className={`${KARTE} relative min-h-80 bg-white`}>
          <Image src={portraits.sitzend.src} alt={portraits.sitzend.alt} fill sizes="(min-width: 768px) 18rem, 90vw" className="object-cover object-top" />
        </div>
        <div className={`${KARTE} flex flex-col justify-center bg-gletscher p-6 md:p-10`}>
          <h2 id="person" className={H2}>{S.person.titel}</h2>
          <p className="mt-3 text-pretty text-lg font-semibold md:text-xl">{S.person.sub}</p>
          <ul className="mt-6 space-y-3 text-pretty text-lg">
            {S.person.punkte.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="eigentum" className={`${REIHE} grid gap-3 py-8 sm:gap-4 md:grid-cols-[1fr_18rem] md:py-12`}>
        <div className={`${KARTE} flex flex-col justify-center p-6 md:p-10 ${FELD["vrelo-petrol"].bg} ${FELD["vrelo-petrol"].text}`}>
          <h2 id="eigentum" className={H2}>{S.eigentum.titel}</h2>
          <ul className="mt-6 space-y-3 text-pretty text-lg">
            {S.eigentum.punkte.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <div className={`${KARTE} relative hidden min-h-64 md:block`}>
          <Image src={S.eigentum.bild.src} alt={S.eigentum.bild.alt} fill sizes="18rem" className="object-cover" />
        </div>
      </section>

      <section aria-labelledby="abo" className={`${REIHE} grid gap-3 py-8 sm:gap-4 md:grid-cols-[18rem_1fr] md:py-12`}>
        <div className={`${KARTE} relative min-h-56`}>
          <Image src={S.abo.bild.src} alt={S.abo.bild.alt} fill sizes="(min-width: 768px) 18rem, 90vw" className="object-cover" />
        </div>
        <div className={`${KARTE} flex flex-col justify-center bg-gletscher p-6 md:p-10`}>
          <h2 id="abo" className={H2}>{S.abo.titel}</h2>
          <p className={SUB}>{S.abo.sub}</p>
        </div>
      </section>

      <section aria-labelledby="betreuung" className={`${REIHE} grid gap-3 py-8 sm:gap-4 md:grid-cols-[1fr_20rem] md:py-12`}>
        <div className={`${KARTE} flex flex-col justify-center bg-honig p-6 md:p-10`}>
          <h2 id="betreuung" className={H2}>{S.betreuung.titel}</h2>
          <p className={SUB}>{S.betreuung.sub}</p>
          <p className="mt-6">
            <WeiterLink href={S.betreuung.link.href}>{S.betreuung.link.text}</WeiterLink>
          </p>
        </div>
        <div className={`${KARTE} relative min-h-56`}>
          <Image src={S.betreuung.bild.src} alt={S.betreuung.bild.alt} fill sizes="(min-width: 768px) 20rem, 90vw" className="object-cover" />
        </div>
      </section>

      <Abschluss abschluss={KI_AGENTEN.abschluss} src={CHECK_SRC.soArbeiteIch} telefon={VISITENKARTE.phone} />
    </div>
  );
}
