import { describe, expect, it } from "vitest";
import { fixedWindow } from "../algorithms/fixedWindow";

describe("Fixed Window Algorithm", () => {
  it("should allow the first request", () => {
    const result = fixedWindow(undefined, 5, 60000);

    expect(result.allowed).toBe(true);
    expect(result.record.count).toBe(1);
  });

  it("should allow requests until the limit is reached", () => {
    let record = undefined;

    for (let i = 1; i <= 5; i++) {
      const result = fixedWindow(record, 5, 60000);

      expect(result.allowed).toBe(true);
      expect(result.record.count).toBe(i);

      record = result.record;
    }
  });

  it("should reject the request that exceeds the limit", () => {
    let record = undefined;

    for (let i = 1; i <= 5; i++) {
      const result = fixedWindow(record, 5, 60000);
      record = result.record;
    }

    const result = fixedWindow(record, 5, 60000);

    expect(result.allowed).toBe(false);
    expect(result.record.count).toBe(5);
  });

  it("should reset the counter when the window expires", () => {
    const oldRecord = {
      count: 5,
      windowStart: Date.now() - 61000,
    };

    const result = fixedWindow(oldRecord, 5, 60000);

    expect(result.allowed).toBe(true);
    expect(result.record.count).toBe(1);
  });
});
