import type { Metadata } from "next";
import Image from "next/image";
import { Referenzen } from "@/components/home/Referenzen";
import { WeiterLink } from "@/components/home/WeiterLink";
import { Abschluss } from "@/components/ki-agenten/Abschluss";
import { KARTE as FORM, KICKER, TITEL } from "@/components/ki-agenten/felder";
import { KontaktButton } from "@/components/ki-agenten/KontaktButton";
import { JsonLd } from "@/components/JsonLd";
import { HOME } from "@/lib/home";
import { breadcrumbLd } from "@/lib/jsonld";
import { KARTE } from "@/lib/karte";
import { KI_AGENTEN } from "@/lib/kiAgenten";
import { portraits } from "@/lib/portraits";
import { CHECK_SRC } from "@/lib/prozessCheckCta";
import { REGENSBURG, REGENSBURG_PATH } from "@/lib/regensburg";
import { canonical } from "@/lib/site";

// The local SEO page (2026-11-12) in the homepage's look (2026-12-04). The business JSON-LD stays on the homepage only.
export const metadata: Metadata = {
  alternates: { canonical: canonical(REGENSBURG_PATH) },
  title: REGENSBURG.meta.title,
  description: REGENSBURG.meta.description,
};

export default function RegensburgPage() {
  const { hero, naehe, bauen, referenzen } = REGENSBURG;
  return (
    <>
      <div className="bg-papier text-tiefes-wasser">
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-6 pb-9 pt-8 md:grid-cols-[1fr_20rem] md:gap-12 md:pb-14 md:pt-16 lg:grid-cols-[1fr_24rem]">
          <div>
            <p className={`${KICKER} text-vrelo-petrol`}>{hero.eyebrow}</p>
            <h1 className={`mt-4 text-balance text-[2rem] min-[360px]:text-4xl lg:text-6xl ${TITEL}`}>{hero.title}</h1>
            <p className="mt-6 max-w-xl text-pretty text-lg md:text-xl">{hero.line}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <KontaktButton src={CHECK_SRC.regensburg} />
              <p className="text-sm font-semibold">{HOME.hero.zusage}</p>
            </div>
          </div>
          <Image
            src={portraits.stehend.src}
            alt={portraits.stehend.alt}
            width={800}
            height={1000}
            priority
            sizes="(min-width: 1024px) 384px, (min-width: 768px) 320px, 100vw"
            className={`${FORM} aspect-square w-full object-cover object-top md:aspect-[4/5]`}
          />
        </section>

        <section className="mx-auto grid max-w-6xl gap-3 px-6 pb-4 sm:gap-4 md:grid-cols-2">
          <div className={`${FORM} bg-vrelo-petrol p-6 text-papier md:p-10`}>
            <h2 className={`text-balance text-2xl min-[360px]:text-3xl lg:text-4xl ${TITEL}`}>{naehe.heading}</h2>
            <p className="mt-5 text-pretty text-lg leading-snug">{naehe.text}</p>
          </div>
          <div className={`${FORM} bg-sonnenlicht p-6 md:p-10`}>
            <h2 className={`text-balance text-2xl min-[360px]:text-3xl lg:text-4xl ${TITEL}`}>{bauen.heading}</h2>
            <ul className="mt-5 space-y-4 leading-snug min-[360px]:text-lg">
              {bauen.punkte.map((p) => (
                <li key={p.href} className="flex gap-2 min-[360px]:gap-3">
                  <span aria-hidden className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-ember" />
                  <span className="text-pretty">
                    <WeiterLink
                      href={p.href}
                      className="rounded-sm py-2 font-semibold text-vrelo-petrol underline underline-offset-4 hover:text-tiefes-wasser focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vrelo-petrol"
                    >
                      {p.label}
                    </WeiterLink>{" "}
                    {p.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <Referenzen {...referenzen} />

      <Abschluss abschluss={KI_AGENTEN.abschluss} src={CHECK_SRC.regensburg} telefon={KARTE.phone} />

      <JsonLd
        data={breadcrumbLd([
          { name: "Start", path: "/" },
          { name: REGENSBURG.footerLabel, path: REGENSBURG_PATH },
        ])}
      />
    </>
  );
}
