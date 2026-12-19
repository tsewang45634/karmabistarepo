import { CheckIcon, CloseIcon } from "@/components/ui/icons";

/** What the price covers and what it doesn't, side by side. */
export function TrekInclusions({ included, excluded }: { included: string[]; excluded: string[] }) {
  if (included.length === 0 && excluded.length === 0) {
    return (
      <p className="leading-relaxed text-ink-600">
        What&apos;s included depends on your route and group, and comes with Karma&apos;s quote.
      </p>
    );
  }

  return (
    <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
      <List title="Included" items={included} kind="in" />
      <List title="Not included" items={excluded} kind="out" />
    </div>
  );
}

function List({ title, items, kind }: { title: string; items: string[]; kind: "in" | "out" }) {
  if (items.length === 0) return null;
  const Icon = kind === "in" ? CheckIcon : CloseIcon;

  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-600">{title}</h3>
      <ul className="mt-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 border-b border-sand-200 py-3 text-[0.9375rem] text-ink-800"
          >
            <span
              className={
                kind === "in"
                  ? "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-forest-100 text-forest-700"
                  : "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-sand-200 text-ink-600"
              }
            >
              <Icon className="size-3" strokeWidth={2.5} />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
