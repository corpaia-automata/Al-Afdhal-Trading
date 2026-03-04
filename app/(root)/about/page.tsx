import About from "@/components/pages/about";
import React from "react";



export const metadata = {
  title: "Al Afdhal | 30 Years of Trusted IT wholesale/Retail and Repair Solutions",
  description: "Al Afdhal has been a trusted name in  IT wholesale/Retail and technical repair services in Doha, Qatar over 30 years. Wholesale supply, expert technicians, and doorstep repair solutions.",
  alternates: {
    canonical: "https://www.alafdhal.qa/about",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Al Afdhal | 30 Years of Trusted IT wholesale/Retail &  Repair Service Excellence in Doha, Qatar",
    description: "Find trusted  IT wholesale/Retail  and professional repair services across Qatar.in Doha, Qatar.  Enjoy doorstep support, skilled technicians, and 30 years of trust ",
    url: "https://www.alafdhal.qa/about",
    type: "website",
    siteName: "Al Afdhal",
    images: [
      {
        url: "/hero-video.mp4",
        width: 1200,
        height: 630,
        alt: "about",
      },
    ],
  },
  twitter: {
    card: "about",
    title: "Al Afdhal | 30 Years of Trusted IT wholesale/Retail and Repair Solutions",
    description: "Trusted IT wholesale/Retail and Repair Solutions in Doha, Qatar.",
    images: ["/hero-video.mp4"],
    site: "@alafdhal",
  },
}

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "About Al Afdhal Trading Co. W.L.L",
  "url": "https://www.alafdhal.qa/about",
  "description": "With over 30 years of industry experience, Al Afdhal Trading Co. W.L.L supplies affordable wholesale and retail IT products across Qatar and delivers expert repair services.",
  "mainEntity": {
    "@type": "Organization",
    "name": "Al Afdhal Trading Co. W.L.L",
    "url": "https://www.alafdhal.qa",
    "logo": "https://www.alafdhal.qa/images//images/30-year.jpg",
    "image": "https://www.alafdhal.qa/images//images/30-year.jpg",
    "telephone": "+97450164440",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Musheireb, Sofitel Branch",
      "addressLocality": "Doha",
      "addressRegion": "Doha",
      "postalCode": "00000",
      "addressCountry": "QA"
    },
    "sameAs": [
      "https://www.instagram.com/alafdhal.qa/",
      "https://x.com/afdhal_qa",
      "https://www.facebook.com/profile.php?id=100075857293471",
      "https://www.linkedin.com/company/al-afdhal-trading-company"
    ]
  }
}

function page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutSchema),
        }}
      />

      <div>
        <About />
      </div>
    </>
  );
}

export default page;
