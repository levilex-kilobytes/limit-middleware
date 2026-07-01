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
});
