/**
 * Editorial grouping of the 1972 list into historical periods, used for the shortcuts above the
 * list and the period headings inside it. This is not source data: the 1972 appendix has no
 * periods, and the historical numbering never depends on them.
 */
export interface CatalogPeriod {
  /** Anchor id, used as `#p-<id>`. */
  readonly id: string;
  readonly label: string;
  /** First and last historical entry numbers in the period, inclusive. */
  readonly first: number;
  readonly last: number;
}

// TODO: the period ranges are an editorial decision still to be made. The ranges in the v3 mockup
// are illustrative only and must not be copied. While this list is empty, the page shows no period
// shortcuts and no period headings.
export const periods1972: readonly CatalogPeriod[] = [];
