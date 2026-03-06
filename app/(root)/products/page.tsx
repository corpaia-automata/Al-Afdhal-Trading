import ProductPage from "@/components/pages/product";
import React from "react";
// import Script from "next/script";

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



const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What printers are compatible with ASTA toner cartridges?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "ASTA toner cartridges are compatible with major printer brands including HP, Canon, Brother, Samsung, and Xerox."
      }
    },
    {
      "@type": "Question",
      "name": "Do ASTA toner cartridges come with warranty?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, ASTA toner cartridges come with a manufacturer warranty and quality assurance for reliable printing performance."
      }
    },
    {
      "@type": "Question",
      "name": "Do you supply toner cartridges in bulk in Doha?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we supply ASTA toner cartridges in bulk for businesses, offices, and resellers across Doha with competitive wholesale pricing."
      }
    },
    {
      "@type": "Question",
      "name": "Do you offer doorstep delivery in Qatar?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we provide fast doorstep delivery across Doha and other regions in Qatar for toner and ink cartridge orders."
      }
    },
    {
      "@type": "Question",
      "name": "How can I order ASTA toner cartridges?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can order ASTA toner cartridges by contacting our sales team through our website or visiting our store in Doha."
      }
    }
  ]
}


// JSON-LD as a reusable component
function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function Page() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <ProductPage />
    </>
  );
}