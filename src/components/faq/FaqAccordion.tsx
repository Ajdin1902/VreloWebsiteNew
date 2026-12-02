import { FaqItem } from "@/components/faq/FaqItem";
import { OpenFaqFromHash } from "@/components/faq/OpenFaqFromHash";
import { KARTE, TITEL } from "@/components/ki-agenten/felder";
import { faqAnchor, type FaqGroup } from "@/lib/faq";

const FARBE = ["bg-sonnenlicht", "bg-gletscher", "bg-tiefes-wasser text-papier"];

// One card per group, its title beside the questions. The first question (the price) stands open.
export function FaqAccordion({ groups }: { groups: FaqGroup[] }) {
  return (
    <>
      <OpenFaqFromHash />
      <div className="grid gap-3 sm:gap-4">
        {groups.map((group, i) => {
          const farbe = FARBE[i % FARBE.length];
          return (
            <section key={group.theme} className={`${KARTE} grid gap-4 p-6 md:p-10 lg:grid-cols-[1fr_2fr] lg:gap-12 ${farbe}`}>
              <h2 className={`text-balance text-3xl md:text-4xl ${TITEL}`}>{group.theme}</h2>
              <div className="lg:-my-3 [&>details:last-child]:border-b-0">
                {group.entries.map((entry, j) => (
                  <FaqItem
                    key={entry.question}
                    id={faqAnchor(entry.question)}
                    question={entry.question}
                    answer={entry.answer}
                    onDark={farbe.includes("text-papier")}
                    open={i === 0 && j === 0}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
