import ProductPage from "@/components/pages/product";
import React from "react";

export const metadata = {
  title: "Al Afdhal | Explore Our Wide Range of IT wholesale/Retail Product",
  description:
    "Reliable IT wholesale/Retail supply services for businesses in Doha, Qatar. Bulk and retail orders, doorstep delivery, and expert support backed by 3 decades of experience.",
  alternates: {
    canonical: "https://www.alafdhal.qa/products",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "IT wholesale/Retail for Businesses in Doha, Qatar – Bulk & Small Orders",
    description:
      "Buy IT wholesale/Retail products at wholesale prices in Qatar. Bulk and small orders supported with fast doorstep delivery and over 30 years of trusted supply experience.",
    url: "https://www.alafdhal.qa/products",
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

const schema = {
  "@context": "https://schema.org",
  "@graph": [

    {
      "@type": "Organization",
      "@id": "https://www.alafdhal.qa/#organization",
      "name": "Al Afdhal Trading Co. W.L.L",
      "url": "https://www.alafdhal.qa",
      "logo": "https://www.alafdhal.qa/images/logo.png",
      "telephone": "+97450164440",
      "sameAs": [
        "https://www.instagram.com/alafdhal.qa/",
        "https://x.com/afdhal_qa",
        "https://www.facebook.com/profile.php?id=100075857293471",
        "https://www.linkedin.com/company/al-afdhal-trading-company"
      ]
    },

    {
      "@type": "LocalBusiness",
      "@id": "https://www.alafdhal.qa/#localbusiness",
      "name": "Al Afdhal Trading Co. W.L.L",
      "url": "https://www.alafdhal.qa",
      "telephone": "+97450164440",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Musheireb, Sofitel Branch",
        "addressLocality": "Doha",
        "addressCountry": "QA"
      }
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.alafdhal.qa/products/toners-inks#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.alafdhal.qa/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Products",
          "item": "https://www.alafdhal.qa/products"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Toner & Ink",
          "item": "https://www.alafdhal.qa/products/toners-inks"
        }
      ]
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.alafdhal.qa/products/toners-inks#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do you supply ASTA toner cartridges for HP, Canon, Brother, Samsung, and Xerox printers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We supply ASTA toner cartridges compatible with HP, Canon, Brother, Samsung, and Xerox printers."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between ASTA toner and OEM toner?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ASTA toner cartridges offer OEM-level print quality at a more affordable price."
          }
        }
      ]
    }

  ]
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <ProductPage />
    </>
  );
}