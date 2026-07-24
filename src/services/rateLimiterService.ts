import type {
  FixedWindowRecord,
  RateLimitResult,
  RateLimiterOptions,
  TokenBucketRecord,
} from "../types";

import { fixedWindow } from "../algorithms/fixedWindow";
import { tokenBucket } from "../algorithms/tokenBucket";
import { Mutex } from "../locks/mutex";
import { store } from "../config/store";

const mutex = new Mutex();

export class RateLimiterService {
  async checkRateLimit(
    key: string,
    options: RateLimiterOptions,
  ): Promise<RateLimitResult<FixedWindowRecord | TokenBucketRecord>> {
    await mutex.lock();

    try {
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
    } finally {
      mutex.unlock();
    }
  }
}
