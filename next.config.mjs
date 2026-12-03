/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    // Only your Cloudinary images may go through the image optimizer.
    // (A wildcard host lets anyone use your site as a free image proxy,
    // which counts against your Vercel image-optimization quota.)
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
  experimental: {
    agentFeedback: true,
  },
  reactCompiler: true,
  turbopack: {
    // Pin the workspace root so Turbopack doesn't infer it from a stray
    // package-lock.json in a parent directory.
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;