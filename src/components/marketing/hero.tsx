import Link from "next/link";
import Image from "next/image";
import { getHomeContent } from "@/lib/data/home-content";
import { Button } from "@/components/ui/button";

function HeroCta({
  href,
  variant,
  children,
}: {
  href: string;
  variant?: "outline";
  children: string;
}) {
  if (href.startsWith("http")) {
    return (
      <Button as="a" href={href} target="_blank" rel="noopener noreferrer" variant={variant} size="lg">
        {children}
      </Button>
    );
  }
  return (
    <Button as={Link} href={href} variant={variant} size="lg">
      {children}
    </Button>
  );
}

export async function Hero() {
  const content = await getHomeContent();

  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden">
      <div className="absolute inset-0 md:hidden">
        <Image
          src={content.hero.mobileImageUrl}
          alt={content.hero.mobileImageAlt}
          fill
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-scrim/50 via-scrim/60 to-scrim/85" />
      </div>

      <div className="scrim-scope relative mx-auto max-w-3xl px-4 py-24 text-center text-cream-50 sm:px-6 lg:px-8">
        <span className="inline-flex items-center rounded-pill border border-gold-500/40 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
          {content.hero.badge}
        </span>

        <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
          {content.hero.title}
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg text-cream-50/85">
          {content.hero.subtitle}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <HeroCta href={content.hero.primaryCtaHref}>
            {content.hero.primaryCtaLabel}
          </HeroCta>
          <HeroCta href={content.hero.secondaryCtaHref} variant="outline">
            {content.hero.secondaryCtaLabel}
          </HeroCta>
        </div>
      </div>
    </section>
  );
}
