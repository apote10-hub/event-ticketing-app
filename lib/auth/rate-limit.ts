import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";

const EMAIL_LIMIT = 10;
const IP_LIMIT = 30;
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

async function rateLimitKeys(email: string) {
  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-real-ip") ??
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  const secret = process.env.AUTH_SECRET;

  if (!secret) {
    throw new Error("AUTH_SECRET must be set to use authentication.");
  }

  const digest = (kind: string, value: string) =>
    createHmac("sha256", secret)
      .update(`${kind}:${value}`)
      .digest("hex");

  return {
    email: digest("email", email),
    ip: digest("ip", ip),
  };
}

async function countFor(key: string): Promise<number> {
  const rows = await prisma.$queryRaw<{ attempts: number }[]>`
    SELECT "attempts"
    FROM "LoginRateLimit"
    WHERE "key" = ${key}
      AND "windowStartedAt" > NOW() - INTERVAL '15 minutes'
  `;
  return rows[0]?.attempts ?? 0;
}

export async function isLoginRateLimited(email: string): Promise<boolean> {
  const keys = await rateLimitKeys(email);
  const [emailAttempts, ipAttempts] = await Promise.all([
    countFor(keys.email),
    countFor(keys.ip),
  ]);

  return emailAttempts >= EMAIL_LIMIT || ipAttempts >= IP_LIMIT;
}

function increment(key: string) {
  return prisma.$executeRaw`
    INSERT INTO "LoginRateLimit" ("key", "attempts", "windowStartedAt")
    VALUES (${key}, 1, NOW())
    ON CONFLICT ("key") DO UPDATE SET
      "attempts" = CASE
        WHEN "LoginRateLimit"."windowStartedAt" <= NOW() - INTERVAL '15 minutes'
          THEN 1
        ELSE "LoginRateLimit"."attempts" + 1
      END,
      "windowStartedAt" = CASE
        WHEN "LoginRateLimit"."windowStartedAt" <= NOW() - INTERVAL '15 minutes'
          THEN NOW()
        ELSE "LoginRateLimit"."windowStartedAt"
      END
  `;
}

export async function recordLoginFailure(email: string): Promise<void> {
  const keys = await rateLimitKeys(email);
  await prisma.$transaction([
    increment(keys.email),
    increment(keys.ip),
    prisma.loginRateLimit.deleteMany({
      where: { windowStartedAt: { lt: new Date(Date.now() - ONE_DAY_MS) } },
    }),
  ]);
}

export async function clearLoginFailure(email: string): Promise<void> {
  const keys = await rateLimitKeys(email);
  await prisma.loginRateLimit.deleteMany({ where: { key: keys.email } });
}
