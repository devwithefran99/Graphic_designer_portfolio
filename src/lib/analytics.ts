import { createHmac } from "node:crypto";
import { getDb } from "./db";

/**
 * Small first-party visitor counter: no cookies, no third-party script.
 *
 * One document per visitor per day, with `_id` = "2026-12-26:<hash>".
 * The hash is made from IP + browser + date with a server secret, so the IP is
 * never stored and the same person can't be followed from one day to the next.
 */

export const TIME_ZONE = "Asia/Dhaka";
export const HISTORY_DAYS = 30;

export type DayStats = { day: string; visitors: number; views: number };

export type VisitorStats = {
  /** Oldest first, today last. Days without visits are included as 0. */
  days: DayStats[];
  /** First day that was ever counted, or null when nothing is recorded yet. */
  since: string | null;
};

type VisitDoc = { _id: string; day: string; views: number; createdAt: Date };

const visits = () => getDb().collection<VisitDoc>("visits");

/** Today's date in Bangladesh, as YYYY-MM-DD. */
function today() {
  return new Date().toLocaleDateString("en-CA", { timeZone: TIME_ZONE });
}

function addDays(day: string, amount: number) {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + amount);
  return date.toISOString().slice(0, 10);
}

export async function recordVisit(ip: string, userAgent: string) {
  const secret = process.env.BETTER_AUTH_SECRET;

  if (!secret) throw new Error("BETTER_AUTH_SECRET is missing.");

  const day = today();
  const visitor = createHmac("sha256", secret)
    .update(`${day}|${ip}|${userAgent}`)
    .digest("hex")
    .slice(0, 32);

  await visits().updateOne(
    { _id: `${day}:${visitor}` },
    { $inc: { views: 1 }, $setOnInsert: { day, createdAt: new Date() } },
    { upsert: true }
  );
}

/** Dashboard: the last 30 days, or null when the numbers can't be loaded. */
export async function getVisitorStats(): Promise<VisitorStats | null> {
  try {
    const last = today();
    const first = addDays(last, 1 - HISTORY_DAYS);

    const [rows, oldest] = await Promise.all([
      visits()
        .aggregate<{ _id: string; visitors: number; views: number }>([
          // _id starts with the day, so this uses the built-in index.
          { $match: { _id: { $gte: first } } },
          {
            $group: {
              _id: "$day",
              visitors: { $sum: 1 },
              views: { $sum: "$views" },
            },
          },
        ])
        .toArray(),
      visits().find({}).sort({ _id: 1 }).limit(1).next(),
    ]);

    const byDay = new Map(rows.map((row) => [row._id, row]));

    return {
      since: oldest?.day ?? null,
      days: Array.from({ length: HISTORY_DAYS }, (_, index) => {
        const day = addDays(first, index);
        const row = byDay.get(day);

        return { day, visitors: row?.visitors ?? 0, views: row?.views ?? 0 };
      }),
    };
  } catch (error) {
    console.error("Could not load visitor stats.", error);
    return null;
  }
}
