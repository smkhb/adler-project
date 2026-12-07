import { expect, it } from "vitest";
import {
  getCollectionEntryRecommendations,
  type CollectionEntryRecommendation,
  type CollectionEntryRecommendationRepository,
} from "../src/application/get-collection-entry-recommendations.js";

const dialogues: CollectionEntryRecommendation = {
  recommendationId: 20,
  target: { kind: "workGroup", id: 3 },
  displayName: "Diálogos",
  qualifier: null,
  isMarked: false,
};

const republic: CollectionEntryRecommendation = {
  recommendationId: 10,
  target: { kind: "work", id: 7 },
  displayName: "República",
  qualifier: "especialmente",
  isMarked: true,
};

const dialoguesOnly = { ...dialogues, recommendationId: 21 };
const otherRepublic = { ...republic, recommendationId: 30, qualifier: null, isMarked: false };

function inMemoryRepository(): CollectionEntryRecommendationRepository {
  const entries = [
    { collectionId: 1, number: 10, recommendations: [dialogues, republic] },
    { collectionId: 1, number: 11, recommendations: [dialoguesOnly] },
    { collectionId: 1, number: 12, recommendations: [] },
    { collectionId: 2, number: 10, recommendations: [otherRepublic] },
  ];
  return {
    async findRecommendationsByEntry(collectionId, entryNumber) {
      const entry = entries.find((row) => row.collectionId === collectionId && row.number === entryNumber);
      return entry?.recommendations ?? null;
    },
  };
}

it("RF-007 / RF-008: preserves a group and a highlighted work in repository order", async () => {
  expect(await getCollectionEntryRecommendations(inMemoryRepository(), 1, 10)).toEqual([dialogues, republic]);
});

it("returns only the group when none of its works are explicitly recommended", async () => {
  expect(await getCollectionEntryRecommendations(inMemoryRepository(), 1, 11)).toEqual([dialoguesOnly]);
});

it("isolates recommendations for the same historical entry number in different collections", async () => {
  expect(await getCollectionEntryRecommendations(inMemoryRepository(), 2, 10)).toEqual([otherRepublic]);
});

it("distinguishes an entry without recommendations from a missing entry", async () => {
  const repository = inMemoryRepository();
  expect(await getCollectionEntryRecommendations(repository, 1, 12)).toEqual([]);
  expect(await getCollectionEntryRecommendations(repository, 2, 12)).toBeNull();
});
