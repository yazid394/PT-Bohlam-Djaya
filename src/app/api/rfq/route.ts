import { NextResponse } from "next/server";

export const runtime = "nodejs";

type RFQPayload = {
  name?: unknown;
  company?: unknown;
  brand?: unknown;
  email?: unknown;
  service?: unknown;
  timeline?: unknown;
  message?: unknown;
  locale?: unknown;
  source?: unknown;
  website?: unknown; // honeypot
};

type RateBucket = { count: number; resetAt: number };

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const MAX_BODY_BYTES = 10_000;

const rateBuckets = new Map<string, RateBucket>();
let lastRateCleanup = 0;

const ALLOWED_SERVICES = new Set<string>([
  "Paket Hemat (Rp799.000)",
  "Paket Bisnis (Rp2.499.000)",
  "Paket Custom (Mulai Rp4.500.000)",
  "Paket Maintenance (Rp350.000)",
  "Belum yakin, butuh saran",
  // Accept raw IDs for compatibility
  "hemat",
  "bisnis",
  "custom",
  "maintenance",
  "belum-yakin",
]);

function getClientIp(request: Request) {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first.slice(0, 100);
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 100);
  return "unknown";
}

function cleanupRateBuckets(now: number) {
  if (now - lastRateCleanup < RATE_LIMIT_WINDOW_MS) return;
  lastRateCleanup = now;
  for (const [key, bucket] of rateBuckets) {
    if (bucket.resetAt <= now) rateBuckets.delete(key);
  }
}

function isRateLimited(ip: string) {
  const now = Date.now();
  cleanupRateBuckets(now);
  const existing = rateBuckets.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  existing.count += 1;
  if (existing.count > RATE_LIMIT_MAX) return true;
  return false;
}

function isJsonRequest(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  return contentType.toLowerCase().includes("application/json");
}

function hasValidOrigin(request: Request) {
  // In production, if Origin is present it must match the request host.
  if (process.env.NODE_ENV !== "production") return true;
  const origin = request.headers.get("origin");
  if (!origin) return true; // same-origin/non-browser requests may omit Origin
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!host) return false;
  try {
    const originUrl = new URL(origin);
    // host may contain port; origin.host also contains port when present
    const allowedHosts = host.split(",").map((h) => h.trim().toLowerCase()).filter(Boolean);
    return allowedHosts.includes(originUrl.host.toLowerCase());
  } catch {
    return false;
  }
}

function asTrimmedString(value: unknown, maxLen: number) {
  if (typeof value !== "string") return null;
  // Remove control chars (incl. CR/LF) to prevent header/log injection, then trim/collapse spaces.
  const cleaned = value
    .replace(/[\u0000-\u001F\u007F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.slice(0, maxLen);
}

function asRawMessage(value: unknown, maxLen: number) {
  if (typeof value !== "string") return null;
  // Preserve line breaks in message but strip other control chars.
  const cleaned = value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]+/g, "")
    .replace(/\r\n?/g, "\n")
    .trim();
  return cleaned.slice(0, maxLen);
}

function isValidEmail(value: string) {
  // Strict, safe email check (no spaces/newlines; reasonable chars only).
  return /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/.test(
    value
  );
}

function makeTicketId() {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `BDJ-${year}-${rand}`;
}

function badRequest(message: string, fields?: string[]) {
  return NextResponse.json(
    { ok: false, message, ...(fields ? { fields } : {}) },
    { status: 400 }
  );
}

export async function POST(request: Request) {
  if (!isJsonRequest(request)) {
    return NextResponse.json(
      { ok: false, message: "Format permintaan tidak valid." },
      { status: 415 }
    );
  }

  const contentLength = request.headers.get("content-length");
  if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, message: "Permintaan terlalu besar." },
      { status: 413 }
    );
  }

  if (!hasValidOrigin(request)) {
    return NextResponse.json(
      { ok: false, message: "Permintaan tidak diizinkan." },
      { status: 403 }
    );
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        message: "Terlalu banyak permintaan. Silakan coba lagi beberapa menit lagi.",
      },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, message: "Permintaan terlalu besar." },
        { status: 413 }
      );
    }
    rawBody = JSON.parse(text) as unknown;
  } catch {
    return badRequest("Format data tidak valid.");
  }

  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return badRequest("Format data tidak valid.");
  }

  const body = rawBody as RFQPayload;

  // Reject unexpected non-string types for known fields (basic prototype pollution / type confusion guard).
  for (const key of ["name", "company", "brand", "email", "service", "timeline", "message", "locale", "source", "website"] as const) {
    const v = body[key];
    if (v !== undefined && typeof v !== "string") {
      return badRequest("Format data tidak valid.");
    }
  }

  // Honeypot: reject quietly (no mechanism detail).
  const honeypot = asTrimmedString(body.website, 200);
  if (honeypot) {
    return badRequest("Permintaan tidak dapat diproses.");
  }

  const name = asTrimmedString(body.name, 100) ?? "";
  const brand = asTrimmedString(body.brand ?? body.company, 100) ?? "";
  const email = asTrimmedString(body.email, 120) ?? "";
  const service = asTrimmedString(body.service, 120) ?? "";
  const message = asRawMessage(body.message, 2000) ?? "";
  const locale = body.locale === "en" ? "en" : "id";

  const errors: string[] = [];
  if (!name) errors.push("name");
  if (!email || !isValidEmail(email)) errors.push("email");
  if (!service || !ALLOWED_SERVICES.has(service)) errors.push("service");
  if (!message || message.length < 10) errors.push("message");

  // brand is optional; no error when empty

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
      { status: 400 }
    );
  }

  const ticketId = makeTicketId();

  // Do not log raw PII. Only minimal operational log.
  console.info("[RFQ] validated", { ticketId, hasBrand: Boolean(brand), locale });

  return NextResponse.json({
    ok: true,
    ticketId,
    message:
      locale === "en"
        ? `Thank you. Your request has been validated with reference ${ticketId}.`
        : `Terima kasih. Permintaan Anda telah divalidasi dengan nomor referensi ${ticketId}.`,
  });
}
