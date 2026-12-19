import Link from "next/link";
import { siteConfig } from "@/config/site";
import { PeaksMark } from "@/components/ui/icons";
import { cn } from "@/utils/cn";

/** Wordmark until a real logo is supplied. */
export function Logo({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-3", className)}
      aria-label={`${siteConfig.name}, ${siteConfig.brandLine}: home`}
    >
      <PeaksMark className={cn("h-6 w-8 shrink-0", onDark ? "text-white" : "text-forest-700")} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-xl font-semibold tracking-[-0.02em]",
            onDark ? "text-white" : "text-ink-950",
          )}
        >
          {siteConfig.name}
        </span>
        <span
          className={cn(
            "mt-1 text-[0.6875rem] font-medium uppercase tracking-[0.16em]",
            onDark ? "text-white/75" : "text-ink-600",
          )}
        >
          {siteConfig.brandLine}
        </span>
      </span>
    </Link>
  );
}
