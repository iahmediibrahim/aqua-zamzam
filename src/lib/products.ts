export type ProductItem = {
	title: string;
	description?: string;
};

export type Product = {
	slug: string;
	image: string;
	width: number;
	height: number;
	imageAlt: string;
	badge: string;
	certification?: string;
	title: string;
	summary: string;
	intro: string;
	listTitle: string;
	numbered?: boolean;
	items: ProductItem[];
	highlightsTitle?: string;
	highlights?: string[];
	note?: string;
	ctaLabel?: string;
	address: string;
	nationwide: boolean;
};

const FULL_ADDRESS = "شركة أكوا زمزم - طنطا - طريق شوبر - آخر شارع الماسورة";
const SHORT_ADDRESS = "شركة أكوا زمزم - طنطا - طريق شوبر";

export const products: Product[] = [
	{
		slug: "aqua-turk-7",
		image: "/content/aqua-turk-7.jpeg",
		width: 649,
		height: 855,
		imageAlt: "فلتر أكوا تورك التركي AQUATURK 7 مراحل بتقنية RO",
		badge: "7 مراحل RO",
		certification: "Made in Turkey - معتمد NSF / FDA",
		title: "فلتر أكوا تورك التركي AQUATURK - 7 مراحل",
		summary: "تحلية RO بـ7 مراحل بشمعات تركية أصلية، مضخة وخزان وحنفية استانلس.",
		intro:
			"جهاز تنقية وتحلية كامل بتقنية RO، بيحول مياه الحنفية لمياه نقية وصحية وطعمها زي المياه المعدنية بالظبط.",
		listTitle: "مميزات الجهاز:",
		items: [
			{ title: "شمعات تركية أصلية" },
			{ title: "مضخة قوية + خزان + حنفية استانلس" },
			{ title: "مناسب للأملاح العالية، مرضى الكلى، والأطفال" },
			{ title: "ضمان ومتابعة صيانة دورية" },
		],
		ctaLabel: "اطلب دلوقتي",
		address: FULL_ADDRESS,
		nationwide: true,
	},
	{
		slug: "aqua-brand-7",
		image: "/content/aqua-brand-7.jpeg",
		width: 644,
		height: 868,
		imageAlt: "فلتر أكوا براند AQUA BRAND 7 مراحل RO مع خزان PPC كبير",
		badge: "7 مراحل RO",
		title: "فلتر أكوا براند AQUA BRAND - 7 مراحل RO",
		summary: "7 مراحل RO مع خزان PPC كبير، ومينرال وألكالين لمياه بطعم حلو.",
		intro:
			"جهاز تنقية وتحلية كامل، تركيب شيك تحت الحوض مع خزان PPC كبير، بيطلعلك مياه نقية وصحية وطعمها حلو.",
		listTitle: "الشرح التفصيلي:",
		numbered: true,
		items: [
			{ title: "شمعة شوائب Sediment", description: "الهاوسنج الأزرق، بتشيل الرمل والصدأ والطين." },
			{ title: "كربون حبيبات GAC", description: "بتشيل الكلور والمواد الكيميائية." },
			{ title: "كربون بلوك CTO", description: "بتشيل الطعم والريحة والمواد العضوية." },
			{ title: "ممبرين RO", description: "قلب الجهاز، بيشيل الأملاح والبكتيريا والفيروسات بنسبة 99%." },
			{ title: "بوست كربون POST CARBON PLUS", description: "بيحسن طعم المياه بعد الخزان." },
			{
				title: "مينرال Mineral Filter",
				description: "الشمعة الصفرا، بتضيف المعادن المفيدة زي الكالسيوم والماغنسيوم.",
			},
			{
				title: "ألكالين Alkaline Filter",
				description: "الشمعة الخضرا، بتعادل حموضة المياه PH وبتخليها صحية للمعدة والكلى.",
			},
		],
		highlightsTitle: "مميزاته:",
		highlights: [
			"مضخة قوية، خزان كبير، شمعات أصلية",
			"مناسب للأملاح العالية والأطفال ومرضى الكلى",
		],
		address: FULL_ADDRESS,
		nationwide: true,
	},
	{
		slug: "aqua-turk-5",
		image: "/content/aqua-turk-5.jpeg",
		width: 720,
		height: 547,
		imageAlt: "فلتر أكوا تورك التركي AQUATURK 5 مراحل بدون كهربا أو خزان",
		badge: "5 مراحل",
		certification: "Made in Turkey - معتمد NSF / FDA",
		title: "فلتر أكوا تورك التركي AQUATURK - 5 مراحل",
		summary: "5 مراحل بدون كهربا ولا خزان، بيشتغل على ضغط المياه ومبياخدش مكان.",
		intro:
			"فلتر تنقية عملي واقتصادي، بيشتغل على ضغط المياه على طول من غير كهربا ولا خزان.",
		listTitle: "الشرح التفصيلي:",
		numbered: true,
		items: [
			{ title: "شمعة شوائب", description: "الهاوسنج الشفاف، بتشيل الرمل والصدأ والطين." },
			{ title: "كربون حبيبات", description: "بيشيل الكلور والمواد الكيميائية." },
			{ title: "كربون بلوك", description: "بيشيل الطعم والريحة الوحشة." },
			{ title: "بوست كربون", description: "الشمعة اللي فوق، بتظبط طعم المياه في الآخر." },
			{ title: "مينرال", description: "بتضيف المعادن المفيدة للجسم." },
		],
		highlightsTitle: "مميزاته:",
		highlights: [
			"شمعات تركية أصلية، مبياخدش مكان",
			"صيانته سهلة ورخيصة، مناسب للمياه اللي أملاحها قليلة",
		],
		address: SHORT_ADDRESS,
		nationwide: false,
	},
	{
		slug: "main-filter",
		image: "/content/main-filter.jpeg",
		width: 652,
		height: 855,
		imageAlt: "فلتر عمومي جامبو 20 بوصة للمياه العمومية على الخط الرئيسي",
		badge: "جامبو 20 بوصة",
		title: "فلتر عمومي جامبو 20 بوصة - للمياه العمومية",
		summary: "بيتركب على الخط الرئيسي عشان يحمي الغسالة والسخان والخلاطات من الشوائب.",
		intro:
			"بيتركب على الخط الرئيسي، فكل المياه اللي داخلة الشقة بتعدي عليه الأول.",
		listTitle: "بيعمل إيه؟",
		numbered: true,
		items: [
			{
				title: "بيشيل الرمل والصدأ والطين",
				description: "والشوائب الكبيرة اللي بتيجي من المواسير العمومية.",
			},
			{
				title: "بيحمي الغسالة والسخان والخلاطات",
				description: "والدش من الانسداد والتلف.",
			},
			{ title: "بيقلل ترسبات المواسير", description: "وبيحافظ على ضغط المياه." },
			{
				title: "شمعة جامبو 20 بوصة",
				description: "كبيرة، بتعيش فترة طويلة ومش بتتغير كل شوية زي الصغير.",
			},
			{
				title: "تركيب نضيف بمحابس",
				description: "عشان تقدر تغير الشمعة من غير ما تقطع المياه عن العمارة.",
			},
		],
		note: "مناسب للشقق والفلل والعمارات والمحلات، وبيطول عمر فلتر الشرب اللي تحت الحوض.",
		address: SHORT_ADDRESS,
		nationwide: true,
	},
	{
		slug: "water-tank",
		image: "/content/water-tank.jpeg",
		width: 720,
		height: 966,
		imageAlt: "قارورة مباشرة للمبرد بتوصل الفلتر بالمبرد أوتوماتيك",
		badge: "توصيل مباشر للمبرد",
		title: "قارورة مباشرة للمبرد - وداعاً لشراء القوارير",
		summary: "توصيل مباشر من الفلتر للمبرد، مياه باردة وسخنة من غير شراء قوارير.",
		intro:
			"تعبان من شيل القارورة وشراها كل شوية؟ الحل ده بيوصلك الفلتر بالمبرد على طول.",
		listTitle: "بتعمل إيه؟",
		numbered: true,
		items: [
			{
				title: "توصيل مباشر من الفلتر للمبرد",
				description: "المياه النضيفة بتروح للمبرد أوتوماتيك من غير ما تملا بإيدك.",
			},
			{
				title: "مياه باردة وسخنة طول الوقت",
				description: "المبرد شغال على طول، جاهز للشرب والشاي والقهوة.",
			},
			{
				title: "عوامة أوتوماتيك",
				description: "جوه القارورة عوامة بتقفل المياه لما تتملي، فمفيش تسريب ولا غرق.",
			},
			{
				title: "توفر فلوسك",
				description: "هتوفر تمن القوارير الجاهزة وتعب الشيل والتركيب كل مرة.",
			},
			{
				title: "تركيب نضيف وآمن",
				description: "بنركبها بخرطوم ومحبس، وشكلها شيك فوق المبرد.",
			},
		],
		note: "مناسبة للبيت والمكتب والعيادات والمحلات، وبتشتغل على أي مبرد وأي فلتر 7 مراحل.",
		address: SHORT_ADDRESS,
		nationwide: false,
	},
	{
		slug: "1-step-filter",
		image: "/content/1-step-filter.jpeg",
		width: 648,
		height: 860,
		imageAlt: "فلتر مرحلة واحدة لحماية الغسالة والسخان من الشوائب",
		badge: "مرحلة واحدة",
		title: "فلتر مرحلة واحدة - للغسالة والسخان",
		summary: "أبسط حماية للغسالة والسخان من الرمل والصدأ، بهاوسنج شفاف وصيانة سهلة.",
		intro: "أرخص وأبسط حماية لأجهزتك من الشوائب.",
		listTitle: "بيعمل إيه؟",
		numbered: true,
		items: [
			{
				title: "بيشيل الرمل والصدأ والشوائب",
				description: "قبل ما تدخل الغسالة أو السخان.",
			},
			{
				title: "بيحمي الغسالة من الانسداد",
				description: "وبيحافظ على الصمام والطرمبة، وبيخلي الهدوم أنضف.",
			},
			{
				title: "بيحمي السخان ويطول عمره",
				description: "وبيقلل الترسبات جواه.",
			},
			{
				title: "هاوسنج شفاف",
				description: "تقدر تشوف الشمعة بعينك وتعرف إمتى محتاجة تتغير.",
			},
			{
				title: "تركيب سهل وصيانة سريعة",
				description: "وشمعته رخيصة ومتوفرة.",
			},
		],
		note: "بيتركب على خرطوم الغسالة أو مدخل السخان على طول، وينفع كمان كفلتر عمومي صغير للشقة.",
		address: SHORT_ADDRESS,
		nationwide: false,
	},
];
