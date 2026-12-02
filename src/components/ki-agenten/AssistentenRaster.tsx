import Image from "next/image";
import type { KI_AGENTEN } from "@/lib/kiAgenten";
import { FELD, KARTE, TITEL } from "./felder";

// The eight, four per row from lg (two from sm, one on a phone), every card in
// a row as tall as the tallest: robot on its field, the name with its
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
                className={`${KARTE} grid h-full grid-cols-[7.5rem_1fr] sm:flex sm:flex-col ${f.bg} ${f.text}`}
              >
                <div className={`relative sm:h-56 ${FELD[a.bildFeld].bg}`}>
                  <Image
                    src={a.bild}
                    alt={a.alt}
                    fill
                    sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 120px"
                    className="object-contain px-2 py-3 sm:object-bottom sm:px-4 sm:pb-0 sm:pt-5"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
                  <h3 className={`text-3xl sm:text-4xl ${TITEL}`}>
                    <span className={f.initiale}>{a.name[0]}</span>
                    {a.name.slice(1)}
                  </h3>
                  <p className="mt-1.5 text-lg font-bold">{a.job}</p>
                  <ul data-haken className="mt-3 sm:mt-4">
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
