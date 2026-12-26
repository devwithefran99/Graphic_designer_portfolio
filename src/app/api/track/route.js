import { getSessionCookie } from "better-auth/cookies";
import { recordVisit } from "@/lib/analytics";
import { clientIp, isRateLimited } from "@/lib/rate-limit";

const BOTS =
  /bot|crawl|spider|slurp|preview|lighthouse|headless|facebookexternalhit|whatsapp|monitor|curl|wget|python|axios|node/i;

const LIMIT = { max: 30, windowMs: 60_000 };

const done = () => new Response(null, { status: 204 });

/** Counts one page view. Always answers 204: visitors never see a problem. */
export async function POST(request) {
  const userAgent = (request.headers.get("user-agent") || "").slice(0, 400);
  const site = request.headers.get("sec-fetch-site");

  if (!userAgent || BOTS.test(userAgent)) return done();
  if (site && site !== "same-origin") return done();

  // Only admins have accounts, so a session cookie means it's your own visit.
  if (getSessionCookie(request)) return done();

  const ip = clientIp(request);

  try {
    // Stops a script from filling the database with fake visits.
    if (await isRateLimited("track", ip, LIMIT)) return done();

    await recordVisit(ip, userAgent);
  } catch (error) {
    console.error("Could not record a visit.", error);
  }

  return done();
}
