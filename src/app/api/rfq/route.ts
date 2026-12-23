import { NextResponse } from "next/server";

type RFQPayload = {
  name?: string;
  company?: string;
  email?: string;
  service?: string;
  timeline?: string;
  message?: string;
  locale?: "id" | "en";
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: RFQPayload;

  try {
    body = (await request.json()) as RFQPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const errors: Record<string, string> = {};
  const name = body.name?.trim() || "";
  const company = body.company?.trim() || "";
  const email = body.email?.trim() || "";
  const service = body.service?.trim() || "";
  const message = body.message?.trim() || "";
  const locale = body.locale === "en" ? "en" : "id";

  if (!name) errors.name = "Required";
  if (!company) errors.company = "Required";
  if (!email) errors.email = "Required";
  else if (!isEmail(email)) errors.email = "Invalid email";
  if (!service) errors.service = "Required";
  if (!message) errors.message = "Required";
  else if (message.length < 10) errors.message = "Message too short";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: locale === "en" ? "Invalid data." : "Data tidak valid.",
        errors,
      },
      { status: 400 }
    );
  }

  // Placeholder: in production, forward to email/CRM/database and add spam protection.
  console.info("[RFQ] New request received (placeholder):", {
    name,
    company,
    email,
    service,
    timeline: body.timeline?.trim() || "",
    messageLength: message.length,
    locale,
  });

  return NextResponse.json({
    ok: true,
    message:
      locale === "en"
        ? "Your request has been received (placeholder). We will connect this endpoint to email/CRM in production."
        : "Permintaan penawaran berhasil diterima (placeholder). Endpoint ini akan dihubungkan ke email/CRM saat produksi.",
  });
}
