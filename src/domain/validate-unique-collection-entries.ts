export class DuplicateCollectionEntryError extends Error {
  constructor(
    readonly collectionId: number,
    readonly number: number,
  ) {
    super(`RN-002: duplicate entry #${number} in collection ${collectionId}.`);
    this.name = "DuplicateCollectionEntryError";
  }
}

export function validateUniqueCollectionEntries(
  entries: readonly { readonly collectionId: number; readonly number: number }[],
): void {
  const numbersByCollection = new Map<number, Set<number>>();

  for (const { collectionId, number } of entries) {
    const seen = numbersByCollection.get(collectionId);
    if (seen === undefined) {
      numbersByCollection.set(collectionId, new Set([number]));
    } else if (seen.has(number)) {
      throw new DuplicateCollectionEntryError(collectionId, number);
    } else {
      seen.add(number);
    }
  }
}
