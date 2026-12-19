import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Notice } from "@/components/ui/Notice";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Contact & Booking Enquiry",
  description:
    "Send a trekking enquiry: tell us your dates, group size and the trek you have in mind.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Plan your trek"
        description="Share your dates and ideas, and you'll get a personal reply with a suggested itinerary."
      />
      <Section>
        <Notice title="Coming in a later step">
          The booking enquiry form is built in a later step.
        </Notice>
      </Section>
    </>
  );
}
