import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { LocalBusinessJsonLd } from "@/components/seo/local-business-jsonld";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <a
        href="#contenido"
        className="sr-only rounded-pill bg-gold-500 px-4 py-2 text-sm font-semibold text-ink-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
      >
        Saltar al contenido
      </a>
      <LocalBusinessJsonLd />
      <Navbar />
      <main id="contenido" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <Footer />
      <WhatsAppFab />
    </SmoothScroll>
  );
}
