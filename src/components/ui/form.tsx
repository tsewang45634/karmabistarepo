import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ChevronDownIcon } from "./icons";
import { cn } from "@/utils/cn";

/*
 * Accessible form building blocks. `FormField` wires the label, hint and error
 * to the control via ids, so screen readers announce all three together.
 */

const controlBase = cn(
  "block w-full scroll-mt-32 rounded-xl border bg-white px-4 text-[0.9375rem] text-ink-950 placeholder:text-ink-600/70",
  "transition-colors duration-150 outline-none",
  "focus:border-forest-700 focus:ring-3 focus:ring-forest-700/15",
);

function controlState(invalid?: boolean) {
  return invalid
    ? "border-red-700 focus:border-red-700 focus:ring-red-700/15"
    : "border-sand-300 hover:border-ink-600/50";
}

type FieldProps = {
  id: string;
  label: string;
  optional?: boolean;
  hint?: ReactNode;
  error?: string;
  className?: string;
  /** Receives the aria attributes to spread onto the control. */
  children: (aria: {
    id: string;
    "aria-invalid": true | undefined;
    "aria-describedby": string | undefined;
  }) => ReactNode;
};

export function FormField({ id, label, optional, hint, error, className, children }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline gap-2 text-sm font-semibold text-ink-950">
        {label}
        {optional && <span className="text-xs font-normal text-ink-600">Optional</span>}
      </label>
      {hint && (
        <p id={hintId} className="mt-1 text-sm text-ink-600">
          {hint}
        </p>
      )}
      <div className="mt-2">
        {children({
          id,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": describedBy,
        })}
      </div>
      {error && (
        <p id={errorId} className="mt-2 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

type InvalidProp = { invalid?: boolean };

export function TextInput({
  className,
  invalid,
  ...props
}: ComponentPropsWithoutRef<"input"> & InvalidProp) {
  return <input className={cn(controlBase, "h-12", controlState(invalid), className)} {...props} />;
}

export function TextArea({
  className,
  invalid,
  ...props
}: ComponentPropsWithoutRef<"textarea"> & InvalidProp) {
  return (
    <textarea
      className={cn(controlBase, "min-h-36 py-3 leading-relaxed", controlState(invalid), className)}
      {...props}
    />
  );
}

export function Select({
  className,
  invalid,
  children,
  ...props
}: ComponentPropsWithoutRef<"select"> & InvalidProp) {
  return (
    <div className="relative">
      <select
        className={cn(
          controlBase,
          "h-12 cursor-pointer appearance-none pr-10",
          controlState(invalid),
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-ink-600" />
    </div>
  );
}
