import type { ReactNode } from "react";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

type PageHeaderProps = {
  title: string;
  eyebrow?: string;
  description?: ReactNode;
};

/** Title band at the top of inner pages (About, Treks, Gallery, Contact). */
export function PageHeader({ title, eyebrow, description }: PageHeaderProps) {
  return (
    <header className="border-b border-sand-200 bg-sand-100 pb-14 pt-16 sm:pb-20 sm:pt-24">
      <Container>
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} description={description} />
      </Container>
    </header>
  );
}
