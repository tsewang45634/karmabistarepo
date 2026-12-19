import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/utils/cn";

type ContainerProps<T extends ElementType> = {
  as?: T;
  /** "narrow" suits long-form reading (about 70 characters per line). */
  width?: "default" | "narrow";
} & ComponentPropsWithoutRef<T>;

export function Container<T extends ElementType = "div">({
  as,
  width = "default",
  className,
  ...props
}: ContainerProps<T>) {
  const Component = as ?? "div";
  return (
    <Component
      className={cn(
        "mx-auto w-full px-5 sm:px-8",
        width === "default" ? "max-w-site" : "max-w-3xl",
        className,
      )}
      {...props}
    />
  );
}
