import type { FixedWindowResult } from "../types/index";

import { fixedWindow } from "../algorithms/fixedWindow";
import { MemoryStore } from "../repositories/memoryStore";

const store = new MemoryStore();

export class RateLimiterService {
  checkRateLimit(
    key: string,
    limit: number,
    windowMs: number,
  ): FixedWindowResult {
    const record = store.get(key);

    const result = fixedWindow(record, limit, windowMs);

    store.set(key, result.record);

    return result;
  }
}
