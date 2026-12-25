import { Suspense } from "react";
import Link from "next/link";
import { products } from "@/lib/products";
import { ProductDetailContent } from "./ProductDetailContent";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
	return products.map((product) => ({ slug: product.slug }));
}

export default function ProductDetailPage({ params }: PageProps) {
	return (
		<div className="min-h-full bg-[#f7fbfc] text-slate-900">
			<main>
				{/* Shared App Shell: URL-independent navigation, prefetched once for every product */}
				<section className="bg-[#083344] text-white">
					<div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
						<nav aria-label="مسار التنقل" className="text-sm text-teal-100/75">
							<Link href="/" className="transition hover:text-aqua">الرئيسية</Link>
							<span className="mx-2 text-teal-300/50">/</span>
							<Link href="/products" className="transition hover:text-aqua">منتجاتنا</Link>
							<span className="mx-2 text-teal-300/50">/</span>
							<span className="font-semibold text-white">تفاصيل المنتج</span>
						</nav>
						<Link href="/products" className="text-xs font-extrabold text-aqua transition hover:text-white">
							تصفح كل المنتجات
						</Link>
					</div>
				</section>

				<Suspense fallback={<ProductDetailFallback />}>
					<ProductDetailContent params={params} />
				</Suspense>
			</main>
		</div>
	);
}

function ProductDetailFallback() {
	return (
		<div aria-busy="true" aria-label="جاري تحميل تفاصيل المنتج">
			<section className="border-b border-slate-200 bg-white">
				<div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
					<div className="h-6 w-28 animate-pulse rounded-full bg-teal-100" />
					<div className="mt-5 h-10 w-full max-w-2xl animate-pulse rounded-xl bg-slate-200 sm:h-12" />
				</div>
			</section>

			<section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
				<div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
					<div className="lg:sticky lg:top-28">
						<div className="aspect-[3/4] w-full animate-pulse rounded-[2rem] bg-[#d9eef4]" />
						<div className="mt-5 h-40 animate-pulse rounded-[1.75rem] bg-white" />
					</div>
					<div className="space-y-4">
						<div className="h-8 w-full animate-pulse rounded-lg bg-slate-200" />
						<div className="h-8 w-4/5 animate-pulse rounded-lg bg-slate-200" />
						<div className="mt-8 h-64 animate-pulse rounded-[1.75rem] bg-white" />
					</div>
				</div>
			</section>
			<span className="sr-only">جاري تحميل تفاصيل المنتج</span>
		</div>
	);
}
