import { NextResponse } from "next/server";

type RFQPayload = {
  name?: string;
  company?: string;
  email?: string;
  service?: string;
  timeline?: string;
  message?: string;
  locale?: "id" | "en";
  unitCount?: number;
  mode?: string;
  source?: string;
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function makeTicket() {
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

  const name = (body.name || "").trim();
  const company = (body.company || "").trim();
  const email = (body.email || "").trim();
  const service = (body.service || "").trim();
  const timeline = (body.timeline || "").trim();
  const message = (body.message || "").trim();
  const locale = body.locale === "en" ? "en" : "id";

  const errors: string[] = [];
  if (!name) errors.push("name");
  if (!company) errors.push("company");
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

  const ticket = makeTicket();

  // Placeholder: connect to email/CRM/DB here for production.
  console.info("[RFQ] New request", {
    ticket,
    name,
    company,
    email,
    service,
    timeline,
    message,
    unitCount: body.unitCount,
    mode: body.mode,
    source: body.source,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({
    ok: true,
    ticket,
    message:
      locale === "en"
        ? `Thank you. Your request has been received with reference ${ticket}. Our team will follow up shortly.`
        : `Terima kasih. Permintaan Anda telah diterima dengan nomor referensi ${ticket}. Tim kami akan segera menindaklanjuti.`,
  });
}
