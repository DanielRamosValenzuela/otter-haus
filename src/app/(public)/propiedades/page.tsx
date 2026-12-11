import { Suspense } from "react";
import { ViewTransition } from "react";
import type { Metadata } from "next";
import { CatalogResults } from "@/components/property/catalog-results";
import { PropertyGridSkeleton } from "@/components/property/property-grid-skeleton";
import { PageTransition } from "@/components/motion/page-transition";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";
import { pageMeta } from "@/lib/seo";
import { parsePropertySearchParams, type RawSearchParams } from "@/lib/validation/search-params";

const FILTER_KEYS = ["operacion", "tipo", "zona", "precioMin", "precioMax", "dormitorios", "orden"];

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}): Promise<Metadata> {
  const raw = await searchParams;
  const filtered = FILTER_KEYS.some((key) => raw[key]);
  const page = filtered ? 1 : (parsePropertySearchParams(raw).page ?? 1);

  const meta = pageMeta({
    title: `Propiedades en venta y arriendo en Santiago, Chile${page > 1 ? ` (página ${page})` : ""}`,
    description:
      "Casas y departamentos en venta y arriendo en Santiago y todo Chile. Filtra por zona, precio y dormitorios y agenda tu visita con OtterHaus.",
    path: page > 1 ? `/propiedades?pagina=${page}` : "/propiedades",
  });
  // Filter/sort combinations are a near-infinite URL space: followable, but not indexable.
  return filtered ? { ...meta, robots: { index: false, follow: true } } : meta;
}

export default function PropiedadesPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  return (
    <PageTransition>
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", path: "/" },
          { name: "Propiedades", path: "/propiedades" },
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-2">
          <h1 className="font-display text-4xl font-semibold">
            Propiedades en venta y arriendo en Chile
          </h1>
          <p className="text-muted-400">
            Casas, departamentos, terrenos y oficinas en Santiago y todo Chile. Filtra por zona,
            tipo y precio.
          </p>
        </div>

        <Suspense fallback={<PropertyGridSkeleton n={9} />}>
          <ViewTransition enter="slide-up" default="none">
            <CatalogResults searchParams={searchParams} />
          </ViewTransition>
        </Suspense>
      </div>
    </PageTransition>
  );
}
