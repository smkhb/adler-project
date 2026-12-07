import { describe, expect, it } from "vitest";
import {
  DuplicateCollectionEntryError,
  validateUniqueCollectionEntries,
} from "../src/domain/validate-unique-collection-entries.js";

describe("RN-002: unique historical numbers within each collection", () => {
  const first = Object.freeze({ collectionId: 1, number: 10, originalText: " * Texto A\n" });
  const next = Object.freeze({ collectionId: 1, number: 80, originalText: "Texto B" });
  const other = Object.freeze({ collectionId: 2, number: 10, originalText: "Texto C" });

  it.each([
    { name: "an empty batch", entries: [] },
    { name: "one entry", entries: [first] },
    { name: "distinct numbers in source order", entries: [next, first] },
    { name: "overlapping numbers across collections", entries: [first, other] },
  ])("accepts $name", ({ entries }) => {
    expect(validateUniqueCollectionEntries(Object.freeze(entries))).toBeUndefined();
  });

  it.each([
    { name: "identical text", text: first.originalText },
    { name: "different text", text: "Revised text" },
  ])("rejects a repeated key with $name", ({ text }) => {
    const entries = [first, { ...first, originalText: text }];
    expect(() => validateUniqueCollectionEntries(entries)).toThrowError(
      expect.objectContaining({ collectionId: 1, number: 10 }),
    );
  });

  it("reports the first repeated pair in input order", () => {
    const entries = [other, next, first, next, other];
    expect(() => validateUniqueCollectionEntries(entries)).toThrowError(
      expect.objectContaining({
        constructor: DuplicateCollectionEntryError,
        collectionId: 1,
        number: 80,
      }),
    );
  });
});
