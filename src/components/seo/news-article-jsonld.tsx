import { JsonLd } from "@/components/seo/json-ld";
import { SITE } from "@/lib/content/site";
import type { NewsArticle } from "@/lib/types/news";

export function NewsArticleJsonLd({
  article,
  authorName,
  authorPath,
}: {
  article: NewsArticle;
  authorName: string;
  authorPath: string;
}) {
  const url = `${SITE.url}/noticias/${article.slug}`;
  const authorUrl = `${SITE.url}${authorPath}`;

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        // Market blog by an agent, not a news org: BlogPosting is the closer fit (still Article-eligible).
        "@type": "BlogPosting",
        headline: article.title,
        description: article.excerpt,
        // Root opengraph-image is a stable, un-hashed route (app/opengraph-image.tsx, no route group).
        image: [article.coverImage?.url ?? `${SITE.url}/opengraph-image`],
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        url,
        inLanguage: SITE.locale,
        isAccessibleForFree: true,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        author: { "@type": "Person", "@id": `${authorUrl}#person`, name: authorName, url: authorUrl },
        publisher: { "@id": `${SITE.url}/#agency` },
      }}
    />
  );
}
