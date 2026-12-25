import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { site } from "@/lib/site";
import { CheckIcon, LocationIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

export function ProductCard({ product }: { product: Product }) {
	return (
		<article className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
			<Link href={`/products/${product.slug}`} className="relative block bg-gradient-to-b from-[#eaf6fa] to-[#d9eef4] p-3 pb-0" aria-label={product.title}>
				<div className="absolute right-5 top-5 z-10 flex flex-col items-end gap-2">
					<span className="rounded-full bg-[#083344]/90 px-3.5 py-1 text-xs font-extrabold text-white backdrop-blur">
						{product.badge}
					</span>
					{product.certification && (
						<span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-teal-900 shadow-sm">
							{product.certification}
						</span>
					)}
				</div>
				<Image
					src={product.image}
					alt={product.imageAlt}
					width={product.width}
					height={product.height}
					loading="lazy"
					className="mx-auto h-auto w-full rounded-t-2xl object-contain"
				/>
			</Link>

			<div className="flex flex-1 flex-col p-6 sm:p-7">
				<h3 className="text-xl font-extrabold leading-8 text-slate-900">
					<Link href={`/products/${product.slug}`} className="transition hover:text-teal-800">
						{product.title}
					</Link>
				</h3>
				<p className="mt-3 text-sm leading-7 text-slate-600">{product.intro}</p>
				<Link
					href={`/products/${product.slug}`}
					className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-teal-800 transition hover:text-teal-950"
				>
					التفاصيل الكاملة
					<svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
						<path d="M19 12H5M11 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
					</svg>
				</Link>

				<div className="mt-6">
					<p className="inline-flex items-center gap-2 text-sm font-extrabold text-teal-800">
						<span className="h-1.5 w-6 rounded-full bg-aqua" />
						{product.listTitle}
					</p>
					<ol className="mt-4 space-y-3.5">
						{product.items.map((item, index) => (
							<li key={item.title} className="flex items-start gap-3">
								<span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-extrabold text-teal-800">
									{product.numbered ? index + 1 : <CheckIcon className="h-4 w-4" />}
								</span>
								<div className="min-w-0">
									<p className="text-sm font-bold leading-6 text-slate-900">{item.title}</p>
									{item.description && (
										<p className="mt-0.5 text-sm leading-7 text-slate-600">{item.description}</p>
									)}
								</div>
							</li>
						))}
					</ol>
				</div>

				{product.highlights && product.highlights.length > 0 && (
					<div className="mt-5 rounded-2xl bg-teal-50/80 p-4 ring-1 ring-teal-100">
						<p className="text-sm font-extrabold text-teal-900">{product.highlightsTitle ?? "مميزاته:"}</p>
						<ul className="mt-2.5 space-y-2">
							{product.highlights.map((highlight) => (
								<li key={highlight} className="flex items-start gap-2 text-sm leading-7 text-slate-700">
									<CheckIcon className="mt-1.5 h-4 w-4 shrink-0 text-teal-700" />
									<span>{highlight}</span>
								</li>
							))}
						</ul>
					</div>
				)}

				{product.note && (
					<div className="mt-5 rounded-2xl bg-amber-50 p-4 text-sm leading-7 text-amber-950 ring-1 ring-amber-100">
						{product.note}
					</div>
				)}

				<div className="mt-auto pt-6">
					<div className="border-t border-slate-200 pt-5">
						<div className="flex flex-wrap items-center gap-2">
							<a
								href={`tel:${site.phoneIntl}`}
								className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-teal-800 px-4 py-3 text-sm font-extrabold text-white transition hover:bg-teal-900"
							>
								<PhoneIcon className="h-4 w-4" />
								<span>{product.ctaLabel ?? "اطلب دلوقتي"}</span>
								<span dir="ltr">{site.phone}</span>
							</a>
							<a
								href={site.whatsapp}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={`اطلب ${product.title} عبر واتساب`}
								className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:brightness-95"
							>
								<WhatsAppIcon className="h-5 w-5" />
							</a>
						</div>
						<p className="mt-4 flex items-start gap-2 text-xs leading-6 text-slate-500">
							<LocationIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
							<span>
								{product.address}
								{product.nationwide && " • بنركب في كل محافظات مصر"}
							</span>
						</p>
					</div>
				</div>
			</div>
		</article>
	);
}
