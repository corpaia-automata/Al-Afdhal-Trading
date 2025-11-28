import MoneyCounterRentalPage from "@/components/product/money-counter/money-counter";
import React from "react";


export const metadata = {
  title: "#1 Expert Cash Counting Support & Supply | Cash Counting Machine Supplier in Doha, Qatar",
  description: "Money counting machines with wholesale pricing in Doha, Qatar. Bulk and retail orders accepted with doorstep delivery and complete maintenance support. Contact us for a quote.",
  alternates: {
    canonical: "https://www.alafdhal.qa/products/money-counter",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Trusted Money Counting Machine Supply | Cash Counting Machine Supplier in Doha, Qatar",
    description: "Reliable money counting machines for businesses in Doha, Qatar. Wholesale pricing, bulk & small orders, doorstep service, and full maintenance support.",
    url: "https://www.alafdhal.qa/products/money-counter",
    type: "product",
    siteName: "Al Afdhal",
    images: [
      {
        url: "/images/money-counter.png",
        width: 1200,
        height: 630,
        alt: "Money Counter Machine",
      },
    ],
  },
  twitter: {
    card: "money-counter-image",
    title: "Trusted Money Counting Machine Supply | Cash Counting Machine Supplier in Doha, Qatar",
    description: "Reliable money counting machines for businesses in Doha, Qatar.",
    images: ["/images/money-counter.png"],
    site: "@alafdhal",
  },
}

export default function page() {
  return (
    <div>
      <MoneyCounterRentalPage />
    </div>
  );
}

