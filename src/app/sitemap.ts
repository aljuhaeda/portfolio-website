import type { MetadataRoute } from "next";
import { baseURL, paths } from "@/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `${baseURL}/${p}` }));
}
