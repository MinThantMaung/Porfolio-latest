import { describe, it, expect } from "vitest";

describe("CI Pipeline Demo", () => {
  it("should demonstrate a failing test", () => {
    expect(1 + 1).toBe(3);
  });
});