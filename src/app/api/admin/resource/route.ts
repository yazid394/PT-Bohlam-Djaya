import { NextResponse } from "next/server";
import { getServerAdminSession } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const session = await getServerAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, message: "Belum terautentikasi." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { action?: unknown };
    if (typeof body.action !== "string" || !body.action) {
      return NextResponse.json({ ok: false, message: "Aksi tidak valid." }, { status: 400 });
    }
    return NextResponse.json({ ok: true, persisted: false });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Permintaan demo tidak dapat diproses." },
      { status: 400 }
    );
  }
}
