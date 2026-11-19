import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api";
import { prisma } from "@/lib/prisma";

export async function GET(_: NextRequest, { params }: { params: Promise<{ type: string }> }) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;
  const { type } = await params;
  if (type === "contact") return NextResponse.json(await prisma.contactInquiry.findMany({ orderBy: { createdAt: "desc" } }));
  if (type === "investor") return NextResponse.json(await prisma.investorInquiry.findMany({ orderBy: { createdAt: "desc" } }));
  if (type === "property") return NextResponse.json(await prisma.propertySubmission.findMany({ orderBy: { createdAt: "desc" } }));
  return NextResponse.json({ error: "Unknown lead type." }, { status: 404 });
}
