import type { MetadataRoute } from "next";
import { listProperties } from "@/lib/data/properties";
import { listPublishedNews } from "@/lib/data/news";
import { listSubAdmins } from "@/lib/data/admin";
import { listZones } from "@/lib/data/zones";
import { getAgent } from "@/lib/data/agent";
import { SITE } from "@/lib/content/site";
import type { Property } from "@/lib/types/property";

const newest = (dates: string[]) => dates.reduce<string | undefined>((a, b) => (!a || b > a ? b : a), undefined);

// Pages through the catalog instead of capping at an arbitrary perPage.
// Properties with status other than "disponible" stay listed on purpose (policy unchanged).
async function listAllProperties(): Promise<Property[]> {
  const perPage = 100;
  const first = await listProperties({ perPage });
  const rest = await Promise.all(
    Array.from({ length: first.totalPages - 1 }, (_, i) => listProperties({ perPage, page: i + 2 })),
  );
  return [first, ...rest].flatMap((result) => result.items);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [properties, articles, subAdmins, zones, agent] = await Promise.all([
    listAllProperties(),
    listPublishedNews(),
    listSubAdmins(),
    listZones(),
    getAgent(),
  ]);

  const propertiesUpdated = newest(properties.map((property) => property.updatedAt));
  const newsUpdated = newest(articles.map((article) => article.updatedAt));

  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE.url, lastModified: newest([propertiesUpdated, newsUpdated].filter((d) => d !== undefined)) },
    { url: `${SITE.url}/propiedades`, lastModified: propertiesUpdated },
    { url: `${SITE.url}/noticias`, lastModified: newsUpdated },
    { url: `${SITE.url}/nosotros`, lastModified: agent.updatedAt },
    { url: `${SITE.url}/guia-legal` },
    { url: `${SITE.url}/contacto` },
  ];

  // Empty zones are noindex, so they stay out of the sitemap.
  const zonePages: MetadataRoute.Sitemap = zones
    .filter((zone) => zone.propertyCount > 0)
    .map((zone) => ({
      url: `${SITE.url}/zonas/${zone.slug}`,
      lastModified: newest(
        properties.filter((p) => p.location.zoneSlug === zone.slug).map((p) => p.updatedAt),
      ),
    }));

  const propertyPages: MetadataRoute.Sitemap = properties
    .filter((property) => property.status !== "cerrada")
    .map((property) => ({
      url: `${SITE.url}/propiedades/${property.slug}`,
      lastModified: property.updatedAt,
      images: property.images.map((image) => image.url),
    }));

  const newsPages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${SITE.url}/noticias/${article.slug}`,
    lastModified: article.updatedAt,
  }));

  const teamPages: MetadataRoute.Sitemap = subAdmins
    .filter((account) => account.active && account.slug)
    .map((account) => ({ url: `${SITE.url}/equipo/${account.slug}` }));

  return [...staticPages, ...zonePages, ...propertyPages, ...newsPages, ...teamPages];
}
