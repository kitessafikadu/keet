/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: "/auth/:path*",
        destination: "http://localhost:5000/auth/:path*",
      },
      {
        source: "/properties/:path*",
        destination: "http://localhost:5000/properties/:path*",
      },
      {
        source: "/messages/:path*",
        destination: "http://localhost:5000/messages/:path*",
      },
    ]
  },
}

export default nextConfig
