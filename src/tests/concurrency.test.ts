import { describe, expect, it } from "vitest";

import { RateLimiterService } from "../services/rateLimiterService";

describe("Concurrency", () => {
  it("should never allow more than the configured fixed window limit", async () => {
    const service = new RateLimiterService();

    const requests = Array.from({ length: 20 }, () =>
      service.checkRateLimit("user", {
        algorithm: "fixed-window",
        limit: 5,
        windowMs: 60000,
      }),
    );

    const results = await Promise.all(requests);

    const allowed = results.filter((r) => r.allowed);

    expect(allowed).toHaveLength(5);
  });

  it("should never allow more than the configured token bucket capacity", async () => {
    const service = new RateLimiterService();

    const requests = Array.from({ length: 20 }, () =>
      service.checkRateLimit("bucket-user", {
        algorithm: "token-bucket",
        capacity: 5,
        refillRate: 1,
      }),
    );

    const results = await Promise.all(requests);

    const allowed = results.filter((r) => r.allowed);

    expect(allowed).toHaveLength(5);
  });
});
