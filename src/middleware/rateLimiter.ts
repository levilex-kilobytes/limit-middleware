import type { NextFunction, Request, Response } from "express";
import type { RateLimiterOptions } from "../types";

import { RateLimiterService } from "../services/rateLimiterService";

const service = new RateLimiterService();

export function rateLimiter(options: RateLimiterOptions) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const key = options.keyGenerator
      ? options.keyGenerator(req)
      : req.ip || "unknown";

    const result = await service.checkRateLimit(key, options);

    res.setHeader("X-RateLimit-Remaining", result.remaining.toString());

    if (!result.allowed) {
      res.setHeader("Retry-After", result.retryAfter.toString());

      return res.status(429).json({
        message: "Too Many Requests",
      });
    }

    next();
  };
}
