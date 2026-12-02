import { HOME } from "@/lib/home";
import { FELD, KARTE, TITEL } from "@/components/ki-agenten/felder";

// The owner's day: a phone message like the ones in the film, below it the small task.
export function Alltag() {
  const { heading, lead, karten } = HOME.alltag;
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 pb-4 pt-8 md:pt-16">
        <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{heading}</h2>
        <p className="mt-5 max-w-2xl text-balance text-xl font-semibold leading-snug text-vrelo-petrol md:text-2xl">{lead}</p>
        <ul className="mt-6 grid gap-3 sm:gap-4 md:mt-10 min-[360px]:grid-cols-2 lg:grid-cols-4">
          {karten.map((k) => (
            <li key={k.satz} className={`${KARTE} flex flex-col justify-between gap-5 p-3 sm:gap-10 sm:p-5 ${FELD[k.feld].bg} ${FELD[k.feld].text}`}>
              <div className="flex items-center gap-3 rounded-2xl bg-tiefes-wasser px-3 py-2.5 sm:px-4 sm:py-3 text-papier">
                <span aria-hidden className="hidden h-2.5 w-2.5 shrink-0 rounded-full bg-amber sm:block" />
                <p className="text-sm leading-snug">
                  <span className="block font-bold">{k.von}</span>
                  {k.meldung}
                </p>
              </div>
              <p className={`text-balance text-lg sm:text-2xl ${TITEL} leading-[1.08]`}>{k.satz}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
