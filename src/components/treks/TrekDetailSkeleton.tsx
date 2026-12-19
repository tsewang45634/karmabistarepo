import { Container } from "@/components/ui/Container";

/** Placeholder shown for a moment while a trek page streams in after a click. */
export function TrekDetailSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading trek">
      <div className="flex min-h-[30rem] items-end bg-ink-900 md:min-h-[min(72svh,44rem)]">
        <Container className="pb-12 motion-safe:animate-pulse sm:pb-16">
          <div className="h-3 w-32 rounded-full bg-white/20" />
          <div className="mt-6 h-16 w-full max-w-2xl rounded-xl bg-white/20" />
          <div className="mt-6 h-5 w-full max-w-md rounded-full bg-white/15" />
        </Container>
      </div>
      <Container className="grid grid-cols-2 gap-6 py-12 motion-safe:animate-pulse sm:grid-cols-3 sm:py-16 lg:grid-cols-6">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="border-t-2 border-sand-300 pt-4">
            <div className="h-3 w-16 rounded-full bg-sand-300/70" />
            <div className="mt-3 h-4 w-24 rounded-full bg-sand-300/50" />
          </div>
        ))}
      </Container>
      <div className="h-64" />
    </div>
  );
}
