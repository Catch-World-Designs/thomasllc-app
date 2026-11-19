import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/api";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  type: z.enum(["contact", "investor", "property"]),
  status: z.enum(["NEW", "REVIEWING", "CONTACTED", "QUALIFIED", "CLOSED", "ARCHIVED"]),
});

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin(true);
  if (auth.response) return auth.response;
  const { id } = await params;
  const input = schema.parse(await request.json());
  let record;
  if (input.type === "contact") record = await prisma.contactInquiry.update({ where: { id }, data: { status: input.status } });
  if (input.type === "investor") record = await prisma.investorInquiry.update({ where: { id }, data: { status: input.status } });
  if (input.type === "property") record = await prisma.propertySubmission.update({ where: { id }, data: { status: input.status } });
  await prisma.activityLog.create({ data: { userId: auth.session?.sub, action: "STATUS_CHANGE", resource: input.type, details: { id, status: input.status } } });
  return NextResponse.json(record);
}
