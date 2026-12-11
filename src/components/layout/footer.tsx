import Link from "next/link";
import { cacheLife } from "next/cache";
import { NAV_LINKS, SITE } from "@/lib/content/site";
import { getAgent } from "@/lib/data/agent";
import { getHomeContent } from "@/lib/data/home-content";
import { listZones } from "@/lib/data/zones";
import { Logo } from "@/components/layout/logo";

async function CopyrightYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const [agent, content, allZones] = await Promise.all([
    getAgent(),
    getHomeContent(),
    listZones(),
  ]);
  // Empty zone pages are noindex, so don't link them from every page.
  const zones = allZones.filter((zone) => zone.propertyCount > 0);

  return (
    <footer className="relative border-t border-cream-50/10 bg-ink-900/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-4">
          <div className="space-y-3">
            <Logo size="sm" />
            <p className="max-w-xs text-sm text-muted-400">{content.footerDescription}</p>
          </div>

          <nav aria-label="Pie de página" className="grid grid-cols-2 gap-10 sm:col-span-2">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-400">
                Navegación
              </h3>
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream-50/90 transition-colors hover:text-gold-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {zones.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-400">
                  Propiedades por zona
                </h3>
                <ul className="space-y-2">
                  {zones.map((zone) => (
                    <li key={zone.slug}>
                      <Link
                        href={`/zonas/${zone.slug}`}
                        className="text-sm text-cream-50/90 transition-colors hover:text-gold-400"
                      >
                        {zone.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </nav>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-400">
              Contacto
            </h3>
            <ul className="space-y-2 text-sm text-cream-50/90">
              <li>
                <a
                  href={`tel:${agent.phone.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-gold-400"
                >
                  {agent.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${agent.email}`}
                  className="transition-colors hover:text-gold-400"
                >
                  {agent.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-cream-50/10 pt-6 text-xs text-muted-500">
          © <CopyrightYear /> {SITE.name}. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
