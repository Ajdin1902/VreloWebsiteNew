import { HOME } from "@/lib/home";
import { KARTE, TITEL } from "@/components/ki-agenten/felder";

// More work than people, with one verified number beside it (source linked).
export function MehrArbeit() {
  const { heading, absaetze, zahl, zahlText, quelle } = HOME.mehrArbeit;
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto grid max-w-6xl gap-4 px-6 py-8 md:grid-cols-[1fr_20rem]">
        <div className={`${KARTE} bg-tiefes-wasser p-7 text-papier md:p-10`}>
          <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{heading}</h2>
          <div className="mt-8 max-w-xl space-y-4 text-pretty text-lg">
            {absaetze.map((a) => (
              <p key={a}>{a}</p>
            ))}
          </div>
        </div>
        <div data-karte className={`${KARTE} flex flex-col justify-end bg-sonnenlicht p-7`}>
          <p className={`text-7xl md:text-8xl ${TITEL}`}>{zahl}</p>
          <p className="mt-3 text-pretty text-lg font-semibold leading-snug">{zahlText}</p>
          <a
            href={quelle.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 rounded-sm text-xs text-ember underline underline-offset-4 hover:text-tiefes-wasser focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
          >
            {quelle.label}
          </a>
        </div>
      </div>
    </section>
  );
}
