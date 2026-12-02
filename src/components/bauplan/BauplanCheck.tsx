import { WeiterLink } from "@/components/home/WeiterLink";
import { KARTE, TITEL } from "@/components/ki-agenten/felder";
import { checkHref, type CheckSrc } from "@/lib/prozessCheckCta";
import { VORLAGEN } from "@/lib/vorlagen";

export const CHECK_KNOPF =
  "inline-flex min-h-11 items-center rounded-lg bg-amber px-5 py-2.5 text-sm font-semibold text-tiefes-wasser transition-colors hover:bg-honig focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-tiefes-wasser";

// For the owner who has no time for the PDF: five minutes and he gets his own plan.
export function BauplanCheck({ src }: { src: CheckSrc }) {
  const { checkBauplan, check } = VORLAGEN;
  return (
    <section id="prozess-check" className="mx-auto max-w-6xl px-6 pt-2 md:pt-4">
      <div className={`${KARTE} flex flex-col gap-6 bg-tiefes-wasser p-6 text-papier md:p-9 lg:flex-row lg:items-center lg:justify-between lg:gap-12`}>
        <div>
          <h2 className={`text-balance text-3xl md:text-4xl ${TITEL}`}>{checkBauplan.titel}</h2>
          <p className="mt-3 max-w-2xl text-pretty text-lg">{checkBauplan.text}</p>
        </div>
        <p className="shrink-0">
          <WeiterLink href={checkHref(src)} className={CHECK_KNOPF}>
            {check.link.text}
          </WeiterLink>
        </p>
      </div>
    </section>
  );
}
