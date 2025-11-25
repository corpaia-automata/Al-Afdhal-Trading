"use client";
import React from "react";

import LogoSection from "@/components/home/logo-section";
import { Check } from "lucide-react";
import IndustriesGrid from "@/components/industries-grid";
import WhyChoose from "@/components/home/whychoose";
import BrochureSection from "@/components/home/broucher-section";
import CTASection from "@/components/home/bluecta-section";
import { HeaderToners } from "./header-toner";
import MainContentToners from "./toner-inks-main";
import { AwardsSection } from "../laptop/award-section";
import PartnersSection from "../laptop/ourPartner";
import FAQSectionAlAfdhal from "@/components/service/photocopier-rental/faq-end-section-service";
import GoogleReview from "@/components/about/google-review";
import ClientLogoSection from "@/components/client-logo";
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



const features = [
  "High-quality toners and inks for all major printer and copier brands",
  "Consistent, sharp print output for documents and photos",
  "Long-lasting cartridges to reduce replacement frequency",
  "Bulk supply with competitive pricing for offices and businesses",
  "Fast delivery across Qatar with reliable service",
  "Comprehensive after-sales support & warranty on all products",
  "Wide stock of printer accessories and compatible cartridges always available",
];

export default function TonersInksProductPage() {
  return (
    <div className="py-10">
      <HeaderToners />

        {/* Left Card */}

      
        <div className="overflow-hidden  flex-1">
          <ClientLogoSection />
        </div>
   
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header & Description */}
          <div className="mb-12 text-center lg:text-left">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              TONERS & INKS SUPPLIER IN QATAR
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Al-Afdhal Trading offers a wide range of premium toners and inks
              for printers and copiers in Doha, Qatar. Our products ensure crisp
              print quality, long-lasting performance, and reliable operation.
              We source from top brands to provide trusted solutions for your
              office and business printing needs.
            </p>
          </div>

          {/* Image & Features */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="flex justify-center lg:justify-start">
              <img
                src="/products/toner-8.webp" // replace with combined product image
                alt="Laptop Supplier in Qatar"
                className="w-full max-w-sm object-contain"
              />
            </div>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Check className="text-[#00648f] w-5 h-5 flex-shrink-0" />
                  <p className="text-gray-700">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <MainContentToners />
      <AwardsSection />
      <IndustriesGrid />
      {/* <WhyChoose /> */}
      <BrochureSection />
      <CTASection />
      <PartnersSection />
      <GoogleReview />
      <FAQSectionAlAfdhal />
    </div>
  );
}
