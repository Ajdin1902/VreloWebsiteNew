import { KARTE, TITEL } from "@/components/ki-agenten/felder";
import { WeiterLink } from "@/components/home/WeiterLink";
import { faqHref } from "@/lib/faq";
import { GARANTIE } from "@/lib/garantie";
import { HOME } from "@/lib/home";
import { ERFAHRUNG } from "@/lib/referenzen";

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
        <div className={`${KARTE} flex flex-col justify-between gap-6 bg-honig p-6 md:p-10`}>
          <div>
            <p className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{GARANTIE.titel}</p>
            <p className="mt-5 text-pretty text-lg leading-snug">{HOME.start.garantie}</p>
          </div>
          <p>
            <WeiterLink href={faqHref(GARANTIE.faqFrage)}>{GARANTIE.faqLink}</WeiterLink>
          </p>
        </div>
      </div>
    </section>
  );
}
