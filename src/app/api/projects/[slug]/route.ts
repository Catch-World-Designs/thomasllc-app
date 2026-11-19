import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await prisma.project.findUnique({ where: { slug } });
  if (!project || project.status !== "PUBLISHED") return NextResponse.json({ error: "Project not found." }, { status: 404 });
  return NextResponse.json(project);
}
