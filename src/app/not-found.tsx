import type { Metadata } from "next";
import { SiteShell } from "@/layouts/SiteShell";
import { NotFoundContent } from "@/components/layout/NotFoundContent";

export const metadata: Metadata = {
  title: "Page not found",
};

// Unmatched URLs render outside the (site) layout, so this adds the site shell itself.
export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundContent />
    </SiteShell>
  );
}
