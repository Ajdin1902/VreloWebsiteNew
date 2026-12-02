import { KARTE, TITEL } from "@/components/ki-agenten/felder";
import { WeiterLink } from "@/components/home/WeiterLink";
import { faqHref } from "@/lib/faq";
import { GARANTIE } from "@/lib/garantie";
import { HOME } from "@/lib/home";

// The guarantee with the link to its conditions (UWG §5).
export function GarantieKarte() {
  return (
    <div className={`${KARTE} flex flex-col justify-between gap-6 bg-honig p-6 md:p-10`}>
      <div>
        <p className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{GARANTIE.titel}</p>
        <p className="mt-5 text-pretty text-lg leading-snug">{HOME.start.garantie}</p>
      </div>
      <p>
        <WeiterLink href={faqHref(GARANTIE.faqFrage)}>{GARANTIE.faqLink}</WeiterLink>
      </p>
    </div>
  );
}
