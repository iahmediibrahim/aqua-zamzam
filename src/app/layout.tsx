import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f6f78",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "أكوا زمزم | فلاتر مياه وتركيب وصيانة في مصر",
    template: "%s | أكوا زمزم",
  },
  description: site.description,
  keywords: [...site.keywords],
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  category: "Water Treatment",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: "/",
    siteName: site.name,
    title: "أكوا زمزم | فلاتر مياه وتركيب وصيانة في مصر",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "أكوا زمزم | فلاتر مياه وتركيب وصيانة في مصر",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  other: {
    "geo.region": "EG-GH",
    "geo.placename": "Tanta",
    "geo.position": "30.7865;31.0004",
    ICBM: "30.7865, 31.0004",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} h-full scroll-smooth`}>
      <body className="min-h-full bg-white text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
