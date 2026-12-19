import type { Metadata } from "next";
import Link from "next/link";
import { getTreks } from "@/services/trekService";
import { PageHeader } from "@/components/ui/PageHeader";
import { Notice } from "@/components/ui/Notice";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Trekking Packages",
  description: "Guided treks in Upper and Lower Mustang and the Annapurna region of Nepal.",
};

export default async function TreksPage() {
  const treks = await getTreks();

  return (
    <>
      <PageHeader
        eyebrow="Treks"
        title="Trekking packages"
        description="Classic routes and quieter trails, each guided personally and tailored to your pace."
      />
      <Section>
        <Notice title="Coming in a later step">
          Package cards and filters are built in a later step. Sample trek routes available now:
        </Notice>
        <ul className="mt-6 list-disc pl-6">
          {treks.map((trek) => (
            <li key={trek.slug}>
              <Link
                href={`/treks/${trek.slug}`}
                className="text-forest-700 underline underline-offset-4"
              >
                {trek.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
