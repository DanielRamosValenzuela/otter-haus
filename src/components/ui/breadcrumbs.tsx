import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Visible breadcrumb trail; the last item is the current page (no href). */
export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Migas de pan" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-400">
        {items.map((item, index) => (
          <li key={item.name} className="flex items-center gap-1.5">
            {index > 0 && <ChevronRight className="size-3.5 shrink-0" aria-hidden />}
            {item.href ? (
              <Link href={item.href} className="transition-colors hover:text-gold-400">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="line-clamp-1 text-cream-50/90">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
