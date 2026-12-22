import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const services = [
  {
    title: "تركيب فلاتر المياه",
    description:
      "تركيب فلاتر مياه منزلية 3 مراحل و5 مراحل و7 مراحل بأعلى جودة وأفضل سعر، مع اختيار الفلتر المناسب حسب طبيعة المياه عندك.",
    icon: "filter",
  },
  {
    title: "صيانة دورية ومتابعة",
    description:
      "بنتابع معاك تغيير الشمعات في معادها ونفحص الفلتر بالكامل، عشان يفضل شغال بكفاءة ويوفرلك مياه نضيفة طول الوقت.",
    icon: "wrench",
  },
  {
    title: "تغيير شمعات وقطع غيار أصلية",
    description:
      "متوفر عندنا كل أنواع الشمعات وقطع الغيار الأصلية لفلاتر المياه، بضمان وجودة تضمن لك أداء آمن وموثوق.",
    icon: "parts",
  },
  {
    title: "تحليل مياه مجاني",
    description:
      "بنقيس نسبة الأملاح والشوائب عندك في البيت مجاناً قبل التركيب، علشان نرشحلك الحل الأنسب لمياهك.",
    icon: "test",
  },
  {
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
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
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
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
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
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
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
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-full bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3" aria-label="أكوا زمزم - الصفحة الرئيسية">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand text-white shadow-sm">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
                <path d="M12 2.5C9.5 5.5 6 9.8 6 13.5a6 6 0 0 0 12 0c0-3.7-3.5-8-6-11Z" fill="currentColor" fillOpacity="0.95" />
                <path d="M9.5 14a2.8 2.8 0 0 0 2.8 2.3" stroke="#7dd3fc" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </span>
            <span className="leading-tight">
              <span className="block text-lg font-extrabold text-slate-900">أكوا زمزم</span>
              <span className="block text-xs font-medium text-slate-500">تكنولوجيا معالجة المياه</span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex" aria-label="التنقل الرئيسي">
            <a className="transition hover:text-brand" href="#about">من نحن</a>
            <a className="transition hover:text-brand" href="#services">خدماتنا</a>
            <a className="transition hover:text-brand" href="#why-us">ليه تختارنا</a>
            <a className="transition hover:text-brand" href="#faq">أسئلة شائعة</a>
            <a className="transition hover:text-brand" href="#contact">تواصل معنا</a>
          </nav>

          <a
            href={`tel:${site.phoneIntl}`}
            className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-dark"
          >
            <PhoneIcon className="h-4 w-4" />
            <span className="hidden sm:inline">اتصل الآن</span>
            <span dir="ltr" className="tracking-wide">{site.phone}</span>
          </a>
        </div>
      </header>

      <main id="home">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-white">
          <div className="absolute inset-x-0 top-0 -z-0 h-full">
            <div className="absolute -top-24 left-[-6rem] h-72 w-72 rounded-full bg-sky-100 blur-3xl" />
            <div className="absolute top-20 right-[-4rem] h-72 w-72 rounded-full bg-cyan-100 blur-3xl" />
          </div>
          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-10 lg:px-8 lg:py-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-1.5 text-sm font-semibold text-brand shadow-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                خدمة في طنطا وكل محافظات مصر
              </p>
              <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                <span className="block">{site.legalName}</span>
                <span className="mt-3 block text-brand">مياه نضيفة.. لصحة عيلتك</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                بنوفرلك أفضل <strong className="font-semibold text-slate-800">فلاتر المياه في مصر</strong>، تركيب وصيانة ومتابعة دورية لحد باب بيتك.
                لأن صحة عيلتك تبدأ من مياه شرب نظيفة وآمنة.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={`tel:${site.phoneIntl}`}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand px-7 py-4 text-base font-bold text-white shadow-lg shadow-sky-900/10 transition hover:bg-brand-dark"
                >
                  <PhoneIcon className="h-5 w-5" />
                  كلمنا دلوقتي
                </a>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-7 py-4 text-base font-bold text-emerald-700 transition hover:bg-emerald-100"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  تواصل واتساب
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckIcon className="h-5 w-5 text-emerald-600" />
                  <span>تركيب نضيف وضمان حقيقي</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckIcon className="h-5 w-5 text-emerald-600" />
                  <span>تحليل مياه مجاني قبل التركيب</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckIcon className="h-5 w-5 text-emerald-600" />
                  <span>متابعة وصيانة دورية</span>
                </div>
              </div>

              <p className="mt-8 text-base font-semibold text-slate-700">
                <span className="text-slate-500">رقم التواصل: </span>
                <a href={`tel:${site.phoneIntl}`} dir="ltr" className="text-brand underline decoration-sky-200 underline-offset-4 hover:decoration-brand">
                  {site.phone}
                </a>
              </p>
            </div>

            <div className="relative">
              <div className="relative mx-auto max-w-xl rounded-[2rem] border border-sky-100 bg-white p-6 shadow-2xl shadow-sky-900/5 sm:p-8">
                <div className="absolute -top-4 left-8 rounded-full bg-emerald-600 px-4 py-1.5 text-sm font-bold text-white shadow">
                  مياه آمنة 100%
                </div>
                <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-light text-brand">
                    <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" aria-hidden="true">
                      <path d="M12 2.5C9.5 5.5 6 9.8 6 13.5a6 6 0 0 0 12 0c0-3.7-3.5-8-6-11Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M9.5 14a2.8 2.8 0 0 0 2.8 2.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xl font-extrabold text-slate-900">فلترك المناسب.. على حسب مياهك</p>
                    <p className="mt-1 text-sm text-slate-500">نحلل المياه ونرشحلك الحل الأفضل</p>
                  </div>
                </div>

                <ul className="mt-6 space-y-4">
                  {[
                    "فلاتر 3 مراحل و5 مراحل و7 مراحل",
                    "شمعات وقطع غيار أصلية",
                    "صيانة دورية ومتابعة في المعاد",
                    "محطات تحلية للمنازل والشركات",
                    "تركيب في طنطا وكل محافظات مصر",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-base leading-7 text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 rounded-2xl bg-slate-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white">
                      <PhoneIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">اتصل بنا الآن</p>
                      <a href={`tel:${site.phoneIntl}`} dir="ltr" className="text-lg font-bold text-slate-900 hover:text-brand">
                        {site.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="border-y border-slate-100 bg-slate-50/70">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
            {[
              { value: "100%", label: "اهتمام بجودة المياه" },
              { value: "3-5-7", label: "مراحل فلترة متنوعة" },
              { value: "مجاني", label: "تحليل مياه قبل التركيب" },
              { value: "مصر", label: "نوصلك في كل المحافظات" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl font-extrabold text-brand sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-sm font-medium text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
            <div>
              <p className="text-sm font-bold tracking-wide text-brand">من نحن</p>
              <h2 className="section-heading mt-3">
                شركة مصرية متخصصة في تكنولوجيا معالجة المياه
              </h2>
              <p className="mt-6 text-lg leading-9 text-slate-600">
                <strong className="font-semibold text-slate-800">شركة أكوا زمزم</strong> هي شركة مصرية متخصصة في تكنولوجيا معالجة المياه، بنشتغل بقالنا سنين في مجال الفلاتر ومحطات التحلية.
              </p>
              <p className="mt-4 text-lg leading-9 text-slate-600">
                هدفنا إن كل بيت في مصر يشرب مياه نضيفة وآمنة 100%، من غير قلق ولا وجع دماغ. علشان كده بنختار قطع غيار أصلية، وبنركب بعناية، وبنتابع معاك بعد التركيب.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <LocationIcon className="mt-0.5 h-6 w-6 shrink-0 text-brand" />
                  <div>
                    <p className="font-bold text-slate-900">العنوان</p>
                    <p className="mt-1 text-slate-600">{site.address.full}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <svg className="mt-0.5 h-6 w-6 shrink-0 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3.6 9h16.8M3.6 15h16.8" strokeLinecap="round" />
                    <path d="M11.5 3a17 17 0 0 0 0 18M12.5 3a17 17 0 0 1 0 18" />
                  </svg>
                  <div>
                    <p className="font-bold text-slate-900">نخدم كل محافظات مصر</p>
                    <p className="mt-1 text-slate-600">
                      بنركب في القاهرة، الاسكندرية، مدينتي، التجمع، العبور، طنطا، وأي مكان في مصر.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-[2rem] bg-gradient-to-br from-brand to-cyan-600 p-8 text-white shadow-xl sm:p-10">
                <p className="text-sm font-semibold text-sky-100">رسالتنا</p>
                <h3 className="mt-3 text-2xl font-extrabold leading-9 sm:text-3xl">
                  كل بيت يستحق مياه شرب نظيفة وآمنة
                </h3>
                <p className="mt-5 text-base leading-8 text-sky-50/95">
                  من أول تحليل المياه لحد التركيب والمتابعة، هدفنا نوفرلك حل عملي وموثوق يناسب بيتك أو شركتك. مش مجرد فلتر وبس — إحنا خدمة كاملة تطمنك على مياه عيلتك.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    "خبرة في الفلاتر ومحطات التحلية",
                    "قطع غيار وشمعات أصلية",
                    "تركيب احترافي ونضيف",
                    "متابعة بعد البيع",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3">
                      <CheckIcon className="h-5 w-5 shrink-0 text-cyan-200" />
                      <span className="text-sm font-semibold">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-24 bg-slate-50 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold tracking-wide text-brand">خدماتنا</p>
              <h2 className="section-heading mt-3">حلول متكاملة لمعالجة وتنقية المياه</h2>
              <p className="section-subheading">
                من تركيب فلتر مياه منزلي لحد محطات تحلية للشركات — أكوا زمزم بتقدم لك كل اللي تحتاجه لمياه أنضف وأأمن.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light text-brand ring-1 ring-sky-100">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <h3 className="mt-5 text-xl font-extrabold text-slate-900">{service.title}</h3>
                  <p className="mt-3 text-base leading-8 text-slate-600">{service.description}</p>
                </article>
              ))}
            </div>

            <div className="mt-10 rounded-3xl border border-sky-100 bg-white p-6 text-center shadow-sm sm:p-8">
              <p className="text-lg font-semibold text-slate-800">
                مش عارف أنهي فلتر مناسب ليك؟ 
                <span className="text-slate-600"> كلمنا وهنساعدك تختار بعد تحليل المياه.</span>
              </p>
              <a
                href={`tel:${site.phoneIntl}`}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 font-bold text-white transition hover:bg-brand-dark"
              >
                <PhoneIcon className="h-4 w-4" />
                اطلب استشارة وتحليل مياه
              </a>
            </div>
          </div>
        </section>

        {/* Why us */}
        <section id="why-us" className="scroll-mt-24 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
              <div>
                <p className="text-sm font-bold tracking-wide text-brand">ليه تختار أكوا زمزم؟</p>
                <h2 className="section-heading mt-3">ثقة وجودة وخدمة تريح بالك</h2>
                <p className="section-subheading">
                  بنهتم بالتفاصيل الصغيرة اللي بتفرق في جودة المياه وعمر الفلتر، وهدفنا دايمًا إنك تطمن على مياه بيتك.
                </p>
                <div className="mt-8 rounded-3xl bg-brand-light p-6 ring-1 ring-sky-100">
                  <h3 className="text-lg font-extrabold text-slate-900">مناطق الخدمة</h3>
                  <p className="mt-3 leading-8 text-slate-600">
                    بنقدم خدمة تركيب وصيانة فلاتر المياه في:
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {site.serviceAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                {reasons.map((reason) => (
                  <div
                    key={reason.title}
                    className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <CheckIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{reason.title}</h3>
                      <p className="mt-1 leading-7 text-slate-600">{reason.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 bg-slate-50 py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-sm font-bold tracking-wide text-brand">أسئلة شائعة</p>
              <h2 className="section-heading mt-3">أسئلة مهمة قبل تركيب فلتر المياه</h2>
              <p className="section-subheading">
                إجابات سريعة على أكثر الأسئلة اللي بتوصلنا عن فلاتر المياه والصيانة والتركيب.
              </p>
            </div>

            <div className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm open:border-sky-200 open:bg-white"
                >
                  <summary className="cursor-pointer list-none pr-1 text-lg font-bold text-slate-900 marker:content-none">
                    <span className="flex items-center justify-between gap-4">
                      <span>{faq.question}</span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition group-open:rotate-45 group-open:bg-brand-light group-open:text-brand">
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                        </svg>
                      </span>
                    </span>
                  </summary>
                  <p className="mt-4 leading-8 text-slate-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-dark via-brand to-cyan-700 text-white shadow-xl">
              <div className="grid gap-10 p-8 sm:p-10 lg:grid-cols-2 lg:items-center lg:p-12">
                <div>
                  <p className="text-sm font-bold tracking-wide text-sky-100">تواصل معنا</p>
                  <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
                    مستني إيه؟ كلمنا دلوقتي واطمن على مياه بيتك
                  </h2>
                  <p className="mt-5 max-w-xl text-lg leading-8 text-sky-50/90">
                    فريق أكوا زمزم جاهز يساعدك في اختيار فلتر المياه المناسب، ويحددلك موعد التركيب أو الصيانة في أسرع وقت.
                  </p>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={`tel:${site.phoneIntl}`}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 text-base font-bold text-brand-dark transition hover:bg-sky-50"
                    >
                      <PhoneIcon className="h-5 w-5" />
                      اتصل بنا: <span dir="ltr">{site.phone}</span>
                    </a>
                    <a
                      href={site.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-7 py-4 text-base font-bold text-white transition hover:bg-white/15"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      راسلنا على واتساب
                    </a>
                  </div>
                </div>

                <div className="rounded-3xl bg-white/10 p-6 ring-1 ring-white/15 backdrop-blur-sm">
                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                        <PhoneIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm text-sky-100">الهاتف</p>
                        <a href={`tel:${site.phoneIntl}`} dir="ltr" className="mt-1 block text-xl font-bold hover:text-sky-100">
                          {site.phone}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                        <LocationIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm text-sky-100">العنوان</p>
                        <p className="mt-1 text-lg font-semibold">{site.address.full}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-sky-100">فيسبوك</p>
                        <a
                          href={site.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-block text-lg font-semibold underline decoration-white/30 underline-offset-4 hover:decoration-white"
                        >
                          تابعنا على فيسبوك
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand text-white">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
                  <path d="M12 2.5C9.5 5.5 6 9.8 6 13.5a6 6 0 0 0 12 0c0-3.7-3.5-8-6-11Z" fill="currentColor" />
                </svg>
              </span>
              <div>
                <p className="text-lg font-extrabold text-slate-900">أكوا زمزم</p>
                <p className="text-sm text-slate-500">تكنولوجيا معالجة المياه</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm leading-8 text-slate-600">
              فلاتر مياه، تركيب، صيانة، وتغيير شمعات أصلية في طنطا وكل محافظات مصر. مياه نضيفة لصحة عيلتك.
            </p>
          </div>

          <div>
            <h3 className="text-base font-bold text-slate-900">روابط سريعة</h3>
            <ul className="mt-4 space-y-3 text-slate-600">
              <li><a className="hover:text-brand" href="#about">من نحن</a></li>
              <li><a className="hover:text-brand" href="#services">خدماتنا</a></li>
              <li><a className="hover:text-brand" href="#why-us">ليه تختار أكوا زمزم</a></li>
              <li><a className="hover:text-brand" href="#faq">أسئلة شائعة</a></li>
              <li><a className="hover:text-brand" href="#contact">تواصل معنا</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-bold text-slate-900">بيانات التواصل</h3>
            <ul className="mt-4 space-y-3 text-slate-600">
              <li>
                <a className="hover:text-brand" href={`tel:${site.phoneIntl}`} dir="ltr">{site.phone}</a>
              </li>
              <li>{site.address.full}</li>
              <li>
                <a className="hover:text-brand" href={site.facebook} target="_blank" rel="noopener noreferrer">
                  صفحة فيسبوك
                </a>
              </li>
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

      {/* Floating WhatsApp */}
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل معنا عبر واتساب"
        className="fixed bottom-5 left-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-900/20 transition hover:bg-emerald-600"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
