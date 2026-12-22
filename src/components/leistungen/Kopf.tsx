import Link from "next/link";
import { HOME } from "@/lib/home";
import { GARANTIE } from "@/lib/garantie";
import type { CheckSrc } from "@/lib/prozessCheckCta";
import { KontaktButton } from "@/components/ki-agenten/KontaktButton";
import { KICKER, TITEL } from "@/components/ki-agenten/felder";

// The top of the Leistungen pages: the homepage's hero without the film.
export function Kopf({
  hero,
  src,
  zusatz = GARANTIE.titel,
}: {
  hero: { eyebrow: string; titel: string; sub?: string };
  src: CheckSrc;
  /** Betreuung says its own terms: the guarantee covers a build only. */
  zusatz?: string;
}) {
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 pb-6 pt-8 md:pb-8 md:pt-16">
        <p className={`${KICKER} text-vrelo-petrol`}>{hero.eyebrow}</p>
        <h1 className={`mt-4 max-w-4xl text-balance text-4xl md:text-6xl xl:text-7xl ${TITEL}`}>{hero.titel}</h1>
        {hero.sub ? <p className="mt-5 max-w-2xl text-pretty text-lg md:text-xl">{hero.sub}</p> : null}
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <KontaktButton src={src} />
          <p className="text-sm font-semibold leading-snug">
            <span className="block">{HOME.hero.zusage}</span>
            {/* The build guarantee links to its page; Betreuung's own terms stay plain text. */}
            {zusatz === GARANTIE.titel ? (
              <Link href={GARANTIE.seite} className="block rounded-sm text-vrelo-petrol underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vrelo-petrol">
                {zusatz}
              </Link>
            ) : (
              <span className="block text-vrelo-petrol">{zusatz}</span>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
