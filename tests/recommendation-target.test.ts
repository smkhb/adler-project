import { describe, expect, it } from "vitest";
import { createRecommendationTarget } from "../src/domain/recommendation-target.js";

describe("RN-011: exactly one recommendation target", () => {
  it("accepts a work", () => {
    expect(createRecommendationTarget({ workId: 7 })).toEqual({ kind: "work", id: 7 });
  });

  it("accepts a group", () => {
    expect(createRecommendationTarget({ workId: null, workGroupId: 5 })).toEqual({
      kind: "workGroup",
      id: 5,
    });
  });

  it("rejects a work and a group together", () => {
    expect(() => createRecommendationTarget({ workId: 7, workGroupId: 5 })).toThrow("RN-011");
  });

  it("rejects a missing target", () => {
    expect(() => createRecommendationTarget({})).toThrow("RN-011");
  });
});
