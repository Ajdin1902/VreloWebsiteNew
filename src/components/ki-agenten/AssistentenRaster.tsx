import Image from "next/image";
import type { KI_AGENTEN } from "@/lib/kiAgenten";
import { FELD, KARTE, KICKER, TITEL } from "./felder";

// The eight, four per row from lg (two from sm, one on a phone), every card in
// a row as tall as the tallest: robot on its field, kicker, the job as the big
// word, the quote, three ticks pinned to the bottom. The owner's assistant sits
// last in honig, apart from the seven it builds on.
export function AssistentenRaster({ assistenten }: { assistenten: (typeof KI_AGENTEN)["assistenten"] }) {
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{assistenten.heading}</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {assistenten.liste.map((a) => {
            const f = FELD[a.feld];
            return (
              <li
                key={a.id}
                data-assistent={a.id}
                data-oberste={a.oberste ? "" : undefined}
                className={`${KARTE} flex h-full flex-col ${f.bg} ${f.text}`}
              >
                <div className={`relative h-56 ${FELD[a.bildFeld].bg}`}>
                  <Image
                    src={a.bild}
                    alt={a.alt}
                    fill
                    sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
                    className="object-contain object-bottom px-4 pt-5"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className={`${KICKER} ${f.muted}`}>{a.kicker}</p>
                  <h3 className={`mt-2 hyphens-auto break-words text-[1.6rem] ${TITEL}`}>{a.job}</h3>
                  <p className="mt-3 text-pretty font-bold leading-snug">{a.zitat}</p>
                  <ul data-haken className="mt-auto pt-5">
                    {a.haken.map((h) => (
                      <li key={h} className={`flex gap-2 border-t py-2 text-sm font-semibold ${f.linie}`}>
                        <span aria-hidden className={`font-extrabold ${f.haken}`}>
                          ✓
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
