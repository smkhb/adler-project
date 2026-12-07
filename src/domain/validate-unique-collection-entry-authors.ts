export class DuplicateCollectionEntryAuthorError extends Error {
  constructor(
    readonly collectionEntryId: number,
    readonly authorId: number,
  ) {
    super(`RN-007: duplicate author ${authorId} for collection entry ${collectionEntryId}.`);
    this.name = "DuplicateCollectionEntryAuthorError";
  }
}

export function validateUniqueCollectionEntryAuthors(
  associations: readonly { readonly collectionEntryId: number; readonly authorId: number }[],
): void {
  const authorsByEntry = new Map<number, Set<number>>();

  for (const { collectionEntryId, authorId } of associations) {
    const authors = authorsByEntry.get(collectionEntryId);
    if (authors === undefined) {
      authorsByEntry.set(collectionEntryId, new Set([authorId]));
    } else if (authors.has(authorId)) {
      throw new DuplicateCollectionEntryAuthorError(collectionEntryId, authorId);
    } else {
      authors.add(authorId);
    }
  }
}
