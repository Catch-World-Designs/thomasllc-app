import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;
  const [
    contacts,
    investorInquiries,
    propertySubmissions,
    publishedNews,
    draftPages,
    recentActivity,
  ] = await Promise.all([
    prisma.contactInquiry.count(),
    prisma.investorInquiry.count(),
    prisma.propertySubmission.count(),
    prisma.newsPost.count({ where: { status: "PUBLISHED" } }),
    prisma.page.count({ where: { status: "DRAFT" } }),
    prisma.activityLog.findMany({ take: 10, orderBy: { createdAt: "desc" } }),
  ]);
  return NextResponse.json({ contacts, investorInquiries, propertySubmissions, publishedNews, draftPages, recentActivity });
}
