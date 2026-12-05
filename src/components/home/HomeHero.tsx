import { preload } from "react-dom";
import { HOME } from "@/lib/home";
import { GARANTIE } from "@/lib/garantie";
import { CHECK_SRC } from "@/lib/prozessCheckCta";
import { KontaktButton } from "@/components/ki-agenten/KontaktButton";
import { KICKER, TITEL } from "@/components/ki-agenten/felder";
import { FilmPlayer } from "./FilmPlayer";

// The text stands above the film, never on it: the film has its own captions.
export function HomeHero() {
  const { eyebrow, titel, zusage, film } = HOME.hero;
  // Question and answer each on their own line, so no word of the answer hangs after the question.
  const [frage, antwort] = titel.split("? ");
  preload(film.poster, { as: "image", fetchPriority: "high" });
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 pb-6 pt-8 md:pb-16 md:pt-16">
        <p className={`${KICKER} text-vrelo-petrol`}>{eyebrow}</p>
        <h1 className={`mt-4 text-balance text-4xl md:text-6xl xl:text-7xl ${TITEL}`}>
          {frage}? <span className="block">{antwort}</span>
        </h1>
        {/* The button stands on the reading path, with what the call costs and the guarantee beside it. */}
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <KontaktButton src={CHECK_SRC.homeHero} />
          <p className="text-sm font-semibold leading-snug">
            <span className="block">{zusage}</span>
            <span className="block text-vrelo-petrol">{GARANTIE.titel}</span>
          </p>
        </div>
        <div className="mt-9">
          <FilmPlayer film={film} />
        </div>
      </div>
    </section>
  );
}
