import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileUtilityBar from "@/components/MobileUtilityBar";
import { BUSINESS_INFO } from "@/lib/business-info";

const serifFont = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#2F5748",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: "Kelly's Ice Cream | Mount Bethel, PA | Homemade Hard Ice Cream & Food",
    template: "%s | Kelly's Ice Cream Mount Bethel",
  },
  description:
    "Homemade here. Worth the stop. Est. 1990. Serving sundaes and smiles on Route 611 in Mount Bethel, PA. 50+ hard ice cream flavors made on-site, plus fresh grill favorites and cakes.",
  keywords: [
    "Kelly's Ice Cream",
    "Mount Bethel ice cream",
    "Delaware Water Gap ice cream",
    "Route 611 food",
    "homemade ice cream PA",
    "Slate Belt ice cream",
    "Portland PA ice cream",
    "ice cream cakes Mount Bethel",
    "570-897-7681",
  ],
  authors: [{ name: "Kelly's Ice Cream" }],
  creator: "Kelly's Ice Cream",
  metadataBase: new URL("https://kellysicecream.com"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kellysicecream.com",
    siteName: "Kelly's Ice Cream",
    title: "Kelly's Ice Cream | Mount Bethel, PA",
    description:
      "Est. 1990. Serving sundaes and smiles! 50+ hard ice cream flavors made on-site, fresh grill favorites, and cakes on scenic Route 611 in Mount Bethel, PA.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Kelly's Ice Cream - Est. 1990 Mount Bethel PA - Serving sundaes and smiles!",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kelly's Ice Cream | Mount Bethel, PA",
    description:
      "Est. 1990. 50+ hard ice cream flavors made on-site, fresh grill favorites, and sundaes on Route 611.",
    images: ["/og-image.jpg"],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // LocalBusiness / Restaurant / Ice Cream Shop JSON-LD structured schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "IceCreamShop"],
    name: BUSINESS_INFO.name,
    legalName: BUSINESS_INFO.legalName,
    description:
      "Handcrafted homemade ice cream made on-site with 50+ hard flavors, full lunch and dinner grill, and custom ice cream cakes on Route 611 in Mount Bethel, PA.",
    image: "https://kellysicecream.com/og-image.jpg",
    logo: "https://kellysicecream.com/kellys-logo-circle.png",
    telephone: BUSINESS_INFO.phone,
    email: BUSINESS_INFO.email,
    url: "https://kellysicecream.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address.street,
      addressLocality: BUSINESS_INFO.address.city,
      addressRegion: BUSINESS_INFO.address.state,
      postalCode: BUSINESS_INFO.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS_INFO.geo.latitude,
      longitude: BUSINESS_INFO.geo.longitude,
    },
    openingHoursSpecification: [
      // Summer (June 1 - August 31): Open Every Day 11:00 AM - 9:00 PM
      {
        "@type": "OpeningHoursSpecification",
        validFrom: "2026-06-01",
        validThrough: "2026-08-31",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "11:00",
        closes: "21:00",
      },
      // Spring (April 1 - May 31): Wed-Fri 4:00 PM - 9:00 PM
      {
        "@type": "OpeningHoursSpecification",
        validFrom: "2026-04-01",
        validThrough: "2026-05-31",
        dayOfWeek: ["Wednesday", "Thursday", "Friday"],
        opens: "16:00",
        closes: "21:00",
      },
      // Spring (April 1 - May 31): Sat-Sun 11:00 AM - 9:00 PM
      {
        "@type": "OpeningHoursSpecification",
        validFrom: "2026-04-01",
        validThrough: "2026-05-31",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "11:00",
        closes: "21:00",
      },
      // Fall (September 1 - October 31): Wed-Fri 4:00 PM - 9:00 PM
      {
        "@type": "OpeningHoursSpecification",
        validFrom: "2026-09-01",
        validThrough: "2026-10-31",
        dayOfWeek: ["Wednesday", "Thursday", "Friday"],
        opens: "16:00",
        closes: "21:00",
      },
      // Fall (September 1 - October 31): Sat-Sun 11:00 AM - 9:00 PM
      {
        "@type": "OpeningHoursSpecification",
        validFrom: "2026-09-01",
        validThrough: "2026-10-31",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "11:00",
        closes: "21:00",
      },
    ],
    sameAs: [
      BUSINESS_INFO.socials.facebook,
      BUSINESS_INFO.socials.instagram,
    ],
    servesCuisine: ["Ice Cream", "American", "Burgers", "Desserts", "Sundaes"],
    priceRange: "$$",
    paymentAccepted: "Cash, Credit Card",
    acceptsReservations: false,
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "Outdoor Seating",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Parking Available",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Wheelchair Accessible",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Dog Friendly Lawn",
        value: true,
      },
    ],
    hasMenu: "https://kellysicecream.com/menu",
  };

  return (
    <html lang="en" className={`${serifFont.variable} ${sansFont.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FAF7F0] text-farmhouse-slate antialiased">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <MobileUtilityBar />
      </body>
    </html>
  );
}
