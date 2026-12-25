import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckIcon, LocationIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function ProductDetailContent({ params }: Props) {
	const { slug } = await params;
	const product = products.find((item) => item.slug === slug);
	if (!product) notFound();

	const related = products.filter((item) => item.slug !== product.slug).slice(0, 3);

	const jsonLd = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Product",
				name: product.title,
				description: product.intro,
				image: `${site.url}${product.image}`,
				brand: { "@type": "Brand", name: site.name },
				category: "فلاتر مياه",
				seller: { "@id": `${site.url}/#business` },
			},
			{
				"@type": "LocalBusiness",
				"@id": `${site.url}/#business`,
				name: site.legalName,
				url: site.url,
				telephone: site.phoneIntl,
				image: `${site.url}/og-image.png`,
				address: {
					"@type": "PostalAddress",
					streetAddress: site.address.street,
					addressLocality: site.address.city,
					addressRegion: site.address.region,
					addressCountry: site.address.countryCode,
				},
				areaServed: "EG",
			},
			{
				"@type": "BreadcrumbList",
				itemListElement: [
					{ "@type": "ListItem", position: 1, name: "الرئيسية", item: site.url },
					{ "@type": "ListItem", position: 2, name: "منتجاتنا", item: `${site.url}/products` },
					{ "@type": "ListItem", position: 3, name: product.title, item: `${site.url}/products/${product.slug}` },
				],
			},
		],
	};

	return (
		<>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

			{/* Product heading */}
			<section className="border-b border-slate-200 bg-white">
				<div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
					<div className="flex flex-wrap items-center gap-2">
						<span className="rounded-full bg-aqua px-4 py-1 text-xs font-extrabold text-[#083344]">
							{product.badge}
						</span>
						{product.certification && (
							<span className="rounded-full border border-teal-200 bg-teal-50 px-4 py-1 text-xs font-bold text-teal-800">
								{product.certification}
							</span>
						)}
					</div>

					<h1 className="mt-5 max-w-4xl text-3xl font-extrabold leading-tight text-[#083344] sm:text-4xl lg:text-5xl">
						{product.title}
					</h1>
				</div>
			</section>

			<section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
				<div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
					{/* Product image + ordering card */}
					<div className="lg:sticky lg:top-28">
						<div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-b from-[#eaf6fa] to-[#d9eef4] p-4 shadow-sm">
							<Image
								src={product.image}
								alt={product.imageAlt}
								width={product.width}
								height={product.height}
								priority
								className="mx-auto h-auto w-full rounded-[1.5rem] object-contain"
							/>
						</div>

						<div className="mt-5 rounded-[1.75rem] border border-teal-100 bg-white p-6 shadow-sm">
							<p className="text-lg font-extrabold text-slate-900">جاهز تطلبه؟</p>
							<p className="mt-1 text-sm leading-7 text-slate-600">
								كلمنا أو ابعتلنا على واتساب وهنحددلك موعد التركيب المناسب.
							</p>
							<div className="mt-5 flex flex-wrap gap-2">
								<a
									href={`tel:${site.phoneIntl}`}
									className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-aqua px-5 py-3.5 text-sm font-extrabold text-[#083344] transition hover:bg-[#5ee6d5]"
								>
									<PhoneIcon className="h-4 w-4" />
									<span>{product.ctaLabel ?? "اطلب دلوقتي"}</span>
									<span dir="ltr">{site.phone}</span>
								</a>
								<a
									href={site.whatsapp}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-extrabold text-white transition hover:brightness-95"
								>
									<WhatsAppIcon className="h-5 w-5" />
									واتساب
								</a>
							</div>
							<p className="mt-5 flex items-start gap-2 border-t border-slate-200 pt-4 text-xs leading-6 text-slate-500">
								<LocationIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
								<span>
									{product.address}
									{product.nationwide && " • بنركب في كل محافظات مصر"}
								</span>
							</p>
						</div>
					</div>

					{/* Details */}
					<div>
						<p className="section-label">
							<span className="h-2 w-2 rounded-full bg-teal-600" />
							{product.badge}
						</p>
						<p className="mt-6 text-xl font-semibold leading-10 text-slate-700 sm:text-2xl">
							{product.intro}
						</p>

						<div className="mt-10 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
							<h2 className="inline-flex items-center gap-2 text-xl font-extrabold text-teal-900">
								<span className="h-2 w-7 rounded-full bg-aqua" />
								{product.listTitle}
							</h2>
							<ol className="mt-6 space-y-5">
								{product.items.map((item, index) => (
									<li key={item.title} className="flex items-start gap-4 rounded-2xl bg-[#f7fbfc] p-4 ring-1 ring-slate-100">
										<span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-100 text-sm font-extrabold text-teal-800">
											{product.numbered ? index + 1 : <CheckIcon className="h-5 w-5" />}
										</span>
										<div className="min-w-0">
											<p className="text-base font-extrabold leading-8 text-slate-900">{item.title}</p>
											{item.description && (
												<p className="mt-1 text-base leading-8 text-slate-600">{item.description}</p>
											)}
										</div>
									</li>
								))}
							</ol>
						</div>

						{product.highlights && product.highlights.length > 0 && (
							<div className="mt-6 rounded-[1.75rem] bg-teal-50 p-6 ring-1 ring-teal-100 sm:p-8">
								<h2 className="text-lg font-extrabold text-teal-900">
									{product.highlightsTitle ?? "مميزاته:"}
								</h2>
								<ul className="mt-4 space-y-3">
									{product.highlights.map((highlight) => (
										<li key={highlight} className="flex items-start gap-3 text-base leading-8 text-slate-700">
											<CheckIcon className="mt-2 h-4 w-4 shrink-0 text-teal-700" />
											<span>{highlight}</span>
										</li>
									))}
								</ul>
							</div>
						)}

						{product.note && (
							<div className="mt-6 rounded-[1.75rem] bg-amber-50 p-6 text-base leading-8 text-amber-950 ring-1 ring-amber-100 sm:p-8">
								{product.note}
							</div>
						)}

						<div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[1.75rem] bg-[#083344] px-6 py-6 text-white sm:flex-row sm:items-center sm:px-8">
							<div>
								<p className="text-lg font-bold">مش متأكد أنهي جهاز يناسب مياهك؟</p>
								<p className="mt-1 text-sm text-teal-100/80">بنعمل تحليل مياه مجاني قبل التركيب عشان نرشحلك الأنسب.</p>
							</div>
							<a
								href={`tel:${site.phoneIntl}`}
								className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-[#083344] transition hover:bg-teal-50"
							>
								<PhoneIcon className="h-4 w-4" />
								<span dir="ltr">{site.phone}</span>
							</a>
						</div>
					</div>
				</div>

				{/* Related products */}
				<div className="mt-16 border-t border-slate-200 pt-12">
					<div className="flex flex-wrap items-end justify-between gap-4">
						<div>
							<p className="section-label">
								<span className="h-2 w-2 rounded-full bg-teal-600" />
								منتجات تانية
							</p>
							<h2 className="section-title !mt-3 !text-2xl sm:!text-3xl">أجهزة تانية ممكن تناسبك</h2>
						</div>
						<Link href="/products" className="inline-flex items-center gap-1.5 text-sm font-extrabold text-teal-800 hover:text-teal-950">
							شوف كل المنتجات
							<svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
								<path d="M19 12H5M11 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
							</svg>
						</Link>
					</div>

					<div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{related.map((item) => (
							<Link
								key={item.slug}
								href={`/products/${item.slug}`}
								className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
							>
								<div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#eaf6fa]">
									<Image
										src={item.image}
										alt={item.imageAlt}
										width={item.width}
										height={item.height}
										loading="lazy"
										className="h-full w-full object-contain"
									/>
								</div>
								<div className="min-w-0">
									<span className="inline-block rounded-full bg-teal-100 px-2.5 py-0.5 text-[11px] font-extrabold text-teal-800">
										{item.badge}
									</span>
									<p className="mt-1.5 text-sm font-extrabold leading-6 text-slate-900 transition group-hover:text-teal-800">
										{item.title}
									</p>
								</div>
							</Link>
						))}
					</div>
				</div>
			</section>
		</>
	);
}
