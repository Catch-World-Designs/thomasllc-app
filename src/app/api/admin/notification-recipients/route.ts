import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { cleanText } from "@/lib/security";

const schema = z.object({
  label: z.string().max(80).optional().default(""),
  email: z.string().email().max(180),
  active: z.boolean().optional().default(true),
  contactEnabled: z.boolean().optional().default(true),
  investorEnabled: z.boolean().optional().default(true),
  propertyEnabled: z.boolean().optional().default(true),
});

export async function GET() {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;
  const recipients = await prisma.notificationRecipient.findMany({ orderBy: { createdAt: "asc" } });
  return NextResponse.json(recipients);
}

export async function POST(request: NextRequest) {
  const auth = await requireAdmin(true);
  if (auth.response) return auth.response;
  try {
    const input = schema.parse(await request.json());
    const recipient = await prisma.notificationRecipient.create({
      data: {
        ...input,
        label: cleanText(input.label),
        email: input.email.trim().toLowerCase(),
      },
    });
    await prisma.activityLog.create({
      data: {
        userId: auth.session?.sub,
        action: "CREATE",
        resource: "notification-recipient",
        details: { id: recipient.id, email: recipient.email },
      },
    });
    return NextResponse.json(recipient, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Valid notification email enter karein." }, { status: 400 });
    }
    return NextResponse.json({ error: "Email pehle se configured ho sakta hai." }, { status: 409 });
  }
}
