import Image from "next/image";
import type { CheckSrc } from "@/lib/prozessCheckCta";
import type { KI_AGENTEN } from "@/lib/kiAgenten";
import { portraits } from "@/lib/portraits";
import { KontaktButton } from "./KontaktButton";
import { KARTE, TITEL } from "./felder";

// PDF page 14 as the page's close: start with one, book the Erstgespräch (homepage: the free Fahrplan).
// Ajdin's face beside the button (the site's rule: a real person at the
// decision point), the eight in a row below.
export function Abschluss({
  abschluss,
  src,
  telefon,
  fahrplan,
}: {
  abschluss: (typeof KI_AGENTEN)["abschluss"];
  src: CheckSrc;
  telefon?: string;
  /** The button leads to the free Fahrplan instead of the Erstgespräch (homepage). */
  fahrplan?: boolean;
}) {
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-12 md:pb-28 md:pt-16">
        <div className={`${KARTE} bg-gletscher px-6 pt-14 text-center md:px-12 md:pt-20`}>
          <h2 className={`text-balance text-4xl md:text-7xl ${TITEL}`}>{abschluss.heading}</h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-lg">{abschluss.lead}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <KontaktButton src={src} fahrplan={fahrplan} />
            <div className="flex items-center gap-2">
              <Image
                src={portraits.sitzend.src}
                alt={portraits.sitzend.alt}
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover object-top"
              />
              <span className="text-left text-sm font-semibold">
                Ajdin Dzafic
                {telefon ? (
                  <a
                    href={`tel:${telefon.replace(/\s+/g, "")}`}
                    className="flex min-h-11 items-center whitespace-nowrap rounded-sm text-base font-bold text-vrelo-petrol underline underline-offset-4 hover:text-tiefes-wasser focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vrelo-petrol"
                  >
                    {telefon}
                  </a>
                ) : null}
              </span>
            </div>
          </div>
          <div className="mx-auto mt-12 max-w-4xl pb-8">
            <Image src={abschluss.reihe} alt={abschluss.reiheAlt} width={2000} height={282} sizes="(min-width: 1024px) 896px, 100vw" className="h-auto w-full rounded-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
