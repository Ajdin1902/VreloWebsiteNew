import { KARTE, TITEL } from "@/components/ki-agenten/felder";
import { ERFAHRUNG } from "@/lib/referenzen";
import { GarantieKarte } from "./GarantieKarte";

// The two doubts left after the cases: is that all he has built, and what if it fails for me.
export function Sicherheit() {
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto grid max-w-6xl gap-3 px-6 pt-6 sm:gap-4 md:pt-10 lg:grid-cols-2">
        <div className={`${KARTE} flex flex-col justify-end gap-4 bg-tiefes-wasser p-6 text-papier md:p-10`}>
          {/* No photo here: his face stands beside the button right below. */}
          <p className={`whitespace-nowrap text-3xl text-honig min-[360px]:text-4xl sm:text-6xl lg:text-5xl xl:text-7xl ${TITEL}`}>{ERFAHRUNG.zahl}</p>
          <p className="text-pretty text-lg font-semibold leading-snug">{ERFAHRUNG.text}</p>
        </div>
        <GarantieKarte />
      </div>
    </section>
  );
}
