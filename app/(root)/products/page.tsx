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

// const productSchema = {
//   "@context": "https://schema.org",
//   "@type": "Product",
//   "@id": "https://www.alafdhal.qa/products/toners-inks",
//   "name": "ASTA Toner & Ink Cartridges in Doha, Qatar",
//   "image": "https://www.alafdhal.qa/products/asta-toner.png",
//   "description": "Official ASTA toner cartridge and ink wholesale suppliers in Doha, Qatar. We supply ASTA laser toner cartridges for HP, Canon, Brother, Samsung, and Xerox printers with warranty, wholesale and retail availability, and doorstep delivery.",
//   "category": "Printer Toner Cartridge",
//   "sku": "ASTA-TONER-QATAR",
//   "brand": {
//     "@type": "Brand",
//     "name": "ASTA"
//   },
//   "url": "https://www.alafdhal.qa/products/toners-inks",
//   "offers": {
//     "@type": "AggregateOffer",
//     "priceCurrency": "QAR",
//     "lowPrice": "120",
//     "highPrice": "450",
//     "offerCount": "6",
//     "availability": "https://schema.org/InStock",
//     "seller": {
//       "@type": "Organization",
//       "name": "Al Afdhal Trading Co. W.L.L"
//     }
//   },
//   "seller": {
//   "@type": "Organization",
//   "name": "Al Afdhal Trading Co. W.L.L"
// }
// }

// const faqSchema = {
//   "@context": "https://schema.org",
//   "@type": "FAQPage",
//   "mainEntity": [
//     {
//       "@type": "Question",
//       "name": "What printers are compatible with ASTA toner cartridges?",
//       "acceptedAnswer": {
//         "@type": "Answer",
//         "text": "ASTA toner cartridges are compatible with major printer brands including HP, Canon, Brother, Samsung, and Xerox."
//       }
//     },
//     {
//       "@type": "Question",
//       "name": "Do ASTA toner cartridges come with warranty?",
//       "acceptedAnswer": {
//         "@type": "Answer",
//         "text": "Yes, ASTA toner cartridges come with a manufacturer warranty and quality assurance for reliable printing performance."
//       }
//     },
//     {
//       "@type": "Question",
//       "name": "Do you supply toner cartridges in bulk in Doha?",
//       "acceptedAnswer": {
//         "@type": "Answer",
//         "text": "Yes, we supply ASTA toner cartridges in bulk for businesses, offices, and resellers across Doha with competitive wholesale pricing."
//       }
//     },
//     {
//       "@type": "Question",
//       "name": "Do you offer doorstep delivery in Qatar?",
//       "acceptedAnswer": {
//         "@type": "Answer",
//         "text": "Yes, we provide fast doorstep delivery across Doha and other regions in Qatar for toner and ink cartridge orders."
//       }
//     },
//     {
//       "@type": "Question",
//       "name": "How can I order ASTA toner cartridges?",
//       "acceptedAnswer": {
//         "@type": "Answer",
//         "text": "You can order ASTA toner cartridges by contacting our sales team through our website or visiting our store in Doha."
//       }
//     }
//   ]
// }

// const businessSchema = { 
//   "@context": "https://schema.org",
//   "@graph": [

//     {
//       "@type": "Organization",
//       "@id": "https://www.alafdhal.qa/#organization",
//       "name": "Al Afdhal Trading Co. W.L.L",
//       "url": "https://www.alafdhal.qa",
//       "logo": "https://www.alafdhal.qa/images/logo.png",
//       "description": "Al Afdhal Trading Co. W.L.L is a trusted toner cartridge wholesale supplier and printer ink wholesale supplier in Doha, Qatar with over 30 years of industry experience.",
//       "telephone": "+97450164440",
//       "sameAs": [
//         "https://www.instagram.com/alafdhal.qa/",
//         "https://x.com/afdhal_qa",
//         "https://www.facebook.com/profile.php?id=100075857293471",
//         "https://www.linkedin.com/company/al-afdhal-trading-company",
//         "https://maps.app.goo.gl/oJNoYXrn18paBwzZ9"
//       ]
//     },

//     {
//       "@type": ["LocalBusiness","WholesaleStore","ElectronicsRepairShop"],
//       "@id": "https://www.alafdhal.qa/#localbusiness",
//       "name": "Al Afdhal Trading Co. W.L.L",
//       "image": "https://www.alafdhal.qa/images/logo.png",
//       "url": "https://www.alafdhal.qa",
//       "telephone": "+97450164440",
//       "priceRange": "$$",
//       "address": {
//         "@type": "PostalAddress",
//         "streetAddress": "Musheireb, Sofitel Branch",
//         "addressLocality": "Doha",
//         "addressRegion": "Doha",
//         "addressCountry": "QA"
//       },
//       "geo": {
//         "@type": "GeoCoordinates",
//         "latitude": 25.2835841,
//         "longitude": 51.4515924
//       },
//       "openingHoursSpecification": [
//         {
//           "@type": "OpeningHoursSpecification",
//           "dayOfWeek": [
//             "Sunday",
//             "Monday",
//             "Tuesday",
//             "Wednesday",
//             "Thursday",
//             "Saturday"
//           ],
//           "opens": "08:00",
//           "closes": "21:00"
//         }
//       ],
//       "areaServed": {
//         "@type": "Country",
//         "name": "Qatar"
//       }
//     },

//     {
//       "@type": "BreadcrumbList",
//       "@id": "https://www.alafdhal.qa/products/toners-inks#breadcrumb",
//       "itemListElement": [
//         {
//         "@type": "ListItem",
//         "position": 1,
//         "name": "Home",
//         "item": {
//           "@id": "https://www.alafdhal.qa/"
//         }
//         },
//         {
//           "@type": "ListItem",
//           "position": 2,
//           "name": "Products",
//           "item": "https://www.alafdhal.qa/products"
//         },
//         {
//           "@type": "ListItem",
//           "position": 3,
//           "name": "Toner & Ink",
//           "item": "https://www.alafdhal.qa/products/toners-inks"
//         }
//       ]
//     }

//   ]
// }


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