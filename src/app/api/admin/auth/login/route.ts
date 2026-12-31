import { NextResponse } from "next/server";
import { DEMO_ADMIN_ACCOUNTS } from "@/data/admin-seed";
import {
  createSessionToken,
  getSessionCookieOptions,
  SESSION_COOKIE_NAME,
} from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { username?: unknown; password?: unknown };
    const username =
      typeof body.username === "string" ? body.username.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!username || !password) {
      return NextResponse.json(
        { ok: false, message: "Username dan kata sandi wajib diisi." },
        { status: 400 }
      );
    }

    const account = DEMO_ADMIN_ACCOUNTS.find(
      (item) => item.username === username && item.passcodeHint === password
    );
    if (!account) {
      return NextResponse.json(
        { ok: false, message: "Username atau kata sandi demo salah." },
        { status: 401 }
      );
    }

    const session = {
      username: account.username,
      displayName: account.displayName,
      role: account.role,
      loggedInAt: new Date().toISOString(),
    };

    const response = NextResponse.json({ ok: true, session });
    response.cookies.set(
      SESSION_COOKIE_NAME,
      createSessionToken(session),
      getSessionCookieOptions()
    );
    return response;
  } catch (error) {
    console.error("[ADMIN LOGIN]", error);
    return NextResponse.json(
      { ok: false, message: "Permintaan login demo tidak dapat diproses." },
      { status: 400 }
    );
  }
}
