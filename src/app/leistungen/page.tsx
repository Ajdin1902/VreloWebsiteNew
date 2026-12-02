import type { Metadata } from "next";
import Image from "next/image";
import { Abschluss } from "@/components/ki-agenten/Abschluss";
import { KARTE as FORM, KICKER, TITEL } from "@/components/ki-agenten/felder";
import { SoStarten } from "@/components/home/SoStarten";
import { WeiterLink } from "@/components/home/WeiterLink";
import { JsonLd } from "@/components/JsonLd";
import { Kopf } from "@/components/leistungen/Kopf";
import { breadcrumbLd } from "@/lib/jsonld";
import { KARTE } from "@/lib/karte";
import { KI_AGENTEN } from "@/lib/kiAgenten";
import { LEISTUNGEN, PROZESS, leistungen } from "@/lib/leistungenPages";
import { CHECK_SRC } from "@/lib/prozessCheckCta";
import { referenzen } from "@/lib/referenzen";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: canonical("/leistungen") },
  title: LEISTUNGEN.meta.title,
  description: LEISTUNGEN.meta.description,
};

const velp = referenzen.find((r) => r.slug === "velp")!;

// The card's one link covers the whole card.
const GANZ = "relative [&_a]:after:absolute [&_a]:after:inset-0 [&_a]:after:rounded-[22px]";

// He picks by what he wants to get rid of, not by how I work (Ajdin 2026-12-02: three services, much simpler).
export default function LeistungenPage() {
  const { hero, karten, umsetzung, beweis } = LEISTUNGEN;
  const inhalt = (i: number) => (
    <div className={`flex flex-1 flex-col justify-between gap-6 p-6 md:p-9 ${i === 2 ? "md:flex-row md:items-end" : ""}`}>
      <div>
        <p className={`${KICKER} text-vrelo-petrol`}>{leistungen[i].label}</p>
        <h2 className={`mt-3 text-balance text-3xl md:text-4xl ${TITEL} leading-[1.02]`}>{karten[i].titel}</h2>
        <p className="mt-4 max-w-xl text-pretty text-lg leading-snug">{karten[i].text}</p>
      </div>
      <p className="shrink-0">
        <WeiterLink href={leistungen[i].href}>{leistungen[i].label} ansehen</WeiterLink>
      </p>
    </div>
  );
  return (
    <>
      <Kopf hero={hero} src={CHECK_SRC.leistungen} />

      <div className="bg-papier text-tiefes-wasser">
        <div className="mx-auto grid max-w-6xl gap-3 px-6 py-4 sm:gap-4 md:grid-cols-2">
          <article className={`${FORM} ${GANZ} flex flex-col bg-gletscher`}>
            <div className="relative h-44 md:h-64">
              <Image src={KI_AGENTEN.hero.bild} alt="" fill priority sizes="(min-width: 1152px) 544px, 100vw" className="object-cover object-[50%_70%]" />
            </div>
            {inhalt(0)}
          </article>
          <article className={`${FORM} ${GANZ} flex flex-col bg-sonnenlicht`}>
            {/* The other card shows the robots, this one a chain that runs by itself. */}
            <div aria-hidden className="flex h-44 flex-col justify-center gap-2 bg-vrelo-petrol px-6 md:h-64 md:gap-3 md:px-9">
              {velp.ablauf!.slice(1, 4).map((s) => (
                <p key={s.titel} className="flex items-center gap-3 rounded-xl bg-papier px-4 py-2 font-bold leading-snug md:py-3">
                  <span className="text-ember">✓</span>
                  {s.titel}
                </p>
              ))}
            </div>
            {inhalt(1)}
          </article>
          <article className={`${FORM} ${GANZ} flex flex-col bg-lesepapier md:col-span-2`}>{inhalt(2)}</article>
        </div>
      </div>

      <SoStarten dritter={umsetzung} />

      <section className="bg-papier text-tiefes-wasser">
        <div className="mx-auto max-w-6xl px-6">
          <figure className={`${FORM} flex flex-col gap-8 bg-tiefes-wasser p-6 text-papier md:p-10`}>
            <blockquote className={`text-balance text-2xl md:text-4xl ${TITEL} !leading-[1.12]`}>{velp.stimme.text}</blockquote>
            <figcaption className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <Image src={velp.logo.src} alt={velp.name} width={velp.logo.width} height={velp.logo.height} className="h-12 w-auto rounded-md" />
              <span>
                <span className="block font-bold">{velp.stimme.name}</span>
                <span className="block text-sm text-gletscher">{`${velp.name} · ${velp.label}`}</span>
              </span>
            </figcaption>
          </figure>
          <p className="mt-6">
            <WeiterLink href="/referenzen">{beweis.link}</WeiterLink>
          </p>
        </div>
      </section>

      <Abschluss abschluss={{ ...KI_AGENTEN.abschluss, ...PROZESS.abschluss }} src={CHECK_SRC.leistungen} telefon={KARTE.phone} />
      <JsonLd data={breadcrumbLd([{ name: "Start", path: "/" }, { name: "Leistungen", path: "/leistungen" }])} />
    </>
  );
}
