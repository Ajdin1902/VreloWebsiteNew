import { HOME } from "@/lib/home";
import { GARANTIE } from "@/lib/garantie";
import type { Feld } from "@/lib/kiAgenten";
import { FELD, KARTE, TITEL } from "@/components/ki-agenten/felder";
import { WeiterLink } from "@/components/home/WeiterLink";

const FELDER: Feld[] = ["gletscher", "sonnenlicht", "vrelo-petrol"];

// The first three steps, then the guarantee. /leistungen names its own third step.
export function SoStarten({ dritter }: { dritter?: { titel: string; text: string } }) {
  const { heading, garantie } = HOME.start;
  const schritte = dritter ? [...HOME.start.schritte.slice(0, 2), dritter] : HOME.start.schritte;
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 py-8 md:py-16">
        <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{heading}</h2>
        <ol className="mt-6 grid gap-3 sm:gap-4 md:mt-10 md:grid-cols-3">
          {schritte.map((s, i) => {
            const f = FELD[FELDER[i]];
            return (
              <li key={s.titel} className={`${KARTE} p-5 md:p-7 ${f.bg} ${f.text}`}>
                <p aria-hidden className={`text-6xl ${TITEL} ${f.initiale}`}>
                  {i + 1}
                </p>
                <h3 className={`mt-3 text-2xl md:mt-6 ${TITEL}`}>{s.titel}</h3>
                <p className="mt-3 text-pretty">{s.text}</p>
              </li>
            );
          })}
        </ol>
        <div data-karte className={`${KARTE} mt-4 grid gap-6 bg-honig p-7 md:grid-cols-2 md:items-center md:p-10`}>
          <p className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{GARANTIE.titel}</p>
          <div>
            <p className="text-pretty text-xl font-semibold leading-snug text-tiefes-wasser md:text-2xl">{garantie}</p>
            <p className="mt-4">
              <WeiterLink href={GARANTIE.seite}>{GARANTIE.faqLink}</WeiterLink>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
