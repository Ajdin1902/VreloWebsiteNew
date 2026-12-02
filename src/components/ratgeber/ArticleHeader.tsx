// src/components/ratgeber/ArticleHeader.tsx
import Link from "next/link";
import { KICKER, TITEL } from "@/components/ki-agenten/felder";
import { withBrandWords } from "@/components/BrandWord";
import { formatDate, type Article } from "@/lib/ratgeber";
import { RATGEBER_SEITE, umbruch } from "@/lib/ratgeberSeite";

export function ArticleHeader({ article }: { article: Article }) {
  const meta = [formatDate(article.date), `${article.readingMinutes} Min`, article.kategorie, article.draft ? "Entwurf" : null].filter(Boolean).join(" · ");
  return (
    <header>
      <Link
        href="/ratgeber"
        className="inline-flex min-h-11 items-center rounded-sm font-semibold text-vrelo-petrol underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vrelo-petrol"
      >
        <span aria-hidden="true">←&nbsp;</span>
        {RATGEBER_SEITE.zurueck}
      </Link>
      <h1 className={`mt-4 text-balance break-words hyphens-auto text-3xl md:text-5xl ${TITEL}`}>{withBrandWords(umbruch(article.title))}</h1>
      <p className="mt-5 text-pretty text-lg md:text-xl">{withBrandWords(article.description)}</p>
      <p className={`mt-5 ${KICKER} text-vrelo-petrol`}>{meta}</p>
    </header>
  );
}
