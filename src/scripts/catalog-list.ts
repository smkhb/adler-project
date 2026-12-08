/**
 * Search and ordering for the catalog list (RF-010 to RF-022). Pure functions: the page script
 * reads these fields from the server-rendered entries and only moves or hides their nodes.
 */

export type SearchScope = "author" | "work";
export type SortDirection = "az" | "za";

export interface ListEntry {
  /** Historical number from the source. Ordering never changes it. */
  readonly number: number;
  /** Author names, one per line. For an entry without authors, the entry name. */
  readonly authors: string;
  /** Work and work-group titles, including works inside groups, one per line. */
  readonly works: string;
  /**
   * Reference used for A–Z ordering: the first author in source order, or the entry name.
   * TODO: the reference author for co-authored entries is a pending decision
   * (docs/requirements/functional.md, section 6, question 1).
   */
  readonly sortKey: string;
}

const collator = new Intl.Collator("pt", { sensitivity: "base" });

/** Lowercases and strips accents, so "Platão" and "platao" compare equal. */
export function normalize(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

export function matches(entry: ListEntry, scope: SearchScope, query: string): boolean {
  const needle = normalize(query);
  if (!needle) return true;
  return normalize(scope === "author" ? entry.authors : entry.works).includes(needle);
}

/** Returns a new array; the input is left untouched. */
export function orderEntries<T extends ListEntry>(
  entries: readonly T[],
  keepOriginal: boolean,
  direction: SortDirection,
): T[] {
  const byNumber = (a: T, b: T) => a.number - b.number;
  if (keepOriginal) return [...entries].sort(byNumber);
  const sign = direction === "az" ? 1 : -1;
  return [...entries].sort((a, b) => sign * collator.compare(a.sortKey, b.sortKey) || byNumber(a, b));
}
