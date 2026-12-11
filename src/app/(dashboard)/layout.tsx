import type { Metadata } from "next";
import type { ReactNode } from "react";

// Private area: robots.txt only blocks crawling, noindex keeps bare URLs out of the index.
export const metadata: Metadata = { robots: { index: false, follow: false, nocache: true } };

export default function DashboardRootLayout({ children }: { children: ReactNode }) {
  return children;
}
