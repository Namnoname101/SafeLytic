interface RateLimitBucket {
  timestamps: number[];
}

const rateBuckets = new Map<string, RateLimitBucket>();
const idempotencyCache = new Map<
  string,
  { expiresAt: number; payload: unknown }
>();

export interface RateLimitCheckResult {
  allowed: boolean;
  remaining: number;
  retryAfterMs: number;
}

export function checkSlidingWindowRateLimit(
  clientKey: string,
  maxRequests: number = 30,
  windowMs: number = 60_000,
): RateLimitCheckResult {
  const now = Date.now();
  const cutoff = now - windowMs;
  const bucket = rateBuckets.get(clientKey) ?? { timestamps: [] };

  bucket.timestamps = bucket.timestamps.filter((ts) => ts > cutoff);

  if (bucket.timestamps.length >= maxRequests) {
    const oldest = bucket.timestamps[0] ?? now;
    rateBuckets.set(clientKey, bucket);
    return {
      allowed: false,
      remaining: 0,
      retryAfterMs: Math.max(1000, oldest + windowMs - now),
    };
  }

  bucket.timestamps.push(now);
  rateBuckets.set(clientKey, bucket);

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - bucket.timestamps.length),
    retryAfterMs: 0,
  };
}

export function getIdempotentResponse<T>(key: string | null): T | null {
  if (!key) return null;
  const entry = idempotencyCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    idempotencyCache.delete(key);
    return null;
  }
  return entry.payload as T;
}

export function setIdempotentResponse(
  key: string | null,
  payload: unknown,
  ttlMs: number = 60_000,
): void {
  if (!key) return;
  idempotencyCache.set(key, {
    expiresAt: Date.now() + ttlMs,
    payload,
  });
}
