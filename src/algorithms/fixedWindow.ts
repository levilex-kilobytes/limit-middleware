import type { FixedWindowRecord } from "../types";

export interface FixedWindowResult {
  allowed: boolean;
  remaining: number;
  retryAfter: number;
  record: FixedWindowRecord;
}

export function fixedWindow(
  record: FixedWindowRecord | undefined,
  limit: number,
  windowMs: number,
): FixedWindowResult {
  const now = Date.now();

  if (!record) {
    return {
      allowed: true,
      remaining: limit - 1,
      retryAfter: 0,
      record: {
        count: 1,
        windowStart: now,
      },
    };
  }

  const windowExpired = now - record.windowStart >= windowMs;

  if (windowExpired) {
    return {
      allowed: true,
      remaining: limit - 1,
      retryAfter: 0,
      record: {
        count: 1,
        windowStart: now,
      },
    };
  }

  if (record.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfter: Math.ceil((windowMs - (now - record.windowStart)) / 1000),
      record,
    };
  }

  const updatedRecord: FixedWindowRecord = {
    count: record.count + 1,
    windowStart: record.windowStart,
  };

  return {
    allowed: true,
    remaining: limit - updatedRecord.count,
    retryAfter: 0,
    record: updatedRecord,
  };
}
