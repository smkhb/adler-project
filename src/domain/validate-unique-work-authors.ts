export class DuplicateWorkAuthorError extends Error {
  constructor(
    readonly workId: number,
    readonly authorId: number,
  ) {
    super(`RN-009: duplicate author ${authorId} for work ${workId}.`);
    this.name = "DuplicateWorkAuthorError";
  }
}

export function validateUniqueWorkAuthors(
  associations: readonly { readonly workId: number; readonly authorId: number }[],
): void {
  const authorsByWork = new Map<number, Set<number>>();

  for (const { workId, authorId } of associations) {
    const authors = authorsByWork.get(workId);
    if (authors === undefined) {
      authorsByWork.set(workId, new Set([authorId]));
    } else if (authors.has(authorId)) {
      throw new DuplicateWorkAuthorError(workId, authorId);
    } else {
      authors.add(authorId);
    }
  }
}
