"use client";
import React from "react";
import { HeaderLaptop } from "../laptop/laptop-hero";
import { Check } from "lucide-react";
import PrinterMainContent from "./main-printer";
import { AwardsSection } from "../laptop/award-section";
import IndustriesGrid from "@/components/industries-grid";
import BrochureSection from "@/components/home/broucher-section";
import CTASection from "@/components/home/bluecta-section";
import PartnersSection from "../laptop/ourPartner";
import FAQSectionLaptop from "../laptop/faq-section";
import { HeaderPrinter } from "./printer-hero";
import GoogleReview from "@/components/about/google-review";
import ClientLogoSection from "@/components/client-logo";

export default function PrinterPage() {
  const features = [
    "Wide range of printers from HP, Canon, Epson, Brother & more",
    "Bulk supply with competitive wholesale pricing",
    "Fast delivery and installation across Qatar",
    "Reliable after-sales support & warranty services",
    "Stock of toner, ink, and printer accessories always available",
  ];

  return (
    <div>
      <HeaderPrinter />
      <div className="overflow-hidden  flex-1">
          <ClientLogoSection />
        </div>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header & Description */}
          <div className="mb-12 text-center lg:text-left">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              PRINTER SUPPLIER IN QATAR
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Al-Afdhal Trading is your trusted partner for high-quality
              printers and printing solutions in Doha, Qatar. We provide a
              complete range of printers including laser, inkjet, multifunction,
              and business printers from top brands. Whether for office, home,
              or large-scale enterprise needs, we ensure affordable pricing,
              quick delivery, and dependable support services.
            </p>
          </div>

          {/* Image & Features */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="flex justify-center lg:justify-start">
              <img
                src="/images/printer.png"
                alt="Printers"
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
      <PrinterMainContent />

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
