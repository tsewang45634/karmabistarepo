import type { Trek } from "@/types";
import { formatAltitude, formatDifficulty, formatDuration, formatSeason } from "@/utils/format";

type Props = Pick<
  Trek,
  "duration" | "maxAltitudeM" | "difficulty" | "bestSeasons" | "startPoint" | "endPoint"
>;

const ON_REQUEST = "On request";

/** Key facts at a glance. Anything Karma hasn't confirmed reads "On request", never a guess. */
export function TrekFacts({
  duration,
  maxAltitudeM,
  difficulty,
  bestSeasons,
  startPoint,
  endPoint,
}: Props) {
  const facts: { label: string; value: string }[] = [
    { label: "Duration", value: formatDuration(duration) },
    { label: "Max altitude", value: maxAltitudeM ? formatAltitude(maxAltitudeM) : ON_REQUEST },
    { label: "Difficulty", value: difficulty ? formatDifficulty(difficulty) : ON_REQUEST },
    {
      label: "Best season",
      value: bestSeasons.length ? bestSeasons.map(formatSeason).join(", ") : ON_REQUEST,
    },
    { label: "Starts", value: startPoint ?? ON_REQUEST },
    { label: "Ends", value: endPoint ?? ON_REQUEST },
  ];

  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
      {facts.map((fact) => (
        <div key={fact.label} className="border-t-2 border-forest-900/80 pt-4">
          <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-600">
            {fact.label}
          </dt>
          <dd
            className={
              fact.value === ON_REQUEST
                ? "mt-1.5 text-[0.9375rem] text-ink-600"
                : "mt-1.5 text-[0.9375rem] font-semibold text-ink-950"
            }
          >
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
