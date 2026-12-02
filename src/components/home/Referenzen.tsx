import { HOME } from "@/lib/home";
import { referenzen, type Referenz } from "@/lib/referenzen";
import { KARTE, KICKER, TITEL } from "@/components/ki-agenten/felder";
import { WeiterLink } from "./WeiterLink";

const referenz = (slug: string) => referenzen.find((r) => r.slug === slug)!;

// The kicker carries the family tie for MDZ, so the name never stands without it (UWG §5).
function Kopf({ r, farbe }: { r: Referenz; farbe: string }) {
  return (
    <div>
      <p className={`${KICKER} ${farbe}`}>{[r.name, r.label, r.familie?.kurz].filter(Boolean).join(" · ")}</p>
      <h3 className={`mt-3 text-balance text-2xl md:text-3xl ${TITEL} leading-[1.04]`}>{r.titel}</h3>
    </div>
  );
}

// MDZ with its number, Velp with Alen's words (Mirsad's quote stands under „Harmonie“).
export function Referenzen() {
  const mdz = referenz("mdz");
  const velp = referenz("velp");
  return (
    <section id="referenzen" className="scroll-mt-24 bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{HOME.referenzen.heading}</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <article data-karte className={`${KARTE} flex flex-col justify-between gap-10 bg-tiefes-wasser p-7 text-papier md:p-9`}>
            <Kopf r={mdz} farbe="text-honig" />
            <div>
              <p className={`whitespace-nowrap text-4xl text-honig min-[360px]:text-5xl lg:text-7xl ${TITEL}`}>{mdz.kennzahl}</p>
              <p className="mt-2 text-lg font-semibold">{mdz.kennzahlLabel}</p>
            </div>
          </article>
          <article data-karte className={`${KARTE} flex flex-col justify-between gap-10 bg-gletscher p-7 md:p-9`}>
            <Kopf r={velp} farbe="text-vrelo-petrol" />
            <figure>
              <blockquote className="text-pretty text-lg font-semibold leading-snug">{velp.stimme!.text}</blockquote>
              <figcaption className="mt-4 text-sm font-bold">{velp.stimme!.name}</figcaption>
            </figure>
          </article>
        </div>
        <p className="mt-6">
          <WeiterLink href="/referenzen">{HOME.referenzen.link}</WeiterLink>
        </p>
      </div>
    </section>
  );
}
