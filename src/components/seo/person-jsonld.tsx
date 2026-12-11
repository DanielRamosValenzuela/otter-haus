import { JsonLd } from "@/components/seo/json-ld";
import { SITE } from "@/lib/content/site";

export function PersonJsonLd({
  name,
  jobTitle,
  image,
  description,
  path,
  sameAs,
}: {
  name: string;
  jobTitle?: string;
  image?: string;
  description?: string;
  path: string;
  sameAs?: string[];
}) {
  const url = `${SITE.url}${path}`;

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url,
        inLanguage: SITE.locale,
        mainEntity: {
          "@type": "Person",
          "@id": `${url}#person`,
          name,
          jobTitle: jobTitle || undefined,
          image: image || undefined,
          description: description || undefined,
          url,
          sameAs: sameAs?.length ? sameAs : undefined,
          worksFor: { "@id": `${SITE.url}/#agency` },
        },
      }}
    />
  );
}
