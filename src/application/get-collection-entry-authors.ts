/** A single year whose precision is supported by the source or editorial review. */
export interface HistoricalYear {
  readonly year: number;
  readonly precision: "exact" | "approximate";
}

export interface CollectionEntryAuthor {
  readonly authorId: number;
  readonly name: string;
  readonly biography: string | null;
  readonly nationality: string | null;
  readonly birthYear: HistoricalYear | null;
  readonly deathYear: HistoricalYear | null;
  /** Whether this author's association with this entry carries the ** marker. */
  readonly isMarked: boolean;
}

export interface CollectionEntryAuthorRepository {
  /**
   * Returns authors in source order, [] for an entry without authors, or null for a missing entry.
   * Use null for unknown dates, ranges without a single year, and years of undocumented precision.
   */
  findAuthorsByEntry(
    collectionId: number,
    entryNumber: number,
  ): Promise<readonly CollectionEntryAuthor[] | null>;
}

export function getCollectionEntryAuthors(
  repository: CollectionEntryAuthorRepository,
  collectionId: number,
  entryNumber: number,
): Promise<readonly CollectionEntryAuthor[] | null> {
  return repository.findAuthorsByEntry(collectionId, entryNumber);
}
