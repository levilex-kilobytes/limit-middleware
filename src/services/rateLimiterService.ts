import type {
  FixedWindowRecord,
  RateLimitResult,
  RateLimiterOptions,
  TokenBucketRecord,
} from "../types";
import { fixedWindow } from "../algorithms/fixedWindow";
import { tokenBucket } from "../algorithms/tokenBucket";
import { store } from "../config/store";

export class RateLimiterService {
  async checkRateLimit(
    key: string,
    options: RateLimiterOptions,
  ): Promise<RateLimitResult<FixedWindowRecord | TokenBucketRecord>> {
    const record = await store.get(key);

    if (options.algorithm === "fixed-window") {
      const result = fixedWindow(
        record as FixedWindowRecord | undefined,
        options.limit,
        options.windowMs,
      );
      await store.set(key, result.record);

      return result;
    }

    const result = tokenBucket(
      record as TokenBucketRecord | undefined,
      options.capacity,
      options.refillRate,
    );

    await store.set(key, result.record);

    return result;
  }
}
