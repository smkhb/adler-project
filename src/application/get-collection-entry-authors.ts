export interface CollectionEntryAuthor {
  readonly authorId: number;
  readonly name: string;
  /** Whether this author's association with this entry carries the ** marker. */
  readonly isMarked: boolean;
}

export interface CollectionEntryAuthorRepository {
  /** Returns authors in source order, [] for an entry without authors, or null for a missing entry. */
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
