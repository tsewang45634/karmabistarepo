"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/config/site";
import { cn } from "@/utils/cn";

export function isActivePath(pathname: string | null, href: string) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** "dark" text for light backgrounds; "light" text over the hero photo. */
type Tone = "dark" | "light";

const base =
  "relative py-2 text-[0.9375rem] font-medium transition-colors " +
  "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 " +
  "after:transition-transform after:duration-300 hover:after:scale-x-100";

const tones: Record<Tone, string> = {
  dark: "text-ink-800 hover:text-ink-950 after:bg-forest-700",
  light: "text-white/90 hover:text-white after:bg-white focus-visible:outline-white",
};

const activeTones: Record<Tone, string> = {
  dark: "text-ink-950 after:scale-x-100",
  light: "text-white after:scale-x-100",
};

/** Desktop navigation with the current page highlighted. */
export function NavLinks({ items, tone = "dark" }: { items: NavItem[]; tone?: Tone }) {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-8">
      {items.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(base, tones[tone], active && activeTones[tone])}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Same links without the active state. Shown while the pathname is unknown
 * during prerendering (required by Cache Components for usePathname).
 */
export function NavLinksFallback({ items, tone = "dark" }: { items: NavItem[]; tone?: Tone }) {
  return (
    <ul className="flex items-center gap-8">
      {items.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className={cn(base, tones[tone])}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
