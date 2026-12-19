import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type SectionHeadingProps = {
  title: ReactNode;
  eyebrow?: string;
  description?: ReactNode;
  /** Use "h1" once per page, for the page title. */
  as?: "h1" | "h2" | "h3";
  /** Pass to the parent section's aria-labelledby. */
  id?: string;
  align?: "left" | "center";
  /** Set when the heading sits on a dark (forest) background. */
  onDark?: boolean;
  className?: string;
};

export function SectionHeading({
  title,
  eyebrow,
  description,
  as: Heading = "h2",
  id,
  align = "left",
  onDark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "mb-3 text-xs font-semibold uppercase tracking-[0.18em]",
            onDark ? "text-sand-300" : "text-earth-700",
          )}
        >
          {eyebrow}
        </p>
      )}
      <Heading
        id={id}
        className={cn(
          "font-display font-semibold leading-[1.02] tracking-[-0.035em]",
          Heading === "h1" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-4xl sm:text-5xl",
          onDark && "text-sand-50",
        )}
      >
        {title}
      </Heading>
      {description && (
        <div
          className={cn(
            "mt-5 text-lg leading-relaxed",
            onDark ? "text-sand-100/85" : "text-ink-600",
          )}
        >
          {description}
        </div>
      )}
    </div>
  );
}
