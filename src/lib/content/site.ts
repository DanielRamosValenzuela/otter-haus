const DEFAULT_SITE_URL = "http://localhost:3000";

function resolveSiteUrl(): string {
  // Falls back to Vercel's production domain so canonicals/sitemap never point at localhost in prod.
  const raw = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (!raw) return DEFAULT_SITE_URL;
  try {
    return new URL(raw).origin;
  } catch {
    try {
      return new URL(`https://${raw}`).origin;
    } catch {
      return DEFAULT_SITE_URL;
    }
  }
}

export const SITE = {
  name: "OtterHaus",
  tagline: "Tu próximo capítulo comienza aquí.",
  description:
    "Corredora de propiedades en Santiago y todo Chile: venta y arriendo de casas y departamentos con asesoría personalizada y guía legal.",
  url: resolveSiteUrl(),
  locale: "es-CL",
  /** Open Graph uses an underscore (es_CL); the html lang attribute uses a hyphen. */
  ogLocale: "es_CL",
  // Public share link of the verified Google Business Profile (cuenta otterhaus.cl).
  googleBusinessUrl: "https://share.google/dJRebi54mYQoxsxvU",
  // Only for JSON-LD sameAs; not rendered anywhere. The visible footer socials come from the dashboard.
  facebookUrl: "https://www.facebook.com/profile.php?id=61590570365935",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/propiedades", label: "Propiedades" },
  { href: "/noticias", label: "Noticias" },
  { href: "/guia-legal", label: "Guía Legal" },
  { href: "/nosotros", label: "Nosotros" },
] as const;

export const CTA_LINK = { href: "/contacto", label: "Contacto" } as const;
