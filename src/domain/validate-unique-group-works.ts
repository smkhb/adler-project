export class DuplicateGroupWorkError extends Error {
  constructor(
    readonly workGroupId: number,
    readonly workId: number,
  ) {
    super(`RN-010: duplicate work ${workId} for group ${workGroupId}.`);
    this.name = "DuplicateGroupWorkError";
  }
}

export function validateUniqueGroupWorks(
  associations: readonly { readonly workGroupId: number; readonly workId: number }[],
): void {
  const worksByGroup = new Map<number, Set<number>>();

  for (const { workGroupId, workId } of associations) {
    const works = worksByGroup.get(workGroupId);
    if (works === undefined) {
      worksByGroup.set(workGroupId, new Set([workId]));
    } else if (works.has(workId)) {
      throw new DuplicateGroupWorkError(workGroupId, workId);
    } else {
      works.add(workId);
    }
  }
}
