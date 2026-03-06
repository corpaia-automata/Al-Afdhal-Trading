import ProductPage from "@/components/pages/product";
import React from "react";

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

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [

    {
      "@type": "Question",
      "name": "Do you supply ASTA toner cartridges for HP, Canon, Brother, Samsung, and Xerox printers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. As one of Qatar’s trusted toner cartridge wholesale suppliers, we supply ASTA toner cartridges compatible with HP LaserJet printers, Canon laser printers, Brother HL/DCP/MFC series, Samsung laser printers, and Xerox WorkCentre and Phaser printers."
      }
    },

    {
      "@type": "Question",
      "name": "What is the difference between ASTA toner and original (OEM) toner?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "ASTA toner cartridges offer OEM-level print quality at a more affordable price. They provide similar page yield performance and come with a performance warranty."
      }
    },

    {
      "@type": "Question",
      "name": "Is ASTA toner safe to use, and will it void my printer warranty?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. ASTA toner is safe for compatible printers. Using compatible cartridges does not void your printer warranty unless there is physical damage caused by the cartridge."
      }
    },

    {
      "@type": "Question",
      "name": "How do I choose the correct toner cartridge for my printer?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "To select the correct ASTA toner cartridge, share your printer model, cartridge number, or a photo of your current cartridge. Our team will match the correct toner for you."
      }
    },

    {
      "@type": "Question",
      "name": "What is the page yield of ASTA toner cartridges?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "ASTA toner page yield varies by printer brand. HP models range from 1500 to 3000 pages, Canon models from 1500 to 2500 pages, Brother models from 1800 to 3000 pages, and Samsung models from 1000 to 2000 pages depending on the model."
      }
    },

    {
      "@type": "Question",
      "name": "Do you provide wholesale and retail supply?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Al Afdhal supplies both wholesale and retail quantities including bulk orders for corporates and resellers as well as single-unit orders for small offices."
      }
    },

    {
      "@type": "Question",
      "name": "Do you offer return, replacement, and warranty for toner cartridges?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. All ASTA toner cartridges come with a performance warranty and faulty units can be returned or replaced according to our service policy."
      }
    },

    {
      "@type": "Question",
      "name": "Do you offer fast delivery in Qatar?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We offer fast doorstep delivery for both small and large orders across Qatar."
      }
    }

  ]
}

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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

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