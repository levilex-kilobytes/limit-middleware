import { Router } from "express";

import { RateLimiterController } from "../controllers/rateLimiterController";
import { rateLimiter } from "../middleware/rateLimiter";

const router = Router();

const controller = new RateLimiterController();
router.get(
  "/",
  rateLimiter({
    algorithm: "fixed-window",
    limit: 5,
    windowMs: 60000,
  }),
  controller.home,
);

router.get(
  "/users",
  rateLimiter({
    algorithm: "token-bucket",
    capacity: 10,
    refillRate: 2,
  }),
  controller.users,
);

export default router;
