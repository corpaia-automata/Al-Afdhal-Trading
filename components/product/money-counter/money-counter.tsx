"use client";
import React from "react";
import Image from "next/image";
import { HeaderLaptop } from "../laptop/laptop-hero";
import { Check, Phone } from "lucide-react";

import { AwardsSection } from "../laptop/award-section";
import IndustriesGrid from "@/components/industries-grid";
import BrochureSection from "@/components/home/broucher-section";
import CTASection from "@/components/home/bluecta-section";
import PartnersSection from "../laptop/ourPartner";

import FAQSectionLaptop from "../laptop/faq-section";
import MoneyCounterMainContent from "./money-counter-main";
import { HeaderMoneyCounter } from "./money-counter-hero";
import GoogleReview from "@/components/about/google-review";
import ClientLogoSection from "@/components/client-logo";
import MoneyCounterBrandsAccordion from "@/components/product/money-counter/money-counter-brands-accordion";

// Then use it in your JSX:



export default function MoneyCounterRentalPage() {
  const features = [
    "Flexible rental plans for daily, weekly, or monthly use",
    "High-speed and reliable money counter machines with counterfeit detection",
    "Compact and heavy-duty models available for different business needs",
    "Quick setup and delivery service across Doha and Qatar",
    "Ongoing technical support and maintenance included",
  ];

  return (
    <div>
      <HeaderMoneyCounter />
      <div className="overflow-hidden  flex-1">
        <ClientLogoSection />
      </div>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header & Description */}
          <div className="mb-12 text-center lg:text-left">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900 leading-tight">
              Professional <span className="text-[#00648f]">Cash Counting Machine Supplier</span> in Qatar for All Financial Business Needs
            </h2>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed">
              Al-Afdhal Trading supplies reliable and business-grade money counting machines in Doha Qatar, to support high-volume cash handling operations across retail shops, hypermarkets,exchange houses, and corporate environments. As a trusted cash counting machine supplier in Doha Qatar, we provide branded, durable, and accurate solutions that help businesses improve counting efficiency, reduce manual errors, and maintain smooth financial workflows. Our branded cash counting machines support automatic counting, counterfeit detection,mixed value currency counters, banking grade fitness sorters, multi currency discriminators and high-speed processing for daily operational needs and more .
            </p>
          </div>

          {/* Contact Section */}
          <div className="mt-8 flex items-center gap-4 md:gap-4">
            {/* Red Call Button */}
            <div className="flex-shrink-0 bg-red-600 rounded-lg w-12 h-12 md:w-20 md:h-20 flex items-center justify-center">
              <Phone className="w-7 h-7 md:w-9 md:h-9 text-white" />
            </div>

            {/* Contact Text */}
            <div className="flex-1">
              <p className="text-sm md:text-base text-gray-700 mb-1">
                Call to ask any question:
              </p>
              <a
                href="tel:+97450164440"
                className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 hover:text-[#00648f] transition-colors inline-block"
              >
                +974 5016 4440
              </a>
            </div>
          </div>

          {/* Image & Features */}

        </div>
      </section>
      <MoneyCounterBrandsAccordion />
      <MoneyCounterMainContent />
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
