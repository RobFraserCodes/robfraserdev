// Build the Velite content layer (content/**/*.mdx -> .velite) alongside Next.
// Runs once per `next dev` (in watch mode) or `next build`.
const isDev = process.argv.includes("dev")
const isBuild = process.argv.includes("build")
if (!process.env.VELITE_STARTED && (isDev || isBuild)) {
  process.env.VELITE_STARTED = "1"
  const { build } = await import("velite")
  await build({ watch: isDev, clean: !isDev })
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/education", destination: "/about", permanent: true },
      { source: "/services", destination: "/#solutions", permanent: true },
      { source: "/highlands", destination: "/#industries", permanent: true },
      { source: "/contact", destination: "/#review", permanent: true },
      { source: "/get-started", destination: "/#review", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
    ]
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
}

export default nextConfig
