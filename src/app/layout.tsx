import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import "./globals.css";
import { GoogleAnalyticsPageView } from "@/components/google-analytics";
import { SpeedInsights } from "@vercel/speed-insights/next";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300"],
});

const siteUrl = "https://www.perealtors.com"
const defaultOgImage = `${siteUrl}/pelistings.png`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "PE Realtors - Your Trusted Property Partner",
  description:
    "Your trusted partner for all property-related services. We provide expert consultation, legal services, and property management solutions.",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  verification: {
    google: "google2c9ad429a5941e2a",
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "PE Realtors - Your Trusted Property Partner",
    description:
      "Bengaluru’s trusted real estate partner for certified listings, legal services, and property management.",
    url: siteUrl,
    siteName: "PE Realtors",
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: "PE Realtors",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PE Realtors - Your Trusted Property Partner",
    description:
      "Bengaluru’s trusted real estate partner for certified listings, legal services, and property management.",
    images: [defaultOgImage],
  },
};

async function getGoogleRatingData() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
    const response = await fetch(`${baseUrl}/api/google-rating`, {
      next: { revalidate: 604800 }, // Cache for 1 week
    })
    if (response.ok) {
      return await response.json()
    }
  } catch (error) {
    console.error('Error fetching Google rating:', error)
  }
  return { rating: 4.8, reviewCount: 195 }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim?.() || undefined
  const baseUrl = "https://www.perealtors.com"
  const googleRatingData = await getGoogleRatingData()

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "PE Realtors",
    description: `Bengaluru's top real estate broker with ${googleRatingData.rating} Google rating, specializing in certified, verified listings and curated property discovery.`,
    url: baseUrl,
    logo: `${baseUrl}/perealtorslogo.png`,
    image: `${baseUrl}/perealtorslogo.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    areaServed: "Bengaluru",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: googleRatingData.rating.toString(),
      reviewCount: googleRatingData.reviewCount.toString(),
    },
  }

  const siteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "PE Realtors",
    url: baseUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${baseUrl}/properties?search={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  }

  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-5TDRF7K6');
            `,
          }}
        />
      </head>
      <body
        className={`${poppins.variable} ${poppins.className} antialiased`}
        suppressHydrationWarning
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5TDRF7K6"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_MEASUREMENT_ID}');
                  gtag('config', 'AW-17814915029');

                  function gtag_report_conversion(url) {
                    var callback = function () {
                      if (typeof(url) != 'undefined') {
                        window.location = url;
                      }
                    };
                    gtag('event', 'conversion', {
                        'send_to': 'AW-17814915029/FlMeCIGKydMbENWP6K5C',
                        'value': 1.0,
                        'currency': 'INR',
                        'event_callback': callback
                    });
                    return false;
                  }
                  window.gtag_report_conversion = gtag_report_conversion;
                `,
              }}
            />
          </>
        )}
        <Script
          id="ld-org"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Script
          id="ld-website"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <Suspense fallback={null}>
          <GoogleAnalyticsPageView />
        </Suspense>
        <SpeedInsights />
        {children}
        {/* Simple Analytics - 100% privacy-first analytics */}
        <Script
          data-collect-dnt="true"
          async
          src="https://scripts.simpleanalyticscdn.com/latest.js"
          strategy="afterInteractive"
        />
        <noscript>
          <img
            src="https://queue.simpleanalyticscdn.com/noscript.gif?collect-dnt=true"
            alt=""
            referrerPolicy="no-referrer-when-downgrade"
          />
        </noscript>
      </body>
    </html>
  );
}
