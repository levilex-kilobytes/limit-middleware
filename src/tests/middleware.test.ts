import request from "supertest";
import { describe, expect, it } from "vitest";

import app from "../app";

describe("Rate Limiter Middleware", () => {
  it("should allow requests within the limit", async () => {
    for (let i = 0; i < 5; i++) {
      const response = await request(app).get("/");

      expect(response.status).toBe(200);
      expect(response.headers["x-ratelimit-remaining"]).toBeDefined();
    }
  });

  it("should reject requests after the fixed window limit", async () => {
    for (let i = 0; i < 5; i++) {
      await request(app).get("/");
    }

    const response = await request(app).get("/");

    expect(response.status).toBe(429);

    expect(response.body).toEqual({
      message: "Too Many Requests",
    });
    expect(response.headers["retry-after"]).toBeDefined();
    expect(response.headers["x-ratelimit-remaining"]).toBe("0");
  });
  it("should allow requests using the token bucket algorithm", async () => {
    for (let i = 0; i < 10; i++) {
      const response = await request(app).get("/users");

      expect(response.status).toBe(200);
    }
  });
});
