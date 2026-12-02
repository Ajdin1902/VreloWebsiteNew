import { HOME } from "@/lib/home";
import { LazyVideo } from "@/components/LazyVideo";
import { KARTE, TITEL } from "@/components/ki-agenten/felder";

// The product itself, once: a real assistant at work, named as MDZ's.
export function Beispiel() {
  const { heading, punkte, quelle, mp4, poster } = HOME.beispiel;
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div data-karte className={`${KARTE} grid gap-8 bg-tiefes-wasser p-7 text-papier md:grid-cols-[1fr_22rem] md:items-center md:gap-12 md:p-10`}>
          <div>
            <h2 className={`text-balance text-3xl md:text-5xl ${TITEL}`}>{heading}</h2>
            <ul className="mt-8 space-y-4 text-lg font-semibold leading-snug">
              {punkte.map((p) => (
                <li key={p} className="flex gap-3">
                  <span aria-hidden className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-honig" />
                  <span className="text-pretty">{p}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-gletscher">{quelle}</p>
          </div>
          {/* The clip carries no sound and no meaning the list does not say. */}
          <LazyVideo mp4={mp4} poster={poster} className="mx-auto h-auto w-full max-w-[22rem] rounded-2xl" aspect="aspect-[4/5]" />
        </div>
      </div>
    </section>
  );
}
