import type { NextConfig } from "next";

// Addresses of the previous design, still out there in search results and shared links.
export const moved: Record<string, string> = {
  "alfa-salam-kost-property-management": "alfa-salam-kost",
  "bankruptwatch-bankruptcy-risk-prediction": "bankruptwatch",
  "breastinsight-ultrasound-image-classifier": "breastinsight",
  "indonewsclassifier-indonesian-news-text-classification": "indonewsclassifier",
  "klasifikasisentimentwitter-hate-speech-classifier": "klasifikasisentimentwitter",
  "laundrygis-laundry-shop-map-dashboard": "laundrygis",
  "muslimall-prayer-companion": "muslimall",
  "shortestpathapp-pathfinding-desktop-tool": "shortestpathapp",
};

const nextConfig: NextConfig = {
  // No framing by other sites, no MIME sniffing. No URL leak to other origins.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "same-origin" },
        ],
      },
    ];
  },
  redirects: async () => [
    ...Object.entries(moved).map(([from, to]) => ({ source: `/work/${from}`, destination: `/work/${to}`, permanent: true })),
    { source: "/og", destination: "/img/share.jpg", permanent: true },
  ],
};

export default nextConfig;
