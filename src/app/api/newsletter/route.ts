import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { publicMutationGuard } from "@/lib/api";
import { prisma } from "@/lib/prisma";

const schema = z.object({ email: z.string().email().max(180), website: z.string().max(0).optional() });

export async function POST(request: NextRequest) {
  const blocked = publicMutationGuard(request, "newsletter");
  if (blocked) return blocked;
  try {
    const input = schema.parse(await request.json());
    if (input.website) return NextResponse.json({ ok: true });
    await prisma.newsletterSubscriber.upsert({
      where: { email: input.email.toLowerCase() },
      update: {},
      create: { email: input.email.toLowerCase() },
    });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    return NextResponse.json({ error: "Subscription could not be completed." }, { status: 500 });
  }
}
