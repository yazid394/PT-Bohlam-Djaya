import { NextResponse } from "next/server";
import { SERVICE_PACKAGES } from "@/data/packages";
import { getDb } from "@/lib/mongodb";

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
  botcheck?: unknown;
};

type RateBucket = { count: number; resetAt: number };

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const MAX_BODY_BYTES = 10_000;

const rateBuckets = new Map<string, RateBucket>();
let lastRateCleanup = 0;

const ALLOWED_SERVICES = new Set<string>([
  ...SERVICE_PACKAGES.flatMap((pkg) => [pkg.id, pkg.name, `${pkg.name} (${pkg.price})`]),
  "belum-yakin",
  "Belum yakin, butuh saran",
  "konsultasi",
  "Konsultasi",
]);

function isAllowedService(service: string) {
  if (ALLOWED_SERVICES.has(service)) return true;
  // Allow estimator-generated labels (dynamic price/name) while keeping input bounded.
  if (/^Estimasi Custom[:\s-].{0,120}$/i.test(service)) return true;
  return false;
}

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
  return existing.count > RATE_LIMIT_MAX;
}

function isJsonRequest(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  return contentType.toLowerCase().includes("application/json");
}

function hasValidOrigin(request: Request) {
  if (process.env.NODE_ENV !== "production") return true;
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!host) return false;
  try {
    const originUrl = new URL(origin);
    const allowedHosts = host
      .split(",")
      .map((h) => h.trim().toLowerCase())
      .filter(Boolean);
    return allowedHosts.includes(originUrl.host.toLowerCase());
  } catch {
    return false;
  }
}

function asTrimmedString(value: unknown, maxLen: number) {
  if (typeof value !== "string") return null;
  const cleaned = value
    .replace(/[\u0000-\u001F\u007F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.slice(0, maxLen);
}

function asRawMessage(value: unknown, maxLen: number) {
  if (typeof value !== "string") return null;
  const cleaned = value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]+/g, "")
    .replace(/\r\n?/g, "\n")
    .trim();
  return cleaned.slice(0, maxLen);
}

function isValidEmail(value: string) {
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

  // Reject unexpected non-string types for known fields (basic type confusion guard).
  for (const key of [
    "name",
    "company",
    "brand",
    "email",
    "service",
    "timeline",
    "message",
    "locale",
    "source",
    "website",
    "botcheck",
  ] as const) {
    const v = body[key];
    if (v !== undefined && typeof v !== "string" && typeof v !== "boolean") {
      return badRequest("Format data tidak valid.");
    }
  }

  // Honeypot: reject quietly (no mechanism detail).
  const honeypot = asTrimmedString(body.website, 200);
  const botcheck = body.botcheck === true || (typeof body.botcheck === "string" && body.botcheck.trim().length > 0 && body.botcheck !== "false");
  if (honeypot || botcheck) {
    return badRequest("Permintaan tidak dapat diproses.");
  }

  const name = asTrimmedString(body.name, 100) ?? "";
  const brand = asTrimmedString(body.brand ?? body.company, 100) ?? "";
  const email = asTrimmedString(body.email, 120) ?? "";
  const service = asTrimmedString(body.service, 120) ?? "";
  const message = asRawMessage(body.message, 2000) ?? "";
  const locale = body.locale === "en" ? "en" : "id";

  const fieldErrors: string[] = [];
  const messages: string[] = [];

  if (!name) {
    fieldErrors.push("name");
    messages.push(locale === "en" ? "Name is required." : "Nama lengkap wajib diisi.");
  }
  if (!email) {
    fieldErrors.push("email");
    messages.push(locale === "en" ? "Email is required." : "Email aktif wajib diisi.");
  } else if (!isValidEmail(email)) {
    fieldErrors.push("email");
    messages.push(locale === "en" ? "Email format is invalid." : "Format email tidak valid.");
  }
  if (!service || !isAllowedService(service)) {
    fieldErrors.push("service");
    messages.push(locale === "en" ? "Selected package is not recognized." : "Pilihan paket tidak dikenali.");
  }
  if (!message) {
    fieldErrors.push("message");
    messages.push(locale === "en" ? "Message is required." : "Pesan kebutuhan wajib diisi.");
  } else if (message.length < 10) {
    fieldErrors.push("message");
    messages.push(locale === "en" ? "Message must be at least 10 characters." : "Pesan minimal 10 karakter.");
  }

  if (fieldErrors.length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: messages[0] || (locale === "en" ? "Please check the form fields." : "Mohon periksa kembali isian formulir."),
        fields: fieldErrors,
      },
      { status: 400 }
    );
  }

  const ticketId = makeTicketId();

  // Simpan RFQ ke koleksi orders MongoDB agar langsung muncul di dashboard admin.
  if (process.env.MONGODB_URI) {
    try {
      const matchedPkg = SERVICE_PACKAGES.find(
        (pkg) =>
          pkg.id === service ||
          pkg.name === service ||
          `${pkg.name} (${pkg.price})` === service
      );
      const numericAmount = matchedPkg
        ? Number(matchedPkg.price.replace(/[^\d]/g, "")) || 0
        : 0;
      const db = await getDb();
      await db.collection("orders").insertOne({
        id: `ord-${Date.now()}`,
        orderNumber: ticketId,
        customerName: name,
        company: brand || "-",
        phone: "",
        email,
        packageId: matchedPkg?.id ?? "custom",
        packageName: matchedPkg?.name ?? service,
        amount: numericAmount,
        paymentStatus: "Belum Bayar",
        notes: message,
        createdAt: new Date().toISOString().slice(0, 10),
      });
    } catch (error) {
      console.error("[RFQ] MongoDB insert failed", error);
    }
  }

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
