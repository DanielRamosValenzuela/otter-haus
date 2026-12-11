import type { Metadata } from "next";
import { SITE } from "@/lib/content/site";

/** Trims to a meta-description-friendly length on a word boundary. */
export function clamp(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

// Child openGraph replaces the root one, so pages without their own photo must point at the generated card.
const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  alt: `${SITE.name} — Corretaje de propiedades en Santiago, Chile`,
};

interface PageMetaInput {
  title: string;
  description: string;
  /** Site-relative path used for the canonical and og:url, e.g. "/contacto". */
  path: string;
  image?: { url: string; alt: string; width?: number; height?: number };
  type?: "website" | "article" | "profile";
}

/**
 * One place for title + description + canonical + Open Graph, so they can't drift.
 * Child `openGraph` replaces the root one wholesale in Next, so siteName/locale must be repeated.
 */
export function pageMeta({ title, description, path, image, type = "website" }: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title,
      description,
      url: path,
      siteName: SITE.name,
      locale: SITE.ogLocale,
      images: [{ width: 1200, height: 630, ...(image ?? DEFAULT_OG_IMAGE) }],
    },
  };
}
