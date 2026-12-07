export type RecommendationTarget =
  | { readonly kind: "work"; readonly id: number }
  | { readonly kind: "workGroup"; readonly id: number };

export function createRecommendationTarget(input: {
  workId?: number | null;
  workGroupId?: number | null;
}): RecommendationTarget {
  const { workId, workGroupId } = input;

  if (workId != null && workGroupId == null) {
    return { kind: "work", id: workId };
  }
  if (workGroupId != null && workId == null) {
    return { kind: "workGroup", id: workGroupId };
  }
  throw new Error("RN-011: a recommendation requires exactly one target.");
}
