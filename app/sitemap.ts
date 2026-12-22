import type { MetadataRoute } from "next";
import { origin, publicPages, publicUrl } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return origin ? publicPages.map(({ path }) => ({ url: publicUrl(path) })) : [];
}
