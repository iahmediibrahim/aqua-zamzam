import Image from "next/image";
import { LocationIcon, PhoneIcon } from "@/components/icons";
import { site } from "@/lib/site";

export function MaintenanceSection() {
	return (
		<section id="maintenance" className="scroll-mt-24 bg-white py-20 sm:py-24">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<div className="max-w-3xl">
					<p className="section-label">
						<span className="h-2 w-2 rounded-full bg-amber-500" />
						قسم الصيانة
					</p>
					<h2 className="section-title">صور حقيقية من صياناتنا.. شوف الفرق بنفسك</h2>
					<p className="section-lead">
						مش صور من النت، دي شمعات حقيقية طلعناها من أجهزة عملائنا عشان تعرف ليه الصيانة وتغيير الشمعات في معادها بيحمي مياهك.
					</p>
				</div>

				<div className="mt-14 space-y-10">
					{/* Block 1: physically image on the left, content on the right in RTL */}
					<article className="overflow-hidden rounded-[2rem] border border-amber-200/80 bg-gradient-to-bl from-amber-50/60 via-white to-white p-6 shadow-sm sm:p-10">
						<div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
							<div className="order-2 lg:order-1">
								<span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1 text-xs font-extrabold text-amber-900">
									صيانة حقيقية عند عميل
								</span>
								<h3 className="mt-5 text-2xl font-extrabold leading-snug text-slate-900 sm:text-3xl">
									شوف المياه اللي بتشربها!
								</h3>
								<p className="mt-4 text-lg leading-9 text-slate-700">
									دي مش صورة من النت، دي شمعة فلتر حقيقية طلعناها في صيانة عند عميل.
								</p>

								<div className="mt-6 space-y-3">
									<div className="rounded-2xl bg-white p-5 ring-1 ring-amber-100">
										<h4 className="text-base font-extrabold text-amber-900">اللي شايفه الأسود ده إيه؟</h4>
										<p className="mt-2 leading-8 text-slate-700">
											طينة وصدأ ورمل وشوائب سودا كانت ماشية في مواسير المياه، والفلتر حجزها بدل ما تدخل جسمك وجسم عيالك.
										</p>
									</div>
									<div className="rounded-2xl bg-white p-5 ring-1 ring-amber-100">
										<h4 className="text-base font-extrabold text-amber-900">طب لو معندكش فلتر؟</h4>
										<p className="mt-2 leading-8 text-slate-700">كل ده بتشربه على طول.</p>
										<h4 className="mt-4 text-base font-extrabold text-amber-900">ولو عندك فلتر ومبتغيرش الشمعات؟</h4>
										<p className="mt-2 leading-8 text-slate-700">
											الشمعة بتتسد وتبقى هي نفسها مصدر تلوث، والمياه ترجع وحشة تاني.
										</p>
									</div>
								</div>

								<div className="mt-6 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-200/70">
									<h4 className="text-lg font-extrabold text-amber-950">عشان كده الصيانة مهمة:</h4>
									<ol className="mt-4 space-y-3">
										<li className="flex gap-3 leading-8 text-slate-700">
											<span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-200 text-xs font-extrabold text-amber-950">1</span>
											<span>الشمعات الأولى بتتغير كل 3 شهور تقريباً حسب المياه عندك.</span>
										</li>
										<li className="flex gap-3 leading-8 text-slate-700">
											<span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-200 text-xs font-extrabold text-amber-950">2</span>
											<span>بنقيس الأملاح وبنراجع الجهاز كله في الصيانة.</span>
										</li>
										<li className="flex gap-3 leading-8 text-slate-700">
											<span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-200 text-xs font-extrabold text-amber-950">3</span>
											<span>احنا في أكوا زمزم بنسجل معادك وبنفكرك قبل الصيانة، مش بنسيبك تنسى.</span>
										</li>
									</ol>
								</div>

								<p className="mt-6 text-base font-bold leading-8 text-slate-900">
									متستناش لما الشمعة تبقى بالمنظر ده، كلمنا نعملك صيانة أو نركبلك فلتر.
								</p>

								<div className="mt-5 flex flex-wrap items-center gap-4">
									<a
										href={`tel:${site.phoneIntl}`}
										className="inline-flex items-center gap-2 rounded-full bg-teal-800 px-6 py-3 text-sm font-extrabold text-white transition hover:bg-teal-900"
									>
										<PhoneIcon className="h-4 w-4" />
										<span dir="ltr">{site.phone}</span>
									</a>
									<p className="flex items-center gap-2 text-sm text-slate-600">
										<LocationIcon className="h-4 w-4 shrink-0 text-teal-700" />
										<span>شركة أكوا زمزم - طنطا - طريق شوبر</span>
									</p>
								</div>
							</div>

							<div className="order-1 lg:order-2">
								<div className="rounded-[1.75rem] border border-amber-200/70 bg-[#fdf6e7] p-3 sm:p-4">
									<Image
										src="/issues/look.jpeg"
										alt="شمعة فلتر مياه سوداء مليانة طينة وصدأ وشوائب طلعناها في صيانة عند عميل"
										width={720}
										height={957}
										loading="lazy"
										className="mx-auto h-auto w-full rounded-[1.25rem] object-contain"
									/>
								</div>
							</div>
						</div>
					</article>

					{/* Block 2: physically image on the right, content on the left in RTL */}
					<article className="overflow-hidden rounded-[2rem] border border-teal-100 bg-gradient-to-br from-[#eaf6fa]/70 via-white to-white p-6 shadow-sm sm:p-10">
						<div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
							<div className="order-1 lg:order-1">
								<div className="rounded-[1.75rem] border border-teal-100 bg-[#eaf6fa] p-3 sm:p-4">
									<Image
										src="/issues/maintenance.jpeg"
										alt="شمعة فلتر قديمة بنية اللون مليانة شوائب بجانب صيانة وتغيير الشمعات الأولى"
										width={720}
										height={960}
										loading="lazy"
										className="mx-auto h-auto w-full rounded-[1.25rem] object-contain"
									/>
								</div>
							</div>

							<div className="order-2 lg:order-2">
								<span className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-4 py-1 text-xs font-extrabold text-teal-800">
									صيانة وتغيير الشمعات الأولى
								</span>
								<h3 className="mt-5 text-2xl font-extrabold leading-snug text-[#083344] sm:text-3xl">
									صيانة الفلتر وتغيير الشمعات
								</h3>
								<p className="mt-3 text-lg font-bold leading-9 text-teal-900">
									شوف الشمع القديم عامل إزاي!
								</p>
								<p className="mt-3 leading-8 text-slate-700">
									دي صورة حقيقية من صيانة عند عميل، الشمع البني اللي على الشمال ده كان أبيض أصلاً.
								</p>

								<div className="mt-6 rounded-2xl bg-white p-5 ring-1 ring-teal-100">
									<h4 className="text-lg font-extrabold text-teal-900">الشرح التفصيلي:</h4>
									<ol className="mt-4 space-y-4">
										<li className="flex gap-3 leading-8 text-slate-700">
											<span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-extrabold text-teal-800">1</span>
											<span><strong className="font-extrabold text-slate-900">شمعة الشوائب:</strong> مليانة طينة وصدأ ورمل، دي أول خط دفاع، وبتتغير كل <strong className="font-extrabold text-slate-900">شهر لـ 3 شهور</strong> حسب المياه عندك.</span>
										</li>
										<li className="flex gap-3 leading-8 text-slate-700">
											<span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-extrabold text-teal-800">2</span>
											<span><strong className="font-extrabold text-slate-900">كربون حبيبات GAC:</strong> اتشبع بالكلور، لو اتأخرت عليه الكلور يعدي ويدمر الممبرين الغالي.</span>
										</li>
										<li className="flex gap-3 leading-8 text-slate-700">
											<span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-extrabold text-teal-800">3</span>
											<span><strong className="font-extrabold text-slate-900">كربون بلوك CTO:</strong> اتسد بالشوائب الدقيقة، فالضغط يقل والمياه تضعف وطعمها يبوظ.</span>
										</li>
									</ol>
								</div>

								<div className="mt-4 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100">
									<h4 className="text-base font-extrabold text-amber-950">لو اتأخرت عن الصيانة إيه اللي يحصل؟</h4>
									<p className="mt-2 leading-8 text-slate-700">
										المياه ترجع وحشة، الشمع يبقى مصدر بكتيريا، والممبرين يبوظ وتدفع أكتر بكتير.
									</p>
								</div>

								<div className="mt-4 rounded-2xl bg-teal-50 p-5 ring-1 ring-teal-100">
									<h4 className="text-base font-extrabold text-teal-900">احنا بنعمل إيه في الصيانة؟</h4>
									<p className="mt-2 leading-8 text-slate-700">
										بنغير بشمع أصلي، بنغسل ونعقم الهاوسنج، بنقيس الأملاح TDS قبل وبعد، وبنراجع التسريب والضغط، وبنسجل معاد الصيانة الجاية ونفكرك بيه.
									</p>
								</div>

								<div className="mt-5 flex flex-wrap items-center gap-4">
									<a
										href={`tel:${site.phoneIntl}`}
										className="inline-flex items-center gap-2 rounded-full bg-aqua px-6 py-3 text-sm font-extrabold text-[#083344] transition hover:bg-[#5ee6d5]"
									>
										<PhoneIcon className="h-4 w-4" />
										<span dir="ltr">{site.phone}</span>
									</a>
									<p className="flex items-center gap-2 text-sm text-slate-600">
										<LocationIcon className="h-4 w-4 shrink-0 text-teal-700" />
										<span>شركة أكوا زمزم - طنطا - طريق شوبر - آخر شارع الماسورة</span>
									</p>
								</div>
							</div>
						</div>
					</article>
				</div>
			</div>
		</section>
	);
}
