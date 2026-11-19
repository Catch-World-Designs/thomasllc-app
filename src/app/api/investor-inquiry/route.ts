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
  company: z.string().max(160).optional().default(""),
  investorType: z.string().min(2).max(80),
  investmentInterest: z.string().min(2).max(120),
  investmentRange: z.string().max(80).optional().default(""),
  message: z.string().max(5000).optional().default(""),
  consent: z.literal("accepted"),
  website: z.string().max(0).optional(),
});

export async function POST(request: NextRequest) {
  const blocked = publicMutationGuard(request, "investor");
  if (blocked) return blocked;
  try {
    const input = schema.parse(await request.json());
    if (input.website) return NextResponse.json({ ok: true });
    const inquiry = await prisma.investorInquiry.create({
      data: {
        name: cleanText(input.name),
        email: input.email.toLowerCase(),
        phone: cleanText(input.phone),
        company: cleanText(input.company),
        investorType: cleanText(input.investorType),
        investmentInterest: cleanText(input.investmentInterest),
        investmentRange: cleanText(input.investmentRange),
        message: cleanText(input.message),
      },
    });
    await sendAdminNotification({
      type: "investor",
      subject: `New investor inquiry: ${input.investmentInterest}`,
      replyTo: input.email,
      fields: {
        Name: input.name,
        Email: input.email,
        Phone: input.phone,
        Company: input.company,
        "Investor Type": input.investorType,
        Interest: input.investmentInterest,
        Range: input.investmentRange,
        Message: input.message,
      },
    });
    return NextResponse.json({ ok: true, id: inquiry.id }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Please review the required fields and consent statement." }, { status: 400 });
    }
    console.error("Investor inquiry error", error);
    return NextResponse.json({ error: "We could not submit your inquiry. Please contact our office directly." }, { status: 500 });
  }
}
