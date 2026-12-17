import crypto from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "sge_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getAuthSecret(): string {
  return (
    process.env.AUTH_SECRET ||
    process.env.EMAIL_PASS ||
    "sge-dev-fallback-secret-change-in-vercel"
  );
}

export function getAdminCredentials(): { email: string; password: string } {
  return {
    email: (
      process.env.ADMIN_EMAIL || "shreeganeshengimach@gmail.com"
    ).trim().toLowerCase(),
    password: process.env.ADMIN_PASSWORD || "SgeAdmin@2024",
  };
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getAuthSecret())
    .update(payloadB64)
    .digest("base64url");
}

export function createSessionToken(email: string): string {
  const payload = {
    email: email.toLowerCase(),
    exp: Date.now() + SESSION_MAX_AGE_SECONDS * 1000,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = signPayload(payloadB64);
  return `${payloadB64}.${signature}`;
}

export function verifySessionToken(
  token: string | undefined
): { email: string } | null {
  if (!token || !token.includes(".")) return null;
  const [payloadB64, signature] = token.split(".");
  if (!payloadB64 || !signature) return null;

  const expectedSig = signPayload(payloadB64);
  if (!safeEqual(signature, expectedSig)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf-8")
    ) as { email?: string; exp?: number };
    if (!parsed.email || !parsed.exp || Date.now() > parsed.exp) {
      return null;
    }
    return { email: parsed.email };
  } catch {
    return null;
  }
}

export function validateAdminLogin(email: string, password: string): boolean {
  const creds = getAdminCredentials();
  const normalizedEmail = email.trim().toLowerCase();
  return safeEqual(normalizedEmail, creds.email) && safeEqual(password, creds.password);
}

export async function getAdminSession(): Promise<{ email: string } | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function getSessionCookieOptions() {
  return {
    name: SESSION_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}
