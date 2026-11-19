import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { createSessionToken, SESSION_COOKIE } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isAllowedOrigin, isJsonRequest, rateLimit, requestWithinLimit, verifyRecaptcha } from "@/lib/security";

const DUMMY_PASSWORD_HASH = "$2b$12$28UP8d8pvRL76Qgl4K3Ynu0lqn/E8sRpPwl9Usw4h1nKaZURg60Ky";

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
  const limit = rateLimit(request, "admin-login", 5, 15 * 60_000);
  if (!limit.allowed) return NextResponse.json({ error: "Too many login attempts. Try again later." }, { status: 429 });
  try {
    const input = schema.parse(await request.json());
    const accountLimit = rateLimit(request, "admin-login-account", 8, 30 * 60_000, input.email.toLowerCase());
    if (!accountLimit.allowed) {
      return NextResponse.json(
        { error: "Too many login attempts. Try again later." },
        { status: 429, headers: { "Retry-After": String(accountLimit.retryAfter) } },
      );
    }
    const captcha = await verifyRecaptcha(request, input.captchaToken, "admin_login");
    if (!captcha.success) {
      return NextResponse.json({ error: "Please complete the reCAPTCHA verification." }, { status: 400 });
    }
    const user = await prisma.user.findUnique({ where: { email: input.email.toLowerCase() } });
    const passwordMatches = await bcrypt.compare(input.password, user?.passwordHash ?? DUMMY_PASSWORD_HASH);
    if (!user || !passwordMatches) {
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
