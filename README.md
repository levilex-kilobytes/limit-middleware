# Rate Limiter Middleware

## What This Middleware Does

This project is a configurable Express middleware built with TypeScript that protects API endpoints from excessive requests. It supports two rate limiting algorithms, Fixed Window and Token Bucket, allowing different routes to use different configurations.

The middleware tracks requests for each client, decides whether a request should be allowed or rejected, and automatically returns the appropriate HTTP response when a limit is exceeded.

The project supports both in memory storage for development and Redis for production environments.

## Features

1. Fixed Window rate limiting.
2. Token Bucket rate limiting.
3. Per route configuration.
4. Configurable request limits.
5. Configurable storage backend.
6. Redis support for distributed deployments.
7. Concurrency safe request handling using a mutex.
8. Automatic response headers.
9. Custom key generation.
10. Comprehensive unit and concurrency tests.

## Installation

Clone the repository.

```bash
git clone <repository-url>
```

Move into the project.

```bash
cd rate-limiter-middleware
```

Install dependencies.

```bash
npm install
```

Create a `.env` file.

```env
PORT=3000
STORE=memory
REDIS_URL=redis://localhost:6379
```

To use Redis instead of memory change:

```env
STORE=redis
```

## Running the Project

Development mode

```bash
npm run dev
```

Production build

```bash
npm run build
npm start
```

## Running Tests

Run every test.

```bash
npm test
```

Run the tests once.

```bash
npm run test:run
```

Run the tests with coverage.

```bash
npm run test:coverage
```

## Protecting a Route

Protect a route by applying the middleware before the controller.

```ts
router.get(
  "/users",
  rateLimiter({
    algorithm: "fixed-window",
    limit: 5,
    windowMs: 60000,
  }),
  controller.users,
);
```

## Configuring Limits Per Route

Every route can have its own algorithm and configuration.

Example:

```ts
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
```

The home route uses a Fixed Window algorithm while the users route uses a Token Bucket algorithm.

## Choosing an Algorithm (Token Bucket vs Fixed Window)

### Fixed Window

Counts every request during a fixed period of time.

Example:

```ts
rateLimiter({
  algorithm: "fixed-window",
  limit: 10,
  windowMs: 60000,
});
```

This algorithm is simple and suitable for APIs that require a strict request limit.

### Token Bucket

Maintains a bucket of tokens that refill gradually over time.

Example:

```ts
rateLimiter({
  algorithm: "token-bucket",
  capacity: 20,
  refillRate: 5,
});
```

This algorithm allows occasional bursts while maintaining an average request rate.

## The Response Headers

Successful and rejected responses include useful rate limiting headers.

`X-RateLimit-Remaining`

Shows how many requests remain before the limit is reached.

`Retry-After`

Returned when the request is rejected.

Example response:

```http
HTTP/1.1 429 Too Many Requests

Retry-After: 30
X-RateLimit-Remaining: 0
```

## In Memory vs Redis (and the Distributed State Limitation)

### In Memory Storage

The default storage backend keeps all counters in the application's memory.

This works correctly when only one server instance is running.

If the application restarts or is redeployed, every counter is lost because the data only exists in memory.

When multiple server instances are deployed behind a load balancer, each instance keeps its own independent counters.

As a result, the effective rate limit increases roughly in proportion to the number of running instances.

For example, if each server allows five requests and three instances are running, a client may successfully send approximately fifteen requests because every server counts only the requests that reach it.

For this reason, in memory storage is recommended only for development or single server deployments.

### Redis Storage

Redis stores every counter in a shared database.

Every application instance reads and writes the same counters.

This makes rate limiting consistent across all servers.

To enable Redis:

```env
STORE=redis
REDIS_URL=redis://localhost:6379
```

## Running the Concurrency Tests

The project includes concurrency tests to verify that simultaneous requests cannot exceed the configured limits.

Run all tests.

```bash
npm test
```

The concurrency tests verify both the Fixed Window and Token Bucket algorithms under overlapping requests.

## Usage Examples

### Example 1

Protect a route with Fixed Window.

```ts
rateLimiter({
  algorithm: "fixed-window",
  limit: 100,
  windowMs: 60000,
});
```

### Example 2

Protect a route with Token Bucket.

```ts
rateLimiter({
  algorithm: "token-bucket",
  capacity: 20,
  refillRate: 5,
});
```

### Example 3

Use Redis in production.

```env
STORE=redis
REDIS_URL=redis://localhost:6379
```

## The Allowlist

An allowlist can be implemented by providing a custom `keyGenerator` or by skipping the middleware for trusted clients before the rate limiter is executed.

This allows internal services, administrators, or trusted IP addresses to bypass rate limiting when required.

## Known Limitations

1. In memory storage is not suitable for multiple application instances.

2. In memory counters are lost whenever the application restarts or is redeployed.

3. Redis must be available when Redis storage is selected.

4. The middleware currently stores rate limiting information only in memory or Redis.

## Project Structure

```text
src/
├── algorithms/
├── config/
├── controllers/
├── locks/
├── middleware/
├── repositories/
├── routes/
├── services/
├── tests/
├── types.ts
├── app.ts
└── server.ts
```

##author
levi monda
