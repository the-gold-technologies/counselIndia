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
      // Old-site pages whose content lives elsewhere on this site
      { source: "/blog/:category", destination: "/blog?category=:category", permanent: true },
      { source: "/hiring-partner/:slug", destination: "/#hiring-partners", permanent: true },
      { source: "/personal-counselling", destination: "/counsellors-network", permanent: true },
      // The old site served every page under /index.php/… as well
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/index.php/:path*", destination: "/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
