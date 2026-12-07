"use server";

import { cookies } from "next/headers";
import { ACCESS_COOKIE, checkPassword } from "@/lib/access";

export type UnlockState = { error: boolean };

export async function unlock(_prev: UnlockState | null, formData: FormData): Promise<UnlockState> {
  const attempt = String(formData.get("password") ?? "");
  const token = checkPassword(attempt);
  if (!token) return { error: true };

  (await cookies()).set(ACCESS_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });
  return { error: false };
}
