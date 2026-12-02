// src/components/ratgeber/ArticleCard.tsx
import Image from "next/image";
import Link from "next/link";
import { KARTE, KICKER, TITEL } from "@/components/ki-agenten/felder";
import { withBrandWords } from "@/components/BrandWord";
import type { Article, RatgeberKategorie } from "@/lib/ratgeber";
import { RATGEBER_SEITE, umbruch } from "@/lib/ratgeberSeite";

// One colour per topic.
const FARBE: Record<RatgeberKategorie, string> = {
  Grundlagen: "bg-gletscher",
  Praxis: "bg-sonnenlicht",
  Kosten: "bg-honig",
  Meinung: "bg-lesepapier",
};

const fokus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vrelo-petrol focus-visible:ring-offset-2 focus-visible:ring-offset-papier";

const meta = (a: Article) => [a.kategorie, `${a.readingMinutes} Min`, a.draft ? "Entwurf" : null].filter(Boolean).join(" · ");

export function ArticleCard({
  article,
  headingLevel = "h2",
}: {
  article: Article;
  /** h3 when the card sits under a heading (Weiterlesen). */
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <Link
      href={`/ratgeber/${article.slug}`}
      className={`flex h-full flex-col gap-3 rounded-2xl p-5 text-tiefes-wasser transition-colors hover:bg-tiefes-wasser hover:text-papier md:min-h-40 md:p-6 ${FARBE[article.kategorie ?? "Grundlagen"]} ${fokus}`}
    >
      <span className={`${KICKER} block`}>{meta(article)}</span>
      <Heading className="text-balance break-words hyphens-auto text-xl font-bold leading-snug md:text-2xl">{withBrandWords(umbruch(article.title))}</Heading>
    </Link>
  );
}

/** The newest article: the only one with its picture and first lines. */
export function NeuesterArtikel({ article }: { article: Article }) {
  return (
    <Link href={`/ratgeber/${article.slug}`} className={`${KARTE} group grid bg-tiefes-wasser text-papier lg:grid-cols-2 ${fokus}`}>
      <Image
        src={article.cover}
        alt={article.coverAlt}
        width={1376}
        height={768}
        priority
        sizes="(min-width: 1152px) 552px, 100vw"
        className="aspect-[16/9] h-full w-full object-cover"
      />
      <span className="flex flex-col justify-center p-6 md:p-10">
        <span className={`${KICKER} block text-honig`}>
          {RATGEBER_SEITE.neu} · {meta(article)}
        </span>
        <h2 className={`mt-4 text-balance break-words hyphens-auto text-3xl group-hover:text-honig md:text-5xl ${TITEL}`}>{withBrandWords(umbruch(article.title))}</h2>
        <span className="mt-4 block text-pretty text-lg text-gletscher">{withBrandWords(article.description)}</span>
      </span>
    </Link>
  );
}
