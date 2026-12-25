import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
	title: "فلاتر وأجهزة تنقية المياه",
	description:
		"استعرض كل فلاتر وأجهزة أكوا زمزم: أكوا تورك 7 و5 مراحل، أكوا براند 7 مراحل RO، فلتر جامبو 20 بوصة، قارورة المبرد، وفلتر الغسالة والسخان. تركيب وصيانة في كل محافظات مصر.",
	alternates: { canonical: "/products" },
	openGraph: {
		title: "فلاتر وأجهزة تنقية المياه | أكوا زمزم",
		description: "كل أجهزة وفلاتر أكوا زمزم مع الشرح التفصيلي والتركيب في كل محافظات مصر.",
		url: "/products",
		images: [site.ogImage],
	},
};

export default function ProductsPage() {
	const jsonLd = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "ItemList",
				name: "فلاتر وأجهزة أكوا زمزم",
				itemListElement: products.map((product, index) => ({
					"@type": "ListItem",
					position: index + 1,
					name: product.title,
					url: `${site.url}/products/${product.slug}`,
					image: `${site.url}${product.image}`,
				})),
			},
			{
				"@type": "BreadcrumbList",
				itemListElement: [
					{ "@type": "ListItem", position: 1, name: "الرئيسية", item: site.url },
					{ "@type": "ListItem", position: 2, name: "منتجاتنا", item: `${site.url}/products` },
				],
			},
		],
	};

	return (
		<div className="min-h-full bg-[#f7fbfc] text-slate-900">
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

			<main>
			<section className="relative overflow-hidden bg-[#083344] text-white">
				<div className="absolute inset-0" aria-hidden="true">
					<div className="absolute -top-24 left-[-10%] h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />
					<div className="absolute bottom-0 right-[-5%] h-80 w-80 rounded-full bg-teal-300/10 blur-3xl" />
				</div>

				<div className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-8">
					<nav aria-label="مسار التنقل" className="text-sm text-teal-100/75">
						<Link href="/" className="transition hover:text-aqua">الرئيسية</Link>
						<span className="mx-2 text-teal-300/50">/</span>
						<span className="font-semibold text-white">منتجاتنا</span>
					</nav>

					<p className="section-label mt-8 border-white/15 bg-white/10 text-teal-50">
						<span className="h-2 w-2 rounded-full bg-aqua" />
						كتالوج أكوا زمزم
					</p>
					<h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
						فلاتر وأجهزة تنقية المياه
					</h1>
					<p className="mt-5 max-w-2xl text-lg leading-9 text-teal-50/85">
						اختار الجهاز المناسب لبيتك من {products.length} أجهزة وفلاتر، واطلع على الشرح التفصيلي لكل مرحلة قبل الطلب. التركيب والصيانة متاحين في كل محافظات مصر.
					</p>
				</div>

				<div aria-hidden="true" className="relative h-12 overflow-hidden sm:h-16">
					<svg viewBox="0 0 1440 120" className="absolute bottom-0 h-full w-full" preserveAspectRatio="none">
						<path fill="#f7fbfc" d="M0,64 C180,108 340,26 560,52 C780,78 980,116 1200,84 C1320,68 1390,54 1440,48 L1440,120 L0,120 Z" />
					</svg>
				</div>
			</section>

			<section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
				<h2 className="sr-only">قائمة فلاتر وأجهزة أكوا زمزم</h2>
				<div className="grid items-start gap-6 md:grid-cols-2 xl:grid-cols-3">
					{products.map((product) => (
						<ProductCard key={product.slug} product={product} />
					))}
				</div>
			</section>
			</main>
		</div>
	);
}
