
import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { requireAdmin } from "@/lib/session";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Folders the dashboard is allowed to upload into.
const ALLOWED_FOLDERS = new Set(["portfolio/projects", "portfolio/clients"]);

export async function POST(request) {
  try {
    await requireAdmin();

    let folder = "portfolio/projects";

    try {
      const body = await request.json();
      if (ALLOWED_FOLDERS.has(body?.folder)) folder = body.folder;
    } catch {
      // Older forms post no body — keep the default folder.
    }

    const timestamp = Math.round(Date.now() / 1000);

    const signature = cloudinary.utils.api_sign_request(
      { timestamp, folder },
      process.env.CLOUDINARY_API_SECRET
    );

    return NextResponse.json({
      timestamp,
      signature,
      folder,
      apiKey: process.env.CLOUDINARY_API_KEY,
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    });
  } catch {
    return NextResponse.json(
      { error: "Unauthorized or upload configuration error." },
      { status: 401 }
    );
  }
}
