export class InvalidCatalogPeriodsError extends Error {
  constructor(readonly reason: string) {
    super(`RF-038: ${reason}`);
    this.name = "InvalidCatalogPeriodsError";
  }
}

export interface PeriodRange {
  readonly id: string;
  readonly first: number;
  readonly last: number;
}

/**
 * An empty list is valid (the page shows no periods). Otherwise the periods must cover entries
 * 1..entryCount in order, without gaps or overlaps, and their ids must be unique anchors.
 */
export function validateCatalogPeriods(periods: readonly PeriodRange[], entryCount: number): void {
  if (periods.length === 0) return;

  const ids = new Set<string>();
  let expectedFirst = 1;
  for (const { id, first, last } of periods) {
    if (ids.has(id)) throw new InvalidCatalogPeriodsError(`duplicate period id "${id}".`);
    ids.add(id);
    if (!Number.isInteger(first) || !Number.isInteger(last) || first > last) {
      throw new InvalidCatalogPeriodsError(`period "${id}" has an invalid range ${first}–${last}.`);
    }
    if (first !== expectedFirst) {
      throw new InvalidCatalogPeriodsError(`period "${id}" starts at ${first}, expected ${expectedFirst}.`);
    }
    expectedFirst = last + 1;
  }
  if (expectedFirst !== entryCount + 1) {
    throw new InvalidCatalogPeriodsError(`periods end at ${expectedFirst - 1}, expected ${entryCount}.`);
  }
}
