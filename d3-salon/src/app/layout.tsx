import type { Metadata } from "next";
import { Inter, Playfair_Display, Montserrat } from "next/font/google";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { BackgroundEffects } from "@/components/ui/BackgroundEffects";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["600"],
});

export const metadata: Metadata = {
  title: "D3 Salon | Premium Hair Salon in Little Elm, TX",
  description: "D3 Salon — Where Beauty Meets Confidence. Premium hair styling, color, treatments, and beauty services in Little Elm, Texas.",
  keywords: ["Hair Salon Little Elm", "Best Hair Salon Little Elm TX", "Hair Styling Little Elm", "Hair Color Services Little Elm", "Beauty Salon Little Elm Texas"],
  openGraph: {
    title: "D3 Salon | Premium Hair Salon in Little Elm, TX",
    description: "Premium hair styling, color, treatments, and beauty services crafted to elevate your look.",
    url: "https://d3salon.com",
    siteName: "D3 Salon",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "D3 Salon | Premium Hair Salon",
    description: "Premium hair styling, color, treatments, and beauty services.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  "name": "D3 Salon",
  "image": "https://d3salon.com/logo.png",
  "@id": "https://d3salon.com",
  "url": "https://d3salon.com",
  "telephone": "+14699807770",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1717 E Eldorado Pkwy Suite 100",
    "addressLocality": "Little Elm",
    "addressRegion": "TX",
    "postalCode": "75068",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 33.1610,
    "longitude": -96.9389
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "19:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "09:00",
      "closes": "17:00"
    }
  ],
  "sameAs": [
    "https://www.facebook.com/d3salonlittleelm/",
    "https://www.instagram.com/d3salon/"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${montserrat.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground relative">
        <BackgroundEffects />
        <CustomCursor />
        <div className="relative z-10 flex-1 flex flex-col">{children}</div>
      </body>
    </html>
  );
}
