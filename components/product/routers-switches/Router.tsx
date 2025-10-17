"use client";
import React from "react";
import { HeaderLaptop } from "../laptop/laptop-hero";
import { Check } from "lucide-react";

import { AwardsSection } from "../laptop/award-section";
import IndustriesGrid from "@/components/industries-grid";
import BrochureSection from "@/components/home/broucher-section";
import CTASection from "@/components/home/bluecta-section";
import PartnersSection from "../laptop/ourPartner";
import NetworkMainContent from "./router-main";
import FAQ from "@/components/faq";
import FAQSectionLaptop from "../laptop/faq-section";
import { HeaderNetworking } from "./routers-hero";
import GoogleReview from "@/components/about/google-review";
import ClientLogoSection from "@/components/client-logo";

export default function NetworkDevicesPage() {
  const features = [
    "High-performance routers & switches for enterprise and home networks",
    "Bulk supply with competitive pricing",
    "Fast delivery and installation across Qatar",
    "Reliable after-sales support & warranty services",
    "Wide stock of networking accessories always available",
  ];

  return (
    <div>
      <HeaderNetworking />

      <div className="overflow-hidden  flex-1">
        <ClientLogoSection />
      </div>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header & Description */}
          <div className="mb-12 text-center lg:text-left">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              ROUTERS & SWITCHES SUPPLIER IN QATAR
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Al-Afdhal Trading provides premium networking solutions including
              routers and switches for offices, data centers, and home networks
              in Doha, Qatar. Our solutions ensure high-speed connectivity,
              secure networking, and scalable infrastructure. We partner with
              top brands to offer reliable products and services for all your
              networking needs.
            </p>
          </div>

          {/* Image & Features */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="flex justify-center lg:justify-start">
              <img
                src="/images/router.png" // Replace with a relevant image
                alt="Routers & Switches"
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
      <NetworkMainContent />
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
