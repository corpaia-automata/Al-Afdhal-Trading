import TonersInksProductPage from "@/components/product/toners-inks/toners-inks";
import React from "react";

export const metadata = {
  title: "#1 Wholesale Printer Toner & Ink Supply | Toner & Ink Cartridge Wholesale Suppliers in Doha, Qatar",
  description: "All brands toner and ink types for laser and inkjet printers. Wholesale prices, bulk/small orders, and doorstep service in Doha,Qatar. Contact us for pricing.",
  alternates: {
    canonical: "https://www.alafdhal.qa/products/toners-inks",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "#1 Wholesale Pricing Toner & Ink Supply | Printer Ink & Toner Cartridge in Doha, Qatar",
    description: "All types of toner and ink for laser and inkjet printers. Wholesale pricing, bulk and small orders, doorstep delivery, and full support across Doha,Qatar. Request your quote today.",
    url: "https://www.alafdhal.qa/products/toners-inks",
    type: "website",
    siteName: "Al Afdhal",
    images: [
      {
        url: "/products/toner-8.webp",
        width: 1200,
        height: 630,
        alt: "Toner-inks",
      },
    ],
  },
  twitter: {
    card: "toner-inks-image",
    title: "Trusted Money toner-inks Supply | toner-inks Supplier in Doha, Qatar",
    description: "Reliable toner-inks for businesses in Doha, Qatar.",
    images: ["/products/toner-8.webp"],
    site: "@alafdhal",
  },
}

export default function page() {
  return (
    <div>
      <TonersInksProductPage />
    </div>
  );
}
