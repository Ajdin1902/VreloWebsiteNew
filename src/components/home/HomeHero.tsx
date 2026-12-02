import { preload } from "react-dom";
import { HOME } from "@/lib/home";
import { CHECK_SRC } from "@/lib/prozessCheckCta";
import { KontaktButton } from "@/components/ki-agenten/KontaktButton";
import { KICKER, TITEL } from "@/components/ki-agenten/felder";
import { FilmPlayer } from "./FilmPlayer";

// The text stands above the film, never on it: the film has its own captions.
export function HomeHero() {
  const { eyebrow, titel, sub, film } = HOME.hero;
  preload(film.poster, { as: "image", fetchPriority: "high" });
  return (
    <section className="bg-papier text-tiefes-wasser">
      <div className="mx-auto max-w-6xl px-6 pb-12 pt-12 md:pb-16 md:pt-16">
        <p className={`${KICKER} text-vrelo-petrol`}>{eyebrow}</p>
        <div className="mt-4 grid items-end gap-x-10 gap-y-7 lg:grid-cols-[1fr_20rem]">
          <h1 className={`text-balance text-4xl md:text-6xl lg:text-7xl ${TITEL}`}>{titel}</h1>
          <div>
            <p className="text-pretty text-lg">{sub}</p>
            <div className="mt-5">
              <KontaktButton src={CHECK_SRC.homeHero} variant="inverse" />
            </div>
          </div>
        </div>
        <div className="mt-9">
          <FilmPlayer film={film} />
        </div>
      </div>
    </section>
  );
}
