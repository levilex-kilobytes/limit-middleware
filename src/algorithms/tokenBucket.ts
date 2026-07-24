import type { RateLimitResult, TokenBucketRecord } from "../types";

export function tokenBucket(
  record: TokenBucketRecord | undefined,
  capacity: number,
  refillRate: number,
): RateLimitResult<TokenBucketRecord> {
  const now = Date.now();

  if (!record) {
    return {
      allowed: true,
      remaining: capacity - 1,
      retryAfter: 0,
      record: {
        tokens: capacity - 1,
        lastRefill: now,
      },
    };
  }

  const elapsedSeconds = (now - record.lastRefill) / 1000;

  const refilledTokens = Math.min(
    capacity,
    record.tokens + elapsedSeconds * refillRate,
  );

  if (refilledTokens < 1) {
    const retryAfter = Math.ceil((1 - refilledTokens) / refillRate);

    return {
      allowed: false,
      remaining: 0,
      retryAfter,
      record: {
        tokens: refilledTokens,
        lastRefill: now,
      },
    };
  }

  return {
    allowed: true,
    remaining: Math.floor(refilledTokens - 1),
    retryAfter: 0,
    record: {
      tokens: refilledTokens - 1,
      lastRefill: now,
    },
  };
}
