import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { publicMutationGuard } from "@/lib/api";
import { sendAdminNotification } from "@/lib/email";
import { prisma } from "@/lib/prisma";
import { cleanText } from "@/lib/security";

const schema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(180),
  phone: z.string().max(40).optional().default(""),
  inquiryType: z.string().min(2).max(80),
  message: z.string().min(10).max(5000),
  website: z.string().max(0).optional(),
});

export async function POST(request: NextRequest) {
  const blocked = publicMutationGuard(request, "contact");
  if (blocked) return blocked;
  try {
    const input = schema.parse(await request.json());
    if (input.website) return NextResponse.json({ ok: true });
    const inquiry = await prisma.contactInquiry.create({
      data: {
        name: cleanText(input.name),
        email: input.email.toLowerCase(),
        phone: cleanText(input.phone),
        inquiryType: cleanText(input.inquiryType),
        message: cleanText(input.message),
      },
    });
    await sendAdminNotification({
      type: "contact",
      subject: `New website inquiry: ${input.inquiryType}`,
      replyTo: input.email,
      fields: { Name: input.name, Email: input.email, Phone: input.phone, Type: input.inquiryType, Message: input.message },
    });
    return NextResponse.json({ ok: true, id: inquiry.id }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Please review the required fields and try again." }, { status: 400 });
    }
    console.error("Contact form error", error);
    return NextResponse.json({ error: "We could not submit your inquiry. Please contact our office directly." }, { status: 500 });
  }
}
