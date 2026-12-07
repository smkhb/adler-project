export interface CollectionEntry {
  readonly collectionId: number;
  readonly number: number;
  readonly originalText: string;
}

export interface CollectionEntryRepository {
  findByCollection(collectionId: number): Promise<readonly CollectionEntry[]>;
}

export async function listCollectionEntries(
  repository: CollectionEntryRepository,
  collectionId: number,
): Promise<readonly CollectionEntry[]> {
  const entries = await repository.findByCollection(collectionId);
  return [...entries].sort((left, right) => left.number - right.number);
}
