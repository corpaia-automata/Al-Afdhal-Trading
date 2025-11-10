"use client";
import React from "react";
import { HeaderKeyboardMouse } from "../keyboard/keyboard-hero";
import { Check } from "lucide-react";
import { AwardsSection } from "../laptop/award-section";
import IndustriesGrid from "@/components/industries-grid";
import BrochureSection from "@/components/home/broucher-section";
import CTASection from "@/components/home/bluecta-section";
import PartnersSection from "../laptop/ourPartner";
import KeyboardMainContent from "./keyboard-main";
import FAQSectionLaptop from "../laptop/faq-section";
import GoogleReview from "@/components/about/google-review";
import ClientLogoSection from "@/components/client-logo";

export default function KeyboardMousePage() {
  const features = [
    "Ergonomic and durable keyboards for comfortable long-hour usage",
    "High-precision wired and wireless mice with adjustable DPI settings",
    "RGB backlit gaming keyboards and mice for immersive experiences",
    "Compact and silent office keyboards for professional environments",
    "Fast delivery and bulk availability for businesses and resellers",
    "1-year warranty and dedicated after-sales technical support",
  ];

  return (
    <div>
      <HeaderKeyboardMouse />
      <div className="overflow-hidden flex-1">
        <ClientLogoSection />
      </div>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header & Description */}
          <div className="mb-12 text-center lg:text-left">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              KEYBOARD & MOUSE SUPPLIER IN QATAR
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Al-Afdhal Trading offers a complete range of keyboards and mice in
              Qatar — from ergonomic office models to advanced gaming gear.
              Whether you need wired or wireless, membrane or mechanical, we
              supply reliable input devices from trusted brands designed for
              precision, comfort, and longevity.
            </p>
          </div>

          {/* Image & Features */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="flex justify-center lg:justify-start">
              <img
                src="/products/keyboard-1.webp"
                alt="Keyboard and Mouse Supplier in Qatar"
                className="w-full h-[340px] max-w-md object-contain rounded-lg shadow-lg"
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

      <KeyboardMainContent />
      {/* Shared sections */}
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
