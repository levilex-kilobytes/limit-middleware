import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";

import app from "../app";
import { store } from "../config/store";

describe("Rate Limiter Middleware", () => {
  beforeEach(async () => {
    await store.clear();
  });

  it("should allow requests within the limit", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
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
  });

  it("should include the Retry-After header when rate limited", async () => {
    for (let i = 0; i < 5; i++) {
      await request(app).get("/");
    }

    const response = await request(app).get("/");

    expect(response.status).toBe(429);
    expect(response.headers["retry-after"]).toBeDefined();
  });

  it("should include the X-RateLimit-Remaining header", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
    expect(response.headers["x-ratelimit-remaining"]).toBeDefined();
  });

  it("should apply different rate limits to different routes", async () => {
    const home = await request(app).get("/");
    const users = await request(app).get("/users");

    expect(home.status).toBe(200);
    expect(users.status).toBe(200);
  });

  it("should reject requests on the home route after its configured limit", async () => {
    for (let i = 0; i < 5; i++) {
      await request(app).get("/");
    }

    const response = await request(app).get("/");

    expect(response.status).toBe(429);
  });

  it("should allow requests on the users route while tokens are available", async () => {
    for (let i = 0; i < 10; i++) {
      const response = await request(app).get("/users");

      expect(response.status).toBe(200);
    }
  });

  it("should reject requests on the users route when the bucket is empty", async () => {
    for (let i = 0; i < 10; i++) {
      await request(app).get("/users");
    }

    const response = await request(app).get("/users");

    expect(response.status).toBe(429);
  });
});
