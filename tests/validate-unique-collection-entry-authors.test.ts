import { describe, expect, it } from "vitest";
import {
  DuplicateCollectionEntryAuthorError,
  validateUniqueCollectionEntryAuthors,
} from "../src/domain/validate-unique-collection-entry-authors.js";

describe("RN-007: unique authors within each collection entry", () => {
  const first = Object.freeze({ collectionEntryId: 10, authorId: 5, isMarked: true });
  const coauthor = Object.freeze({ ...first, authorId: 3 });
  const otherEntry = Object.freeze({ ...first, collectionEntryId: 20 });

  it.each([
    { name: "an empty batch", associations: [] },
    { name: "multiple authors in one entry", associations: [first, coauthor] },
    { name: "one author in different entries", associations: [first, otherEntry] },
  ])("accepts $name", ({ associations }) => {
    expect(validateUniqueCollectionEntryAuthors(Object.freeze(associations))).toBeUndefined();
  });

  it.each([true, false])("rejects a repeated pair when its second marker is %s", (isMarked) => {
    const associations = [first, { ...first, isMarked }];
    expect(() => validateUniqueCollectionEntryAuthors(associations)).toThrowError(
      expect.objectContaining({ constructor: DuplicateCollectionEntryAuthorError, collectionEntryId: 10, authorId: 5 }),
    );
  });

  it("reports the first repeated pair in source order", () => {
    const associations = Object.freeze([first, otherEntry, coauthor, otherEntry, first]);
    expect(() => validateUniqueCollectionEntryAuthors(associations)).toThrowError(
      expect.objectContaining({ constructor: DuplicateCollectionEntryAuthorError, collectionEntryId: 20, authorId: 5 }),
    );
  });
});
