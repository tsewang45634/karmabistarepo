import type { ReactNode } from "react";
import { Header, type HeaderVariant } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

/**
 * Public-site frame: skip link, header, main content, footer.
 * Used by the (home) and (site) route groups and the 404 page. The homepage
 * lays the header over its hero photo; other pages use the solid header.
 * A future (admin) route group will have its own shell.
 */
export function SiteShell({
  children,
  headerVariant = "solid",
}: {
  children: ReactNode;
  headerVariant?: HeaderVariant;
}) {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-forest-900 px-5 py-3 text-sm font-medium text-sand-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header variant={headerVariant} />
      <main id="main" tabIndex={-1} className="min-h-[60vh] focus:outline-none">
        {children}
      </main>
      <Footer />
    </>
  );
}
