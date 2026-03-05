import Home from "@/components/pages/home";
import React from "react";

export const metadata = {
  title: "Al Afdhal | #1 IT Wholesale/Retail & Repairs in Doha, Qatar",
  description:
    "Trusted for 30 years in Doha, Qatar, we provide IT wholesale/retail and expert doorstep repair services. Skilled and experienced technicians available for all support needs",

  alternates: {
    canonical: "https://www.alafdhal.qa/",
  },

  openGraph: {
    title:
      "Al Afdhal | IT Wholesale/Retail & Reliable Repair Services in Doha, Qatar",
    description:
      "Find trusted IT wholesale/retail and professional repair services across Qatar. Enjoy doorstep support, skilled technicians, and 30 years of trust.",
    url: "https://www.alafdhal.qa/",
    siteName: "Al Afdhal",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Al Afdhal | IT Wholesale/Retail & Reliable Repair Services in Doha, Qatar",
    description:
      "Trusted IT wholesale/retail and repair services in Doha, Qatar.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["WholesaleStore", "ElectronicsRepairShop"],
      "@id": "https://www.alafdhal.qa/#business",
      "name": "Al Afdhal Trading Co. W.L.L",
      "url": "https://www.alafdhal.qa",
      "logo": "https://www.alafdhal.qa//images/30-year.jpg",
      "image": "https://www.alafdhal.qa//images/30-year.jpg",
      "telephone": "+97450164440",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Musheireb, Sofitel Branch",
        "addressLocality": "Doha",
        "addressRegion": "Doha",
        "postalCode": "00000",
        "addressCountry": "QA"
      }
    },

    {
      "@type": "WebSite",
      "@id": "https://www.alafdhal.qa/#website",
      "url": "https://www.alafdhal.qa",
      "name": "Al Afdhal",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://www.alafdhal.qa/?s={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    },

    {
      "@type": "FAQPage",
      "@id": "https://www.alafdhal.qa/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What services does Al Afdhal provide?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Al Afdhal offers professional IT repair services including computers, printers, photocopiers, electronics, and cash counting machines. We also provide IT product wholesale and retail supply across Qatar."
          }
        },
        {
          "@type": "Question",
          "name": "Do you offer doorstep repair services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Our skilled technicians provide on-site diagnostics and repair services."
          }
        },
        {
          "@type": "Question",
          "name": "Can I request bulk orders for IT products?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We specialize in wholesale IT product supply including printers, laptops, toners, routers, and other business equipment."
          }
        },
        {
          "@type": "Question",
          "name": "Do your products come with installation and support?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. All IT products purchased from Al Afdhal include installation, setup, and after-sales support."
          }
        }
      ]
    }
  ]
};

function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <Home />
    </>
  );
}

export default Page;