import { Container } from "@/components/ui/Container";

/** Placeholder shown for a moment while a trek page streams in after a click. */
export function TrekDetailSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading trek">
      <div className="border-b border-sand-200 bg-sand-100 pb-14 pt-16 sm:pb-20 sm:pt-24">
        <Container className="motion-safe:animate-pulse">
          <div className="h-3 w-40 rounded-full bg-sand-300/70" />
          <div className="mt-5 h-12 w-full max-w-xl rounded-xl bg-sand-300/70" />
          <div className="mt-6 h-5 w-full max-w-md rounded-full bg-sand-300/50" />
        </Container>
      </div>
      <div className="h-64" />
    </div>
  );
}
