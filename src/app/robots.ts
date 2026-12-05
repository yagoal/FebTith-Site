import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.GITHUB_PAGES === "true"
    ? "https://yagoal.github.io/FebTith-Site"
    : "https://febtith.com.br")
).replace(/\/+$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/lore/"],
        disallow: ["/design-system/"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
