import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const types: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
};

// Serves admin-uploaded media at runtime (Next only serves public/ files that
// existed at build time).
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (!/^[a-zA-Z0-9-]+\.(jpg|jpeg|png|webp|avif)$/.test(file)) {
    return new NextResponse("Not found", { status: 404 });
  }
  const dir = path.resolve(process.env.PUBLIC_MEDIA_DIR || "./public/uploads");
  try {
    const bytes = await readFile(path.join(dir, file));
    return new NextResponse(new Uint8Array(bytes), {
      headers: {
        "Content-Type": types[path.extname(file).toLowerCase()] || "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
