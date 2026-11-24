import { NextRequest, NextResponse } from "next/server";

const UNSAFE_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

function isUnsafeMutation(request: NextRequest) {
  return UNSAFE_METHODS.has(request.method.toUpperCase());
}

function isAllowedMutationOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");

  if (fetchSite === "cross-site") return false;
  if (!origin) return process.env.NODE_ENV !== "production";

  try {
    const originHost = new URL(origin).host;
    const configuredHost = process.env.NEXT_PUBLIC_SITE_URL
      ? new URL(process.env.NEXT_PUBLIC_SITE_URL).host
      : null;

    return originHost === request.nextUrl.host || originHost === configuredHost;
  } catch {
    return false;
  }
}

function requestSizeLimit(pathname: string) {
  if (pathname.includes("/api/admin/media/upload")) return 9 * 1024 * 1024;
  if (pathname.includes("/api/property-submission")) return 42 * 1024 * 1024;
  return 512 * 1024;
}

function isRequestSizeAllowed(request: NextRequest) {
  const rawLength = request.headers.get("content-length");
  if (!rawLength) {
    // A request body must be announced with Content-Length or Transfer-Encoding.
    // Neither header means there is no body (e.g. an Approve PATCH or a DELETE).
    if (!request.headers.get("transfer-encoding")) return true;
    return process.env.NODE_ENV !== "production";
  }

  const contentLength = Number(rawLength);
  return (
    Number.isSafeInteger(contentLength) &&
    contentLength >= 0 &&
    contentLength <= requestSizeLimit(request.nextUrl.pathname)
  );
}

function securityError(message: string, status: number) {
  return NextResponse.json(
    { error: message },
    {
      status,
      headers: {
        "Cache-Control": "no-store, max-age=0",
        "Content-Type": "application/json; charset=utf-8",
        "X-Content-Type-Options": "nosniff",
      },
    },
  );
}

function createContentSecurityPolicy(nonce: string) {
  const development = process.env.NODE_ENV !== "production";

  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${development ? " 'unsafe-eval'" : ""} https://www.google.com https://www.gstatic.com`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "img-src 'self' data: blob: https://images.unsplash.com https://www.google.com https://www.gstatic.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    "connect-src 'self' https://www.google.com https://www.gstatic.com",
    "frame-src https://www.google.com https://recaptcha.google.com",
    "media-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    ...(development ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");
}

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || "").toLowerCase().replace(/:\d+$/, "");
  const { pathname } = request.nextUrl;

  // Multi-domain 301 Permanent Redirects to primary founder page
  if (
    host === "thomaseverette.com" ||
    host === "www.thomaseverette.com" ||
    host === "thomasjeverette.com" ||
    host === "www.thomasjeverette.com"
  ) {
    return NextResponse.redirect("https://thomaseverettejrllc.com/thomas-everette-jr", {
      status: 301,
    });
  }

  // Legacy founder story URL 301 redirect
  if (pathname === "/founder-story" || pathname === "/founder-story/") {
    return NextResponse.redirect(new URL("/thomas-everette-jr", request.url), {
      status: 301,
    });
  }

  const apiMutation = pathname.startsWith("/api/") && isUnsafeMutation(request);

  if (apiMutation && !isAllowedMutationOrigin(request)) {
    return securityError("Invalid request origin.", 403);
  }

  if (apiMutation && !isRequestSizeAllowed(request)) {
    return securityError("Request is too large.", 413);
  }

  const nonce = btoa(crypto.randomUUID());
  const contentSecurityPolicy = createContentSecurityPolicy(nonce);
  const requestHeaders = new Headers(request.headers);

  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("x-pathname", pathname);
  requestHeaders.set("Content-Security-Policy", contentSecurityPolicy);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  response.headers.set("Content-Security-Policy", contentSecurityPolicy);

  if (pathname.startsWith("/admin") || pathname.startsWith("/api/")) {
    response.headers.set("Cache-Control", "no-store, max-age=0");
    response.headers.set("Pragma", "no-cache");
  }

  if (pathname.startsWith("/admin")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  }

  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!_next/static|_next/image|favicon.ico|icon.svg|robots.txt|sitemap.xml).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
