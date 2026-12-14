import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { journalStories } from "@/data/journal";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/shop", "/journal"].map((path) => ({ url: `${SITE_URL}${path}` }));
  return [
    ...staticRoutes,
    ...products.map((product) => ({ url: `${SITE_URL}/products/${product.slug}` })),
    ...journalStories.map((story) => ({ url: `${SITE_URL}/journal/${story.slug}` })),
  ];
}
