import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import type { Prisma } from "@prisma/client";
import { newsCreateSchema } from "@/lib/admin-resource-security";
import { requireAdmin } from "@/lib/api";
import { prisma } from "@/lib/prisma";

const allowed = new Set(["pages", "projects", "news", "portfolio", "companies"]);
const text = z.string().trim().min(1);
const base = z.record(z.string(), z.unknown());

function list(resource: string) {
  switch (resource) {
    case "pages": return prisma.page.findMany({ orderBy: { updatedAt: "desc" } });
    case "projects": return prisma.project.findMany({ orderBy: { updatedAt: "desc" } });
    case "news": return prisma.newsPost.findMany({ orderBy: { updatedAt: "desc" } });
    case "portfolio": return prisma.portfolioItem.findMany({ orderBy: { order: "asc" } });
    case "companies": return prisma.company.findMany({ orderBy: { order: "asc" } });
    default: return null;
  }
}

export async function GET(_: NextRequest, { params }: { params: Promise<{ resource: string }> }) {
  const { resource } = await params;
  const auth = await requireAdmin(false, resource);
  if (auth.response) return auth.response;
  if (!allowed.has(resource)) return NextResponse.json({ error: "Unknown resource." }, { status: 404 });
  return NextResponse.json(await list(resource));
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ resource: string }> }) {
  const { resource } = await params;
  const auth = await requireAdmin(true, resource);
  if (auth.response) return auth.response;
  if (!allowed.has(resource)) return NextResponse.json({ error: "Unknown resource." }, { status: 404 });
  try {
    const input = base.parse(await request.json());
    let record;
    switch (resource) {
      case "pages":
        record = await prisma.page.create({
          data: {
            title: text.parse(input.title),
            slug: text.parse(input.slug),
            heroTitle: text.parse(input.heroTitle || input.title),
            heroSubtitle: String(input.heroSubtitle || ""),
            bodyContent: input.bodyContent || {},
            seoTitle: text.parse(input.seoTitle || input.title),
            seoDescription: text.parse(input.seoDescription || input.heroSubtitle || input.title),
            seoKeywords: String(input.seoKeywords || ""),
            status: input.status === "PUBLISHED" ? "PUBLISHED" : "DRAFT",
          },
        });
        break;
      case "projects":
        record = await prisma.project.create({
          data: {
            title: text.parse(input.title),
            slug: text.parse(input.slug),
            category: text.parse(input.category),
            location: String(input.location || ""),
            summary: text.parse(input.summary),
            description: text.parse(input.description || input.summary),
            image: String(input.image || ""),
            status: input.status === "PUBLISHED" ? "PUBLISHED" : "DRAFT",
            featured: Boolean(input.featured),
          },
        });
        break;
      case "news": {
        const news = newsCreateSchema.parse(input);
        record = await prisma.newsPost.create({
          data: {
            title: news.title,
            slug: news.slug,
            excerpt: news.excerpt,
            content: (news.content ?? {}) as Prisma.InputJsonValue,
            featuredImage: news.featuredImage || "",
            category: news.category,
            author: news.author || auth.session?.name || "Thomas Everette Jr., LLC",
            status: news.status,
            seoTitle: news.seoTitle || news.title,
            seoDescription: news.seoDescription || news.excerpt,
            publishedAt: news.publishedAt
              ? new Date(news.publishedAt)
              : news.status === "PUBLISHED" ? new Date() : null,
          },
        });
        break;
      }
      case "portfolio":
        record = await prisma.portfolioItem.create({
          data: {
            title: text.parse(input.title),
            category: text.parse(input.category),
            description: text.parse(input.description),
            image: String(input.image || ""),
            order: Number(input.order || 0),
          },
        });
        break;
      case "companies":
        record = await prisma.company.create({
          data: {
            name: text.parse(input.name),
            description: text.parse(input.description),
            industry: text.parse(input.industry),
            website: String(input.website || ""),
            logo: String(input.logo || ""),
            order: Number(input.order || 0),
          },
        });
        break;
    }
    await prisma.activityLog.create({
      data: { userId: auth.session?.sub, action: "CREATE", resource, details: { id: record?.id } },
    });
    return NextResponse.json(record, { status: 201 });
  } catch (error) {
    if ((error as { code?: string })?.code === "P2002") {
      return NextResponse.json({ error: "A post with this URL slug already exists. Choose a different slug." }, { status: 409 });
    }
    if (error instanceof z.ZodError) return NextResponse.json({ error: "Complete all required fields." }, { status: 400 });
    console.error(`Create ${resource} error`, error);
    return NextResponse.json({ error: "Record could not be created." }, { status: 500 });
  }
}
