import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { requireAdmin } from "@/lib/api";
import { canManageUsers } from "@/lib/auth";
import { strongPasswordSchema } from "@/lib/password-security";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(180),
  password: strongPasswordSchema,
  role: z.enum(["SUPER_ADMIN", "ADMIN", "EDITOR", "VIEWER"]),
  active: z.boolean().optional().default(true),
});

export async function POST(request: NextRequest) {
  const auth = await requireAdmin(true);
  if (auth.response) return auth.response;
  if (!auth.session || !canManageUsers(auth.session.role)) {
    return NextResponse.json({ error: "Insufficient permissions." }, { status: 403 });
  }
  try {
    const input = schema.parse(await request.json());
    if (input.role === "SUPER_ADMIN" && auth.session.role !== "SUPER_ADMIN") {
      return NextResponse.json({ error: "Only a super administrator can create another super administrator." }, { status: 403 });
    }
    const user = await prisma.user.create({
      data: {
        name: input.name,
        email: input.email.toLowerCase(),
        passwordHash: await bcrypt.hash(input.password, 12),
        role: input.role,
        active: input.active,
        emailVerifiedAt: new Date(),
        approvalStatus: "APPROVED",
      },
      select: {
        id: true, name: true, email: true, role: true, active: true,
        emailVerifiedAt: true, approvalStatus: true, createdAt: true,
      },
    });
    await prisma.activityLog.create({
      data: { userId: auth.session.sub, action: "CREATE", resource: "users", details: { id: user.id } },
    });
    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({
        error: "Valid details dein. Password 12+ characters with uppercase, lowercase, number aur symbol hona chahiye.",
      }, { status: 400 });
    }
    return NextResponse.json({ error: "User create nahi ho saka. Email pehle se use ho sakta hai." }, { status: 500 });
  }
}
