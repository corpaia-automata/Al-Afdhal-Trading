// app/products/toners-inks/layout.tsx  ← create this file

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
};

export default function TonerLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {children}
    </>
  );
}