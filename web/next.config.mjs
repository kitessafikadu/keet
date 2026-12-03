const apiUrl = (process.env.NEXT_API_URL || process.env.BACKEND_URL || "http://localhost:5000").replace(/\/+$/, "")

/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["10.101.13.230"],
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
        destination: `${apiUrl}/auth/:path*`,
      },
      {
        source: "/api-backend/properties/:path*",
        destination: `${apiUrl}/properties/:path*`,
      },
      {
        source: "/api-backend/messages/:path*",
        destination: `${apiUrl}/messages/:path*`,
      },
      {
        source: "/api-backend/upload/:path*",
        destination: `${apiUrl}/upload/:path*`,
      },
      {
        source: "/api-backend/saved-properties/:path*",
        destination: `${apiUrl}/saved-properties/:path*`,
      },
      {
        source: "/api-backend/admin/:path*",
        destination: `${apiUrl}/admin/:path*`,
      },
      {
        source: "/api-backend/bookings/:path*",
        destination: `${apiUrl}/bookings/:path*`,
      },
      {
        source: "/uploads/:path*",
        destination: `${apiUrl}/uploads/:path*`,
      },
    ]
  },
}

export default nextConfig
