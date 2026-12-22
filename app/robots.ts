import type { MetadataRoute } from "next";
import { origin, publicUrl } from "./seo";

export default function robots(): MetadataRoute.Robots {
  if (!origin) {
    // Let search engines read the noindex response while excluding other preview crawlers.
    return { rules: [
      { userAgent: ["Googlebot", "Bingbot"], allow: "/" },
      { userAgent: "*", disallow: "/" },
    ] };
  }
  return {
    rules: [
      { userAgent: ["GPTBot", "Google-Extended", "ClaudeBot"], disallow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: publicUrl("/sitemap.xml"),
  };
}
