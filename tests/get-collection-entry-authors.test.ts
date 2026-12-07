import { expect, it } from "vitest";
import {
  getCollectionEntryAuthors,
  type CollectionEntryAuthor,
  type CollectionEntryAuthorRepository,
} from "../src/application/get-collection-entry-authors.js";

const zelia = { authorId: 2, name: "Zélia", isMarked: true };
const ana = { authorId: 1, name: "Ana", isMarked: false };
const unmarkedZelia = { ...zelia, isMarked: false };

function inMemoryRepository(): CollectionEntryAuthorRepository {
  const collections = new Map<number, Map<number, readonly CollectionEntryAuthor[]>>([
    [1, new Map<number, readonly CollectionEntryAuthor[]>([
      [10, [zelia, ana]],
      [11, [unmarkedZelia]],
      [12, []],
    ])],
    [2, new Map([[10, [ana]]])],
  ]);
  return {
    async findAuthorsByEntry(collectionId, entryNumber) {
      return collections.get(collectionId)?.get(entryNumber) ?? null;
    },
  };
}

it("RF-005 / RN-005: returns all coauthors in source order with their markers", async () => {
  expect(await getCollectionEntryAuthors(inMemoryRepository(), 1, 10)).toEqual([zelia, ana]);
});

it("looks up the historical entry number within the requested collection", async () => {
  expect(await getCollectionEntryAuthors(inMemoryRepository(), 2, 10)).toEqual([ana]);
});

it("preserves different markers for the same author across entries", async () => {
  const repository = inMemoryRepository();
  expect(await getCollectionEntryAuthors(repository, 1, 10)).toEqual([zelia, ana]);
  expect(await getCollectionEntryAuthors(repository, 1, 11)).toEqual([unmarkedZelia]);
});

it("distinguishes an entry without authors from a missing entry", async () => {
  const repository = inMemoryRepository();
  expect(await getCollectionEntryAuthors(repository, 1, 12)).toEqual([]);
  expect(await getCollectionEntryAuthors(repository, 2, 12)).toBeNull();
});
