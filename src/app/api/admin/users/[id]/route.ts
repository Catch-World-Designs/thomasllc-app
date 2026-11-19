import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { requireAdmin } from "@/lib/api";
import { canManageUsers } from "@/lib/auth";
import { strongPasswordSchema } from "@/lib/password-security";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  name: z.string().min(2).max(120).optional(),
  email: z.string().email().max(180).optional(),
  password: strongPasswordSchema.optional(),
  role: z.enum(["SUPER_ADMIN", "ADMIN", "EDITOR", "VIEWER"]).optional(),
  active: z.boolean().optional(),
  approvalStatus: z.enum(["PENDING_EMAIL", "PENDING_APPROVAL", "APPROVED", "REJECTED"]).optional(),
});

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin(true);
  if (auth.response) return auth.response;
  if (!auth.session || !canManageUsers(auth.session.role)) {
    return NextResponse.json({ error: "Insufficient permissions." }, { status: 403 });
  }
  const { id } = await params;
  let input: z.infer<typeof schema>;
  try {
    input = schema.parse(await request.json());
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({
        error: "Invalid user details. New passwords require 12+ characters, uppercase, lowercase, number and symbol.",
      }, { status: 400 });
    }
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const target = await prisma.user.findUnique({
    where: { id },
    select: { id: true, role: true, active: true },
  });
  if (!target) return NextResponse.json({ error: "User not found." }, { status: 404 });
  if (target.role === "SUPER_ADMIN" && auth.session.role !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Only a super administrator can modify this account." }, { status: 403 });
  }
  if (input.role === "SUPER_ADMIN" && auth.session.role !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Only a super administrator can grant this role." }, { status: 403 });
  }
  if (id === auth.session.sub && (input.active === false || input.approvalStatus === "REJECTED")) {
    return NextResponse.json({ error: "You cannot disable your active account." }, { status: 400 });
  }
  if (
    target.role === "SUPER_ADMIN" &&
    (input.active === false || input.role && input.role !== "SUPER_ADMIN")
  ) {
    const superAdminCount = await prisma.user.count({
      where: { role: "SUPER_ADMIN", active: true, approvalStatus: "APPROVED" },
    });
    if (superAdminCount <= 1) {
      return NextResponse.json({ error: "The last active super administrator cannot be removed." }, { status: 400 });
    }
  }
  const user = await prisma.user.update({
    where: { id },
    data: {
      name: input.name,
      email: input.email?.toLowerCase(),
      passwordHash: input.password ? await bcrypt.hash(input.password, 12) : undefined,
      sessionVersion: input.password ? { increment: 1 } : undefined,
      role: input.role,
      active: input.active,
      approvalStatus: input.approvalStatus,
    },
    select: {
      id: true, name: true, email: true, role: true, active: true,
      emailVerifiedAt: true, approvalStatus: true, createdAt: true,
    },
  });
  return NextResponse.json(user);
}

export async function DELETE(
  _: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin(true);
  if (auth.response) return auth.response;
  if (!auth.session || !canManageUsers(auth.session.role)) {
    return NextResponse.json({ error: "Insufficient permissions." }, { status: 403 });
  }
  const { id } = await params;
  if (id === auth.session.sub) {
    return NextResponse.json({ error: "Active account ko delete nahi kiya ja sakta." }, { status: 400 });
  }
  const target = await prisma.user.findUnique({ where: { id }, select: { role: true, active: true } });
  if (!target) return NextResponse.json({ error: "User not found." }, { status: 404 });
  if (target.role === "SUPER_ADMIN") {
    if (auth.session.role !== "SUPER_ADMIN") {
      return NextResponse.json({ error: "Only a super administrator can delete this account." }, { status: 403 });
    }
    const superAdminCount = await prisma.user.count({
      where: { role: "SUPER_ADMIN", active: true, approvalStatus: "APPROVED" },
    });
    if (target.active && superAdminCount <= 1) {
      return NextResponse.json({ error: "The last active super administrator cannot be deleted." }, { status: 400 });
    }
  }
  await prisma.user.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
