import { Router } from "express";

import { RateLimiterController } from "../controllers/rateLimiterController";
import { rateLimiter } from "../middleware/rateLimiter";

const router = Router();

const controller = new RateLimiterController();

router.use(
  rateLimiter({
    limit: 5,
    windowMs: 60000,
  }),
);

router.get("/", controller.home);

router.get("/users", controller.users);

export default router;
