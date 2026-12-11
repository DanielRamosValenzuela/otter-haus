import { Suspense } from "react";
import type { Metadata } from "next";
import { NewsFeedSection } from "@/components/marketing/news-feed-section";
import { NewsFeedSkeleton } from "@/components/marketing/news-feed-skeleton";
import { NewsSidebar } from "@/components/marketing/news-sidebar";
import { PageTransition } from "@/components/motion/page-transition";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Skeleton } from "@/components/ui/skeleton";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-jsonld";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Noticias del mercado inmobiliario en Chile",
  description:
    "Tendencias, consejos y novedades del mercado inmobiliario en Chile para comprar, vender o arrendar tu propiedad, por la corredora OtterHaus en Santiago.",
  path: "/noticias",
});

export default function NoticiasPage() {
  return (
    <PageTransition>
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", path: "/" },
          { name: "Noticias", path: "/noticias" },
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal eager>
          <SectionHeading
            as="h1"
            eyebrow="OtterHaus"
            title="Noticias del mercado inmobiliario en Chile"
            description="Tendencias del mercado inmobiliario, consejos y novedades de OtterHaus."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <Suspense fallback={<NewsFeedSkeleton n={3} />}>
            <NewsFeedSection />
          </Suspense>
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <Suspense fallback={<Skeleton className="h-80 rounded-card" />}>
                <NewsSidebar />
              </Suspense>
            </div>
          </aside>
        </div>
      </div>
    </PageTransition>
  );
}
