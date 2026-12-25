import { NextResponse } from "next/server";

export const runtime = "nodejs";

type RFQPayload = {
  name?: string;
  company?: string;
  brand?: string;
  email?: string;
  service?: string;
  timeline?: string;
  message?: string;
  locale?: "id" | "en";
  unitCount?: number;
  mode?: string;
  source?: string;
  website?: string; // honeypot
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function makeTicketId() {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `BDJ-${year}-${rand}`;
}

export async function POST(request: Request) {
  let body: RFQPayload;
  try {
    body = (await request.json()) as RFQPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  // Honeypot anti-spam: if filled, silently accept without processing further.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      ticketId: makeTicketId(),
      message: "Thank you. Your request has been received.",
    });
  }

  const name = (body.name || "").trim();
  const company = (body.company || body.brand || "").trim();
  void company;
  const email = (body.email || "").trim();
  const service = (body.service || "").trim();
  const timeline = (body.timeline || "").trim();
  const message = (body.message || "").trim();
  const locale = body.locale === "en" ? "en" : "id";
  const unitCount =
    typeof body.unitCount === "number" && Number.isFinite(body.unitCount)
      ? body.unitCount
      : undefined;
  const mode = (body.mode || "").trim() || undefined;
  const source = (body.source || "").trim() || undefined;

  const errors: string[] = [];
  if (!name) errors.push("name");
  // company/brand bersifat opsional (kompatibel dengan form baru)
  if (!email || !isEmail(email)) errors.push("email");
  if (!service) errors.push("service");
  if (!message || message.length < 10) errors.push("message");

  if (errors.length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message:
          locale === "en"
            ? "Please complete the required fields correctly."
            : "Mohon lengkapi field wajib dengan benar.",
        fields: errors,
      },
      { status: 400 },
    );
  }

  // Endpoint ini memvalidasi input dan menerbitkan nomor tiket referensi.
  // Pengiriman email dilakukan dari client melalui Web3Forms setelah validasi sukses.
  void timeline;
  void unitCount;
  void mode;
  void source;

  const ticketId = makeTicketId();

  return NextResponse.json({
    ok: true,
    ticketId,
    message:
      locale === "en"
        ? `Thank you. Your request has been validated with reference ${ticketId}.`
        : `Terima kasih. Permintaan Anda telah divalidasi dengan nomor referensi ${ticketId}.`,
  });
}
