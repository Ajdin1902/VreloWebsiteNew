import Image from "next/image";
import type { KI_AGENTEN } from "@/lib/kiAgenten";
import { FELD, KARTE, KICKER, TITEL } from "./felder";

// The eight, four per row from lg (two from sm, one on a phone), every card in
// a row as tall as the tallest: robot on its field, kicker, the name with its
// HARMONIE initial in colour, the job, three ticks (no self-description, Ajdin
// 2026-12-01). The owner's assistant stands out in honig.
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
                  <h3 className={`mt-2 text-4xl ${TITEL}`}>
                    <span className={f.initiale}>{a.name[0]}</span>
                    {a.name.slice(1)}
                  </h3>
                  <p className="mt-1.5 text-lg font-bold">{a.job}</p>
                  <ul data-haken className="mt-4">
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
