import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Notice } from "@/components/ui/Notice";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "About the Guide",
  description:
    "Experience, languages, regions covered and safety approach of your Himalayan trekking guide.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Meet your guide"
        description="Biography, experience, languages, regions covered and how every trek is kept safe."
      />
      <Section>
        <Notice title="Coming in a later step">
          This page will be built once the homepage is approved.
        </Notice>
      </Section>
    </>
  );
}
