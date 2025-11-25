"use client";
import React from "react";
import { HeaderLaptop } from "../laptop/laptop-hero";
import { Check } from "lucide-react";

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
import { seo } from "@/lib/seo";

export const metadata = seo({
  title: "#1 Expert Cash Counting Support & Supply | Cash Counting Machine Supplier in Doha, Qatar",
  description:
    "Money counting machines with wholesale pricing in Doha, Qatar. Bulk and retail orders accepted with doorstep delivery and complete maintenance support. Contact us for a quote.",
  url: "https://www.alafdhal.qa/products/money-counter",
  type: "product",
  ogTitle:
    "Trusted Money Counting Machine Supply | Cash Counting Machine Supplier in Doha,Qatar",
  ogDescription:
    "Reliable money counting machines for businesses in Doha,Qatar. Wholesale pricing, bulk & small orders, doorstep service, and full maintenance support. Contact us for pricing.",
  image: "/images/money-counter.jpg"
});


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
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              MONEY COUNTER MACHINE SUPPLIES IN QATAR
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Al-Afdhal Trading offers high-quality money counter machine
              supplies in Doha, Qatar. We provide durable accessories,
              replacement parts, and maintenance components compatible with
              leading money counting machines. Our reliable products help ensure
              precise counting performance, extended machine life, and
              uninterrupted business operations.
            </p>
          </div>

          {/* Image & Features */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="flex justify-center lg:justify-start">
              <img
                src="/images/money-counter.png"
                alt="Money Counter Machines"
                className="w-full h-[340px] max-w-md object-fill rounded-lg shadow-lg"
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
