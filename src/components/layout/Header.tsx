import { Suspense } from "react";
import { mainNav, primaryCta } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/utils/cn";
import { Logo } from "./Logo";
import { NavLinks, NavLinksFallback } from "./NavLinks";
import { MobileNav } from "./MobileNav";
import { WhatsAppLink } from "./WhatsAppLink";

export type HeaderVariant = "solid" | "overlay";

/**
 * "solid": sticky white bar for inner pages.
 * "overlay": transparent, white text, laid over the homepage hero photo.
 */
export function Header({ variant = "solid" }: { variant?: HeaderVariant }) {
  const overlay = variant === "overlay";
  const tone = overlay ? "light" : "dark";

  return (
    <header
      className={cn(
        "inset-x-0 top-0 z-40",
        overlay ? "absolute" : "sticky border-b border-sand-200 bg-white",
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-6">
        <Logo onDark={overlay} />

        <nav aria-label="Main" className="hidden lg:block">
          <Suspense fallback={<NavLinksFallback items={mainNav} tone={tone} />}>
            <NavLinks items={mainNav} tone={tone} />
          </Suspense>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <WhatsAppLink onDark={overlay} />
          <ButtonLink href={primaryCta.href} size="sm" variant={overlay ? "light" : "primary"}>
            {primaryCta.label}
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <WhatsAppLink onDark={overlay} />
          <MobileNav items={mainNav} cta={primaryCta} onDark={overlay} />
        </div>
      </Container>
    </header>
  );
}
