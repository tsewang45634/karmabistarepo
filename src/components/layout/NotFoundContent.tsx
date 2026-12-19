import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Body of the 404 page, shared by the root and (site) not-found files. */
export function NotFoundContent() {
  return (
    <Section tone="sand" className="min-h-[60vh]">
      <SectionHeading
        as="h1"
        eyebrow="404"
        title="This trail doesn't lead anywhere."
        description="The page you were looking for has moved or never existed."
      />
      <div className="mt-10 flex flex-wrap gap-4">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/treks" variant="outline">
          Browse treks
        </ButtonLink>
      </div>
    </Section>
  );
}
