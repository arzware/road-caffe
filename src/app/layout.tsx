import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import {
  ROAD_CAFE_ADDRESS,
  ROAD_CAFE_NAME,
  ROAD_CAFE_OPENING_HOURS,
  ROAD_CAFE_PHONE,
} from "@/lib/site-config";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://roadcafe.example"),
  title: "Road Cafe | Premium Coffee, Warm Atmosphere & Signature Drinks",
  description:
    "Visit Road Cafe for signature coffee, warm ambience, fresh desserts, events, offers, and a premium cafe experience designed for every stop along the way.",
  openGraph: {
    title: "Road Cafe | Premium Coffee, Warm Atmosphere & Signature Drinks",
    description:
      "A premium, cinematic cafe experience built for the pause between destinations. Signature coffee, warm ambience, and a place worth visiting.",
    type: "website",
    images: ["/images/hero-bg.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Road Cafe | Premium Coffee, Warm Atmosphere & Signature Drinks",
    description:
      "A premium, cinematic cafe experience built for the pause between destinations.",
    images: ["/images/hero-bg.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: ROAD_CAFE_NAME,
  image: "/images/hero-bg.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: ROAD_CAFE_ADDRESS,
  },
  telephone: ROAD_CAFE_PHONE,
  servesCuisine: "Coffee, Desserts, Light Bites",
  priceRange: "$$",
  openingHoursSpecification: ROAD_CAFE_OPENING_HOURS.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.days,
    opens: h.hours.split(/[–-]/)[0]?.trim(),
    closes: h.hours.split(/[–-]/)[1]?.trim(),
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <div className="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
