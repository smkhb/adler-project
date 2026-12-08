import { describe, expect, it } from "vitest";
import { formatHistoricalDates } from "../src/application/format-historical-dates.js";

const approximate = (year: number) => ({ year, precision: "approximate" as const });
const exact = (year: number) => ({ year, precision: "exact" as const });

describe("formatHistoricalDates", () => {
  it("writes a.C. once when both years are before Christ", () => {
    expect(formatHistoricalDates(approximate(-525), exact(-456))).toBe("c. 525–456 a.C.");
  });

  it("marks each approximate year with c.", () => {
    expect(formatHistoricalDates(approximate(120), approximate(190))).toBe("c. 120–c. 190");
  });

  it("keeps a.C. on the birth year when the life span crosses eras", () => {
    expect(formatHistoricalDates(exact(-63), exact(14))).toBe("63 a.C.–14");
  });

  it("writes common-era years without an era", () => {
    expect(formatHistoricalDates(exact(1883), exact(1924))).toBe("1883–1924");
  });

  it("uses nasc. or m. when only one year is known", () => {
    expect(formatHistoricalDates(exact(1918), null)).toBe("nasc. 1918");
    expect(formatHistoricalDates(approximate(-460), null)).toBe("nasc. c. 460 a.C.");
    expect(formatHistoricalDates(null, exact(-322))).toBe("m. 322 a.C.");
  });

  it("returns undefined when no year is known", () => {
    expect(formatHistoricalDates(null, null)).toBeUndefined();
  });
});
