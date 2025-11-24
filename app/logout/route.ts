import { NextResponse } from "next/server";
import { apiFetch } from "@/lib/api/serverFetch";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const redirectTo = url.searchParams.get("redirect") || "/login";

  try {
    await apiFetch("/api/auth/logout", { method: "POST" });
  } catch {
    // Silently ignore upstream errors so logout always succeeds client-side.
  }

  const res = NextResponse.redirect(redirectTo);
  res.cookies.set("auth_token", "", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
