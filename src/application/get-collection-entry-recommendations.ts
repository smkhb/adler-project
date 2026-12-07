import type { RecommendationTarget } from "../domain/recommendation-target.js";

export interface CollectionEntryRecommendation {
  readonly recommendationId: number;
  readonly target: RecommendationTarget;
  readonly displayName: string;
  readonly qualifier: string | null;
  /** Whether this recommendation carries the source's single-asterisk marker. */
  readonly isMarked: boolean;
}

export interface CollectionEntryRecommendationRepository {
  /** Lists explicit recommendations only. An empty list denotes an existing entry, null a missing one. */
  findRecommendationsByEntry(
    collectionId: number,
    entryNumber: number,
  ): Promise<readonly CollectionEntryRecommendation[] | null>;
}

export function getCollectionEntryRecommendations(
  repository: CollectionEntryRecommendationRepository,
  collectionId: number,
  entryNumber: number,
): Promise<readonly CollectionEntryRecommendation[] | null> {
  return repository.findRecommendationsByEntry(collectionId, entryNumber);
}
