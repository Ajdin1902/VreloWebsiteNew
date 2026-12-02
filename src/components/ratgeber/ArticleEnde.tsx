// src/components/ratgeber/ArticleEnde.tsx
import { WeiterLink } from "@/components/home/WeiterLink";
import { KARTE, KICKER, TITEL } from "@/components/ki-agenten/felder";
import { isReiheSlug, reiheNischen } from "@/lib/bauplanReihe";
import { LEISTUNGEN, leistungen } from "@/lib/leistungenPages";
import type { Article } from "@/lib/ratgeber";
import { RATGEBER_SEITE, umbruch } from "@/lib/ratgeberSeite";
import { VORLAGEN_PATH, vorlageBauplaene } from "@/lib/vorlagen";
import { ArticleCard } from "./ArticleCard";

/** The service or the Bauplan the article belongs to (frontmatter `leistung` / `bauplan`). */
function naechstes(a: Article): { kicker: string; titel: string; text?: string; href: string } | undefined {
  if (a.bauplan) {
    const { variant, title } = vorlageBauplaene[a.bauplan];
    return {
      kicker: RATGEBER_SEITE.bauplan,
      titel: title,
      text: isReiheSlug(variant) ? reiheNischen[variant].ersteAufgabe.titel : undefined,
      href: `${VORLAGEN_PATH}/${a.bauplan}`,
    };
  }
  const i = leistungen.findIndex((l) => l.slug === a.leistung);
  if (i < 0) return undefined;
  return { kicker: RATGEBER_SEITE.leistung, titel: leistungen[i].label, text: LEISTUNGEN.karten[i].text, href: leistungen[i].href };
}

// What comes after the last line: the matching offer, then two more articles of the topic.
export function ArticleEnde({ article, weitere }: { article: Article; weitere: Article[] }) {
  const n = naechstes(article);
  return (
    <>
      {n ? (
        <div data-naechstes className="mt-12">
          <WeiterLink
            href={n.href}
            className={`${KARTE} group block bg-honig p-6 text-tiefes-wasser focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vrelo-petrol focus-visible:ring-offset-2 focus-visible:ring-offset-papier md:p-9`}
          >
            <span className={`${KICKER} block`}>{n.kicker}</span>
            <span className={`mt-3 block text-balance text-3xl underline-offset-8 group-hover:underline md:text-4xl ${TITEL}`}>
              {umbruch(n.titel)} <span aria-hidden>→</span>
            </span>
            {n.text ? <span className="mt-3 block text-pretty text-lg">{n.text}</span> : null}
          </WeiterLink>
        </div>
      ) : null}
      <section data-weiterlesen className="mt-12">
        <h2 className={`text-2xl md:text-3xl ${TITEL}`}>{RATGEBER_SEITE.weiterlesen}</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {weitere.map((a) => (
            <ArticleCard key={a.slug} article={a} headingLevel="h3" />
          ))}
        </div>
      </section>
    </>
  );
}
