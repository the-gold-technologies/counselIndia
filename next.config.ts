import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/growthcourses",
        destination: "/growth-courses",
        permanent: true,
      },
      // Pages renamed to the URLs Google has indexed (Search Console, 2026-12-09)
      { source: "/faqs", destination: "/faq", permanent: true },
      { source: "/events", destination: "/event", permanent: true },
      { source: "/terms-and-conditions", destination: "/terms-condition", permanent: true },
    ];
  },
};

export default nextConfig;
