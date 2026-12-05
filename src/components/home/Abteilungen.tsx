import Image from "next/image";
import { HOME } from "@/lib/home";
import { KI_AGENTEN, KI_AGENTEN_PATH } from "@/lib/kiAgenten";
import { CHECK_SRC } from "@/lib/prozessCheckCta";
import { KontaktButton } from "@/components/ki-agenten/KontaktButton";
import { FELD, KARTE, TITEL } from "@/components/ki-agenten/felder";
import { WeiterLink } from "./WeiterLink";

// The eight in one glance: robot, name, department, one line. The ticks stay on /leistungen/ki-agenten.
export function Abteilungen() {
  const { heading, wort, erklaerung, buchstaben, zeilen, wachsen, link, ok } = HOME.abteilungen;
  const [vor, nach] = heading.split(wort);
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 py-8 md:py-16">
        {/* Marked in amber like a highlighter: amber letters on paper would be 2:1. */}
        <h2 className={`text-balance text-center text-4xl md:text-6xl xl:text-7xl ${TITEL} leading-[1.25]`}>
          {vor}
          <span className="inline-block rounded-2xl bg-amber px-[0.2em] pb-[0.06em] leading-none">{wort}</span>
          {nach}
        </h2>
        <p className="mt-6 text-balance text-center text-xl font-semibold leading-snug text-vrelo-petrol md:text-3xl">{erklaerung}</p>
        <p className="mt-3 text-balance text-center">{buchstaben}</p>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:mt-10 lg:grid-cols-4">
          {KI_AGENTEN.assistenten.liste.map((a) => {
            return (
              // One card colour and one initial colour (not the PDF's per-assistant fields): the initials read as one word.
              <li key={a.id} data-assistent={a.id} className={`${KARTE} flex flex-col bg-tiefes-wasser text-papier`}>
                <div className={`relative h-36 sm:h-44 ${FELD[a.bildFeld].bg}`}>
                  <Image src={a.bild} alt={a.alt} fill sizes="(min-width: 1024px) 270px, 50vw" className="object-contain object-bottom px-3 pt-4" />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className={`text-2xl sm:text-3xl ${TITEL}`}>
                    <span className="text-honig">{a.name[0]}</span>
                    {a.name.slice(1)}
                  </h3>
                  <p className="mt-1 text-sm font-bold sm:text-base">{a.job}</p>
                  <p className="mt-2 text-pretty text-sm">{zeilen[a.id]}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-8 text-balance text-center text-xl font-semibold leading-snug text-vrelo-petrol md:mt-10 md:text-2xl">{wachsen}</p>
        <p className="mt-6">
          <WeiterLink href={KI_AGENTEN_PATH}>{link}</WeiterLink>
        </p>
        <div data-karte className={`${KARTE} mt-8 flex flex-col gap-6 bg-vrelo-petrol p-7 text-papier md:flex-row md:items-center md:justify-between md:p-10`}>
          <div>
            <p className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{ok.titel}</p>
            <p className="mt-4 max-w-xl text-pretty text-lg">{ok.text}</p>
          </div>
          <div className="shrink-0">
            <KontaktButton src={CHECK_SRC.homeWeg} tone="petrol" />
          </div>
        </div>
      </div>
    </section>
  );
}
