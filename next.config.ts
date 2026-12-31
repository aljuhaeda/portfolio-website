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
  redirects: async () => [
    ...Object.entries(moved).map(([from, to]) => ({ source: `/work/${from}`, destination: `/work/${to}`, permanent: true })),
    { source: "/og", destination: "/img/share.jpg", permanent: true },
  ],
};

export default nextConfig;
