/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Send www to the main domain so Google sees one site, not two.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.boilerroom.ai" }],
        destination: "https://boilerroom.ai/:path*",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
