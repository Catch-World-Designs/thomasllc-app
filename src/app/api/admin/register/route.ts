import { createHash, randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { sendVerificationEmail } from "@/lib/email";
import { strongPasswordSchema } from "@/lib/password-security";
import { prisma } from "@/lib/prisma";
import {
  cleanText,
  getClientIp,
  isAllowedOrigin,
  isJsonRequest,
  rateLimit,
  requestWithinLimit,
  verifyRecaptcha,
} from "@/lib/security";

const schema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(180),
  password: strongPasswordSchema,
  captchaToken: z.string().optional().default(""),
});

export async function POST(request: NextRequest) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }
  if (!isJsonRequest(request) || !requestWithinLimit(request, 20 * 1024)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const limit = rateLimit(request, "admin-register", 10, 30 * 60_000);
  if (!limit.allowed) {
    return NextResponse.json({ error: "Too many registration attempts. Please try again later." }, { status: 429 });
  }

  try {
    const input = schema.parse(await request.json());
    const accountLimit = rateLimit(request, "admin-register-account", 6, 24 * 60 * 60_000, input.email.toLowerCase());
    if (!accountLimit.allowed) {
      return NextResponse.json(
        { error: "Registration email recently sent. Please check your inbox or try again later." },
        { status: 429, headers: { "Retry-After": String(accountLimit.retryAfter) } },
      );
    }
    const captcha = await verifyRecaptcha(request, input.captchaToken, "admin_register");
    if (!captcha.success) {
      return NextResponse.json({ error: "Please complete the reCAPTCHA verification." }, { status: 400 });
    }

    const email = input.email.trim().toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing && !["PENDING_EMAIL", "PENDING_APPROVAL"].includes(existing.approvalStatus)) {
      return NextResponse.json({
        ok: true,
        message: "If this email can be registered, verification instructions will arrive shortly.",
      }, { status: 202 });
    }

    const passwordHash = await bcrypt.hash(input.password, 12);
    if (existing) {
      await prisma.user.update({
        where: { id: existing.id },
        data: {
          name: cleanText(input.name),
          passwordHash,
          active: false,
          emailVerifiedAt: null,
          approvalStatus: "PENDING_EMAIL",
          registrationIp: getClientIp(request),
        },
      });
    } else {
      await prisma.user.create({
        data: {
          name: cleanText(input.name),
          email,
          passwordHash,
          role: "VIEWER",
          active: false,
          approvalStatus: "PENDING_EMAIL",
          registrationIp: getClientIp(request),
        },
      });
    }

    const token = randomBytes(32).toString("hex");
    const tokenHash = createHash("sha256").update(token).digest("hex");
    await prisma.emailVerificationToken.deleteMany({ where: { email, usedAt: null } });
    await prisma.emailVerificationToken.create({
      data: {
        email,
        tokenHash,
        expiresAt: new Date(Date.now() + 24 * 60 * 60_000),
      },
    });

    const delivery = await sendVerificationEmail({ name: cleanText(input.name), email, token });
    if (!delivery.sent) {
      return NextResponse.json({
        error: "Your account request was saved, but the verification email could not be sent. Please try registering again shortly.",
      }, { status: 503 });
    }

    return NextResponse.json({
      ok: true,
      message: "Verification email sent. After you verify your email, an administrator must approve your account.",
    }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({
        error: "Password must be at least 8 characters and include a letter and a number.",
      }, { status: 400 });
    }
    console.error("Admin registration error", error);
    return NextResponse.json({ error: "The registration request could not be processed." }, { status: 500 });
  }
}
