/**
 * Server-side admin auth: password check, session cookie create/clear.
 */

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { SESSION_COOKIE, SESSION_MAX_AGE, verifySession } from "@/lib/session";

export function verifyPassword(password: string): boolean {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword || password.length !== adminPassword.length) {
    return false;
  }

  return timingSafeEqual(
    Buffer.from(password),
    Buffer.from(adminPassword),
  );
}

export async function setSessionCookie(): Promise<void> {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    throw new Error("AUTH_SECRET is not configured");
  }

  const expiresAt = String(Date.now() + SESSION_MAX_AGE * 1000);
  const signature = createHmac("sha256", secret)
    .update(expiresAt)
    .digest("hex");

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, `${expiresAt}.${signature}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function requireAdmin(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!(await verifySession(token, process.env.AUTH_SECRET))) {
    throw new Error("Unauthorized");
  }
}
