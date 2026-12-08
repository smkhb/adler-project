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

// Editorial draft: each entry goes to the period in which the author's main work was written.
// The list is already chronological, so each period is a contiguous range (validated by RF-038).
// Borderline entries: 32 Augustine (late antiquity, placed at the start of the Middle Ages),
// 87 Fourier (born 1768, works from the 19th century), 119 Poincaré (works around 1900).
export const periods1972: readonly CatalogPeriod[] = [
  { id: "antiguidade", label: "Antiguidade", first: 1, last: 31 },
  { id: "idade-media", label: "Idade Média", first: 32, last: 38 },
  { id: "renascimento", label: "Renascimento e Reforma", first: 39, last: 55 },
  { id: "seculo-xvii", label: "Século XVII", first: 56, last: 69 },
  { id: "iluminismo", label: "Iluminismo", first: 70, last: 86 },
  { id: "seculo-xix", label: "Século XIX", first: 87, last: 118 },
  { id: "seculo-xx", label: "Século XX", first: 119, last: 137 },
];
