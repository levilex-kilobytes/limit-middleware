import { redisClient } from "../config/redis";

export class RedisStore {
  async get(key: string) {
    const value = await redisClient.get(key);

    if (!value) {
      return undefined;
    }

    return JSON.parse(value);
  }

  async set(key: string, value: unknown) {
    await redisClient.set(key, JSON.stringify(value));
  }
}
