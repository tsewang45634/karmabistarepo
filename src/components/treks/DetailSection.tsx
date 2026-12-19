import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/** A titled block in the main column of a trek page. `id` doubles as the in-page anchor. */
export function DetailSection({
  id,
  title,
  children,
  className,
}: {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section aria-labelledby={`${id}-title`} id={id} className={cn("scroll-mt-28", className)}>
      <h2
        id={`${id}-title`}
        className="font-display text-3xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-4xl"
      >
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}
