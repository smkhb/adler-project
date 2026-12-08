import type { HistoricalYear } from "./get-collection-entry-authors.js";

const BEFORE_CHRIST = " a.C.";

function formatYear(date: HistoricalYear, withEra: boolean) {
  const precision = date.precision === "approximate" ? "c. " : "";
  const era = withEra && date.year < 0 ? BEFORE_CHRIST : "";
  return `${precision}${Math.abs(date.year)}${era}`;
}

/**
 * Formats an author's life span. "c." marks each approximate year, and "a.C." is written once
 * when both years fall before Christ, as the source does: "c. 525–456 a.C.".
 * Returns undefined when neither year is known.
 */
export function formatHistoricalDates(
  birth: HistoricalYear | null,
  death: HistoricalYear | null,
): string | undefined {
  if (birth && death) {
    const sameEraBeforeChrist = birth.year < 0 && death.year < 0;
    return `${formatYear(birth, !sameEraBeforeChrist)}–${formatYear(death, true)}`;
  }
  if (birth) return `nasc. ${formatYear(birth, true)}`;
  if (death) return `m. ${formatYear(death, true)}`;
  return undefined;
}
