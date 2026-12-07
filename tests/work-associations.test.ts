import { describe, expect, it } from "vitest";
import { validateUniqueWorkAuthors, DuplicateWorkAuthorError } from "../src/domain/validate-unique-work-authors.js";
import { validateUniqueGroupWorks, DuplicateGroupWorkError } from "../src/domain/validate-unique-group-works.js";

describe("RN-008 and RN-009: work authors", () => {
  const first = { workId: 1, authorId: 2 };
  const coauthor = { workId: 1, authorId: 3 };

  it("accepts a work without identified authors", () => {
    expect(validateUniqueWorkAuthors([])).toBeUndefined();
  });

  it("accepts coauthors and an author shared by works", () => {
    expect(validateUniqueWorkAuthors([first, coauthor, { workId: 2, authorId: 2 }])).toBeUndefined();
  });

  it("identifies the first repeated work and author", () => {
    expect(() => validateUniqueWorkAuthors([first, coauthor, { ...coauthor }, first])).toThrowError(
      expect.objectContaining({ constructor: DuplicateWorkAuthorError, ...coauthor }),
    );
  });
});

describe("RN-010: group membership", () => {
  const first = { workGroupId: 1, workId: 2 };
  const otherGroup = { workGroupId: 3, workId: 2 };

  it("accepts several works per group and a work shared by groups", () => {
    expect(validateUniqueGroupWorks([first, otherGroup, { workGroupId: 1, workId: 3 }])).toBeUndefined();
  });

  it("identifies the first repeated group and work", () => {
    expect(() => validateUniqueGroupWorks([first, otherGroup, { ...otherGroup }, first])).toThrowError(
      expect.objectContaining({ constructor: DuplicateGroupWorkError, ...otherGroup }),
    );
  });
});
