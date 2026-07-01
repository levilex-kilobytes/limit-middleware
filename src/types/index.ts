import type { Request } from "express";

export interface FixedWindowOptions {
  algorithm: "fixed-window";
  limit: number;
  windowMs: number;
  keyGenerator?: (req: Request) => string;
}

export interface TokenBucketOptions {
  algorithm: "token-bucket";
  capacity: number;
  refillRate: number;
  keyGenerator?: (req: Request) => string;
}
export type RateLimiterOptions = FixedWindowOptions | TokenBucketOptions;

export interface FixedWindowRecord {
  count: number;
  windowStart: number;
}
export interface TokenBucketRecord {
  tokens: number;
  lastRefill: number;
}
export interface RateLimitResult<T> {
  allowed: boolean;
  remaining: number;
  retryAfter: number;
  record: T;
}
export interface FixedWindowResult {
  allowed: boolean;
  remaining: number;
  retryAfter: number;
  record: FixedWindowRecord;
}

export interface TokenBucketResult {
  allowed: boolean;
  remaining: number;
  retryAfter: number;
  record: TokenBucketRecord;
}
