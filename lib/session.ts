/**
 * Edge-safe session verification for middleware.
 *
 * Kept separate from lib/auth.ts because auth.ts uses next/headers (server only).
 * Token creation lives in auth.ts (Node crypto); verification stays here (Web Crypto).
 *
 * Token format: "<expiryMs>.<hmacSha256Hex>"
 */

export const SESSION_COOKIE = "admin_session";
export const SESSION_MAX_AGE = 8 * 60 * 60; // 8 hours

export async function verifySession(
  token: string | undefined,
  secret: string | undefined,
): Promise<boolean> {
  if (!token || !secret) {
    return false;
  }

  const dot = token.lastIndexOf(".");
  if (dot === -1) {
    return false;
  }

  const payload = token.slice(0, dot);
  const signature = token.slice(dot + 1);
  const expiresAt = Number(payload);

  if (Number.isNaN(expiresAt) || Date.now() > expiresAt) {
    return false;
  }

  // Node crypto isn't available on Edge — use Web Crypto instead.
  const expected = await hmacSha256Hex(payload, secret);
  return timingSafeEqual(signature, expected);
}

// Node's crypto.timingSafeEqual isn't available on Edge.
function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) {
    return false;
  }

  let mismatch = 0;
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }

  return mismatch === 0;
}

async function hmacSha256Hex(payload: string, secret: string): Promise<string> {
  const bytes = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    bytes.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    bytes.encode(payload),
  );

  return Array.from(new Uint8Array(signature), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}
