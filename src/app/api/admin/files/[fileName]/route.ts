import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api";
import { resolveInside } from "@/lib/upload-security";

export const runtime = "nodejs";

const contentTypes: Record<string, string> = {
  ".pdf": "application/pdf",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
};

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ fileName: string }> },
) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;
  const { fileName } = await params;
  const target = resolveInside(
    process.env.PRIVATE_UPLOAD_DIR || "./storage/private-uploads",
    fileName,
  );
  if (!target) return NextResponse.json({ error: "File not found." }, { status: 404 });

  try {
    const bytes = await readFile(target);
    const extension = path.extname(fileName).toLowerCase();
    return new NextResponse(new Uint8Array(bytes), {
      headers: {
        "Content-Type": contentTypes[extension] || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${fileName}"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ error: "File not found." }, { status: 404 });
  }
}
