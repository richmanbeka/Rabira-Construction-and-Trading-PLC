import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const cookieName = "sample-admin-session";

export function isAdminConfigured() {
  return Boolean(process.env.ADMIN_USERNAME?.length && process.env.ADMIN_PASSWORD?.length);
}

function sessionValue() {
  const secret = process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD;
  if (!secret) return null;
  return createHmac("sha256", secret).update("sample-construction-admin-session").digest("hex");
}

function matchesSecret(value: unknown, expected: string | undefined) {
  if (!expected || typeof value !== "string" || value.length > 1024) return false;
  const receivedDigest = createHash("sha256").update(value).digest();
  const expectedDigest = createHash("sha256").update(expected).digest();
  return timingSafeEqual(receivedDigest, expectedDigest);
}

export function credentialsMatch(username: unknown, password: unknown) {
  return matchesSecret(username, process.env.ADMIN_USERNAME) && matchesSecret(password, process.env.ADMIN_PASSWORD);
}

export function createAdminCookieHeader() {
  const value = sessionValue();
  if (!value) throw new Error("Admin credentials must be configured before sign-in.");
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${cookieName}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=86400${secure}`;
}

export function clearAdminCookieHeader() {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${cookieName}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`;
}

function validSession(value: string | undefined) {
  const expected = sessionValue();
  if (!value || !expected) return false;
  const receivedDigest = createHash("sha256").update(value).digest();
  const expectedDigest = createHash("sha256").update(expected).digest();
  return timingSafeEqual(receivedDigest, expectedDigest);
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  return validSession(cookieStore.get(cookieName)?.value);
}
