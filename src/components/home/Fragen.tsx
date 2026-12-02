import { HOME } from "@/lib/home";
import { faqGroups, faqHref } from "@/lib/faq";
import { FaqItem } from "@/components/faq/FaqItem";
import { TITEL } from "@/components/ki-agenten/felder";
import { WeiterLink } from "./WeiterLink";

const eintraege = faqGroups.flatMap((g) => g.entries);

// The doubts before a call, answered with the FAQ's own entries (one source). Plain lines, no card.
export function Fragen() {
  const { heading, fragen, kostenFrage, kostenLink } = HOME.fragen;
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{heading}</h2>
        <div className="mt-8">
          {fragen.map((f) => (
            <FaqItem key={f} question={f} answer={eintraege.find((e) => e.question === f)!.answer} />
          ))}
        </div>
        <p className="mt-6">
          <WeiterLink href={faqHref(kostenFrage)}>{kostenLink}</WeiterLink>
        </p>
      </div>
    </section>
  );
}
