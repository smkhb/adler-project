import { expect, it } from "vitest";
import {
  getCollectionEntryAuthors,
  type CollectionEntryAuthor,
  type CollectionEntryAuthorRepository,
} from "../src/application/get-collection-entry-authors.js";

const zelia: CollectionEntryAuthor = {
  authorId: 2,
  name: "Zélia",
  biography: "Escreveu sobre astronomia.",
  nationality: "Grega",
  birthYear: { year: -427, precision: "approximate" },
  deathYear: { year: -348, precision: "exact" },
  isMarked: true,
};
const ana: CollectionEntryAuthor = {
  authorId: 1,
  name: "Ana",
  biography: null,
  nationality: null,
  birthYear: { year: 1810, precision: "exact" },
  deathYear: null,
  isMarked: false,
};
const bia: CollectionEntryAuthor = {
  authorId: 3,
  name: "Bia",
  biography: null,
  nationality: null,
  birthYear: null,
  deathYear: null,
  isMarked: false,
};
const unmarkedZelia = { ...zelia, isMarked: false };

function inMemoryRepository(): CollectionEntryAuthorRepository {
  const collections = new Map<number, Map<number, readonly CollectionEntryAuthor[]>>([
    [1, new Map<number, readonly CollectionEntryAuthor[]>([
      [10, [zelia, ana]],
      [11, [unmarkedZelia]],
      [12, []],
      [13, [ana, bia]],
    ])],
    [2, new Map([[10, [ana]]])],
  ]);
  return {
    async findAuthorsByEntry(collectionId, entryNumber) {
      return collections.get(collectionId)?.get(entryNumber) ?? null;
    },
  };
}

it("RF-005 / RF-006: returns coauthors in source order with biographies, year precision and markers", async () => {
  expect(await getCollectionEntryAuthors(inMemoryRepository(), 1, 10)).toEqual([zelia, ana]);
});

it("RN-025: includes authors with partial or entirely unknown biographical data", async () => {
  expect(await getCollectionEntryAuthors(inMemoryRepository(), 1, 13)).toEqual([ana, bia]);
});

it("looks up the historical entry number within the requested collection", async () => {
  expect(await getCollectionEntryAuthors(inMemoryRepository(), 2, 10)).toEqual([ana]);
});

it("preserves the same biography and years across entries with different markers", async () => {
  const repository = inMemoryRepository();
  expect(await getCollectionEntryAuthors(repository, 1, 10)).toEqual([zelia, ana]);
  expect(await getCollectionEntryAuthors(repository, 1, 11)).toEqual([unmarkedZelia]);
});

it("distinguishes an entry without authors from a missing entry", async () => {
  const repository = inMemoryRepository();
  expect(await getCollectionEntryAuthors(repository, 1, 12)).toEqual([]);
  expect(await getCollectionEntryAuthors(repository, 2, 12)).toBeNull();
});
