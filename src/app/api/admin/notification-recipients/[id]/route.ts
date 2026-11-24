import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { cleanText } from "@/lib/security";

const schema = z.object({
  label: z.string().max(80).optional(),
  email: z.string().email().max(180).optional(),
  active: z.boolean().optional(),
  contactEnabled: z.boolean().optional(),
  investorEnabled: z.boolean().optional(),
  propertyEnabled: z.boolean().optional(),
});

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin(true);
  if (auth.response) return auth.response;
  try {
    const { id } = await params;
    const input = schema.parse(await request.json());
    const recipient = await prisma.notificationRecipient.update({
      where: { id },
      data: {
        ...input,
        label: input.label === undefined ? undefined : cleanText(input.label),
        email: input.email?.trim().toLowerCase(),
      },
    });
    await prisma.activityLog.create({
      data: {
        userId: auth.session?.sub,
        action: "UPDATE",
        resource: "notification-recipient",
        details: { id: recipient.id, email: recipient.email },
      },
    });
    return NextResponse.json(recipient);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Enter valid recipient settings." }, { status: 400 });
    }
    return NextResponse.json({ error: "The recipient could not be updated." }, { status: 409 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin(true);
  if (auth.response) return auth.response;
  const { id } = await params;
  try {
    const recipient = await prisma.notificationRecipient.delete({ where: { id } });
    await prisma.activityLog.create({
      data: {
        userId: auth.session?.sub,
        action: "DELETE",
        resource: "notification-recipient",
        details: { id, email: recipient.email },
      },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "The recipient could not be deleted." }, { status: 404 });
  }
}
