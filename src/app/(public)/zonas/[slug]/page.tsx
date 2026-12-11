import { Suspense } from "react";
import { ViewTransition } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { listProperties } from "@/lib/data/properties";
import { getZoneBySlug, listZones } from "@/lib/data/zones";
import { PropertyGrid } from "@/components/property/property-grid";
import { PropertyGridSkeleton } from "@/components/property/property-grid-skeleton";
import { PageTransition } from "@/components/motion/page-transition";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SectionHeading } from "@/components/ui/section-heading";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { clamp, pageMeta } from "@/lib/seo";
import { pluralize } from "@/lib/utils/format";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  const zones = await listZones();
  return zones.map((zone) => ({ slug: zone.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const zone = await getZoneBySlug(slug);
  if (!zone) return { title: "Zona no encontrada", robots: { index: false } };

  // A description that only repeats the zone name adds nothing to the snippet.
  const intro =
    zone.description && zone.description.trim().toLowerCase() !== zone.name.trim().toLowerCase()
      ? zone.description
      : "Agenda tu visita con OtterHaus.";
  const count = `${zone.propertyCount} ${pluralize(zone.propertyCount, "propiedad", "propiedades")}`;
  const meta = pageMeta({
    title: `Propiedades en venta y arriendo en ${zone.name}`,
    description: clamp(
      `Casas y departamentos en venta y arriendo en ${zone.name}, Chile: ${count} publicadas. ${intro}`,
    ),
    path: `/zonas/${zone.slug}`,
    image: zone.imageUrl ? { url: zone.imageUrl, alt: zone.name } : undefined,
  });
  // Zones without listings are thin pages: keep them out of the index.
  return zone.propertyCount === 0 ? { ...meta, robots: { index: false, follow: true } } : meta;
}

export default function ZonePage({ params }: { params: Params }) {
  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Suspense fallback={<ZoneSkeleton />}>
          <ViewTransition enter="slide-up" default="none">
            <ZoneContent params={params} />
          </ViewTransition>
        </Suspense>
      </div>
    </PageTransition>
  );
}

async function ZoneContent({ params }: { params: Params }) {
  const { slug } = await params;
  const zone = await getZoneBySlug(slug);
  if (!zone) notFound();

  const [{ items, total }, zones] = await Promise.all([
    listProperties({ zoneSlug: zone.slug, perPage: 100 }),
    listZones(),
  ]);
  const otherZones = zones.filter((other) => other.slug !== zone.slug && other.propertyCount > 0);

  return (
    <div className="space-y-10">
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", path: "/" },
          { name: "Propiedades", path: "/propiedades" },
          { name: zone.name, path: `/zonas/${zone.slug}` },
        ]}
      />
      <div>
        <Breadcrumbs
          items={[
            { name: "Inicio", href: "/" },
            { name: "Propiedades", href: "/propiedades" },
            { name: zone.name },
          ]}
        />
        <SectionHeading
          as="h1"
          title={`Propiedades en venta y arriendo en ${zone.name}`}
          description={
            zone.description && <span className="whitespace-pre-line">{zone.description}</span>
          }
        />
      </div>

      {items.length === 0 ? (
        <EmptyState
          title={`Por ahora no tenemos propiedades publicadas en ${zone.name}`}
          description="Escríbenos y te avisamos apenas ingrese una nueva, o revisa el catálogo completo."
          action={
            <div className="flex gap-3">
              <Button as={Link} href="/propiedades" variant="outline" size="sm">
                Ver catálogo
              </Button>
              <Button as={Link} href="/contacto" size="sm">
                Contactar
              </Button>
            </div>
          }
        />
      ) : (
        <div className="space-y-6">
          <p className="text-sm text-muted-400">
            {total} {pluralize(total, "propiedad disponible", "propiedades disponibles")} en {zone.name}
          </p>
          <PropertyGrid properties={items} />
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-card border border-cream-50/10 bg-ink-900/50 p-6">
            <p className="max-w-xl text-cream-50/90">
              ¿No encuentras lo que buscas en {zone.name}? Cuéntanos qué necesitas y te ayudamos.
            </p>
            <div className="flex gap-3">
              <Button as={Link} href="/propiedades" variant="outline">
                Ver todo el catálogo
              </Button>
              <Button as={Link} href="/contacto">
                Contactar
              </Button>
            </div>
          </div>
        </div>
      )}

      {otherZones.length > 0 && (
        <nav aria-label="Otras zonas" className="space-y-3">
          <h2 className="font-display text-lg font-semibold">Propiedades en otras zonas</h2>
          <ul className="flex flex-wrap gap-3">
            {otherZones.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/zonas/${other.slug}`}
                  className="text-sm text-gold-400 transition-colors hover:text-gold-500"
                >
                  {other.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}

function ZoneSkeleton() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <Skeleton className="h-10 w-96 max-w-full" />
        <Skeleton className="h-5 w-96 max-w-full" />
      </div>
      <PropertyGridSkeleton n={6} />
    </div>
  );
}
