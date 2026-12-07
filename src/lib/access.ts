import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

export const ACCESS_COOKIE = "case_study_access";

/** Set CASE_STUDY_PASSWORD in Vercel → Project → Settings → Environment Variables. */
function getPassword(): string | null {
  const pw = process.env.CASE_STUDY_PASSWORD;
  return pw && pw.length > 0 ? pw : null;
}

export function isGateConfigured(): boolean {
  return getPassword() !== null;
}

/**
 * The cookie stores a token derived from the password, never the password.
 * Changing the password logs everyone out.
 */
function tokenFor(password: string): string {
  return createHmac("sha256", password).update("case-study-access-v1").digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export function checkPassword(attempt: string): string | null {
  const pw = getPassword();
  if (!pw || !safeEqual(attempt, pw)) return null;
  return tokenFor(pw);
}

export function isValidToken(token: string | undefined): boolean {
  const pw = getPassword();
  if (!pw || !token) return false; // fail closed
  return safeEqual(token, tokenFor(pw));
}
