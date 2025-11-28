import TonersInksProductPage from "@/components/product/toners-inks/toners-inks";
import React from "react";
import { seo } from "@/lib/seo";

export const metadata = seo({
  title:
    "#1 Wholesale Printer Toner & Ink Supply | Toner & Ink Cartridge Wholesale Suppliers in Doha, Qatar",
  description:
    "All brands toner and ink types for laser and inkjet printers. Wholesale prices, bulk/small orders, and doorstep service in Doha,Qatar. Contact us for pricing.",
  url: "https://www.alafdhal.qa/products/toners-inks",
  type: "product",
  ogTitle:
    "#1 Wholesale Pricing Toner & Ink Supply | Printer Ink & Toner Cartridge in Doha, Qatar",
  ogDescription:
    "All types of toner and ink for laser and inkjet printers. Wholesale pricing, bulk and small orders, doorstep delivery, and full support across Doha,Qatar. Request your quote today.",
  image: "/products/toner-8.webp"
});

export default function page() {
  return (
    <div>
      <TonersInksProductPage />
    </div>
  );
}
