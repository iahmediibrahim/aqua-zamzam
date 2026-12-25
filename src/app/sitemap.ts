import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{
			url: site.url,
			lastModified: "2026-03-01",
			changeFrequency: "weekly",
			priority: 1,
		},
		{
			url: `${site.url}/products`,
			lastModified: "2026-12-25",
			changeFrequency: "weekly",
			priority: 0.9,
		},
		...products.map((product) => ({
			url: `${site.url}/products/${product.slug}`,
			lastModified: "2026-12-25",
			changeFrequency: "monthly" as const,
			priority: 0.8,
		})),
	];
}
