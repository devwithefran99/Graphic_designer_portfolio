import Image from "next/image";
import { isOptimizableImage, toDisplayableImage } from "@/lib/images";

/**
 * Renders a project image with `next/image` when the source is allowed by
 * `next.config.mjs`, and with a plain `<img>` otherwise. This keeps legacy or
 * externally hosted URLs (Google Drive, etc.) from crashing the page with
 * "Invalid src prop ... hostname is not configured".
 */
export default function ProjectImage({
  src,
  alt,
  fill = false,
  sizes,
  className = "",
  style,
  priority = false,
  width,
  height,
}) {
  const resolved = toDisplayableImage(src);

  if (!resolved) return null;

  if (isOptimizableImage(resolved)) {
    return (
      <Image
        src={resolved}
        alt={alt}
        fill={fill}
        sizes={sizes}
        className={className}
        style={style}
        priority={priority}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
      />
    );
  }

  const common = {
    src: resolved,
    loading: priority ? "eager" : "lazy",
    decoding: "async",
  };

  if (fill) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        {...common}
        alt={alt}
        className={`absolute inset-0 h-full w-full ${className}`}
        style={style}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...common}
      alt={alt}
      width={width || undefined}
      height={height || undefined}
      className={className}
      style={style}
    />
  );
}
