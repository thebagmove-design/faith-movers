import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Faith Relocation & Moving Services Singapore | Professional Movers Since 2011",
  description: "Singapore's trusted moving company since 2011. Residential, office, piano, storage & international relocation. Fully insured. Call +65 9842 8913 for a FREE quote today!",
  keywords: "movers Singapore, moving company Singapore, relocation Singapore, house moving Singapore, office movers Singapore, piano movers Singapore, Faith Relocation",
  openGraph: {
    title: "Faith Relocation & Moving Services Singapore",
    description: "Professional movers since 2011. Residential, office, piano & international relocation. Call +65 9842 8913.",
    type: "website",
    locale: "en_SG",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-SG">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MovingCompany",
              "name": "Faith Relocation and Moving Services",
              "telephone": "+6598428913",
              "email": "faithrelocation@gmail.com",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "204 Petir Road, #09-633",
                "addressLocality": "Singapore",
                "postalCode": "670204",
                "addressCountry": "SG"
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
                "opens": "08:00",
                "closes": "20:00"
              },
              "sameAs": ["https://www.facebook.com/FaithRelocationAndMovingSerivces/"],
              "description": "Professional moving and relocation services in Singapore since 2011.",
              "foundingDate": "2011",
              "areaServed": "Singapore"
            })
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
