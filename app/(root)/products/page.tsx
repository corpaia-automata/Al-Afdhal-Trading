import ProductPage from "@/components/pages/product";
import React from "react";
import { seo } from "@/lib/seo";

export const metadata = seo({
  title:
    "Al Afdhal | Explore Our Wide Range of IT wholesale/Retail Product",
  description:
    "Reliable IT wholesale/Retail supply services for businesses in Doha, Qatar. Bulk and retail orders, doorstep delivery, and expert support backed by 3 decades of experience.",
  url: "https://www.alafdhal.qa/products",
  ogTitle:
    "IT wholesale/Retail for Businesses in Doha, Qatar – Bulk & Small Orders",
  ogDescription:
    "Buy IT wholesale/Retail products at wholesale prices in Qatar. Bulk and small orders supported with fast doorstep delivery and over 30 years of trusted supply experience.",
  image: "/images/all-products3.webp"
});

export default function page() {
  return (
    <div>
      <ProductPage />
    </div>
  );
}
