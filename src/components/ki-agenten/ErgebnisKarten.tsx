import Image from "next/image";
import type { KI_AGENTEN } from "@/lib/kiAgenten";
import { FELD, KARTE, KICKER, TITEL } from "./felder";

// PDF page 2: what it means for the owner, the customers and the team.
export function ErgebnisKarten({ ergebnisse }: { ergebnisse: (typeof KI_AGENTEN)["ergebnisse"] }) {
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{ergebnisse.heading}</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {ergebnisse.karten.map((k) => {
            const f = FELD[k.feld];
            return (
              <div key={k.label} className={`${KARTE} flex flex-col ${f.bg} ${f.text}`}>
                <div className="relative aspect-[2/1] md:aspect-[4/3]">
                  <Image src={k.bild} alt={k.alt} fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <p className={`${KICKER} ${f.muted}`}>{k.label}</p>
                  <p className={`mt-2 text-2xl ${TITEL} leading-[1.08]`}>{k.claim}</p>
                  <p className="mt-3 text-pretty">{k.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
