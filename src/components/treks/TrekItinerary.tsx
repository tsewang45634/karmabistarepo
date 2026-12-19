import Link from "next/link";
import type { ItineraryDay, TrekDuration } from "@/types";
import { BedIcon, ClockIcon, MountainIcon } from "@/components/ui/icons";
import { formatAltitude } from "@/utils/format";

const accommodationLabels: Record<NonNullable<ItineraryDay["accommodation"]>, string> = {
  hotel: "Hotel",
  teahouse: "Teahouse",
  lodge: "Lodge",
  camping: "Camping",
};

type Props = { days: ItineraryDay[]; duration: TrekDuration; enquiryHref: string };

/**
 * Day-by-day itinerary as a vertical timeline. When some days aren't written
 * up yet, says so and points to an enquiry instead of filling the gap.
 */
export function TrekItinerary({ days, duration, enquiryHref }: Props) {
  if (days.length === 0) {
    return (
      <div className="rounded-2xl bg-sand-100 p-6 sm:p-8">
        <p className="text-lg font-semibold text-ink-950">Itinerary on request</p>
        <p className="mt-2 max-w-xl leading-relaxed text-ink-600">
          This trek is planned around your dates and pace. Send an enquiry and Karma will suggest a
          day-by-day plan.
        </p>
        <Link
          href={enquiryHref}
          className="mt-5 inline-flex text-sm font-semibold text-forest-700 underline underline-offset-4 hover:text-forest-900"
        >
          Ask for a suggested itinerary
        </Link>
      </div>
    );
  }

  const lastDay = days.at(-1)!.day;
  const remaining = duration.minDays > lastDay;

  return (
    <>
      <ol className="relative">
        {days.map((day, i) => (
          <li key={day.day} className="relative grid grid-cols-[3rem_1fr] gap-x-5 pb-10 sm:gap-x-7">
            {/* Timeline rail between day markers. */}
            {(i < days.length - 1 || remaining) && (
              <span
                aria-hidden
                className="absolute bottom-0 left-6 top-12 w-px -translate-x-1/2 bg-sand-300"
              />
            )}
            <span className="flex size-12 flex-col items-center justify-center rounded-full bg-forest-900 text-white">
              <span className="text-[0.625rem] font-semibold uppercase tracking-wider text-white/70">
                Day
              </span>
              <span className="-mt-0.5 font-display text-lg font-semibold leading-none">
                {day.day}
              </span>
            </span>

            <div className="pt-1">
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink-950">
                {day.title}
              </h3>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink-600">
                {day.altitudeM && (
                  <li className="flex items-center gap-1.5">
                    <MountainIcon className="size-4 text-forest-700" />
                    Overnight {formatAltitude(day.altitudeM)}
                  </li>
                )}
                {day.walkingHours && (
                  <li className="flex items-center gap-1.5">
                    <ClockIcon className="size-4 text-forest-700" />
                    {day.walkingHours}
                  </li>
                )}
                {day.accommodation && (
                  <li className="flex items-center gap-1.5">
                    <BedIcon className="size-4 text-forest-700" />
                    {accommodationLabels[day.accommodation]}
                  </li>
                )}
              </ul>
              <p className="mt-3 max-w-2xl leading-relaxed text-ink-800">{day.description}</p>
            </div>
          </li>
        ))}

        {remaining && (
          <li className="grid grid-cols-[3rem_1fr] gap-x-5 sm:gap-x-7">
            <span className="flex size-12 items-center justify-center rounded-full border-2 border-dashed border-sand-300 text-sm font-semibold text-ink-600">
              {lastDay + 1}
              {duration.minDays > lastDay + 1 && `–${duration.minDays}`}
            </span>
            <div className="pt-2.5">
              <p className="font-semibold text-ink-950">
                {duration.minDays > lastDay + 1
                  ? `Days ${lastDay + 1}–${duration.minDays}`
                  : `Day ${lastDay + 1}`}
                : details on request
              </p>
              <p className="mt-1 text-sm text-ink-600">
                <Link
                  href={enquiryHref}
                  className="font-semibold text-forest-700 underline underline-offset-4 hover:text-forest-900"
                >
                  Ask Karma
                </Link>{" "}
                for the full day-by-day plan.
              </p>
            </div>
          </li>
        )}
      </ol>
    </>
  );
}
