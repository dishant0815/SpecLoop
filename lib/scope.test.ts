import { describe, expect, it } from "vitest";
import { FEATURES, featuresByTier, progress, type Feature } from "./scope";

describe("v1.0 scope", () => {
  it("lists features 1 to 13 exactly once, in order", () => {
    expect(FEATURES.map((f) => f.id)).toEqual(
      Array.from({ length: 13 }, (_, i) => i + 1),
    );
  });

  it("splits into 7 Tier 1 must-haves and 6 Tier 2 strengths", () => {
    expect(featuresByTier(1).map((f) => f.id)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(featuresByTier(2).map((f) => f.id)).toEqual([8, 9, 10, 11, 12, 13]);
  });

  it("gives every feature a user problem", () => {
    for (const f of FEATURES) expect(f.why.trim().length).toBeGreaterThan(0);
  });
});

describe("progress", () => {
  const make = (status: Feature["status"], id: number): Feature => ({
    id,
    tier: 1,
    name: `f${id}`,
    why: "x",
    status,
  });

  it("counts shipped features out of those still in scope", () => {
    expect(
      progress([make("shipped", 1), make("planned", 2), make("in-progress", 3)]),
    ).toEqual({ shipped: 1, total: 3 });
  });

  it("drops cut features from the total instead of counting them as missing", () => {
    expect(progress([make("shipped", 1), make("cut", 2)])).toEqual({
      shipped: 1,
      total: 1,
    });
  });
});
