import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/utils/cn";

const variants = {
  /** Main call to action on light backgrounds. */
  primary: "bg-forest-900 text-sand-50 hover:bg-forest-700 focus-visible:outline-forest-700",
  /** Secondary action on light backgrounds. */
  outline:
    "border border-forest-900/25 text-forest-900 hover:border-forest-900 hover:bg-forest-900/5",
  /** Main call to action on dark backgrounds or photographs. */
  light: "bg-sand-50 text-forest-900 hover:bg-sand-100 focus-visible:outline-sand-50",
  /** Secondary action on dark backgrounds or photographs. */
  "outline-light":
    "border border-sand-50/50 text-sand-50 hover:border-sand-50 hover:bg-sand-50/10 focus-visible:outline-sand-50",
} as const;

const sizes = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[0.9375rem]",
  lg: "h-14 px-8 text-base",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

type StyleProps = { variant?: ButtonVariant; size?: ButtonSize; className?: string };

export function buttonClasses({ variant = "primary", size = "md", className }: StyleProps = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide",
    "transition-colors duration-200 ease-gentle",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
}

type ButtonProps = ComponentPropsWithoutRef<"button"> & StyleProps;

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses({ variant, size, className })} {...props} />;
}

type ButtonLinkProps = ComponentPropsWithoutRef<typeof Link> & StyleProps;

/** A link styled as a button, for navigation actions such as "View details". */
export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClasses({ variant, size, className })} {...props} />;
}
