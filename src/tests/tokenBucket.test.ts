import { describe, expect, it, vi } from "vitest";

import { tokenBucket } from "../algorithms/tokenBucket";

describe("Token Bucket Algorithm", () => {
  it("should allow the first request", () => {
    const result = tokenBucket(undefined, 5, 1);

    expect(result.allowed).toBe(true);
    expect(result.remaining).toBe(4);
    expect(result.record.tokens).toBe(4);
  });

  it("should consume one token per request", () => {
    const result = tokenBucket(
      {
        tokens: 5,
        lastRefill: Date.now(),
      },
      5,
      1,
    );

    expect(result.allowed).toBe(true);
    expect(result.remaining).toBe(4);
    expect(result.record.tokens).toBe(4);
  });

  it("should reject when no tokens are available", () => {
    const result = tokenBucket(
      {
        tokens: 0,
        lastRefill: Date.now(),
      },
      5,
      1,
    );

    expect(result.allowed).toBe(false);
    expect(result.remaining).toBe(0);
    expect(result.retryAfter).toBeGreaterThan(0);
  });

  it("should refill tokens over time", () => {
    vi.useFakeTimers();

    const start = new Date("2026-01-01T00:00:00Z");
    vi.setSystemTime(start);

    const record = {
      tokens: 0,
      lastRefill: start.getTime(),
    };

    vi.advanceTimersByTime(3000);

    const result = tokenBucket(record, 5, 1);

    expect(result.allowed).toBe(true);
    expect(result.record.tokens).toBe(2);

    vi.useRealTimers();
  });
  it("should allow exactly the bucket capacity", () => {
    let record;

    for (let i = 0; i < 5; i++) {
      const result = tokenBucket(record, 5, 1);
      record = result.record;

      expect(result.allowed).toBe(true);
    }
  });

  it("should reject requests when the bucket is empty", () => {
    let record;

    for (let i = 0; i < 5; i++) {
      record = tokenBucket(record, 5, 1).record;
    }

    const result = tokenBucket(record, 5, 1);

    expect(result.allowed).toBe(false);
  });

  it("should never exceed the configured bucket capacity", () => {
    const oldTime = Date.now;

    Date.now = () => 100000;

    let record = {
      tokens: 5,
      lastRefill: 0,
    };

    const result = tokenBucket(record, 5, 100);

    expect(result.record.tokens).toBeLessThanOrEqual(5);

    Date.now = oldTime;
  });

  it("should never return a negative remaining token count", () => {
    let record;

    for (let i = 0; i < 10; i++) {
      const result = tokenBucket(record, 5, 1);
      record = result.record;

      expect(result.remaining).toBeGreaterThanOrEqual(0);
    }
  });
});
