import { expect, it } from "vitest";
import {
  getCollectionEntryDetails,
  type CollectionEntryDetails,
  type CollectionEntryDetailsRepository,
} from "../src/application/get-collection-entry-details.js";

const originalText = "  Zélia** e Ana\r\nDiálogos,  especialmente República*\n";
const entry = {
  collectionId: 1,
  number: 10,
  originalText,
  authors: [
    {
      authorId: 2, name: "Zélia", biography: "Escreveu sobre astronomia.", nationality: "Grega",
      birthYear: { year: -427, precision: "approximate" },
      deathYear: { year: -348, precision: "exact" }, isMarked: true,
    },
    {
      authorId: 1, name: "Ana", biography: null, nationality: null,
      birthYear: null, deathYear: null, isMarked: false,
    },
  ],
  recommendations: [
    {
      recommendationId: 20, target: { kind: "workGroup", id: 3 },
      displayName: "Diálogos", qualifier: null, isMarked: false,
    },
    {
      recommendationId: 10, target: { kind: "work", id: 7 },
      displayName: "República", qualifier: "especialmente", isMarked: true,
    },
  ],
} as const satisfies CollectionEntryDetails;

const otherCollectionEntry = {
  collectionId: 2,
  number: 10,
  originalText: "Ana** — República",
  authors: [{ ...entry.authors[1], isMarked: true }],
  recommendations: [{ ...entry.recommendations[1], recommendationId: 30, qualifier: null, isMarked: false }],
} satisfies CollectionEntryDetails;

const partialEntries: CollectionEntryDetails[] = [
  { ...entry, number: 11, originalText: "Zélia** e Ana", recommendations: [] },
  { ...entry, number: 12, originalText: "Diálogos, especialmente República*", authors: [] },
  { ...entry, number: 13, originalText: "  Nota da fonte\n", authors: [], recommendations: [] },
];

function inMemoryRepository(): CollectionEntryDetailsRepository {
  const entries = [entry, otherCollectionEntry, ...partialEntries];
  return {
    async findDetailsByEntry(collectionId, entryNumber) {
      return entries.find((row) => row.collectionId === collectionId && row.number === entryNumber) ?? null;
    },
  };
}

it("preserves the full transcription, coauthors and explicit recommendations in source order", async () => {
  expect(await getCollectionEntryDetails(inMemoryRepository(), 1, 10)).toStrictEqual(entry);
});

it("resolves the same historical number within each collection", async () => {
  const repository = inMemoryRepository();
  expect(await getCollectionEntryDetails(repository, 1, 10)).toStrictEqual(entry);
  expect(await getCollectionEntryDetails(repository, 2, 10)).toStrictEqual(otherCollectionEntry);
});

it.each(partialEntries)("keeps the transcription and both lists for entry #$number", async (expected) => {
  expect(await getCollectionEntryDetails(inMemoryRepository(), 1, expected.number)).toStrictEqual(expected);
});

it("returns null for a missing entry", async () => {
  expect(await getCollectionEntryDetails(inMemoryRepository(), 2, 11)).toBeNull();
});
