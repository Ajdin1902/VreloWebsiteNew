import type { Metadata } from "next";
import Image from "next/image";
import { LazyVideo } from "@/components/LazyVideo";
import { withBrandWords } from "@/components/BrandWord";
import { WeiterLink } from "@/components/home/WeiterLink";
import { Abschluss } from "@/components/ki-agenten/Abschluss";
import { KontaktButton } from "@/components/ki-agenten/KontaktButton";
import { KARTE as FORM, KICKER, TITEL } from "@/components/ki-agenten/felder";
import { JsonLd } from "@/components/JsonLd";
import { HOME } from "@/lib/home";
import { personLd, breadcrumbLd } from "@/lib/jsonld";
import { KARTE } from "@/lib/karte";
import { KI_AGENTEN } from "@/lib/kiAgenten";
import { portraits } from "@/lib/portraits";
import { CHECK_SRC } from "@/lib/prozessCheckCta";
import { ERFAHRUNG, referenzen, referenzAnchorId } from "@/lib/referenzen";
import { canonical } from "@/lib/site";
import { UEBER_MICH } from "@/lib/ueber-mich";

// The homepage's look, kept short (Ajdin 2026-12-02): the greeting, what he built before,
// for whom today, what the two words mean, the close.
export const metadata: Metadata = {
  alternates: { canonical: canonical("/ueber-mich") },
  title: "Über mich",
  description:
    "Ich bin Ajdin Dzafic aus Regensburg. Ich baue KI-Assistenten und Automatisierungen für Betriebe. Wer ich bin, was ich vorher gemacht habe und was Vrelo heißt.",
};

const REIHE = "mx-auto grid max-w-6xl gap-3 px-6 sm:gap-4";

export default function UeberMichPage() {
  const { hero, frueher, heute, name } = UEBER_MICH;
  return (
    <>
      <div className="bg-papier pb-4 text-tiefes-wasser md:pb-6">
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-6 pb-9 pt-8 md:grid-cols-[1fr_20rem] md:gap-12 md:pb-14 md:pt-16 lg:grid-cols-[1fr_26rem]">
          <div>
            <p className={`${KICKER} text-vrelo-petrol`}>{hero.eyebrow}</p>
            <h1 className={`mt-4 text-balance text-4xl md:text-6xl xl:text-7xl ${TITEL}`}>{hero.titel}</h1>
            <p className="mt-6 max-w-xl text-pretty text-lg md:text-xl">{hero.text}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <KontaktButton src={CHECK_SRC.ueberMich} />
              <p className="text-sm font-semibold">{HOME.hero.zusage}</p>
            </div>
            <p className="mt-7 text-sm text-vrelo-petrol">{hero.fakten}</p>
          </div>
          <Image
            src={portraits.tshirt.src}
            alt={portraits.tshirt.alt}
            width={1000}
            height={1250}
            priority
            sizes="(min-width: 1024px) 416px, (min-width: 768px) 320px, 100vw"
            className={`${FORM} aspect-square w-full object-cover object-top md:aspect-[4/5]`}
          />
        </section>

        <section className={`${REIHE} lg:grid-cols-3`}>
          <div className={`${FORM} bg-tiefes-wasser p-6 text-papier md:p-10 lg:col-span-2`}>
            <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{frueher.titel}</h2>
            <p className="mt-5 max-w-xl text-pretty text-lg text-gletscher">{frueher.text}</p>
          </div>
          <div className={`${FORM} flex flex-col justify-end bg-honig p-6 md:p-8`}>
            <p className={`whitespace-nowrap text-3xl min-[360px]:text-4xl xl:text-[2.6rem] ${TITEL}`}>{ERFAHRUNG.zahl}</p>
            <p className="mt-3 text-pretty font-semibold leading-snug">{ERFAHRUNG.text}</p>
          </div>
          <figure className={`${FORM} bg-sonnenlicht p-6 md:p-10 lg:col-span-3`}>
            <blockquote className={`text-balance text-2xl md:text-4xl ${TITEL} !leading-[1.12]`}>{frueher.zitat}</blockquote>
            <figcaption className="mt-5 text-pretty text-lg">{frueher.danach}</figcaption>
          </figure>
          <div className={`${FORM} bg-gletscher p-6 md:p-10 lg:col-span-3 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12`}>
            <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{heute.titel}</h2>
            <div className="mt-5 lg:mt-0">
              <p className="text-pretty text-lg">{heute.text}</p>
              <p className="mt-3">
                <WeiterLink href={`/referenzen#${referenzAnchorId(referenzen[0].slug)}`}>{heute.link}</WeiterLink>
              </p>
            </div>
          </div>
        </section>

        <section className={`${REIHE} mt-3 sm:mt-4 md:grid-cols-2`}>
          {name.map((k) => (
            <div key={k.clip} className={`${FORM} bg-lesepapier`}>
              <LazyVideo
                mp4={`/video/${k.clip}.mp4`}
                webm={`/video/${k.clip}.webm`}
                poster={`/video/${k.clip}-poster.jpg`}
                aspect="aspect-video"
                className="w-full object-cover"
              />
              <div className="p-6 md:p-8">
                <h2 className={`text-balance text-3xl md:text-4xl ${TITEL}`}>{withBrandWords(k.titel)}</h2>
                <p className="mt-4 text-pretty text-lg">{k.text}</p>
                {k.link ? (
                  <p className="mt-3">
                    <WeiterLink href={k.link.href}>
                      {/* One flex child, or the space before the brand word is lost. */}
                      <span>{withBrandWords(k.link.label)}</span>
                    </WeiterLink>
                  </p>
                ) : null}
              </div>
            </div>
          ))}
        </section>
      </div>

      <Abschluss abschluss={KI_AGENTEN.abschluss} src={CHECK_SRC.ueberMich} variant="primary" telefon={KARTE.phone} />

      <JsonLd data={personLd()} />
      <JsonLd data={breadcrumbLd([{ name: "Start", path: "/" }, { name: "Über mich", path: "/ueber-mich" }])} />
    </>
  );
}
