import type { MetadataRoute } from "next";
import { getProducts, getShopCategories } from "@/lib/data";

export const dynamic = "force-dynamic";

const SITE = "https://darimcosmetics.co.ke";

/** The list of pages Google reads, served at /sitemap.xml. Updates itself as products change. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products] = await Promise.all([getShopCategories(), getProducts()]);
  const fixed = ["", "/shop", "/about", "/contact", "/terms-and-conditions", "/terms-of-use", "/privacy-policy"];
  return [
    ...fixed.map((path) => ({ url: `${SITE}${path}`, changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.6 })),
    ...categories.map((c) => ({ url: `${SITE}/shop/${c.id}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...products.map((p) => ({ url: `${SITE}/shop/${p.category_id}/${p.id}`, changeFrequency: "weekly" as const, priority: 0.7 })),
  ];
}
