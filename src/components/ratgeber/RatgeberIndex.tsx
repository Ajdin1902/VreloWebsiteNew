// src/components/ratgeber/RatgeberIndex.tsx
import { ArticleCard, NeuesterArtikel } from "./ArticleCard";
import { KategorieFilter } from "./KategorieFilter";
import { RATGEBER_KATEGORIEN, type Article } from "@/lib/ratgeber";

const byDateDesc = (x: Article, y: Article) => (x.date < y.date ? 1 : x.date > y.date ? -1 : 0);

// Newest first, the first one big (Ajdin 2026-12-02), a filter row per kategorie above. The sort is
// stable, so articles with the same date keep their incoming order.
export function RatgeberIndex({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return <p className="text-xl">Hier entsteht der Ratgeber.</p>;
  const sorted = [...articles].sort(byDateDesc);
  const items = sorted.map((a) => ({ key: a.slug, kategorie: a.kategorie, card: <ArticleCard article={a} /> }));
  return <KategorieFilter kategorien={RATGEBER_KATEGORIEN} items={items} neuester={<NeuesterArtikel article={sorted[0]} />} />;
}
