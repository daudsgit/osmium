// In-memory sliding-window rate limiter.
// State persists within a warm serverless instance but is NOT shared across
// instances. Provides meaningful basic protection; swap the store for
// Upstash Redis (@upstash/ratelimit) if you need cross-instance enforcement.

const store = new Map<string, { count: number; reset: number }>();

export function checkRateLimit(
  key: string,
  max: number,
  windowMs: number
): { ok: boolean } {
  const now = Date.now();
  let entry = store.get(key);

  if (!entry || now > entry.reset) {
    entry = { count: 0, reset: now + windowMs };
    store.set(key, entry);
  }

  if (entry.count >= max) return { ok: false };
  entry.count++;
  return { ok: true };
}
