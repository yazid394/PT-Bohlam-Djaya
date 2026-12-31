import { NextResponse } from "next/server";
import { getServerAdminSession } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function GET() {
  const session = await getServerAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, session: null }, { status: 401 });
  }
  return NextResponse.json({ ok: true, session });
}
