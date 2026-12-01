import Image from "next/image";
import type { CheckSrc } from "@/lib/prozessCheckCta";
import type { KI_AGENTEN } from "@/lib/kiAgenten";
import { KontaktButton } from "./KontaktButton";
import { KARTE, KICKER, TITEL } from "./felder";

// PDF cover without the HARMONIE word: the sentence as H1, the team picture
// beside the petrol „8“ card. The film takes the picture's place later.
export function AgentenHero({ hero, titel, src }: { hero: (typeof KI_AGENTEN)["hero"]; titel: string; src: CheckSrc }) {
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 pb-12 pt-14 md:pb-16 md:pt-20">
        <p className={`${KICKER} text-vrelo-petrol`}>{hero.eyebrow}</p>
        <h1 className={`mt-4 max-w-4xl text-balance text-4xl md:text-6xl ${TITEL}`}>{titel}</h1>
        <div className="mt-8">
          <KontaktButton src={src} variant="inverse" />
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-[1fr_17rem]">
          <div className={`${KARTE} relative aspect-[16/9] bg-gletscher`}>
            <Image src={hero.bild} alt={hero.alt} fill priority sizes="(min-width: 1152px) 830px, 100vw" className="object-cover" />
          </div>
          <div className={`${KARTE} flex flex-col justify-end bg-vrelo-petrol p-7`}>
            <p className={`text-7xl text-sonnenlicht md:text-8xl ${TITEL}`}>{hero.zahl}</p>
            <p className="mt-3 text-lg font-semibold leading-snug text-gletscher">{hero.zahlText}</p>
            <p className="mt-3 text-lg font-bold leading-snug text-honig">{hero.ziel}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
