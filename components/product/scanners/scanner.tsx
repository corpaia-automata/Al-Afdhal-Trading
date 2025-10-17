"use client";
import React from "react";
import { HeaderLaptop } from "../laptop/laptop-hero";
import { Check, Scan } from "lucide-react";

import { AwardsSection } from "../laptop/award-section";
import IndustriesGrid from "@/components/industries-grid";
import BrochureSection from "@/components/home/broucher-section";
import CTASection from "@/components/home/bluecta-section";
import PartnersSection from "../laptop/ourPartner";

import FAQSectionLaptop from "../laptop/faq-section";
import MainContentScanners from "./scanner-main";
import { HeaderScanner } from "./scanner-hero";
import ClientLogoSection from "@/components/client-logo";

export default function ScannersAndCountersPage() {
  const features = [
    "High-resolution document and photo scanners for office and home use",
    "Reliable money counting machines with counterfeit detection",
    "Bulk supply with competitive pricing",
    "Fast delivery and setup across Qatar",
    "Comprehensive after-sales support & warranty services",
    "Wide stock of scanner and money counter accessories always available",
  ];

  return (
    <div>
      <HeaderScanner />
      <div className="overflow-hidden  flex-1">
        <ClientLogoSection />
      </div>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header & Description */}
          <div className="mb-12 text-center lg:text-left">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              SCANNERS & MONEY COUNTING MACHINES SUPPLIER IN QATAR
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Al-Afdhal Trading provides premium scanning and money counting
              solutions for offices, businesses, banks, and home setups in Doha,
              Qatar. Our products ensure high-quality digital capture, accurate
              cash handling, and reliable operation. We collaborate with top
              brands to deliver trusted products and services for all your
              scanning and cash handling needs.
            </p>
          </div>

          {/* Image & Features */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="flex justify-center lg:justify-start">
              <img
                src="/images/scanner.png" // replace with combined product image
                alt="Scanners and Money Counters"
                className="w-full max-w-md object-contain rounded-lg shadow-lg"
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
      {/* Main Content */}
      <MainContentScanners />
      <AwardsSection />
      <IndustriesGrid />
      <BrochureSection />
      <CTASection />
      <PartnersSection />
      <FAQSectionLaptop />
    </div>
  );
}
