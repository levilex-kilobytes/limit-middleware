import type { Request, Response } from "express";

export class RateLimiterController {
  home(req: Request, res: Response): void {
    res.json({
      message: "Welcome to the Rate Limiter API",
    });
  }

  users(req: Request, res: Response): void {
    res.json({
      users: ["John", "Jane", "Alice"],
    });
  }
}
