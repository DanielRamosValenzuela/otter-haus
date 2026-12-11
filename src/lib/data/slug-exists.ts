import { neon } from "@neondatabase/serverless";

// Used by proxy.ts so unknown slugs answer a real HTTP 404 instead of a streamed 200 "soft 404".
// No "server-only" here on purpose: the proxy bundle is not a React server bundle.

export type SlugSection = "propiedades" | "noticias" | "zonas" | "equipo";

const QUERIES: Record<SlugSection, string> = {
  propiedades: "SELECT 1 FROM properties WHERE slug = $1 AND published = true LIMIT 1",
  noticias: "SELECT 1 FROM news_articles WHERE slug = $1 AND published = true LIMIT 1",
  zonas: "SELECT 1 FROM zones WHERE slug = $1 LIMIT 1",
  equipo: "SELECT 1 FROM admin_accounts WHERE slug = $1 AND role = 'sub_admin' AND active = true LIMIT 1",
};

const TTL_MS = 60_000;
// Only positive hits are cached: a just-published slug must never 404 because of a stale "no".
const known = new Map<string, number>();

/** Fails open (true) if the lookup itself errors, so a DB hiccup never turns pages into 404s. */
export async function slugExists(section: SlugSection, slug: string): Promise<boolean> {
  const key = `${section}:${slug}`;
  const expires = known.get(key);
  if (expires && expires > Date.now()) return true;

  const url = process.env.DATABASE_URL;
  if (!url) return true;

  try {
    const rows = await neon(url).query(QUERIES[section], [slug]);
    if (rows.length === 0) return false;
    known.set(key, Date.now() + TTL_MS);
    return true;
  } catch {
    return true;
  }
}
