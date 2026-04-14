import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://aqtechservices.com.my";
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/portal/"] },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
