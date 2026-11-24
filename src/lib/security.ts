import { NextRequest } from "next/server";

type RateEntry = { count: number; resetAt: number };
const rateStore = new Map<string, RateEntry>();
const MAX_RATE_KEYS = 10_000;

function pruneRateStore(now: number) {
  if (rateStore.size < MAX_RATE_KEYS) return;
  for (const [key, value] of rateStore) {
    if (value.resetAt <= now) rateStore.delete(key);
  }
  while (rateStore.size >= MAX_RATE_KEYS) {
    const oldestKey = rateStore.keys().next().value;
    if (!oldestKey) break;
    rateStore.delete(oldestKey);
  }
}

export function getClientIp(request: NextRequest) {
  const value =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  return value.slice(0, 64);
}

export function rateLimit(
  request: NextRequest,
  scope: string,
  limit = 8,
  windowMs = 60_000,
  identifier = getClientIp(request),
) {
  const key = `${scope}:${identifier.slice(0, 180)}`;
  const now = Date.now();
  pruneRateStore(now);
  const current = rateStore.get(key);
  if (!current || current.resetAt <= now) {
    rateStore.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, retryAfter: 0 };
  }
  current.count += 1;
  rateStore.set(key, current);
  return {
    allowed: current.count <= limit,
    remaining: Math.max(0, limit - current.count),
    retryAfter: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
  };
}

function rateKey(scope: string, identifier: string) {
  return `${scope}:${identifier.slice(0, 180)}`;
}

/** Check a failure counter without incrementing it. */
export function isRateLimited(scope: string, identifier: string, limit: number) {
  const now = Date.now();
  const entry = rateStore.get(rateKey(scope, identifier));
  if (!entry || entry.resetAt <= now || entry.count < limit) return { limited: false, retryAfter: 0 };
  return { limited: true, retryAfter: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)) };
}

/** Count one failure (e.g. a wrong password) inside a rolling window. */
export function recordRateFailure(scope: string, identifier: string, windowMs: number) {
  const key = rateKey(scope, identifier);
  const now = Date.now();
  pruneRateStore(now);
  const entry = rateStore.get(key);
  if (!entry || entry.resetAt <= now) rateStore.set(key, { count: 1, resetAt: now + windowMs });
  else entry.count += 1;
}

/** Forget a counter, e.g. after a successful sign-in. */
export function clearRateLimit(scope: string, identifier: string) {
  rateStore.delete(rateKey(scope, identifier));
}

export function isAllowedOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!origin) return process.env.NODE_ENV !== "production";
  if (!siteUrl) return false;
  try {
    const originHost = new URL(origin).host;
    return originHost === request.nextUrl.host || originHost === new URL(siteUrl).host;
  } catch {
    return false;
  }
}

export function requestWithinLimit(request: NextRequest, maximumBytes: number) {
  const raw = request.headers.get("content-length");
  if (!raw) {
    if (!request.headers.get("transfer-encoding")) return true;
    return process.env.NODE_ENV !== "production";
  }
  const length = Number(raw);
  return Number.isFinite(length) && length >= 0 && length <= maximumBytes;
}

export function isJsonRequest(request: NextRequest) {
  return request.headers.get("content-type")?.toLowerCase().startsWith("application/json") === true;
}

export function cleanText(value: string) {
  return value.replace(/[<>]/g, "").trim();
}

export async function verifyRecaptcha(request: NextRequest, token?: string, expectedAction?: string) {
  const localDevelopmentHosts = new Set(["localhost", "127.0.0.1", "::1"]);
  if (process.env.NODE_ENV !== "production" && localDevelopmentHosts.has(request.nextUrl.hostname)) {
    return { success: true, configured: false, localBypass: true };
  }

  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    return { success: process.env.NODE_ENV !== "production", configured: false };
  }
  if (!token) return { success: false, configured: true };

  try {
    const body = new URLSearchParams({
      secret,
      response: token,
      remoteip: getClientIp(request),
    });
    const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
    });
    const result = (await response.json()) as {
      success?: boolean;
      score?: number;
      action?: string;
      hostname?: string;
      "error-codes"?: string[];
    };
    const minimumScore = Number(process.env.RECAPTCHA_MIN_SCORE || "0.5");
    const actionMatches = !expectedAction || result.action === expectedAction;
    const scorePasses = typeof result.score === "number" && result.score >= minimumScore;
    return {
      success: Boolean(result.success) && actionMatches && scorePasses,
      configured: true,
      score: result.score,
      action: result.action,
    };
  } catch (error) {
    console.error("reCAPTCHA verification failed", error);
    return { success: false, configured: true };
  }
}
