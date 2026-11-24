import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { createSessionToken, SESSION_COOKIE } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  clearRateLimit, getClientIp, isAllowedOrigin, isJsonRequest, isRateLimited, recordRateFailure,
  requestWithinLimit, verifyRecaptcha,
} from "@/lib/security";

const DUMMY_PASSWORD_HASH = "$2b$12$28UP8d8pvRL76Qgl4K3Ynu0lqn/E8sRpPwl9Usw4h1nKaZURg60Ky";

// Only failed sign-ins count, and a successful sign-in resets the counters.
const LOGIN_WINDOW_MS = 15 * 60_000;
const MAX_FAILURES_PER_IP = 15;
const MAX_FAILURES_PER_ACCOUNT = 10;

function tooManyAttempts(retryAfter: number) {
  const minutes = Math.max(1, Math.ceil(retryAfter / 60));
  return NextResponse.json(
    { error: `Too many failed sign-in attempts. Please try again in about ${minutes} minute${minutes === 1 ? "" : "s"}.` },
    { status: 429, headers: { "Retry-After": String(retryAfter) } },
  );
}

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1).max(128),
  captchaToken: z.string().optional().default(""),
});

export async function POST(request: NextRequest) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }
  if (!isJsonRequest(request) || !requestWithinLimit(request, 16 * 1024)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const ip = getClientIp(request);
  const ipLimit = isRateLimited("admin-login", ip, MAX_FAILURES_PER_IP);
  if (ipLimit.limited) return tooManyAttempts(ipLimit.retryAfter);
  try {
    const input = schema.parse(await request.json());
    const accountKey = input.email.toLowerCase();
    const accountLimit = isRateLimited("admin-login-account", accountKey, MAX_FAILURES_PER_ACCOUNT);
    if (accountLimit.limited) return tooManyAttempts(accountLimit.retryAfter);
    const captcha = await verifyRecaptcha(request, input.captchaToken, "admin_login");
    if (!captcha.success) {
      return NextResponse.json({ error: "Please complete the reCAPTCHA verification." }, { status: 400 });
    }
    const user = await prisma.user.findUnique({ where: { email: input.email.toLowerCase() } });
    const passwordMatches = await bcrypt.compare(input.password, user?.passwordHash ?? DUMMY_PASSWORD_HASH);
    if (!user || !passwordMatches) {
      recordRateFailure("admin-login", ip, LOGIN_WINDOW_MS);
      recordRateFailure("admin-login-account", accountKey, LOGIN_WINDOW_MS);
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }
    if (user.approvalStatus === "PENDING_EMAIL") {
      return NextResponse.json({ error: "Please verify your email before signing in." }, { status: 403 });
    }
    if (user.approvalStatus === "PENDING_APPROVAL") {
      return NextResponse.json({ error: "Your email is verified. Administrator approval is still pending." }, { status: 403 });
    }
    if (user.approvalStatus === "REJECTED") {
      return NextResponse.json({ error: "This account request was not approved." }, { status: 403 });
    }
    if (!user.active) {
      return NextResponse.json({ error: "This account is currently inactive." }, { status: 403 });
    }
    const token = await createSessionToken({
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      version: user.sessionVersion,
    });
    clearRateLimit("admin-login", ip);
    clearRateLimit("admin-login-account", accountKey);
    await prisma.activityLog.create({ data: { userId: user.id, action: "LOGIN", resource: "admin" } });
    const response = NextResponse.json({ ok: true });
    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 4,
    });
    return response;
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: "Enter a valid email and password." }, { status: 400 });
    console.error("Admin login error", error);
    return NextResponse.json({ error: "Login service is unavailable." }, { status: 500 });
  }
}
