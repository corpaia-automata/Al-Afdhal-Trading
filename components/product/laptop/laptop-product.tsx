"use client";
import React from "react";
import { HeaderLaptop } from "./laptop-hero";
import MainContent from "./main-content";
import LogoSection from "@/components/home/logo-section";
import { LaptopSuppliesSection } from "./laptop-about";

import IndustriesGrid from "@/components/industries-grid";
import WhyChoose from "@/components/home/whychoose";
import BrochureSection from "@/components/home/broucher-section";
import CTASection from "@/components/home/bluecta-section";
import PartnersSection from "./ourPartner";
import { AwardsSection } from "./award-section";
import FAQSectionLaptop from "./faq-section";
import GoogleReview from "@/components/about/google-review";
import ClientLogoSection from "@/components/client-logo";

export default function LaptopProductPage() {
  return (
    <div className="py-10">
      <HeaderLaptop />

      <div className="overflow-hidden  flex-1">
        <ClientLogoSection />
      </div>

      <LaptopSuppliesSection />
      <MainContent />
      <AwardsSection />
      <IndustriesGrid />
      {/* <WhyChoose /> */}
      <BrochureSection />
      <CTASection />
      <PartnersSection />
      <GoogleReview />
      <FAQSectionLaptop />
    </div>
  );
}
