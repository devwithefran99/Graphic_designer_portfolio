import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Everything the dashboard uploads goes into this folder
// (see /api/cloudinary-signature). We only ever delete from here.
const UPLOAD_FOLDER = "portfolio/";

/** True only for https images that live in YOUR Cloudinary account. */
export function isOwnCloudinaryUrl(value) {
  try {
    const url = new URL(String(value));

    return (
      url.protocol === "https:" &&
      url.hostname === "res.cloudinary.com" &&
      url.pathname.startsWith(`/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload/`)
    );
  } catch {
    return false;
  }
}

/**
 * https://res.cloudinary.com/<cloud>/image/upload/v123/portfolio/projects/abc.jpg
 *   -> "portfolio/projects/abc"
 */
export function publicIdFromUrl(value) {
  if (!isOwnCloudinaryUrl(value)) return null;

  const match = new URL(String(value)).pathname.match(
    /\/image\/upload\/(?:v\d+\/)?(.+)\.[a-z0-9]+$/i
  );

  let publicId = null;

  try {
    publicId = match ? decodeURIComponent(match[1]) : null;
  } catch {
    // Malformed % sequence: not one of our uploads.
  }

  return publicId && publicId.startsWith(UPLOAD_FOLDER) ? publicId : null;
}

/** Delete images from Cloudinary. Never throws: a failed cleanup must not break a save. */
export async function destroyCloudinaryImages(urls) {
  const publicIds = [
    ...new Set(urls.map(publicIdFromUrl).filter(Boolean)),
  ];

  await Promise.allSettled(
    publicIds.map((publicId) =>
      cloudinary.uploader.destroy(publicId, { invalidate: true })
    )
  );
}