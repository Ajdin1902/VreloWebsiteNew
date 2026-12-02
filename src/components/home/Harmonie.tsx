import Image from "next/image";
import { HOME } from "@/lib/home";
import { KI_AGENTEN } from "@/lib/kiAgenten";
import { FELD, KARTE, TITEL } from "@/components/ki-agenten/felder";

// What it feels like with the assistants, then an owner who lives it.
// The robots are decoration here; the next section introduces them.
export function Harmonie() {
  const { heading, lead, karten, stimme } = HOME.harmonie;
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <h2 className={`max-w-3xl text-balance text-3xl md:text-5xl ${TITEL}`}>{heading}</h2>
        <p className="mt-5 text-pretty text-lg md:text-xl">{lead}</p>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {karten.map((k) => (
            <li key={k.titel} className={`${KARTE} flex flex-col ${FELD[k.feld].bg} ${FELD[k.feld].text}`}>
              <div className="flex-1 p-6 md:p-7">
                <h3 className={`text-balance text-3xl ${TITEL}`}>{k.titel}</h3>
                <p className="mt-4 text-pretty">{k.text}</p>
              </div>
              <div className="relative h-56">
                <Image
                  src={KI_AGENTEN.assistenten.liste.find((a) => a.id === k.assistent)!.bild}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 360px, 100vw"
                  className="object-contain object-bottom px-6"
                />
              </div>
            </li>
          ))}
        </ul>
        <figure className={`${KARTE} mt-4 bg-honig p-7 md:p-10`}>
          <blockquote className={`max-w-4xl text-balance text-3xl md:text-5xl ${TITEL} leading-[1.04]`}>{stimme.text}</blockquote>
          <figcaption className="mt-6">
            <span className="block font-bold">{stimme.name}</span>
            <span className="block text-sm">{stimme.betrieb}</span>
            <span className="mt-3 block text-sm">{stimme.klein}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
