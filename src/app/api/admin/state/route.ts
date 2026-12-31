import { NextResponse } from "next/server";
import { getServerAdminSession } from "@/lib/admin-auth";
import { INITIAL_ADMIN_STATE } from "@/data/admin-seed";

export const runtime = "nodejs";

export async function GET() {
  const session = await getServerAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, message: "Belum terautentikasi." }, { status: 401 });
  }

  return NextResponse.json({
    ok: true,
    state: INITIAL_ADMIN_STATE,
    database: "demo",
    persisted: false,
  });
}
