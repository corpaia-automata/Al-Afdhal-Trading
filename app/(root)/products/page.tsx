import ProductPage from "@/components/pages/product";
import React from "react";
import Script from "next/script";



export const metadata = {
  title: "Al Afdhal | Explore Our Wide Range of IT wholesale/Retail Product",
  description:
    "Reliable IT wholesale/Retail supply services for businesses in Doha, Qatar. Bulk and retail orders, doorstep delivery, and expert support backed by 3 decades of experience.",
  alternates: {
    canonical: "https://www.alafdhal.qa/products/toners-inks"
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "IT wholesale/Retail for Businesses in Doha, Qatar – Bulk & Small Orders",
    description:
      "Buy IT wholesale/Retail products at wholesale prices in Qatar. Bulk and small orders supported with fast doorstep delivery and over 30 years of trusted supply experience.",
    url: "https://www.alafdhal.qa/products/toners-inks",
    type: "website",
    siteName: "Al Afdhal",
    images: [
      {
        url: "/products/asta-toner.png",
        width: 1200,
        height: 630,
        alt: "products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Al Afdhal | 30 Years of Trusted IT wholesale/Retail and Repair Solutions",
    description:
      "Trusted IT wholesale/Retail and Repair Solutions in Doha, Qatar.",
    images: ["/products/asta-toner.png"],
    site: "@alafdhal",
  },
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": "https://www.alafdhal.qa/products/toners-inks",
  "name": "ASTA Toner & Ink Cartridges in Doha, Qatar",
  "image": "https://www.alafdhal.qa/products/asta-toner.png",
  "description": "Official ASTA toner cartridge and ink wholesale suppliers in Doha, Qatar. We supply ASTA laser toner cartridges for HP, Canon, Brother, Samsung, and Xerox printers with warranty, wholesale and retail availability, and doorstep delivery.",
  "category": "Printer Toner Cartridge",
  "sku": "ASTA-TONER-QATAR",
  "brand": {
    "@type": "Brand",
    "name": "ASTA"
  },
  "url": "https://www.alafdhal.qa/products/toners-inks",
  "offers": {
    "@type": "AggregateOffer",
    "priceCurrency": "QAR",
    "lowPrice": "120",
    "highPrice": "450",
    "offerCount": "6",
    "availability": "https://schema.org/InStock",
    "seller": {
      "@type": "Organization",
      "name": "Al Afdhal Trading Co. W.L.L"
    }
  },
  "seller": {
  "@type": "Organization",
  "name": "Al Afdhal Trading Co. W.L.L"
}
}


export default function Page() {
  return (
    <>
      {/* <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema),
        }}
      /> */}

     {/* <Script
        id="faq-schema"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      /> */}

      {/* <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessSchema)
        }}
      /> */}

      <ProductPage />
    </>
  );
}