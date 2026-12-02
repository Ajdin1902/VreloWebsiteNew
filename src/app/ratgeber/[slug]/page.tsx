// src/app/ratgeber/[slug]/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Abschluss } from "@/components/ki-agenten/Abschluss";
import { CHECK_SRC } from "@/lib/prozessCheckCta";
import { JsonLd } from "@/components/JsonLd";
import { ArticleEnde } from "@/components/ratgeber/ArticleEnde";
import { ArticleHeader } from "@/components/ratgeber/ArticleHeader";
import { proseComponents } from "@/components/Prose";
import { remarkBrandword } from "@/lib/remark-brandword";
import { getAllArticles, getArticleSlugs, getArticleBySlug, draftsVisible, weiterlesen, type Article } from "@/lib/ratgeber";
import { articleLd, breadcrumbLd } from "@/lib/jsonld";
import { canonical } from "@/lib/site";
import { KARTE } from "@/lib/karte";
import { KI_AGENTEN } from "@/lib/kiAgenten";
import { RATGEBER_SEITE } from "@/lib/ratgeberSeite";

export function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

function loadVisible(slug: string): Article | null {
  let article: Article;
  try {
    article = getArticleBySlug(slug);
  } catch {
    return null;
  }
  if (article.draft && !draftsVisible()) return null;
  return article;
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params;
  const article = loadVisible(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: canonical(`/ratgeber/${article.slug}`) },
    openGraph: { title: article.title, description: article.description, type: "article" },
  };
}

export default async function ArticlePage(
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const article = loadVisible(slug);
  if (!article) notFound();

  return (
    <>
      <div className="bg-papier text-tiefes-wasser">
        {/* One width for text, picture and cards. */}
        <div className="mx-auto max-w-[45rem] px-6 pt-6 md:pt-12">
          <article>
            <ArticleHeader article={article} />
            <Image
              src={article.cover}
              alt={article.coverAlt}
              width={1376}
              height={768}
              priority
              sizes="(min-width: 768px) 672px, 100vw"
              className="mt-8 aspect-[21/9] w-full rounded-[22px] object-cover"
            />
            <div className="mt-8 md:mt-10">
              <MDXRemote
                source={article.body}
                components={proseComponents}
                options={{ mdxOptions: { remarkPlugins: [remarkBrandword] } }}
              />
            </div>
          </article>
          <ArticleEnde article={article} weitere={weiterlesen(article, getAllArticles())} />
        </div>
      </div>
      <Abschluss abschluss={{ ...KI_AGENTEN.abschluss, ...RATGEBER_SEITE.abschluss }} src={CHECK_SRC.ratgeber} telefon={KARTE.phone} />
      <JsonLd data={articleLd(article)} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Start", path: "/" },
          { name: "Ratgeber", path: "/ratgeber" },
          { name: article.title, path: `/ratgeber/${article.slug}` },
        ])}
      />
    </>
  );
}
