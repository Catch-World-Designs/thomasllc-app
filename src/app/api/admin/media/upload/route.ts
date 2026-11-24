import { mkdir, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { cleanText } from "@/lib/security";
import { extensionForType, fileSignatureMatches, safeOriginalName } from "@/lib/upload-security";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const auth = await requireAdmin(true, "media");
  if (auth.response) return auth.response;
  const form = await request.formData();
  const file = form.get("file");
  const altText = String(form.get("altText") || "");
  if (!(file instanceof File) || file.size === 0) return NextResponse.json({ error: "Select a file." }, { status: 400 });
  if (file.size > 8 * 1024 * 1024) return NextResponse.json({ error: "Image must be under 8 MB." }, { status: 400 });
  const allowed = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
  if (!allowed.has(file.type)) return NextResponse.json({ error: "Unsupported file type." }, { status: 400 });
  const bytes = new Uint8Array(await file.arrayBuffer());
  const extension = extensionForType(file.type);
  if (!extension || !fileSignatureMatches(file.type, bytes)) {
    return NextResponse.json({ error: "Uploaded image did not match its declared format." }, { status: 400 });
  }
  const uploadDir = path.resolve(process.env.PUBLIC_MEDIA_DIR || "./public/uploads");
  await mkdir(uploadDir, { recursive: true });
  const fileName = `${randomUUID()}${extension}`;
  await writeFile(path.join(uploadDir, fileName), bytes, { flag: "wx" });
  const record = await prisma.media.create({
    data: {
      fileName: safeOriginalName(file.name),
      url: `/uploads/${fileName}`,
      type: file.type,
      size: file.size,
      altText: cleanText(altText).slice(0, 300),
    },
  });
  await prisma.activityLog.create({ data: { userId: auth.session?.sub, action: "UPLOAD", resource: "media", details: { id: record.id } } });
  return NextResponse.json(record, { status: 201 });
}
