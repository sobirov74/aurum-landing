import type { MetadataRoute } from "next";
import { COMPANY_URL } from "@/constants/company";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: COMPANY_URL,
      lastModified: new Date("2026-06-11"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
