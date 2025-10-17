"use client";
import React from "react";
import { HeaderLaptop } from "../laptop/laptop-hero";
import { Check } from "lucide-react";
import { AwardsSection } from "../laptop/award-section";
import IndustriesGrid from "@/components/industries-grid";
import BrochureSection from "@/components/home/broucher-section";
import CTASection from "@/components/home/bluecta-section";
import PartnersSection from "../laptop/ourPartner";
import { ComponentsMainContent } from "./hard-disk-main";
import FAQSection from "@/components/home/faq-section";
import FAQSectionLaptop from "../laptop/faq-section";
import { HeaderHardDisk } from "./harddisk-hero";
import GoogleReview from "@/components/about/google-review";
import ClientLogoSection from "@/components/client-logo";

export default function ComponentsPage() {
  const features = [
    "High-performance hard disks and solid-state drives (SSDs) for all applications",
    "DDR3, DDR4, and DDR5 RAM modules for laptops, desktops, and servers",
    "Latest NVIDIA and AMD graphics cards for gaming, design, and enterprise systems",
    "Bulk stock availability with affordable wholesale pricing",
    "Quick delivery and expert installation across Qatar",
    "Reliable warranty coverage and trusted after-sales support",
  ];

  return (
    <div>
      <HeaderHardDisk />
      <div className="overflow-hidden  flex-1">
          <ClientLogoSection />
        </div>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header & Description */}
          <div className="mb-12 text-center lg:text-left">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              COMPUTER COMPONENTS SUPPLIER IN QATAR
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Al-Afdhal Trading is a leading supplier of high-quality computer
              components in Qatar, offering a complete range of storage devices,
              memory modules, and graphic solutions. Whether you’re upgrading
              personal systems, enhancing business setups, or building
              enterprise-level servers, we provide reliable hardware from
              trusted global brands with competitive pricing, fast delivery, and
              professional after-sales support.
            </p>
          </div>

          {/* Image & Features */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="flex justify-center lg:justify-start">
              <img
                src="/images/harddisk.png"
                alt="Computer Components Supplier in Qatar"
                className="w-full h-[340px] max-w-md object-contain rounded-lg shadow-lg"
              />
            </div>

            <div className="space-y-4">
              {[
                "High-performance hard disks and solid-state drives (SSDs) for all applications",
                "DDR3, DDR4, and DDR5 RAM modules for laptops, desktops, and servers",
                "Latest NVIDIA and AMD graphics cards for gaming, design, and enterprise systems",
                "Bulk stock availability with affordable wholesale pricing",
                "Quick delivery and expert installation across Qatar",
                "Reliable warranty coverage and trusted after-sales support",
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Check className="text-[#00648f] w-5 h-5 flex-shrink-0" />
                  <p className="text-gray-700">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ComponentsMainContent />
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
