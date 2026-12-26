import type { NextRequest } from "next/server";

/**
 * Constant-time string comparison compatible with both Node.js and Edge runtimes.
 */
export function constantTimeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  const len = Math.max(ab.length, bb.length);
  let diff = ab.length ^ bb.length;
  for (let i = 0; i < len; i++) {
    const x = i < ab.length ? ab[i] : 0;
    const y = i < bb.length ? bb[i] : 0;
    diff |= x ^ y;
  }
  return diff === 0;
}

/**
 * Lightweight in-memory sliding-window rate limiter (good for single-instance Render Free).
 */
const buckets = new Map<string, number[]>();

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - windowMs;

  // Periodic cleanup to avoid unbounded growth
  if (buckets.size > 5000) {
    for (const [k, times] of buckets.entries()) {
      const fresh = times.filter((t) => t > windowStart);
      if (fresh.length === 0) buckets.delete(k);
      else buckets.set(k, fresh);
    }
  }

  const timestamps = (buckets.get(key) ?? []).filter((t) => t > windowStart);
  if (timestamps.length >= maxRequests) {
    const oldest = timestamps[0];
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    buckets.set(key, timestamps);
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  buckets.set(key, timestamps);
  return { allowed: true, retryAfterSec: 0 };
}

export function clearRateLimit(key: string): void {
  buckets.delete(key);
}

export function getClientIp(request: NextRequest): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) {
    return fwd.split(",")[0].trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

/**
 * CSRF protection: ensure mutating admin requests come from the same host.
 */
export function verifySameOrigin(request: NextRequest): boolean {
  const method = request.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") return true;

  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!host) return true;

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      return new URL(origin).host === host;
    } catch {
      return false;
    }
  }

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      return new URL(referer).host === host;
    } catch {
      return false;
    }
  }

  // Reject cross-site fetches lacking origin/referer when marked cross-site
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    return false;
  }

  return true;
}

/**
 * Reject dangerous URL schemes (javascript:, vbscript:, data:text/html).
 * Allows relative paths (/...), http(s)://, mailto:, tel:, and data:image/* for compressed uploads.
 */
export function sanitizeSafeUrl(
  rawUrl: string | undefined | null,
  fallback = "/",
  allowImageDataUrl = false
): string {
  const value = (rawUrl || "").trim();
  if (!value) return fallback;
  if (value.startsWith("/")) return value;
  const lower = value.toLowerCase();
  if (allowImageDataUrl && /^data:image\/(png|jpe?g|webp|gif|svg\+xml);base64,/.test(lower)) {
    return value;
  }
  if (
    lower.startsWith("https://") ||
    lower.startsWith("http://") ||
    lower.startsWith("mailto:") ||
    lower.startsWith("tel:")
  ) {
    return value;
  }
  return fallback;
}
