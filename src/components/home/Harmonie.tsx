import { HOME } from "@/lib/home";
import { FELD, KARTE, TITEL } from "@/components/ki-agenten/felder";

// What the helpers are like, then an owner who lives it. No robots here: the next section introduces them.
export function Harmonie() {
  const { heading, karten, stimme } = HOME.harmonie;
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 py-8 md:py-16">
        <h2 className={`max-w-3xl text-balance text-3xl md:text-5xl ${TITEL}`}>{heading}</h2>
        <ul className="mt-6 grid gap-3 sm:gap-4 md:mt-10 md:grid-cols-3">
          {karten.map((k) => (
            <li key={k.titel} className={`${KARTE} p-5 md:p-7 ${FELD[k.feld].bg} ${FELD[k.feld].text}`}>
              <h3 className={`text-balance text-3xl ${TITEL}`}>{k.titel}</h3>
              <p className="mt-3 text-pretty md:mt-4">{k.text}</p>
            </li>
          ))}
        </ul>
        <figure className={`${KARTE} mt-4 bg-honig p-7 md:p-10`}>
          <blockquote className={`max-w-4xl text-balance text-3xl md:text-5xl ${TITEL} leading-[1.04]`}>{stimme.text}</blockquote>
          <figcaption className="mt-6">
            <span className="block font-bold">{stimme.name}</span>
            <span className="block text-sm">{stimme.betrieb}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
