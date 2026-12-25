import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import { site } from "@/lib/site";
import { PhoneIcon } from "@/components/icons";

export function ProductsSection() {
	return (
		<section id="products" className="scroll-mt-24 bg-white py-16 sm:py-20">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<div className="flex flex-wrap items-end justify-between gap-6">
					<div>
						<p className="section-label">
							<span className="h-2 w-2 rounded-full bg-teal-600" />
							منتجاتنا
						</p>
						<h2 className="section-title">أجهزة وفلاتر تناسب كل بيت ومياهه</h2>
					</div>
					<Link
						href="/products"
						className="inline-flex items-center gap-1.5 text-sm font-extrabold text-teal-800 transition hover:text-teal-950"
					>
						شوف كل المنتجات
						<svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
							<path d="M19 12H5M11 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
						</svg>
					</Link>
				</div>

				<div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
					{products.map((product, index) => (
						<article
							key={product.slug}
							className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
						>
							<Link
								href={`/products/${product.slug}`}
								className="relative block bg-gradient-to-b from-[#eaf6fa] to-[#d9eef4] p-3 pb-0"
								aria-label={product.title}
							>
								<span className="absolute right-5 top-5 z-10 rounded-full bg-[#083344]/90 px-3.5 py-1 text-xs font-extrabold text-white backdrop-blur">
									{product.badge}
								</span>
								<Image
									src={product.image}
									alt={product.imageAlt}
									width={product.width}
									height={product.height}
									loading="lazy"
									className="mx-auto h-auto w-full rounded-t-2xl object-contain"
								/>
							</Link>

							<div className="flex flex-1 flex-col p-5">
								<div className="flex items-center gap-2">
									<span className="text-xs font-extrabold text-teal-700">0{index + 1}</span>
									<span className="h-px flex-1 bg-slate-200" />
								</div>
								<h3 className="mt-2.5 text-lg font-extrabold leading-7 text-slate-900">
									<Link href={`/products/${product.slug}`} className="transition hover:text-teal-800">
										{product.title}
									</Link>
								</h3>
								<p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{product.summary}</p>

								<div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
									<Link
										href={`/products/${product.slug}`}
										className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-xs font-extrabold text-teal-800 transition hover:bg-teal-100"
									>
										التفاصيل الكاملة
										<svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
											<path d="M19 12H5M11 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
										</svg>
									</Link>
									<a
										href={`tel:${site.phoneIntl}`}
										aria-label={`اطلب ${product.title}`}
										className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-800 text-white transition hover:bg-teal-900"
									>
										<PhoneIcon className="h-4 w-4" />
									</a>
								</div>
							</div>
						</article>
					))}
				</div>

				<div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[1.5rem] bg-[#083344] px-6 py-6 text-white sm:flex-row sm:items-center sm:px-8">
					<div>
						<p className="text-base font-bold">مش متأكد أنهي فلتر يناسبك؟</p>
						<p className="mt-1 text-sm text-teal-100/80">كلمنا وهنساعدك تختار بعد تحليل المياه مجاناً.</p>
					</div>
					<a
						href={`tel:${site.phoneIntl}`}
						className="inline-flex items-center gap-2 rounded-full bg-aqua px-6 py-3 text-sm font-extrabold text-[#083344] transition hover:bg-[#5ee6d5]"
					>
						<PhoneIcon className="h-4 w-4" />
						<span dir="ltr">{site.phone}</span>
					</a>
				</div>
			</div>
		</section>
	);
}
