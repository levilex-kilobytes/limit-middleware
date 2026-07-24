import { MemoryStore } from "../repositories/memoryStore";
import { RedisStore } from "../repositories/redisStore";

export const store =
  process.env.STORE === "redis" ? new RedisStore() : new MemoryStore();
