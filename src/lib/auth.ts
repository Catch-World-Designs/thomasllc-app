import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

export const SESSION_COOKIE =
  process.env.NODE_ENV === "production" ? "__Host-tej_admin_session" : "tej_admin_session";

export type SessionPayload = {
  sub: string;
  email: string;
  name: string;
  role: "SUPER_ADMIN" | "ADMIN" | "EDITOR" | "VIEWER";
  version: number;
};

function secret() {
  const value = process.env.AUTH_SECRET;
  if (!value || value.length < 32) {
    throw new Error("AUTH_SECRET must contain at least 32 characters.");
  }
  return new TextEncoder().encode(value);
}

export async function createSessionToken(payload: SessionPayload) {
  return new SignJWT({
    email: payload.email,
    name: payload.name,
    role: payload.role,
    version: payload.version,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime("4h")
    .sign(secret());
}

export async function verifySessionToken(token?: string | null): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    if (!payload.sub || !payload.email || !payload.name || !payload.role || typeof payload.version !== "number") return null;
    return {
      sub: payload.sub,
      email: String(payload.email),
      name: String(payload.name),
      role: payload.role as SessionPayload["role"],
      version: payload.version,
    };
  } catch {
    return null;
  }
}

export async function getSession() {
  const store = await cookies();
  const session = await verifySessionToken(store.get(SESSION_COOKIE)?.value);
  if (!session) return null;
  const user = await prisma.user.findUnique({
    where: { id: session.sub },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      active: true,
      approvalStatus: true,
      sessionVersion: true,
    },
  });
  if (
    !user ||
    !user.active ||
    user.approvalStatus !== "APPROVED" ||
    user.sessionVersion !== session.version
  ) {
    return null;
  }
  return {
    sub: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    version: user.sessionVersion,
  };
}

export function canEdit(role: SessionPayload["role"]) {
  return role === "SUPER_ADMIN" || role === "ADMIN" || role === "EDITOR";
}

export function canManageUsers(role: SessionPayload["role"]) {
  return role === "SUPER_ADMIN" || role === "ADMIN";
}
