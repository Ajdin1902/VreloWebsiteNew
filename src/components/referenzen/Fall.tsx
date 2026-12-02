import Image from "next/image";
import { LazyVideo } from "@/components/LazyVideo";
import { FELD, KARTE, KICKER, TITEL } from "@/components/ki-agenten/felder";
import { referenzAnchorId, type Referenz } from "@/lib/referenzen";

// One client on /referenzen: the owner's words first, then what changed.
export function Fall({ r }: { r: Referenz }) {
  const f = FELD[r.clip ? "tiefes-wasser" : "vrelo-petrol"];
  return (
    <section id={referenzAnchorId(r.slug)} className="scroll-mt-24 bg-papier text-tiefes-wasser">
      <div className="mx-auto grid max-w-6xl gap-3 px-6 py-6 sm:gap-4 md:py-10 lg:grid-cols-3">
        <figure className={`${KARTE} flex flex-col justify-between gap-8 p-6 md:p-10 ${r.zahl ? "bg-honig lg:col-span-2" : "bg-sonnenlicht lg:col-span-3"}`}>
          <blockquote className={`text-balance text-2xl md:text-4xl ${TITEL} !leading-[1.12]`}>{r.stimme.text}</blockquote>
          <figcaption className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Image src={r.logo.src} alt={r.name} width={r.logo.width} height={r.logo.height} className="h-12 w-auto rounded-md" />
            <span>
              <span className="block font-bold">{r.stimme.name}</span>
              <span className="block text-sm">{[r.name, r.label, r.familie].filter(Boolean).join(" · ")}</span>
            </span>
          </figcaption>
        </figure>
        {r.zahl ? (
          <div className={`${KARTE} flex flex-col justify-end bg-vrelo-petrol p-6 text-papier md:p-8`}>
            <p className={`whitespace-nowrap text-4xl text-honig min-[360px]:text-5xl xl:text-6xl ${TITEL}`}>{r.zahl.wert}</p>
            <p className="mt-2 text-lg font-semibold">{r.zahl.text}</p>
          </div>
        ) : null}
        <div className={`${KARTE} p-6 md:p-10 lg:col-span-3 ${f.bg} ${f.text}`}>
          <div className={`grid gap-8 md:gap-12 ${r.clip ? "md:grid-cols-[1fr_16rem] md:items-center lg:grid-cols-[1fr_20rem]" : "lg:grid-cols-2"}`}>
            <div className={r.clip ? "" : "grid gap-8 lg:contents"}>
              <div>
                <h2 className={`text-balance text-2xl min-[360px]:text-3xl md:text-4xl lg:text-5xl ${TITEL}`}>{r.titel}</h2>
                <p className={`mt-5 text-pretty text-lg ${f.muted}`}>{r.vorher}</p>
              </div>
              <ul className={`space-y-4 text-lg font-semibold leading-snug ${r.clip ? "mt-7" : ""}`}>
                {r.jetzt.map((j) => (
                  <li key={j} className="flex gap-3">
                    <span aria-hidden className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-honig" />
                    <span className="text-pretty">{j}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* The clip carries no sound and no meaning the list does not say. */}
            {r.clip ? <LazyVideo {...r.clip} className="mx-auto h-auto w-full max-w-[20rem] rounded-2xl" aspect="aspect-[4/5]" /> : null}
          </div>
          {r.ablauf ? (
            <ol className="mt-8 grid gap-2 text-tiefes-wasser lg:mt-12 lg:grid-cols-5 lg:gap-3">
              {r.ablauf.map((s, i) => (
                <li key={s.werkzeug} className="flex items-center gap-4 rounded-2xl bg-papier p-4 lg:flex-col lg:items-start lg:gap-3">
                  <span aria-hidden className={`w-6 shrink-0 text-3xl text-ember ${TITEL}`}>
                    {i + 1}
                  </span>
                  <span>
                    <span className={`block text-vrelo-petrol ${KICKER}`}>{s.werkzeug}</span>
                    <span className="mt-1 block text-pretty font-bold leading-snug">{s.titel}</span>
                  </span>
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      </div>
    </section>
  );
}
