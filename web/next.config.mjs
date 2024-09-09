/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["10.101.13.230"],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
    ]
  },
  async rewrites() {
    return [
      {
        source: "/api-backend/auth/:path*",
        destination: "http://localhost:5000/auth/:path*",
      },
      {
        source: "/api-backend/properties/:path*",
        destination: "http://localhost:5000/properties/:path*",
      },
      {
        source: "/api-backend/messages/:path*",
        destination: "http://localhost:5000/messages/:path*",
      },
      {
        source: "/api-backend/upload/:path*",
        destination: "http://localhost:5000/upload/:path*",
      },
      {
        source: "/api-backend/saved-properties/:path*",
        destination: "http://localhost:5000/saved-properties/:path*",
      },
      {
        source: "/api-backend/admin/:path*",
        destination: "http://localhost:5000/admin/:path*",
      },
      {
        source: "/uploads/:path*",
        destination: "http://localhost:5000/uploads/:path*",
      },
    ]
  },
}

export default nextConfig
