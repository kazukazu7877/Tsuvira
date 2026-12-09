import { AI_LIMITS } from "@/lib/ai/config";

export interface RateLimitCheckResult {
  readonly allowed: boolean;
  readonly remaining: number;
  readonly retryAfterSeconds: number;
}

export class SlidingWindowRateLimiter {
  private readonly buckets = new Map<string, number[]>();
  private readonly windowMs: number;
  private readonly maxRequests: number;

  constructor(
    windowMs: number = AI_LIMITS.rateLimitWindowMs,
    maxRequests: number = AI_LIMITS.rateLimitMaxRequests
  ) {
    this.windowMs = windowMs;
    this.maxRequests = maxRequests;
  }

  check(key: string, nowMs: number = Date.now()): RateLimitCheckResult {
    const cutoff = nowMs - this.windowMs;
    const prev = this.buckets.get(key) ?? [];
    const active = prev.filter((ts) => ts > cutoff);

    if (active.length >= this.maxRequests) {
      this.buckets.set(key, active);
      const oldest = active[0] ?? nowMs;
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((oldest + this.windowMs - nowMs) / 1000)
      );
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds,
      };
    }

    active.push(nowMs);
    this.buckets.set(key, active);

    // Opportunistic bound so long-running processes do not retain stale keys
    if (this.buckets.size > 500) {
      for (const [bucketKey, timestamps] of this.buckets) {
        if (timestamps.every((ts) => ts <= cutoff)) {
          this.buckets.delete(bucketKey);
        }
      }
    }

    return {
      allowed: true,
      remaining: Math.max(0, this.maxRequests - active.length),
      retryAfterSeconds: 0,
    };
  }

  reset(): void {
    this.buckets.clear();
  }
}

export const defaultAiRateLimiter = new SlidingWindowRateLimiter();
