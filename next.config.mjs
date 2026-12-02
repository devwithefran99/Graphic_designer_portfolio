/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    // Admins can paste any https image URL from the dashboard.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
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
