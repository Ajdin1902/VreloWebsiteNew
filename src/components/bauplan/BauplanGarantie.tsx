import { WeiterLink } from "@/components/home/WeiterLink";
import { KARTE, TITEL } from "@/components/ki-agenten/felder";
import { faqHref } from "@/lib/faq";
import { GARANTIE } from "@/lib/garantie";
import { HOME } from "@/lib/home";
import { VORLAGEN } from "@/lib/vorlagen";

// The free plan is for doing it yourself; this says he can also have it built. Elektro shows its own offer instead.
export function BauplanGarantie() {
  return (
    <section id="garantie" className={`${KARTE} flex scroll-mt-24 flex-col justify-between gap-5 bg-honig p-6 text-tiefes-wasser md:p-9`}>
      <div>
        <h2 className={`text-balance text-3xl md:text-4xl ${TITEL}`}>{VORLAGEN.garantie}</h2>
        <p className="mt-4 max-w-3xl text-pretty text-lg">{HOME.start.garantie}</p>
      </div>
      <p>
        <WeiterLink href={faqHref(GARANTIE.faqFrage)}>{GARANTIE.faqLink}</WeiterLink>
      </p>
    </section>
  );
}
