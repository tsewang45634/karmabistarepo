import { Notice } from "@/components/ui/Notice";

/**
 * Internal checklist of details Karma still has to supply. Shown only while
 * developing (`next dev`), never on the live site.
 */
export function ContentToConfirm({ items }: { items?: string[] }) {
  if (process.env.NODE_ENV !== "development" || !items?.length) return null;
  return (
    <Notice title="Still needed from Karma (only visible in development)">
      <ul className="list-disc space-y-1 pl-5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Notice>
  );
}
