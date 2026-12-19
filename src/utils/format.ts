import type { Currency, Difficulty, Month, Region, Season, TrekDuration } from "@/types";

export const monthNames: Record<Month, string> = {
  Jan: "January",
  Feb: "February",
  Mar: "March",
  Apr: "April",
  May: "May",
  Jun: "June",
  Jul: "July",
  Aug: "August",
  Sep: "September",
  Oct: "October",
  Nov: "November",
  Dec: "December",
};

const metres = new Intl.NumberFormat("en-US");

const priceFormatters = new Map<Currency, Intl.NumberFormat>();

/** 30000, "NPR" → "NPR 30,000"; 1450, "USD" → "$1,450" */
export function formatPrice(amount: number, currency: Currency): string {
  let formatter = priceFormatters.get(currency);
  if (!formatter) {
    formatter = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      currencyDisplay: currency === "USD" ? "symbol" : "code",
      maximumFractionDigits: 0,
    });
    priceFormatters.set(currency, formatter);
  }
  return formatter.format(amount);
}

/** 5545 → "5,545 m" */
export function formatAltitude(metresValue: number): string {
  return `${metres.format(metresValue)} m`;
}

/** { minDays: 7, maxDays: 10 } → "7–10 days"; { minDays: 4 } → "4 days" */
export function formatDuration({ minDays, maxDays }: TrekDuration): string {
  if (maxDays && maxDays !== minDays) return `${minDays}–${maxDays} days`;
  return `${minDays} ${minDays === 1 ? "day" : "days"}`;
}

const difficultyLabels: Record<Difficulty, string> = {
  easy: "Easy",
  moderate: "Moderate",
  challenging: "Challenging",
  strenuous: "Strenuous",
};

export function formatDifficulty(level: Difficulty): string {
  return difficultyLabels[level];
}

const seasonLabels: Record<Season, string> = {
  spring: "Spring (Mar–May)",
  summer: "Summer (Jun–Aug)",
  autumn: "Autumn (Sep–Nov)",
  winter: "Winter (Dec–Feb)",
};

export function formatSeason(season: Season): string {
  return seasonLabels[season];
}

/** "autumn" → "Autumn", for tight spaces such as cards. */
export function formatSeasonShort(season: Season): string {
  return season.charAt(0).toUpperCase() + season.slice(1);
}

const regionLabels: Record<Region, string> = {
  everest: "Everest",
  annapurna: "Annapurna",
  langtang: "Langtang",
  manaslu: "Manaslu",
  mustang: "Mustang",
  other: "Nepal",
};

export function formatRegion(region: Region): string {
  return regionLabels[region];
}

/** ["Feb","Mar","Jun","Jul","Aug","Sep","Oct","Nov"] → "February, March and June–November" */
export function formatMonthRanges(months: Month[]): string {
  const order = Object.keys(monthNames) as Month[];
  const runs: Month[][] = [];
  for (const month of [...months].sort((a, b) => order.indexOf(a) - order.indexOf(b))) {
    const run = runs.at(-1);
    if (run && order.indexOf(month) === order.indexOf(run.at(-1)!) + 1) run.push(month);
    else runs.push([month]);
  }
  const parts = runs.map((run) =>
    run.length > 2
      ? `${monthNames[run[0]]}–${monthNames[run.at(-1)!]}`
      : run.map((m) => monthNames[m]).join(", "),
  );
  return parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}` : parts[0];
}
