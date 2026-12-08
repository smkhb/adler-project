import { describe, expect, it } from "vitest";
import { catalog1972 } from "../src/application/catalog-1972.js";
import { periods1972 } from "../src/application/periods-1972.js";
import { InvalidCatalogPeriodsError, validateCatalogPeriods } from "../src/domain/validate-catalog-periods.js";

describe("RF-038: editorial periods cover the historical list", () => {
  it.each([
    { name: "no periods", periods: [] },
    { name: "one period covering everything", periods: [{ id: "a", first: 1, last: 10 }] },
    { name: "contiguous periods", periods: [{ id: "a", first: 1, last: 4 }, { id: "b", first: 5, last: 5 }, { id: "c", first: 6, last: 10 }] },
  ])("accepts $name", ({ periods }) => {
    expect(validateCatalogPeriods(periods, 10)).toBeUndefined();
  });

  it.each([
    { name: "a list that does not start at 1", periods: [{ id: "a", first: 2, last: 10 }] },
    { name: "a gap", periods: [{ id: "a", first: 1, last: 4 }, { id: "b", first: 6, last: 10 }] },
    { name: "an overlap", periods: [{ id: "a", first: 1, last: 5 }, { id: "b", first: 5, last: 10 }] },
    { name: "out-of-order periods", periods: [{ id: "b", first: 6, last: 10 }, { id: "a", first: 1, last: 5 }] },
    { name: "a list that stops early", periods: [{ id: "a", first: 1, last: 9 }] },
    { name: "a list that goes past the end", periods: [{ id: "a", first: 1, last: 11 }] },
    { name: "an inverted range", periods: [{ id: "a", first: 1, last: 0 }, { id: "b", first: 1, last: 10 }] },
    { name: "duplicate ids", periods: [{ id: "a", first: 1, last: 5 }, { id: "a", first: 6, last: 10 }] },
  ])("rejects $name", ({ periods }) => {
    expect(() => validateCatalogPeriods(periods, 10)).toThrowError(InvalidCatalogPeriodsError);
  });

  it("holds for the 1972 periods", () => {
    expect(validateCatalogPeriods(periods1972, catalog1972.entryCount)).toBeUndefined();
  });
});
