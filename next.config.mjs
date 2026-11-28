/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/menu.pdf",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/attractions",
        destination: "/explore",
        permanent: true,
      },
      {
        source: "/attractions.html",
        destination: "/explore",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/story",
        permanent: true,
      },
      {
        source: "/about-us",
        destination: "/story",
        permanent: true,
      },
      {
        source: "/our-story",
        destination: "/story",
        permanent: true,
      },
      {
        source: "/directions",
        destination: "/visit",
        permanent: true,
      },
      {
        source: "/hours",
        destination: "/visit",
        permanent: true,
      },
      {
        source: "/flavors.html",
        destination: "/flavors",
        permanent: true,
      },
      {
        source: "/ice-cream",
        destination: "/flavors",
        permanent: true,
      },
      {
        source: "/cakes.html",
        destination: "/cakes",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
