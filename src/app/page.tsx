import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const services = [
  {
    number: "01",
    title: "تركيب فلاتر المياه",
    description:
      "تركيب فلاتر مياه منزلية 3 مراحل و5 مراحل و7 مراحل بأعلى جودة وأفضل سعر، مع اختيار الفلتر المناسب حسب طبيعة المياه عندك.",
    icon: "filter",
  },
  {
    number: "02",
    title: "صيانة دورية ومتابعة",
    description:
      "بنتابع معاك تغيير الشمعات في معادها ونفحص الفلتر بالكامل، عشان يفضل شغال بكفاءة ويوفرلك مياه نضيفة طول الوقت.",
    icon: "wrench",
  },
  {
    number: "03",
    title: "تغيير شمعات وقطع غيار أصلية",
    description:
      "متوفر عندنا كل أنواع الشمعات وقطع الغيار الأصلية لفلاتر المياه، بضمان وجودة تضمن لك أداء آمن وموثوق.",
    icon: "parts",
  },
  {
    number: "04",
    title: "تحليل مياه مجاني",
    description:
      "بنقيس نسبة الأملاح والشوائب عندك في البيت مجاناً قبل التركيب، علشان نرشحلك الحل الأنسب لمياهك.",
    icon: "test",
  },
  {
    number: "05",
    title: "محطات تحلية للشركات والمصانع",
    description:
      "تصميم وتركيب وصيانة محطات تحلية ومعالجة مياه للكافيهات والمطاعم والمدارس والشركات والمصانع والقرى.",
    icon: "factory",
  },
];

const reasons = [
  {
    title: "شغل مضمون وثقة في التعامل",
    description: "نلتزم بالمواعيد والجودة ونقدم لك خدمة تقدر تعتمد عليها.",
  },
  {
    title: "فنيين متخصصين وتركيب نضيف",
    description: "فريق فني مدرب يركب الفلتر بعناية ويحافظ على نظافة المكان.",
  },
  {
    title: "أسعار مناسبة وعروض مستمرة",
    description: "أفضل قيمة مقابل السعر مع عروض تناسب احتياجات كل بيت.",
  },
  {
    title: "ضمان حقيقي وخدمة ما بعد البيع",
    description: "متابعتنا مش بتخلص بعد التركيب، إحنا معاك في أي وقت.",
  },
  {
    title: "بنوصل لحد باب بيتك",
    description: "خدمة تركيب وصيانة في طنطا وكل محافظات مصر لحد باب البيت.",
  },
];

const faqs = [
  {
    question: "ما أنواع فلاتر المياه التي توفرها أكوا زمزم؟",
    answer:
      "نوفر فلاتر مياه منزلية 3 مراحل و5 مراحل و7 مراحل، ونساعدك تختار النوع المناسب حسب تحليل المياه واحتياج بيتك.",
  },
  {
    question: "هل تقدمون خدمة تركيب فلاتر المياه في محافظتي؟",
    answer:
      "نعم. مقرنا في طنطا، ونوصل لحد باب بيتك في القاهرة والاسكندرية ومدينتي والتجمع والعبور وطنطا وكل محافظات مصر.",
  },
  {
    question: "هل الصيانة وتغيير الشمعات متاحة؟",
    answer:
      "نعم. نقدم صيانة دورية ومتابعة لمواعيد تغيير الشمعات، مع توفير شمعات وقطع غيار أصلية لضمان كفاءة الفلتر وجودة المياه.",
  },
  {
    question: "هل تحليل المياه مجاني قبل التركيب؟",
    answer:
      "نعم. نقيس نسبة الأملاح والشوائب في المياه مجاناً قبل التركيب لنحدد الفلتر أو محطة التحلية الأنسب لك.",
  },
  {
    question: "هل تقومون بتركيب محطات تحلية للشركات؟",
    answer:
      "نعم. نقوم بتصميم وتركيب وصيانة محطات معالجة وتحلية المياه للكافيهات والمطاعم والمدارس والشركات والمصانع والقرى.",
  },
];

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.08 4.16 2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L7.09 10a16 16 0 0 0 6.91 6.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 17.92z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.94 11.94 0 0 0 12.02 0C5.4 0 .02 5.37.02 12c0 2.11.55 4.18 1.6 6L0 24l6.15-1.6A11.95 11.95 0 0 0 12.01 24h.01c6.61 0 11.99-5.38 11.99-12 0-3.2-1.25-6.21-3.49-8.52ZM12.02 21.82h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.65.95.97-3.56-.24-.37a9.86 9.86 0 0 1-1.52-5.24c0-5.46 4.45-9.9 9.92-9.9 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.9 7.02c0 5.46-4.45 9.9-9.97 9.9Zm5.44-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function LocationIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ServiceIcon({ name }: { name: string }) {
  const common = "h-7 w-7";
  switch (name) {
    case "filter":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 2.5C9.5 5.5 6 9.8 6 13.5a6 6 0 0 0 12 0c0-3.7-3.5-8-6-11Z" />
          <path d="M9.5 14a2.8 2.8 0 0 0 2.8 2.3" strokeLinecap="round" />
        </svg>
      );
    case "wrench":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M14.7 6.3a4 4 0 0 0-5.66 5.66L3 18l3 3 6.04-6.04a4 4 0 0 0 5.66-5.66l-2.12 2.12-2.83-2.83 2.12-2.12Z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "parts":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 3v3M12 18v3M4.2 7.2l2.1 1.2M17.7 15.6l2.1 1.2M3 12h3M18 12h3M4.2 16.8l2.1-1.2M17.7 8.4l2.1-1.2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="3.5" />
        </svg>
      );
    case "test":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M9 3h6M10 3v5.4a2 2 0 0 1-.4 1.2L6 14.8A3.5 3.5 0 0 0 8.8 20h6.4a3.5 3.5 0 0 0 2.8-5.2l-3.6-5.2a2 2 0 0 1-.4-1.2V3" strokeLinecap="round" />
          <path d="M8 14h8" strokeLinecap="round" />
        </svg>
      );
    case "factory":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M3 21V9l6 4V9l6 4V3h4v18H3Z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 17h2M11 17h2M15 17h2" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}


export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        alternateName: site.legalName,
        description: site.description,
        inLanguage: "ar-EG",
        publisher: { "@id": `${site.url}/#business` },
      },
      {
        "@type": "LocalBusiness",
        "@id": `${site.url}/#business`,
        name: site.legalName,
        alternateName: site.name,
        description: site.description,
        url: site.url,
        telephone: site.phoneIntl,
        image: `${site.url}/opengraph-image`,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          addressCountry: site.address.countryCode,
        },
        areaServed: [
          { "@type": "City", name: "طنطا" },
          { "@type": "City", name: "القاهرة" },
          { "@type": "City", name: "الإسكندرية" },
          { "@type": "City", name: "مدينتي" },
          { "@type": "City", name: "التجمع" },
          { "@type": "City", name: "العبور" },
          { "@type": "Country", name: "مصر" },
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:00",
            closes: "21:00",
          },
        ],
        sameAs: [site.facebook],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: site.phoneIntl,
          contactType: "customer service",
          areaServed: "EG",
          availableLanguage: ["ar"],
        },
        knowsAbout: [
          "تركيب فلاتر مياه",
          "صيانة فلاتر مياه",
          "تغيير شمعات فلاتر",
          "تحليل مياه",
          "محطات تحلية مياه",
          "معالجة المياه",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "خدمات أكوا زمزم",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
              areaServed: "مصر",
              provider: { "@id": `${site.url}/#business` },
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <div className="min-h-full overflow-x-clip bg-[#f7fbfc] text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Top bar */}
      <div className="hidden border-b border-white/10 bg-[#082f3a] text-teal-50 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2.5 text-sm lg:px-8">
          <p className="flex items-center gap-2 text-teal-100/90">
            <LocationIcon className="h-4 w-4 text-aqua" />
            <span>{site.address.full} — خدمة في كل محافظات مصر</span>
          </p>
          <a href={`tel:${site.phoneIntl}`} className="flex items-center gap-2 font-semibold text-white hover:text-aqua">
            <PhoneIcon className="h-4 w-4 text-aqua" />
            <span dir="ltr">{site.phone}</span>
          </a>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-[#f7fbfc]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#home" className="group flex items-center gap-3" aria-label="أكوا زمزم - الصفحة الرئيسية">
            <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-[1.1rem] bg-gradient-to-br from-teal-700 to-cyan-500 text-white shadow-md shadow-teal-900/10">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
                <path d="M12 2.5C9.5 5.5 6 9.8 6 13.5a6 6 0 0 0 12 0c0-3.7-3.5-8-6-11Z" fill="currentColor" />
                <path d="M9.5 14a2.8 2.8 0 0 0 2.8 2.3" stroke="#99f6e4" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <span className="absolute -bottom-1 -left-1 h-3.5 w-3.5 rounded-full border-2 border-[#f7fbfc] bg-sand" />
            </span>
            <span className="leading-none">
              <span className="block text-[1.35rem] font-extrabold tracking-tight text-slate-900">أكوا زمزم</span>
              <span className="mt-1 block text-[11px] font-semibold tracking-wide text-teal-700">لتكنولوجيا معالجة المياه</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-bold text-slate-600 lg:flex" aria-label="التنقل الرئيسي">
            <a className="transition hover:text-teal-700" href="#about">من نحن</a>
            <a className="transition hover:text-teal-700" href="#services">خدماتنا</a>
            <a className="transition hover:text-teal-700" href="#why-us">ليه نحن</a>
            <a className="transition hover:text-teal-700" href="#faq">أسئلة شائعة</a>
            <a className="transition hover:text-teal-700" href="#contact">تواصل</a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 transition hover:bg-emerald-100 sm:inline-flex"
              aria-label="واتساب"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <a
              href={`tel:${site.phoneIntl}`}
              className="inline-flex items-center gap-2 rounded-full bg-teal-800 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-teal-900/10 transition hover:bg-teal-900"
            >
              <PhoneIcon className="h-4 w-4" />
              <span className="hidden sm:inline">كلمنا الآن</span>
              <span dir="ltr" className="font-extrabold tracking-wide">{site.phone}</span>
            </a>
          </div>
        </div>
      </header>

      <main id="home">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#083344] text-white">
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute -top-20 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="absolute bottom-0 left-[-5%] h-[22rem] w-[22rem] rounded-full bg-teal-300/10 blur-3xl" />
            <svg className="absolute inset-0 h-full w-full opacity-[0.07]" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
                  <path d="M 48 0 L 0 0 0 48" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-10 pt-14 sm:px-6 sm:pb-14 sm:pt-18 lg:grid-cols-[1.1fr_.9fr] lg:items-end lg:gap-8 lg:px-8 lg:pb-20 lg:pt-20">
            <div className="pb-4">
              <p className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-teal-50 backdrop-blur">
                <span className="inline-flex h-2 w-2 rounded-full bg-aqua" />
                فلاتر مياه • تركيب • صيانة • محطات تحلية
              </p>

              <h1 className="mt-7 max-w-3xl text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
                <span className="block text-white">{site.legalName}</span>
                <span className="mt-4 block text-aqua">مياه نضيفة..</span>
                <span className="mt-1 block text-white/90">لصحة عيلتك.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-9 text-teal-50/85 sm:text-xl">
                بنوفرلك أفضل فلاتر المياه في مصر، تركيب وصيانة ومتابعة دورية لحد باب بيتك.
                <span className="text-white"> مياه شرب آمنة تبدأ من اختيار صح.</span>
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`tel:${site.phoneIntl}`}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-aqua px-8 py-4 text-base font-extrabold text-[#083344] shadow-lg shadow-black/10 transition hover:bg-[#5ee6d5]"
                >
                  <PhoneIcon className="h-5 w-5" />
                  كلمنا دلوقتي
                  <span dir="ltr" className="mr-1">{site.phone}</span>
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-8 py-4 text-base font-bold text-white transition hover:bg-white/10"
                >
                  اعرف خدماتنا
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-7 text-sm text-teal-50/85">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-sand" />
                  <span>تركيب في كل محافظات مصر</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-sand" />
                  <span>تحليل مياه مجاني</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-sand" />
                  <span>ضمان وخدمة ما بعد البيع</span>
                </div>
              </div>
            </div>

            {/* Hero visual card */}
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-b from-white/10 to-transparent blur-sm" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.07] p-6 shadow-2xl backdrop-blur-md sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-teal-100/80">حل متكامل لمياه بيتك</p>
                    <p className="mt-2 text-2xl font-extrabold text-white">اطمن على كل نقطة مياه</p>
                  </div>
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-aqua/15 text-aqua ring-1 ring-aqua/20">
                    <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" aria-hidden="true">
                      <path d="M12 2.5C9.5 5.5 6 9.8 6 13.5a6 6 0 0 0 12 0c0-3.7-3.5-8-6-11Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.4" />
                      <path d="M9.5 14a2.8 2.8 0 0 0 2.8 2.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  {[
                    { label: "فلاتر منزلية", value: "3 / 5 / 7 مراحل" },
                    { label: "صيانة دورية", value: "متابعة تغيير الشمعات" },
                    { label: "تحليل مياه", value: "مجاناً قبل التركيب" },
                    { label: "محطات تحلية", value: "للشركات والمصانع" },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4">
                      <span className="text-sm font-semibold text-teal-50/80">{row.label}</span>
                      <span className="text-sm font-bold text-white sm:text-base">{row.value}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-4 rounded-2xl bg-white p-4 text-slate-900">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-800 text-white">
                    <PhoneIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-500">اتصال سريع</p>
                    <a href={`tel:${site.phoneIntl}`} dir="ltr" className="block text-xl font-extrabold tracking-wide text-teal-900 hover:text-teal-700">
                      {site.phone}
                    </a>
                  </div>
                  <span className="mr-auto hidden rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 sm:inline-flex">رد سريع</span>
                </div>
              </div>
            </div>
          </div>

          <div aria-hidden="true" className="relative h-16 overflow-hidden sm:h-24">
            <svg viewBox="0 0 1440 120" className="absolute bottom-0 h-full w-full" preserveAspectRatio="none">
              <path fill="#f7fbfc" d="M0,64 C90,100 220,118 360,102 C520,82 620,10 760,18 C900,26 980,92 1120,104 C1240,114 1360,96 1440,72 L1440,120 L0,120 Z" />
              <path fill="#3dd6c3" fillOpacity="0.25" d="M0,92 C140,120 300,118 430,98 C560,78 660,38 800,44 C940,50 1040,104 1180,112 C1280,118 1380,108 1440,96 L1440,120 L0,120 Z" />
            </svg>
          </div>
        </section>

        {/* Proof strip */}
        <section className="border-b border-slate-200/80 bg-[#f7fbfc]">
          <div className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {[
              { title: "تحليل مياه مجاني", desc: "قبل التركيب نحدد احتياجك بدقة" },
              { title: "قطع غيار أصلية", desc: "شمعات ومكونات تضمن أداء آمن" },
              { title: "متابعة بعد التركيب", desc: "صيانة دورية ومواعيد تغيير واضحة" },
              { title: "خدمة لحد باب بيتك", desc: "طنطا وكل محافظات مصر" },
            ].map((item, i) => (
              <div key={item.title} className="flex items-start gap-4 rounded-2xl p-2">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-sm font-extrabold text-teal-800">
                  0{i + 1}
                </span>
                <div>
                  <p className="font-bold text-slate-900">{item.title}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
              <div className="relative">
                <div className="absolute -right-4 -top-4 h-24 w-24 rounded-3xl bg-amber-100" aria-hidden="true" />
                <div className="absolute -bottom-6 -left-2 h-32 w-32 rounded-full bg-teal-100" aria-hidden="true" />
                <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-[#f7fbfc] p-8 shadow-sm sm:p-10">
                  <p className="text-sm font-bold text-teal-700">أكوا زمزم في سطر</p>
                  <p className="mt-4 text-2xl font-extrabold leading-10 text-slate-900 sm:text-3xl">
                    مش بنبيع فلتر وبس.
                    <span className="block text-teal-800">إحنا بنقدملك مياه أأمن لعيلتك.</span>
                  </p>
                  <div className="mt-8 space-y-4">
                    {[
                      "خبرة سنين في الفلاتر ومحطات التحلية",
                      "تركيب نضيف ومعاينة حسب نوع المياه",
                      "شمعات أصلية ومتابعة بعد البيع",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-4 ring-1 ring-slate-200">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-700 text-white">
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                            <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        <span className="font-semibold text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 flex items-center gap-4 border-t border-slate-200 pt-6">
                    <div className="flex -space-x-2 space-x-reverse">
                      {["٣", "٥", "٧"].map((n) => (
                        <span key={n} className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-teal-800 text-sm font-bold text-white">
                          {n}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm leading-7 text-slate-600">
                      مراحل فلترة متنوعة تناسب احتياج بيتك وجودة المياه عندك.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <p className="section-label">
                  <span className="h-2 w-2 rounded-full bg-teal-600" />
                  من نحن
                </p>
                <h2 className="section-title">شركة مصرية متخصصة في تكنولوجيا معالجة المياه</h2>
                <p className="mt-6 text-lg leading-9 text-slate-600">
                  <strong className="font-semibold text-slate-900">شركة أكوا زمزم</strong> هي شركة مصرية متخصصة في تكنولوجيا معالجة المياه، بنشتغل بقالنا سنين في مجال الفلاتر ومحطات التحلية.
                </p>
                <p className="mt-4 text-lg leading-9 text-slate-600">
                  هدفنا إن كل بيت في مصر يشرب مياه نضيفة وآمنة 100%، من غير قلق ولا وجع دماغ.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <div className="flex items-center gap-3 text-teal-800">
                      <LocationIcon className="h-5 w-5" />
                      <p className="font-bold text-slate-900">العنوان</p>
                    </div>
                    <p className="mt-3 leading-7 text-slate-600">{site.address.full}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <div className="flex items-center gap-3 text-teal-800">
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M3.6 9h16.8M3.6 15h16.8" strokeLinecap="round" />
                        <path d="M11.5 3a17 17 0 0 0 0 18M12.5 3a17 17 0 0 1 0 18" />
                      </svg>
                      <p className="font-bold text-slate-900">نطاق الخدمة</p>
                    </div>
                    <p className="mt-3 leading-7 text-slate-600">
                      القاهرة، الاسكندرية، مدينتي، التجمع، العبور، طنطا، وأي مكان في مصر.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-24 bg-[#f2f8f9] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
              <div>
                <p className="section-label">
                  <span className="h-2 w-2 rounded-full bg-teal-600" />
                  خدماتنا
                </p>
                <h2 className="section-title">كل ما تحتاجه لمياه أنضف وأأمن</h2>
              </div>
              <p className="text-lg leading-9 text-slate-600 lg:pb-2">
                من تركيب فلتر مياه منزلي لحد محطات تحلية للشركات — أكوا زمزم بتقدم لك حل مناسب حسب جودة المياه واحتياجك الحقيقي.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-6">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  className={`group relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg ${
                    index < 2 ? "xl:col-span-3" : "xl:col-span-2"
                  }`}
                >
                  <div className="absolute left-5 top-5 text-5xl font-black text-slate-100 transition group-hover:text-teal-50">
                    {service.number}
                  </div>
                  <div className="relative">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-800 text-white shadow-sm shadow-teal-900/10">
                      <ServiceIcon name={service.icon} />
                    </div>
                    <h3 className="mt-6 text-xl font-extrabold text-slate-900">{service.title}</h3>
                    <p className="mt-3 text-base leading-8 text-slate-600">{service.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[1.75rem] bg-[#083344] px-6 py-7 text-white sm:flex-row sm:items-center sm:px-8">
              <div>
                <p className="text-lg font-bold">مش عارف أنهي فلتر مناسب ليك؟</p>
                <p className="mt-1 text-teal-100/80">كلمنا وهنساعدك تختار بعد تحليل المياه.</p>
              </div>
              <a
                href={`tel:${site.phoneIntl}`}
                className="inline-flex items-center gap-2 rounded-full bg-aqua px-6 py-3.5 font-extrabold text-[#083344] transition hover:bg-[#5ee6d5]"
              >
                <PhoneIcon className="h-4 w-4" />
                اطلب استشارة وتحليل مياه
              </a>
            </div>
          </div>
        </section>

        {/* Why us */}
        <section id="why-us" className="scroll-mt-24 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
              <div className="rounded-[2rem] bg-[#0f4c5c] p-8 text-white sm:p-10">
                <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold text-teal-50">
                  <span className="h-2 w-2 rounded-full bg-aqua" />
                  ليه تختار أكوا زمزم؟
                </p>
                <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                  ثقة وجودة وخدمة تريح بالك
                </h2>
                <p className="mt-5 text-lg leading-9 text-teal-50/85">
                  بنهتم بالتفاصيل الصغيرة اللي بتفرق في جودة المياه وعمر الفلتر، وهدفنا دايمًا إنك تطمن على مياه بيتك.
                </p>

                <div className="mt-8 border-t border-white/15 pt-8">
                  <p className="text-sm font-bold text-teal-100">مناطق الخدمة</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {site.serviceAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 rounded-2xl bg-white/10 p-5 ring-1 ring-white/10">
                  <p className="text-sm text-teal-100/80">محتاج مساعدة سريعة؟</p>
                  <a href={`tel:${site.phoneIntl}`} className="mt-2 inline-flex items-center gap-2 text-2xl font-extrabold text-white hover:text-aqua">
                    <PhoneIcon className="h-5 w-5 text-aqua" />
                    <span dir="ltr">{site.phone}</span>
                  </a>
                </div>
              </div>

              <div className="grid gap-4">
                {reasons.map((reason, index) => (
                  <div
                    key={reason.title}
                    className="flex gap-4 rounded-2xl border border-slate-200 bg-[#fbfefd] p-5"
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-sm font-extrabold text-amber-900">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{reason.title}</h3>
                      <p className="mt-1 leading-8 text-slate-600">{reason.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 bg-[#f2f8f9] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <p className="section-label">
                  <span className="h-2 w-2 rounded-full bg-teal-600" />
                  أسئلة شائعة
                </p>
                <h2 className="section-title">أسئلة بتتكرر قبل تركيب الفلتر</h2>
                <p className="section-lead">
                  إجابات سريعة على أكثر الأسئلة اللي بتوصلنا عن فلاتر المياه والصيانة والتركيب.
                </p>
                <div className="mt-8 rounded-2xl border border-teal-100 bg-white p-5">
                  <p className="font-bold text-slate-900">لسه عندك سؤال؟</p>
                  <p className="mt-2 leading-7 text-slate-600">تواصل معنا مباشرة وهنرد عليك ونساعدك تختار الأنسب.</p>
                  <a href={`tel:${site.phoneIntl}`} className="mt-4 inline-flex items-center gap-2 font-bold text-teal-800 hover:text-teal-950">
                    <PhoneIcon className="h-4 w-4" />
                    <span dir="ltr">{site.phone}</span>
                  </a>
                </div>
              </div>

              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <details
                    key={faq.question}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm open:border-teal-200"
                  >
                    <summary className="cursor-pointer list-none text-lg font-bold text-slate-900 marker:content-none">
                      <span className="flex items-start justify-between gap-4">
                        <span className="flex items-start gap-3">
                          <span className="mt-0.5 text-sm font-extrabold text-teal-700">0{index + 1}</span>
                          <span>{faq.question}</span>
                        </span>
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition group-open:rotate-45 group-open:bg-teal-800 group-open:text-white">
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                          </svg>
                        </span>
                      </span>
                    </summary>
                    <p className="mt-4 pr-8 leading-8 text-slate-600">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid overflow-hidden rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-900/5 lg:grid-cols-[1.1fr_.9fr]">
              <div className="bg-[#083344] p-8 text-white sm:p-10 lg:p-12">
                <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold text-teal-50">
                  <span className="h-2 w-2 rounded-full bg-aqua" />
                  تواصل معنا
                </p>
                <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                  مستني إيه؟
                  <span className="mt-2 block text-aqua">كلمنا دلوقتي واطمن على مياه بيتك.</span>
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-9 text-teal-50/85">
                  فريق أكوا زمزم جاهز يساعدك في اختيار فلتر المياه المناسب، ويحددلك موعد التركيب أو الصيانة في أسرع وقت.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={`tel:${site.phoneIntl}`}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-aqua px-7 py-4 text-base font-extrabold text-[#083344] transition hover:bg-[#5ee6d5]"
                  >
                    <PhoneIcon className="h-5 w-5" />
                    اتصل بنا: <span dir="ltr">{site.phone}</span>
                  </a>
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-7 py-4 text-base font-bold text-white transition hover:bg-white/10"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    واتساب
                  </a>
                </div>
              </div>

              <div className="bg-[#fbfefd] p-8 sm:p-10 lg:p-12">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-100 text-teal-800">
                      <PhoneIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-500">الهاتف / واتساب</p>
                      <a href={`tel:${site.phoneIntl}`} dir="ltr" className="mt-1 block text-2xl font-extrabold text-slate-900 hover:text-teal-800">
                        {site.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-100 text-teal-800">
                      <LocationIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-500">العنوان</p>
                      <p className="mt-1 text-lg font-bold text-slate-900">{site.address.full}</p>
                      <p className="mt-1 text-sm text-slate-500">طنطا، الغربية، مصر</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-100 text-teal-800">
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-500">فيسبوك</p>
                      <a
                        href={site.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-lg font-bold text-slate-900 underline decoration-teal-200 underline-offset-4 hover:text-teal-800"
                      >
                        تابع صفحة أكوا زمزم
                      </a>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                    <p className="font-bold text-amber-950">معلومة سريعة</p>
                    <p className="mt-1 text-sm leading-7 text-amber-900/80">
                      بنعمل تحليل مياه مجاني قبل التركيب علشان نرشحلك الفلتر أو المحطة المناسبة.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-[#f7fbfc]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_.8fr_.8fr] lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-800 text-white">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
                  <path d="M12 2.5C9.5 5.5 6 9.8 6 13.5a6 6 0 0 0 12 0c0-3.7-3.5-8-6-11Z" fill="currentColor" />
                </svg>
              </span>
              <div>
                <p className="text-lg font-extrabold text-slate-900">أكوا زمزم</p>
                <p className="text-sm text-slate-500">تكنولوجيا معالجة المياه</p>
              </div>
            </div>
            <p className="mt-4 max-w-md leading-8 text-slate-600">
              فلاتر مياه، تركيب، صيانة، وتغيير شمعات أصلية في طنطا وكل محافظات مصر. مياه نضيفة لصحة عيلتك.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-extrabold text-slate-900">روابط</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li><a className="hover:text-teal-800" href="#about">من نحن</a></li>
              <li><a className="hover:text-teal-800" href="#services">خدماتنا</a></li>
              <li><a className="hover:text-teal-800" href="#why-us">ليه تختار أكوا زمزم</a></li>
              <li><a className="hover:text-teal-800" href="#faq">أسئلة شائعة</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-extrabold text-slate-900">تواصل</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li><a className="font-semibold text-slate-800 hover:text-teal-800" href={`tel:${site.phoneIntl}`} dir="ltr">{site.phone}</a></li>
              <li>{site.address.full}</li>
              <li><a className="hover:text-teal-800" href={site.facebook} target="_blank" rel="noopener noreferrer">صفحة فيسبوك</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-200">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p>© 2026 {site.legalName}. جميع الحقوق محفوظة.</p>
            <p>فلاتر مياه • تركيب • صيانة • محطات تحلية</p>
          </div>
        </div>
      </footer>

      {/* Floating actions */}
      <div className="fixed bottom-5 left-5 z-50 flex flex-col gap-3">
        <a
          href={`tel:${site.phoneIntl}`}
          aria-label="اتصل بنا"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal-800 text-white shadow-lg shadow-teal-950/20 transition hover:bg-teal-900 sm:hidden"
        >
          <PhoneIcon className="h-5 w-5" />
        </a>
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="تواصل معنا عبر واتساب"
          className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-950/20 transition hover:brightness-95"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
      </div>
    </div>
  );
}
