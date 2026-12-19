import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/**
 * Small bordered note. Used to flag placeholder or sample content
 * (e.g. unverified prices, placeholder testimonials) so it is never mistaken for real data.
 */
export function Notice({
  title,
  children,
  className,
}: {
  title: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <aside
      className={cn(
        "rounded-2xl border border-dashed border-sand-300 bg-sand-100/60 px-6 py-5 text-sm text-ink-600",
        className,
      )}
    >
      <p className="font-semibold text-earth-700">{title}</p>
      {children && <div className="mt-1.5 leading-relaxed">{children}</div>}
    </aside>
  );
}
