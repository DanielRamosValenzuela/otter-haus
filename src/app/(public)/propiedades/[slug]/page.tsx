import { Suspense } from "react";
import { ViewTransition } from "react";
import type { Metadata } from "next";
import { getPropertyBySlug, listProperties } from "@/lib/data/properties";
import { PropertyDetail } from "@/components/property/property-detail";
import { PropertyDetailSkeleton } from "@/components/property/property-detail-skeleton";
import { PageTransition } from "@/components/motion/page-transition";
import { PropertyJsonLd } from "@/components/seo/property-jsonld";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";
import { clamp, pageMeta } from "@/lib/seo";
import type { PropertyType } from "@/lib/types/property";

type Params = Promise<{ slug: string }>;

// ponytail: third copy of this map (filter-fields, property-form); extract to lib/types/property when one of them is next edited.
const TYPE_LABEL: Record<PropertyType, string> = {
  casa: "Casa",
  departamento: "Departamento",
  terreno: "Terreno",
  oficina: "Oficina",
  parcela: "Parcela",
  local: "Local comercial",
};

export async function generateStaticParams() {
  const { items } = await listProperties({ perPage: 1000 });
  return items.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) return { title: "Propiedad no encontrada", robots: { index: false } };

  const { commune, zone } = property.location;
  const { bedrooms, bathrooms, builtAreaM2 } = property.features;
  const title = property.title.toLowerCase().includes(commune.toLowerCase())
    ? property.title
    : `${property.title} en ${commune}`;
  const image = property.images[0];

  const meta = pageMeta({
    title,
    description: clamp(
      `${TYPE_LABEL[property.type]} en ${property.operation} en ${commune}, ${zone}: ${bedrooms} dorm., ${bathrooms} baños, ${builtAreaM2} m². ${property.description}`,
    ),
    path: `/propiedades/${property.slug}`,
    image: image && { url: image.url, alt: image.alt || title },
  });
  // Sold/rented ("cerrada") listings stay visible to visitors but leave the index; "reservada" stays indexed.
  return property.status === "cerrada" ? { ...meta, robots: { index: false, follow: true } } : meta;
}

export default function PropertyPage({ params }: { params: Params }) {
  return (
    <PageTransition>
      <Suspense fallback={null}>
        <PropertyJsonLdSection params={params} />
      </Suspense>
      <Suspense fallback={<PropertyDetailSkeleton />}>
        <ViewTransition enter="slide-up" default="none">
          <PropertyDetail params={params} />
        </ViewTransition>
      </Suspense>
    </PageTransition>
  );
}

async function PropertyJsonLdSection({ params }: { params: Params }) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) return null;
  return (
    <>
      <PropertyJsonLd property={property} />
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", path: "/" },
          { name: "Propiedades", path: "/propiedades" },
          { name: property.title, path: `/propiedades/${property.slug}` },
        ]}
      />
    </>
  );
}
