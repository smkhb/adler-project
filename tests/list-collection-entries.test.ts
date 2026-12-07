import { expect, it } from "vitest";
import {
  listCollectionEntries,
  type CollectionEntry,
  type CollectionEntryRepository,
} from "../src/application/list-collection-entries.js";

const first = { collectionId: 1, number: 10, originalText: "  * Texto A\n" };
const last = { collectionId: 1, number: 80, originalText: "** Texto B" };
const other = { collectionId: 2, number: 10, originalText: "Outra coleção" };

function inMemoryRepository(entries: CollectionEntry[]): CollectionEntryRepository {
  return {
    async findByCollection(collectionId) {
      return entries.filter((entry) => entry.collectionId === collectionId);
    },
  };
}

it("RF-002 / RN-003 / RN-018: lists historical numbers in order and preserves source text", async () => {
  const repository = inMemoryRepository([last, first]);
  expect(await listCollectionEntries(repository, 1)).toEqual([first, last]);
});

it("RN-001: reads only the requested collection even when entry numbers overlap", async () => {
  const repository = inMemoryRepository([first, other]);
  expect(await listCollectionEntries(repository, 2)).toEqual([other]);
});

it("returns an empty list for an empty collection", async () => {
  expect(await listCollectionEntries(inMemoryRepository([]), 1)).toEqual([]);
});
