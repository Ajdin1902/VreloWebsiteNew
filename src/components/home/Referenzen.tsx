import { referenzen, type Referenz } from "@/lib/referenzen";
import { KARTE, KICKER, TITEL } from "@/components/ki-agenten/felder";
import { WeiterLink } from "./WeiterLink";

const referenz = (slug: string) => referenzen.find((r) => r.slug === slug)!;

function Kopf({ r, farbe }: { r: Referenz; farbe: string }) {
  return (
    <div>
      <p className={`${KICKER} ${farbe}`}>{[r.name, r.label, r.familie].filter(Boolean).join(" · ")}</p>
      <h3 className={`mt-3 text-balance text-2xl md:text-3xl ${TITEL} leading-[1.04]`}>{r.titel}</h3>
    </div>
  );
}

// MDZ with its number and the family tie (UWG §5a), Velp with Alen's words.
// The Regensburg page shows the same two cards under its own heading.
export function Referenzen({ heading, text, link }: { heading: string; text?: string; link: string }) {
  const mdz = referenz("mdz");
  const velp = referenz("velp");
  return (
    <section id="referenzen" className="scroll-mt-24 bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 py-8 md:py-16">
        <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{heading}</h2>
        {text ? <p className="mt-4 max-w-2xl text-pretty text-lg">{text}</p> : null}
        <div className="mt-6 grid gap-3 sm:gap-4 md:mt-10 md:grid-cols-2">
          <article data-karte className={`${KARTE} flex flex-col justify-between gap-10 bg-tiefes-wasser p-7 text-papier md:p-9`}>
            <Kopf r={mdz} farbe="text-honig" />
            <div>
              <p className={`whitespace-nowrap text-4xl text-honig min-[360px]:text-5xl lg:text-7xl ${TITEL}`}>{mdz.zahl!.wert}</p>
              <p className="mt-2 text-lg font-semibold">{mdz.zahl!.text}</p>
            </div>
          </article>
          <article data-karte className={`${KARTE} flex flex-col justify-between gap-10 bg-gletscher p-7 md:p-9`}>
            <Kopf r={velp} farbe="text-vrelo-petrol" />
            <figure>
              <blockquote className="text-pretty text-lg font-semibold leading-snug">{velp.stimme.text}</blockquote>
              <figcaption className="mt-4 text-sm font-bold">{velp.stimme.name}</figcaption>
            </figure>
          </article>
        </div>
        <p className="mt-6">
          <WeiterLink href="/referenzen">{link}</WeiterLink>
        </p>
      </div>
    </section>
  );
}
