import { createHmac } from "node:crypto";
import { getDb } from "./db";

/**
 * Rate limiter shared by every server instance (stored in MongoDB).
 * An in-memory counter does not work on Vercel: each instance has its own.
 *
 * One document per visitor per time window. The IP is hashed, never stored.
 */

type LimitDoc = { _id: string; count: number; expiresAt: Date };

const limits = () => getDb().collection<LimitDoc>("rate_limits");

let indexReady: Promise<unknown> | undefined;

/** Lets MongoDB delete old counters by itself. Created once per instance. */
function ensureIndex() {
  indexReady ??= limits()
    .createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 })
    .catch((error) => {
      indexReady = undefined;
      console.error("Could not create the rate limit index.", error);
    });

  return indexReady;
}

export function clientIp(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local"
  );
}

/** Counts this request. True when the caller went over `max` in the window. */
export async function isRateLimited(
  name: string,
  ip: string,
  { max, windowMs }: { max: number; windowMs: number }
) {
  const windowId = Math.floor(Date.now() / windowMs);
  const visitor = createHmac("sha256", process.env.BETTER_AUTH_SECRET || "")
    .update(ip)
    .digest("hex")
    .slice(0, 32);

  await ensureIndex();

  const doc = await limits().findOneAndUpdate(
    { _id: `${name}:${windowId}:${visitor}` },
    {
      $inc: { count: 1 },
      $setOnInsert: { expiresAt: new Date((windowId + 2) * windowMs) },
    },
    { upsert: true, returnDocument: "after" }
  );

  return (doc?.count ?? 1) > max;
}
