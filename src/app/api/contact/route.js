import { after, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { getDb } from "@/lib/db";
import { sendMessageAlert } from "@/lib/mail";

// Simple in-memory guard for local use. On Vercel, put a proper rate limiter
// (e.g. Upstash) in front of this route.
const attempts = new Map();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

const MAX_LENGTH = { name: 120, email: 160, projectType: 60, message: 5000 };

function isRateLimited(ip) {
  const now = Date.now();
  const entry = attempts.get(ip);

  if (!entry || entry.reset < now) {
    attempts.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

export async function POST(request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages. Please try again in a minute." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Hidden honeypot field: bots fill it, humans never see it.
    if (body.company) {
      return NextResponse.json({ ok: true });
    }

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const message = String(body.message || "").trim();
    const projectType = String(body.projectType || "").trim();

    if (!name || !email || message.length < 10) {
      return NextResponse.json(
        { error: "Please fill in your name, email and message." },
        { status: 400 }
      );
    }

    if (
      name.length > MAX_LENGTH.name ||
      email.length > MAX_LENGTH.email ||
      projectType.length > MAX_LENGTH.projectType ||
      message.length > MAX_LENGTH.message
    ) {
      return NextResponse.json(
        {
          error: `That is too long. Please keep the message under ${MAX_LENGTH.message} characters.`,
        },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    await getDb()
      .collection("messages")
      .insertOne({
        _id: randomUUID(),
        name,
        email,
        projectType,
        message,
        read: false,
        archived: false,
        createdAt: new Date(),
      });

    // Runs after the visitor gets their answer, so a slow or failing mail
    // server never affects the form.
    after(() => sendMessageAlert({ name, email, projectType, message }));

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Could not send your message right now." },
      { status: 500 }
    );
  }
}
