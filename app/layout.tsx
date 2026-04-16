import type { Metadata } from "next";
import { Schibsted_Grotesk, Young_Serif } from "next/font/google";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  weight: ["400", "500", "700", "800", "900"],
  display: "swap",
});

const youngSerif = Young_Serif({
  subsets: ["latin"],
  variable: "--font-young",
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Frey's Handyman Services | Veteran-Owned Merced Handyman",
  description:
    "Frey's Handyman Services — veteran-owned handyman in Merced, CA. Honest pricing, quality work. Fencing, plumbing, carpentry, locks, furniture assembly & more. 4.8★ / 44 reviews. Mon–Sat 7am–8pm, Sun 10am–5pm. Call Robert: (209) 291-4793.",
  keywords:
    "handyman merced ca, veteran owned handyman, freys handyman services, fence installation merced, plumbing repair merced, honest handyman merced",
  openGraph: {
    title: "Frey's Handyman Services | Veteran-Owned Merced Handyman",
    description:
      "Honest pricing. Done right the first time. 4.8★ / 44 Reviews. Veteran-owned.",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Frey's Handyman Services",
  description:
    "Veteran-owned handyman services in Merced, CA. Fencing, plumbing repair, carpentry, lock installation, furniture assembly, and general home repairs. Honest pricing, punctual service.",
  telephone: "(209) 291-4793",
  areaServed: { "@type": "City", name: "Merced" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      opens: "07:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday"],
      opens: "10:00",
      closes: "17:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "44",
    bestRating: "5",
    worstRating: "1",
  },
  hasMap:
    "https://www.google.com/maps/search/?api=1&query=Frey%27s%20Handyman%20Services&query_place_id=ChIJ93h7uWlDkYARAzwHjmGEZS8",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${schibsted.variable} ${youngSerif.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body style={{ fontFamily: "var(--font-schibsted), sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
