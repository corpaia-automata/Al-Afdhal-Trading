const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": "https://www.alafdhal.qa/products/money-counter#product",
  "name": "Money Counting Machines in Doha, Qatar",
  "description": "Professional cash counting machine supplier in Doha, Qatar supplying Cassida, Nagachi, and Hitachi branded machines with UV, MG, IR, and CIS counterfeit detection, mixed denomination sorting, and 1-year warranty.",
  "category": "Money Counting Machine",
  "image": "https://www.alafdhal.qa/images/money-counter.jpg",
  "brand": [
    { "@type": "Brand", "name": "Cassida" },
    { "@type": "Brand", "name": "Nagachi" },
    { "@type": "Brand", "name": "Hitachi" }
  ],
  "additionalProperty": [
    {
      "@type": "PropertyValue",
      "name": "Counterfeit Detection",
      "value": "UV, MG, IR, CIS"
    },
    {
      "@type": "PropertyValue",
      "name": "Counting Speed",
      "value": "900–1600 notes per minute"
    },
    {
      "@type": "PropertyValue",
      "name": "Warranty",
      "value": "1 Year Warranty"
    }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.7",
    "bestRating": "5",
    "reviewCount": "32"
  }
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.alafdhal.qa/#organization",
  "name": "Al Afdhal Trading Co. W.L.L",
  "url": "https://www.alafdhal.qa",
  "logo": "https://www.alafdhal.qa/images/logo.png",
  "description": "Trusted cash counting machine supplier and IT wholesale company in Doha, Qatar with 30+ years of experience.",
  "telephone": "+97450164440",
  "sameAs": [
    "https://www.instagram.com/alafdhal.qa/",
    "https://www.facebook.com/profile.php?id=100075857293471",
    "https://www.linkedin.com/company/al-afdhal-trading-company"
  ]
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "WholesaleStore", "ElectronicsRepairShop"],
  "@id": "https://www.alafdhal.qa/#localbusiness",
  "name": "Al Afdhal Trading Co. W.L.L",
  "image": "https://www.alafdhal.qa/images/logo.png",
  "url": "https://www.alafdhal.qa",
  "telephone": "+97450164440",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Musheireb, Sofitel Branch",
    "addressLocality": "Doha",
    "addressRegion": "Doha",
    "addressCountry": "QA"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 25.2835841,
    "longitude": 51.4515924
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Saturday"],
      "opens": "08:00",
      "closes": "21:00"
    }
  ],
  "areaServed": {
    "@type": "Country",
    "name": "Qatar"
  }
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.alafdhal.qa/products/money-counter#breadcrumb",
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
      "name": "Money Counting Machine",
      "item": "https://www.alafdhal.qa/products/money-counter"
    }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.alafdhal.qa/products/money-counter#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Which money counting machine brands do you offer, and how do they compare?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We supply three major branded cash counting machine categories in Qatar: Cassida, Nagachi, and Hitachi. Cassida offers mid-range pricing with high accuracy and CIS support for retail and corporate use. Nagachi provides affordable models suitable for small to medium retail businesses. Hitachi is premium, bank-grade equipment with very high accuracy, dual CIS sensors, and advanced fitness sorting for banks and exchange houses."
      }
    },
    {
      "@type": "Question",
      "name": "Which currencies are supported by your cash counting machines?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "All our money counting machines in Qatar support multi-currency use including QAR, USD, EUR, AED, GBP, and INR. High-end Cassida and Hitachi models include CIS sensors for advanced mixed-currency recognition."
      }
    },
    {
      "@type": "Question",
      "name": "Do you offer wholesale pricing, and what is the minimum order quantity (MOQ)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, wholesale pricing is available for bulk orders. Minimum order quantity varies by brand: Nagachi requires 10 units, Cassida requires 5 units, and Hitachi requires 3 units. For detailed pricing and MOQ information, contact us at +974 5016 4440."
      }
    },
    {
      "@type": "Question",
      "name": "Do you provide maintenance, calibration, and spare parts in Qatar?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We provide maintenance and calibration services for all brands we supply including Cassida, Nagachi, and Hitachi. Spare parts are available locally for fast replacement. All machines include a 1-year warranty, and remote support is available for settings and minor issues."
      }
    },
    {
      "@type": "Question",
      "name": "Which money counting machine is best for my business type?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For small shops, recommended models include Nagachi NC-210 and Cassida 5520. For medium retail businesses, Nagachi NC-330 and Cassida 6650 are suitable. Hypermarkets can choose Nagachi NC-890 or Cassida 7880. Corporates prefer Cassida 9900. Banks use Hitachi iH-210 and iH-310, while exchange houses and cash centers choose Hitachi iH-500."
      }
    },
    {
      "@type": "Question",
      "name": "Do mixed-value counting machines provide detailed reporting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Mixed-value models such as Cassida 7880, Nagachi NC-890, and Hitachi iH-series support total value reports, denomination breakdown reports, and batch reporting features."
      }
    },
    {
      "@type": "Question",
      "name": "What other products do you sell besides money counting machines?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In addition to being a cash counting machine supplier in Qatar, we also supply printers, scanners, toner and ink cartridges, laptops, computers, barcode printers, barcode scanners, and IT accessories for businesses."
      }
    },
    {
      "@type": "Question",
      "name": "Which money counting machine model is most popular in Qatar?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Based on internal sales data, the most popular models in Qatar include Cassida 5520 for retail and corporate use, Nagachi NC-330 for small and medium retail businesses, and Hitachi iH-210 for banking environments."
      }
    }
  ]
};

export default function MoneyCounterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        id="product-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        id="local-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {children}
    </>
  );
}