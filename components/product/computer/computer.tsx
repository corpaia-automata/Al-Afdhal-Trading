"use client";
import React from "react";
import { HeaderLaptop } from "../laptop/laptop-hero";
import { Check } from "lucide-react";
import { AwardsSection } from "../laptop/award-section";
import IndustriesGrid from "@/components/industries-grid";
import BrochureSection from "@/components/home/broucher-section";
import CTASection from "@/components/home/bluecta-section";
import PartnersSection from "../laptop/ourPartner";
import MainContentComputers from "./computer-main";
import FAQ from "@/components/faq";
import FAQSectionLaptop from "../laptop/faq-section";
import { HeaderComputer } from "./computer-hero";
import GoogleReview from "@/components/about/google-review";
import ClientLogoSection from "@/components/client-logo";

export default function ComputerPage() {
  const features = [
    "Wide selection of computer accessories from top global brands",
    "Keyboards, mice, monitors, docking stations & more",
    "Affordable wholesale pricing with bulk availability",
    "Fast delivery and installation across Qatar",
    "Reliable after-sales support and warranty services",
  ];

  return (
    <div>
      <HeaderComputer />
      <div className="overflow-hidden  flex-1">
        <ClientLogoSection />
      </div>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header & Description */}
          <div className="mb-12 text-center lg:text-left">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              COMPUTER ACCESSORIES SUPPLIER IN QATAR
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Al-Afdhal Trading is your trusted partner for high-quality
              computer accessories in Doha, Qatar. We provide a wide range of
              essential accessories including monitors, keyboards, mice,
              webcams, headphones, docking stations, and other peripherals from
              leading global brands. Whether you’re setting up for home, office,
              or enterprise use, we ensure competitive pricing, fast delivery,
              and reliable after-sales support.
            </p>
          </div>

          {/* Image & Features */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="flex justify-center lg:justify-start">
              <img
                src="/images/computer.png"
                alt="Computer Accessories"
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
      <MainContentComputers />
      {/* Keep the extra sections consistent */}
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
