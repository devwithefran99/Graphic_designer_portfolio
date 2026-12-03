/**
 * Image URL helpers for project media.
 *
 * Project images are normally uploaded to Cloudinary from the dashboard, but
 * older records may point at other hosts (e.g. Google Drive share links).
 * `next/image` throws for any remote host that is not in `next.config.mjs`,
 * so callers should only send optimizable URLs to it and fall back to a plain
 * `<img>` for everything else.
 */

const OPTIMIZABLE_HOSTS = new Set(["res.cloudinary.com"]);

/** True when `next/image` can optimize this source (local or Cloudinary). */
export function isOptimizableImage(src) {
  if (typeof src !== "string" || !src) return false;
  if (src.startsWith("//")) return false; // protocol-relative, not local
  if (src.startsWith("/")) return true;

  try {
    const url = new URL(src);
    return url.protocol === "https:" && OPTIMIZABLE_HOSTS.has(url.hostname);
  } catch {
    return false;
  }
}

/**
 * Turns Google Drive share links into direct image URLs. Drive's `/file/d/ID`
 * pages return HTML, but `lh3.googleusercontent.com/d/ID` serves the file
 * itself when the file is shared publicly.
 */
export function toDisplayableImage(src) {
  if (typeof src !== "string" || !src.trim()) return "";

  try {
    const url = new URL(src);

    if (url.hostname === "drive.google.com" || url.hostname === "docs.google.com") {
      const id =
        url.pathname.match(/\/file\/d\/([^/]+)/)?.[1] ??
        url.pathname.match(/\/d\/([^/]+)/)?.[1] ??
        url.searchParams.get("id");

      if (id) return `https://lh3.googleusercontent.com/d/${id}`;
    }
  } catch {
    // Not an absolute URL (or a relative path) — return it unchanged.
  }

  return src;
}
