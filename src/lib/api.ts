import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { isAllowedOrigin, isJsonRequest, rateLimit, requestWithinLimit } from "@/lib/security";

export function publicMutationGuard(
  request: NextRequest,
  scope: string,
  maximumBytes = 64 * 1024,
  expectedContentType: "json" | "multipart" = "json",
) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }
  const validContentType = expectedContentType === "json"
    ? isJsonRequest(request)
    : request.headers.get("content-type")?.toLowerCase().startsWith("multipart/form-data") === true;
  if (!validContentType) {
    return NextResponse.json({ error: "Unsupported request format." }, { status: 415 });
  }
  if (!requestWithinLimit(request, maximumBytes)) {
    return NextResponse.json({ error: "Request is too large." }, { status: 413 });
  }
  const rate = rateLimit(request, scope);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait and try again." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfter) } },
    );
  }
  return null;
}

/** Resources the limited EDITOR (SEO/blog) role may work with. */
export const EDITOR_RESOURCES = new Set(["news", "media"]);

export async function requireAdmin(edit = false, resource?: string) {
  const session = await getSession();
  if (!session) {
    return { session: null, response: NextResponse.json({ error: "Unauthorized." }, { status: 401 }) };
  }
  if (edit && session.role === "VIEWER") {
    return { session, response: NextResponse.json({ error: "Insufficient permissions." }, { status: 403 }) };
  }
  if (session.role === "EDITOR" && (!resource || !EDITOR_RESOURCES.has(resource))) {
    return { session, response: NextResponse.json({ error: "Insufficient permissions." }, { status: 403 }) };
  }
  return { session, response: null };
}
