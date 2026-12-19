import type { Month, TrekSummary } from "@/types";
import { ArrowRightIcon, ChevronDownIcon } from "@/components/ui/icons";
import { cn } from "@/utils/cn";

const monthNames: Record<Month, string> = {
  Jan: "January",
  Feb: "February",
  Mar: "March",
  Apr: "April",
  May: "May",
  Jun: "June",
  Jul: "July",
  Aug: "August",
  Sep: "September",
  Oct: "October",
  Nov: "November",
  Dec: "December",
};

type QuickEnquiryBarProps = {
  treks: Pick<TrekSummary, "slug" | "name">[];
  months: Month[];
  className?: string;
};

/**
 * Hero enquiry bar. A plain GET form, so it works without JavaScript:
 * it opens /contact?trek=…&month=…&travellers=… and the contact form
 * (a later step) pre-fills itself from those values. Nothing is sent anywhere.
 */
export function QuickEnquiryBar({ treks, months, className }: QuickEnquiryBarProps) {
  return (
    <form
      action="/contact"
      method="get"
      aria-label="Quick trek enquiry"
      className={cn(
        "grid gap-1 rounded-2xl border border-white/25 bg-black/30 p-2 text-white backdrop-blur-md",
        "md:grid-cols-[1.3fr_1fr_1fr_auto] md:items-center",
        className,
      )}
    >
      <Field label="Trek" name="trek">
        {treks.map((trek) => (
          <option key={trek.slug} value={trek.slug}>
            {trek.name.replace(/ Trek$/, "")}
          </option>
        ))}
        <option value="not-sure">Not sure yet</option>
      </Field>

      <Field label="Month" name="month" divider>
        <option value="flexible">I&apos;m flexible</option>
        {months.map((month) => (
          <option key={month} value={month}>
            {monthNames[month]}
          </option>
        ))}
      </Field>

      <Field label="Travellers" name="travellers" divider defaultValue="2">
        {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
          <option key={n} value={n}>
            {n === 1 ? "Just me" : `${n} people`}
          </option>
        ))}
      </Field>

      <button
        type="submit"
        className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-[0.9375rem] font-semibold text-ink-950 transition-colors hover:bg-sand-100 focus-visible:outline-white md:mt-0"
      >
        Check availability
        <ArrowRightIcon className="size-4" />
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  divider = false,
  defaultValue,
  children,
}: {
  label: string;
  name: string;
  divider?: boolean;
  defaultValue?: string;
  children: React.ReactNode;
}) {
  const id = `quick-${name}`;
  return (
    <div
      className={cn(
        "relative rounded-xl px-4 py-2.5 transition-colors focus-within:bg-white/10 hover:bg-white/5",
        divider && "md:rounded-none md:border-l md:border-white/20",
      )}
    >
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
      </label>
      <select
        id={id}
        name={name}
        defaultValue={defaultValue}
        className="mt-0.5 w-full cursor-pointer appearance-none bg-transparent pr-7 text-sm text-white/80 outline-none [&>option]:text-ink-950"
      >
        {children}
      </select>
      <ChevronDownIcon className="pointer-events-none absolute bottom-3 right-4 size-4 text-white/70" />
    </div>
  );
}
