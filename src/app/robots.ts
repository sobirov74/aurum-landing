import type { MetadataRoute } from "next";
import { COMPANY_URL } from "@/constants/company";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${COMPANY_URL}/sitemap.xml`,
    host: COMPANY_URL,
  };
}
