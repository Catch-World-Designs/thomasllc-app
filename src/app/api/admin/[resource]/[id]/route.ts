import { NextRequest, NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import { requireAdmin } from "@/lib/api";
import { isAdminResource, parseAdminResourcePatch } from "@/lib/admin-resource-security";
import { prisma } from "@/lib/prisma";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ resource: string; id: string }> }) {
  const { resource, id } = await params;
  const auth = await requireAdmin(true, resource);
  if (auth.response) return auth.response;
  if (!isAdminResource(resource)) return NextResponse.json({ error: "Unknown resource." }, { status: 404 });
  try {
    const input = parseAdminResourcePatch(resource, await request.json());
    let record;
    switch (resource) {
      case "pages": record = await prisma.page.update({ where: { id }, data: input as Prisma.PageUpdateInput }); break;
      case "projects": record = await prisma.project.update({ where: { id }, data: input as Prisma.ProjectUpdateInput }); break;
      case "news": {
        const existing = await prisma.newsPost.findUnique({ where: { id }, select: { publishedAt: true } });
        const news = input as Prisma.NewsPostUpdateInput & { publishedAt?: string | null };
        const explicit = news.publishedAt ? new Date(String(news.publishedAt)) : undefined;
        const publishedAt = explicit ?? (news.status === "PUBLISHED" && !existing?.publishedAt ? new Date() : undefined);
        record = await prisma.newsPost.update({ where: { id }, data: { ...news, publishedAt } });
        break;
      }
      case "portfolio": record = await prisma.portfolioItem.update({ where: { id }, data: input as Prisma.PortfolioItemUpdateInput }); break;
      case "companies": record = await prisma.company.update({ where: { id }, data: input as Prisma.CompanyUpdateInput }); break;
    }
    await prisma.activityLog.create({ data: { userId: auth.session?.sub, action: "UPDATE", resource, details: { id } } });
    return NextResponse.json(record);
  } catch {
    return NextResponse.json({ error: "Invalid or unsupported update fields." }, { status: 400 });
  }
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ resource: string; id: string }> }) {
  const { resource, id } = await params;
  const auth = await requireAdmin(true, resource);
  if (auth.response) return auth.response;
  if (!isAdminResource(resource)) return NextResponse.json({ error: "Unknown resource." }, { status: 404 });
  switch (resource) {
    case "pages": await prisma.page.delete({ where: { id } }); break;
    case "projects": await prisma.project.delete({ where: { id } }); break;
    case "news": await prisma.newsPost.delete({ where: { id } }); break;
    case "portfolio": await prisma.portfolioItem.delete({ where: { id } }); break;
    case "companies": await prisma.company.delete({ where: { id } }); break;
  }
  await prisma.activityLog.create({ data: { userId: auth.session?.sub, action: "DELETE", resource, details: { id } } });
  return NextResponse.json({ ok: true });
}
