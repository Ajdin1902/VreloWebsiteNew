import Link from "next/link";
import { HOME } from "@/lib/home";
import { GARANTIE } from "@/lib/garantie";
import { faqHref } from "@/lib/faq";
import type { Feld } from "@/lib/kiAgenten";
import { FELD, KARTE, TITEL } from "@/components/ki-agenten/felder";

const FELDER: Feld[] = ["gletscher", "sonnenlicht", "vrelo-petrol"];

// The first three steps, then the one guarantee (texts only from GARANTIE, UWG §5).
export function SoStarten() {
  const { heading, schritte } = HOME.start;
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{heading}</h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {schritte.map((s, i) => {
            const f = FELD[FELDER[i]];
            return (
              <li key={s.titel} className={`${KARTE} p-6 md:p-7 ${f.bg} ${f.text}`}>
                <p aria-hidden className={`text-6xl ${TITEL} ${f.initiale}`}>
                  {i + 1}
                </p>
                <h3 className={`mt-6 text-2xl ${TITEL}`}>{s.titel}</h3>
                <p className="mt-3 text-pretty">{s.text}</p>
              </li>
            );
          })}
        </ol>
        <div data-karte className={`${KARTE} mt-4 grid gap-6 bg-honig p-7 md:grid-cols-2 md:items-end md:p-10`}>
          <p className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{GARANTIE.titel}</p>
          <div>
            <p className="text-pretty">{GARANTIE.text}</p>
            <Link
              href={faqHref(GARANTIE.faqFrage)}
              className="mt-3 inline-block rounded-sm text-sm font-semibold underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tiefes-wasser"
            >
              {GARANTIE.faqLink}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
