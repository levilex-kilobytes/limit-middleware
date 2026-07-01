import type {
  FixedWindowRecord,
  RateLimitResult,
  RateLimiterOptions,
  TokenBucketRecord,
} from "../types";
import { fixedWindow } from "../algorithms/fixedWindow";
import { tokenBucket } from "../algorithms/tokenBucket";
import { MemoryStore } from "../repositories/memoryStore";

const store = new MemoryStore();

export class RateLimiterService {
  checkRateLimit(
    key: string,
    options: RateLimiterOptions,
  ): RateLimitResult<FixedWindowRecord | TokenBucketRecord> {
    const record = store.get(key);

    if (options.algorithm === "fixed-window") {
      const result = fixedWindow(
        record as FixedWindowRecord | undefined,
        options.limit,
        options.windowMs,
      );
      store.set(key, result.record);

      return result;
    }

    const result = tokenBucket(
      record as TokenBucketRecord | undefined,
      options.capacity,
      options.refillRate,
    );

    store.set(key, result.record);

    return result;
  }
}
