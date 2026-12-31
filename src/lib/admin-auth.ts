import crypto from "crypto";
import { cookies } from "next/headers";
import type { Db } from "mongodb";
import type { AdminSession } from "@/types/admin";

export const SESSION_COOKIE_NAME = "bdj_admin_session";
export const LOCKOUT_MAX_ATTEMPTS = 3;
export const LOCKOUT_DURATION_MS = 3 * 24 * 60 * 60 * 1000;
const SESSION_TTL_SECONDS = 7 * 24 * 60 * 60;

export type AdminUserDoc = {
  username: string;
  displayName: string;
  role: string;
  passwordHash: string;
  createdAt: string;
};

function getSessionSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (secret && secret.length >= 16) return secret;
  // Fallback sementara berbasis env agar build statis tidak gagal; wajib diatur di produksi.
  return crypto.createHash("sha256").update(process.env.MONGODB_URI || "dev-local-secret").digest("hex");
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(payloadB64)
    .digest("base64url");
}

export function createSessionToken(session: AdminSession): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = JSON.stringify({ ...session, exp });
  const payloadB64 = Buffer.from(payload, "utf8").toString("base64url");
  const signature = signPayload(payloadB64);
  return `${payloadB64}.${signature}`;
}

export function verifySessionToken(token: string | undefined): AdminSession | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  const expected = signPayload(payloadB64);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8")) as AdminSession & {
      exp?: number;
    };
    if (!parsed.username || !parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return {
      username: parsed.username,
      displayName: parsed.displayName,
      role: parsed.role,
      loggedInAt: parsed.loggedInAt,
    };
  } catch {
    return null;
  }
}

export async function getServerAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}

export async function ensureAdminUsersSeeded(db: Db) {
  const users = db.collection<AdminUserDoc>("admin_users");
  const count = await users.countDocuments();
  if (count > 0) return;

  const initialUsername = (process.env.ADMIN_INITIAL_USERNAME || "admin").trim().toLowerCase();
  const initialPassword = process.env.ADMIN_INITIAL_PASSWORD || "bohlam2026";

  await users.insertOne({
    username: initialUsername,
    displayName: "Super Administrator",
    role: "Super Admin",
    passwordHash: hashPassword(initialPassword),
    createdAt: new Date().toISOString(),
  });
}
