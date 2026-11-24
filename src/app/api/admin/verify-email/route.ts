import { siteConfig } from "@/lib/site";
import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function loginRedirect(request: NextRequest, verification: string) {
  return NextResponse.redirect(new URL(`/admin/login?verification=${verification}`, siteConfig.url));
}

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token");
  if (!token) return loginRedirect(request, "invalid");

  const tokenHash = createHash("sha256").update(token).digest("hex");
  const record = await prisma.emailVerificationToken.findUnique({ where: { tokenHash } });
  if (!record || record.usedAt) return loginRedirect(request, "invalid");
  if (record.expiresAt <= new Date()) return loginRedirect(request, "expired");

  const user = await prisma.user.findUnique({ where: { email: record.email } });
  if (!user || user.approvalStatus === "REJECTED") return loginRedirect(request, "invalid");

  await prisma.$transaction([
    prisma.emailVerificationToken.update({
      where: { id: record.id },
      data: { usedAt: new Date() },
    }),
    prisma.user.update({
      where: { id: user.id },
      data: {
        emailVerifiedAt: new Date(),
        approvalStatus: "PENDING_APPROVAL",
        active: false,
      },
    }),
  ]);

  return loginRedirect(request, "pending-approval");
}
