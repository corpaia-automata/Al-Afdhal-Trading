"use client";
import React from "react";
import { HeaderLaptop } from "../laptop/laptop-hero";
import { Check } from "lucide-react";

import { AwardsSection } from "../laptop/award-section";
import IndustriesGrid from "@/components/industries-grid";
import BrochureSection from "@/components/home/broucher-section";
import CTASection from "@/components/home/bluecta-section";
import PartnersSection from "../laptop/ourPartner";
import PhotocopMainContent from "./main-photocopier";
import FAQSectionLaptop from "../laptop/faq-section";
import { HeaderPhotocopier } from "./photocopier-hero";
import GoogleReview from "@/components/about/google-review";
import ClientLogoSection from "@/components/client-logo";

export default function PhotocopierRentalPage() {
  const features = [
    "Flexible rental plans for short-term or long-term use",
    "Wide range of high-performance photocopiers from HP, Canon, and Xerox",
    "Regular maintenance and toner/ink replenishment included",
    "Quick delivery and setup across Doha and Qatar",
    "Certified technicians and customer supports",
  ];

  return (
    <div>
      <HeaderPhotocopier />
<div className="overflow-hidden  flex-1">
          <ClientLogoSection />
        </div>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header & Description */}
          <div className="mb-12 text-center lg:text-left">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              PHOTOCOPIER SUPPLIES IN QATAR
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Al-Afdhal Trading is your trusted source for premium photocopier
              supplies in Doha, Qatar. We offer a complete range of toner
              cartridges, drums, imaging units, and spare parts for leading
              copier brands. Our genuine and high-quality products ensure
              exceptional print performance, longer equipment life, and
              consistent results for your business.
            </p>
          </div>

          {/* Image & Features */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="flex justify-center lg:justify-start">
              <img
                src="/images/photocopier.png"
                alt="Photocopiers"
            className="w-full h-[240px] max-w-md object-fill rounded-lg shadow-lg"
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

      <PhotocopMainContent />

      <AwardsSection />
      <IndustriesGrid />
      <BrochureSection />
      <CTASection />
      <PartnersSection />
      <GoogleReview />
      <FAQSectionLaptop />
    </div>
  );
}
