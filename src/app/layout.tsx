import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import WhatsAppWidget from "@/components/whatsapp-widget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Maki Security Consultancy | Professional Security Services in Nairobi, Kenya",
  description: "Professional security guarding, crowd control, dog training, forensic investigation, and 24/7 monitoring services in Nairobi, Kenya. Trusted by businesses and institutions.",
  keywords: ["security services", "security guarding", "crowd control", "forensic investigation", "Nairobi", "Kenya", "dog training", "24/7 monitoring"],
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
  alternates: {
    canonical: "https://makisecurityconsult.vercel.app",
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "https://makisecurityconsult.vercel.app",
    siteName: "Maki Security Consultancy",
    title: "Maki Security Consultancy | Professional Security Services",
    description: "Professional security guarding, crowd control, dog training, forensic investigation, and 24/7 monitoring in Nairobi, Kenya.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Maki Security Consultancy",
  description: "Professional security services including guarding, crowd control, dog training, forensic investigation, and 24/7 monitoring in Nairobi, Kenya.",
  url: "https://makisecurityconsult.vercel.app",
  telephone: "+254110930990",
  email: "makiconsultancy@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "P.O. BOX 3150-00506",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  areaServed: {
    "@type": "City",
    name: "Nairobi",
  },
  priceRange: "$$",
  hoursOfOperation: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased bg-background`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
        <WhatsAppWidget />
      </body>
    </html>
  );
}
