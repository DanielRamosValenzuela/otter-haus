import { Suspense } from "react";
import type { Metadata } from "next";
import { Hero } from "@/components/marketing/hero";
import { ValueProps } from "@/components/marketing/value-props";
import { ZoneGrid } from "@/components/marketing/zone-grid";
import { ZoneGridSkeleton } from "@/components/marketing/zone-grid-skeleton";
import { FeaturedProperties } from "@/components/property/featured-properties";
import { PropertyGridSkeleton } from "@/components/property/property-grid-skeleton";
import { AgentTeaser } from "@/components/marketing/agent-teaser";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { HomeCinematicScene } from "@/components/marketing/home-cinematic-scene";
import { getHomeContent } from "@/lib/data/home-content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Corredora de propiedades en Santiago, Chile | Venta y arriendo",
    description:
      "Compra, vende o arrienda tu propiedad en Santiago y todo Chile con OtterHaus. Asesoría personalizada, propiedades verificadas y guía legal.",
    path: "/",
  }),
  title: { absolute: "Corredora de propiedades en Santiago, Chile | Venta y arriendo · OtterHaus" },
};

const SCENE_CLIPS = [
  { src: "/videos/home-scene/01-exterior.mp4", duration: 20.07 },
  { src: "/videos/home-scene/02-hallway.mp4", duration: 7.615 },
  { src: "/videos/home-scene/03-living.mp4", duration: 20.95 },
  { src: "/videos/home-scene/04-bar.mp4", duration: 23.85 },
];

export default async function HomePage() {
  const content = await getHomeContent();

  return (
    <HomeCinematicScene clips={SCENE_CLIPS}>
      <Hero />

      {content.zoneSection.visible && (
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={content.zoneSection.eyebrow}
              title={content.zoneSection.title}
              description={content.zoneSection.description}
            />
          </Reveal>
          <div className="mt-10">
            <Suspense fallback={<ZoneGridSkeleton />}>
              <ZoneGrid />
            </Suspense>
          </div>
        </section>
      )}

      {content.featuredSection.visible && (
        <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={content.featuredSection.eyebrow}
              title={content.featuredSection.title}
              description={content.featuredSection.description}
            />
          </Reveal>
          <div className="mt-10">
            <Suspense fallback={<PropertyGridSkeleton n={4} />}>
              <FeaturedProperties />
            </Suspense>
          </div>
        </section>
      )}

      <Suspense fallback={null}>
        <ValueProps />
      </Suspense>

      <Suspense fallback={null}>
        <AgentTeaser />
      </Suspense>

      <div className="h-24" aria-hidden />
    </HomeCinematicScene>
  );
}
