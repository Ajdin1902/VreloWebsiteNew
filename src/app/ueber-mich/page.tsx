import type { Metadata } from "next";
import Image from "next/image";
import { LazyVideo } from "@/components/LazyVideo";
import { LinkedInMark } from "@/components/LinkedInMark";
import { withBrandWords } from "@/components/BrandWord";
import { WeiterLink } from "@/components/home/WeiterLink";
import { Abschluss } from "@/components/ki-agenten/Abschluss";
import { KontaktButton } from "@/components/ki-agenten/KontaktButton";
import { KARTE as FORM, KICKER, TITEL } from "@/components/ki-agenten/felder";
import { JsonLd } from "@/components/JsonLd";
import { faqHref } from "@/lib/faq";
import { GARANTIE } from "@/lib/garantie";
import { HOME } from "@/lib/home";
import { personLd, breadcrumbLd } from "@/lib/jsonld";
import { KARTE } from "@/lib/karte";
import { KI_AGENTEN } from "@/lib/kiAgenten";
import { portraits } from "@/lib/portraits";
import { CHECK_SRC } from "@/lib/prozessCheckCta";
import { ERFAHRUNG, referenzen } from "@/lib/referenzen";
import { canonical, linkedinProfileUrl } from "@/lib/site";
import { UEBER_MICH } from "@/lib/ueber-mich";

// The homepage's look, kept short (Ajdin 2026-12-02): the greeting, his reason and his number,
// how he consulted and his years in his father's business (Ajdin 2026-12-21: he knows the
// owner's side), a named client, three promises, what the two words mean, the close.
export const metadata: Metadata = {
  alternates: { canonical: canonical("/ueber-mich") },
  title: "Über mich",
  description:
    "Ich bin Ajdin Dzafic aus Regensburg. Ich baue KI-Assistenten und Automatisierungen. Wer ich bin, was ich vorher gemacht habe und was Vrelo heißt.",
};

const velp = referenzen.find((r) => r.slug === "velp")!;
const mdz = referenzen.find((r) => r.slug === "mdz")!;
const REIHE = "mx-auto grid max-w-6xl gap-3 px-6 sm:gap-4";

export default function UeberMichPage() {
  const { hero, warum, beratung, betrieb, zusagen, name } = UEBER_MICH;
  const { stimme } = HOME.harmonie;
  return (
    <>
      <div className="bg-papier pb-4 text-tiefes-wasser md:pb-6">
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-6 pb-9 pt-8 md:grid-cols-[1fr_20rem] md:gap-12 md:pb-14 md:pt-16 lg:grid-cols-[1fr_26rem]">
          <div>
            <div className="flex flex-wrap items-center gap-x-5">
              <p className={`${KICKER} text-vrelo-petrol`}>{hero.eyebrow}</p>
              <a
                href={linkedinProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-vrelo-petrol underline underline-offset-4 hover:text-tiefes-wasser focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vrelo-petrol"
              >
                <LinkedInMark />
                {hero.linkedin}
              </a>
            </div>
            <h1 className={`mt-2 text-balance text-4xl md:text-6xl xl:text-7xl ${TITEL}`}>{hero.titel}</h1>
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
            <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{warum.titel}</h2>
            <div className="mt-5 max-w-xl space-y-4 text-pretty text-lg text-gletscher">
              {warum.text.map((p) => (
                <p key={p}>{withBrandWords(p)}</p>
              ))}
            </div>
          </div>
          <div className={`${FORM} flex flex-col justify-end bg-honig p-6 md:p-8`}>
            <p className={`whitespace-nowrap text-3xl min-[360px]:text-4xl xl:text-[2.6rem] ${TITEL}`}>{ERFAHRUNG.zahl}</p>
            <p className="mt-3 text-pretty font-semibold leading-snug">{ERFAHRUNG.text}</p>
          </div>

          <div className={`${FORM} grid gap-6 bg-vrelo-petrol p-6 text-papier md:p-10 lg:col-span-3 lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-10`}>
            <div>
              <h2 className={`text-balance text-3xl md:text-4xl ${TITEL}`}>{beratung.titel}</h2>
              <p className="mt-4 max-w-md text-pretty text-lg leading-snug text-gletscher">{beratung.text}</p>
            </div>
            <ol data-schritte className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {beratung.schritte.map((s, i) => (
                <li key={s} className="flex items-center gap-4 rounded-2xl bg-tiefes-wasser/40 px-4 py-3 sm:flex-col sm:items-start sm:gap-3 sm:p-4 md:p-5">
                  <span aria-hidden className={`text-4xl text-honig md:text-5xl ${TITEL}`}>{i + 1}</span>
                  <span className="text-pretty font-semibold leading-snug">{s}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className={`${FORM} bg-gletscher p-6 md:p-10 lg:col-span-2`}>
            <p className={`${KICKER} text-vrelo-petrol`}>{betrieb.eyebrow}</p>
            <h2 className={`mt-2 text-balance text-3xl md:text-4xl ${TITEL}`}>{betrieb.titel}</h2>
            <p className="mt-4 max-w-xl text-pretty text-lg leading-snug">{betrieb.text}</p>
            <p className="mt-6 text-sm font-semibold text-vrelo-petrol">{betrieb.gelerntTitel}</p>
            <ul data-gelernt className="mt-2 flex flex-wrap gap-2">
              {betrieb.gelernt.map((g) => (
                <li key={g} className="rounded-full bg-papier px-3 py-1.5 text-sm font-semibold">
                  {g}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm font-semibold text-vrelo-petrol">{betrieb.automatisiertTitel}</p>
            <ul data-haken className="mt-2 grid sm:grid-cols-2 sm:gap-x-6">
              {betrieb.automatisiert.map((a) => (
                <li key={a} className="flex gap-2 border-t border-tiefes-wasser/15 py-2 font-semibold">
                  <span aria-hidden className="font-extrabold text-ember">
                    ✓
                  </span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className={`${FORM} flex flex-col justify-end bg-tiefes-wasser p-6 text-papier md:p-8`}>
            <p className={`whitespace-nowrap text-3xl text-honig min-[360px]:text-4xl xl:text-[2.6rem] ${TITEL}`}>{mdz.zahl!.wert}</p>
            <p className="mt-3 text-pretty font-semibold leading-snug">{betrieb.zahlText}</p>
          </div>

          <figure className={`${FORM} flex flex-col gap-6 bg-sonnenlicht p-6 md:p-10 lg:col-span-3 lg:flex-row lg:items-center lg:justify-between`}>
            <blockquote className={`text-balance text-2xl md:text-4xl ${TITEL} !leading-[1.12]`}>{stimme.text}</blockquote>
            <figcaption className="flex shrink-0 items-center gap-5">
              <Image src={velp.logo.src} alt={velp.name} width={velp.logo.width} height={velp.logo.height} className="h-12 w-auto rounded-md" />
              <span>
                <span className="block font-bold">{stimme.name}</span>
                <span className="block text-sm">{stimme.betrieb}</span>
              </span>
            </figcaption>
          </figure>

          {zusagen.map((z, i) => (
            <div key={z.titel} className={`${FORM} flex flex-col justify-between p-6 md:p-8 ${i === 0 ? "bg-vrelo-petrol text-papier" : "bg-gletscher"}`}>
              <h2 className={`text-balance text-2xl md:text-3xl ${TITEL}`}>{z.titel}</h2>
              <p className="mt-4 text-pretty text-lg leading-snug">{z.text}</p>
            </div>
          ))}
          <div className={`${FORM} bg-honig p-6 md:p-8`}>
            <h2 className={`text-balance text-2xl md:text-3xl ${TITEL}`}>{GARANTIE.titel}</h2>
            <p className="mt-4 text-pretty text-lg leading-snug">{HOME.start.garantie}</p>
            <p className="mt-3">
              <WeiterLink href={faqHref(GARANTIE.faqFrage)}>{GARANTIE.faqLink}</WeiterLink>
            </p>
          </div>

          <div className={`${FORM} grid bg-lesepapier md:grid-cols-2 lg:col-span-3`}>
            <LazyVideo
              mp4="/video/quelle.mp4"
              webm="/video/quelle.webm"
              poster="/video/quelle-poster.jpg"
              aspect="aspect-video md:aspect-auto"
              className="w-full object-cover md:h-full"
            />
            <div className="p-6 md:p-10">
              <h2 className={`text-balance text-3xl md:text-4xl ${TITEL}`}>{withBrandWords(name.titel)}</h2>
              <div className="mt-4 space-y-4 text-pretty text-lg leading-snug">
                {name.text.map((p) => (
                  <p key={p}>{withBrandWords(p)}</p>
                ))}
              </div>
              <p className="mt-3">
                <WeiterLink href={name.link.href}>
                  {/* One flex child, or the space before the brand word is lost. */}
                  <span>{withBrandWords(name.link.label)}</span>
                </WeiterLink>
              </p>
            </div>
          </div>
        </section>
      </div>

      <Abschluss abschluss={KI_AGENTEN.abschluss} src={CHECK_SRC.ueberMich} telefon={KARTE.phone} />

      <JsonLd data={personLd()} />
      <JsonLd data={breadcrumbLd([{ name: "Start", path: "/" }, { name: "Über mich", path: "/ueber-mich" }])} />
    </>
  );
}
