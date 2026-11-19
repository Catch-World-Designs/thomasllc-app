import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api";
import { canManageUsers } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin(true);
  if (auth.response) return auth.response;
  if (!auth.session || !canManageUsers(auth.session.role)) {
    return NextResponse.json({ error: "Insufficient permissions." }, { status: 403 });
  }

  const { id } = await params;
  const candidate = await prisma.user.findUnique({ where: { id } });
  if (!candidate || candidate.approvalStatus !== "PENDING_APPROVAL" || !candidate.emailVerifiedAt) {
    return NextResponse.json({ error: "Only verified pending accounts can be approved." }, { status: 400 });
  }

  const user = await prisma.user.update({
    where: { id },
    data: { approvalStatus: "APPROVED", active: true, role: "VIEWER" },
    select: {
      id: true, name: true, email: true, role: true, active: true,
      emailVerifiedAt: true, approvalStatus: true, createdAt: true,
    },
  });
  await prisma.activityLog.create({
    data: {
      userId: auth.session.sub,
      action: "APPROVE",
      resource: "users",
      details: { id: user.id, email: user.email },
    },
  });
  return NextResponse.json(user);
}
