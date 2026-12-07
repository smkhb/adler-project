import type { CollectionEntryAuthor } from "./get-collection-entry-authors.js";
import type { CollectionEntryRecommendation } from "./get-collection-entry-recommendations.js";
import type { CollectionEntry } from "./list-collection-entries.js";

export interface CollectionEntryDetails extends CollectionEntry {
  readonly authors: readonly CollectionEntryAuthor[];
  readonly recommendations: readonly CollectionEntryRecommendation[];
}

export interface CollectionEntryDetailsRepository {
  /**
   * Returns the verbatim transcription and both lists in source order.
   * Either list may be empty. A missing entry returns null.
   */
  findDetailsByEntry(
    collectionId: number,
    entryNumber: number,
  ): Promise<CollectionEntryDetails | null>;
}

export function getCollectionEntryDetails(
  repository: CollectionEntryDetailsRepository,
  collectionId: number,
  entryNumber: number,
): Promise<CollectionEntryDetails | null> {
  return repository.findDetailsByEntry(collectionId, entryNumber);
}
