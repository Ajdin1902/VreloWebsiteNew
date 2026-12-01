import type { KI_AGENTEN } from "@/lib/kiAgenten";
import { KARTE, TITEL } from "./felder";

// PDF page 13: an approval message as the owner would see it, beside the three
// promises. The three choices only show the idea, so they are text, not controls.
export function LetztesWort({ letztesWort: l }: { letztesWort: (typeof KI_AGENTEN)["letztesWort"] }) {
  const [jetzt, spaeter, aendern] = l.knoepfe;
  const pill = "rounded-full px-3.5 py-1.5 text-xs font-bold";
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto grid max-w-6xl gap-4 px-6 py-12 md:grid-cols-2 md:py-16">
        <div className={`${KARTE} flex items-center justify-center bg-gletscher p-6 md:p-10`}>
          <div className="w-full max-w-sm rounded-2xl bg-lichtpapier p-5 shadow-deepwater">
            <p className="text-xs font-bold text-vrelo-petrol">{l.von}</p>
            <p className="mt-2 text-pretty text-lg font-bold leading-snug">{l.nachricht}</p>
            <p className="mt-2 text-xs text-stumm">{l.dabei}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className={`${pill} bg-tiefes-wasser text-papier`}>{jetzt}</span>
              <span className={`${pill} bg-sonnenlicht`}>{spaeter}</span>
              <span className={`${pill} border border-stein`}>{aendern}</span>
            </div>
          </div>
        </div>
        <div className={`${KARTE} bg-tiefes-wasser p-8 text-papier md:p-10`}>
          <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{l.heading}</h2>
          <ul className="mt-8">
            {l.versprechen.map((v) => (
              <li key={v} className="flex gap-3 border-t border-gletscher/20 py-3 font-semibold">
                <span aria-hidden className="font-extrabold text-honig">
                  ✓
                </span>
                {v}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-gletscher/75">{l.klein}</p>
        </div>
      </div>
    </section>
  );
}
