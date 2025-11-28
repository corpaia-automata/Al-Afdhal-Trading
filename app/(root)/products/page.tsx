import ProductPage from "@/components/pages/product";
import React from "react";



export const metadata = {
  title: "Al Afdhal | Explore Our Wide Range of IT wholesale/Retail Product",
  description: "Reliable IT wholesale/Retail  supply services for businesses in Doha, Qatar. Bulk and retail orders, doorstep delivery, and expert support backed by 3 decades of experience.",
  alternates: {
    canonical: "https://www.alafdhal.qa/products",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "IT wholesale/Retail for Businesses in Doha, Qatar – Bulk & Small Orders",
    description: "Buy  IT wholesale/Retail products at wholesale prices in Qatar. Bulk and small orders supported with fast doorstep delivery and over 30 years of trusted supply experience.",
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
    card: "products",
    title: "Al Afdhal | 30 Years of Trusted IT wholesale/Retail and Repair Solutions",
    description: "Trusted IT wholesale/Retail and Repair Solutions in Doha, Qatar.",
    images: ["/products/asta-toner.png"],
    site: "@alafdhal",
  },
}

export default function page() {
  return (
    <div>
      <ProductPage />
    </div>
  );
}
