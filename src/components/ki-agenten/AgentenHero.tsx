import Image from "next/image";
import type { CheckSrc } from "@/lib/prozessCheckCta";
import type { KI_AGENTEN } from "@/lib/kiAgenten";
import { Kopf } from "@/components/leistungen/Kopf";
import { KARTE, TITEL } from "./felder";

// One letter above each robot in team.webp, in % of its width, evened out so it reads as one word.
const BUCHSTABEN_X = [11.5, 22.5, 34.5, 47, 58.5, 69, 79.5, 90];

// PDF cover: the sentence as H1, the team picture with the word over the
// robots' heads beside the petrol „8“ card. The film takes the picture's place later.
export function AgentenHero({ hero, src }: { hero: (typeof KI_AGENTEN)["hero"]; src: CheckSrc }) {
  return (
    <>
      <Kopf hero={hero} src={src} />
      <div className="bg-papier text-tiefes-wasser">
        <div className="mx-auto grid max-w-6xl gap-4 px-6 pb-4 pt-2 md:grid-cols-[1fr_17rem] md:pb-8">
          <div className={`${KARTE} @container relative aspect-[16/9] bg-gletscher`}>
            <Image src={hero.bild} alt={hero.alt} fill priority sizes="(min-width: 1152px) 830px, 100vw" className="object-cover" />
            <div aria-hidden className="absolute inset-x-0 top-0 h-2/5 bg-linear-to-b from-tiefes-wasser/60 to-transparent" />
            <div
              data-wort
              aria-hidden
              className="absolute inset-x-0 top-[4%] text-[8.5cqw] font-extrabold leading-none text-amber [text-shadow:0_1px_14px_rgb(10_37_56_/_0.55)]"
            >
              {[...hero.wort].map((b, i) => (
                <span key={i} className="absolute -translate-x-1/2" style={{ left: `${BUCHSTABEN_X[i]}%` }}>
                  {b}
                </span>
              ))}
            </div>
          </div>
          <div className={`${KARTE} flex flex-col justify-end bg-vrelo-petrol p-7`}>
            <p className={`text-7xl text-sonnenlicht md:text-8xl ${TITEL}`}>{hero.zahl}</p>
            <p className="mt-3 text-lg font-semibold leading-snug text-gletscher">{hero.zahlText}</p>
            <p className="mt-3 text-lg font-bold leading-snug text-honig">{hero.ziel}</p>
          </div>
        </div>
      </div>
    </>
  );
}
