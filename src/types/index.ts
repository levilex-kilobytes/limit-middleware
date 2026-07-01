import type { Request } from "express";

export interface RateLimiterOptions {
  limit: number;
  windowMs: number;
  keyGenerator?: (req: Request) => string;
}

export interface FixedWindowRecord {
  count: number;
  windowStart: number;
}

export interface FixedWindowResult {
  allowed: boolean;
  remaining: number;
  retryAfter: number;
  record: FixedWindowRecord;
}
