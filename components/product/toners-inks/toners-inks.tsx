"use client";
import React from "react";
import { useState } from "react";

import Link from "next/link";
import LogoSection from "@/components/home/logo-section";
import { Check, Phone } from "lucide-react";
import IndustriesGrid from "@/components/industries-grid";
import WhyChoose from "@/components/home/whychoose";
import BrochureSection from "@/components/home/broucher-section";
import CTASection from "@/components/home/bluecta-section";
import { HeaderToners } from "./header-toner";
import MainContentToners from "./toner-inks-main";
import { AwardsSection } from "../laptop/award-section";
import PartnersSection from "../laptop/ourPartner";
import FAQSectionAlAfdhal from "@/components/service/photocopier-rental/faq-end-section-service";
import GoogleReview from "@/components/about/google-review";
import ClientLogoSection from "@/components/client-logo";
import { TonerTable } from "./TonerTable";
import { TwoSideFAQ } from "./TwoSideFAQ";
import { TonerWhyChooseUs } from "./tonerwhychooseus";
import { TonerFaqs } from "./TonerFaqs";

const features = [
  "High-quality toners and inks for all major printer and copier brands",
  "Consistent, sharp print output for documents and photos",
  "Long-lasting cartridges to reduce replacement frequency",
  "Bulk supply with competitive pricing for offices and businesses",
  "Fast delivery across Qatar with reliable service",
  "Comprehensive after-sales support & warranty on all products",
  "Wide stock of printer accessories and compatible cartridges always available",
];

export default function TonersInksProductPage() {
  return (
    <div className="py-10">
      <HeaderToners />

        {/* Left Card */}

      
        <div className="overflow-hidden  flex-1">
          <ClientLogoSection />
        </div>
   
     <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4">

        {/* Section Heading */}
        <div className="max-w-7xl mx-auto text-left mb-10">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 text-left leading-tight">
            Trusted <span className="text-[#00648f]">ASTA Toner Cartridge & Ink Wholesale Suppliers</span> in Qatar
          </h2>
        </div>

        {/* Content */}

      <div className="max-w-7xl mx-auto text-gray-600 text-lg md:text-xl leading-relaxed space-y-6">
        
        <p>
          <Link href="/" className="text-blue-600 hover:underline font-medium">
            Al Afdhal
          </Link>{" "}
          is the official distributor of ASTA toner cartridges in Doha, Qatar, supplying both wholesale and retail customers with genuine, high-quality printing consumables. Our ASTA toner and ASTA laser toner cartridges are more affordable compared to other brands while delivering consistent print quality and high page yield.
        </p>

        <p>
          As trusted toner cartridge wholesale suppliers, we provide a warranty on all cartridges, fast doorstep delivery for small and large quantity orders, and reliable support for businesses across Qatar.{" "}
          
          <Link href="/about-us" className="text-blue-600 hover:underline font-medium">
            With 30+ years of experience
          </Link>
          
          , we help companies choose the right toner cartridges that fit for laser and inkjet printers.
        </p>

      </div>
        <div className="max-w-6xl mx-auto mt-5 flex items-center gap-6">

        {/* Red Icon Box */}
        <div className="bg-red-600 w-20 h-20 flex items-center justify-center rounded-xl shadow-md">
          <Phone className="w-8 h-8 text-white" />
        </div>

        {/* Text Content */}
        <div>
          <p className="text-gray-600 text-sm">
            Call to ask any question:
          </p>
          <a
            href="tel:+97450164440"
            className="text-2xl lg:text-3xl font-bold text-[#0b1b34] hover:text-[#167cb8] transition-colors"
          >
            +974 5016 4440
          </a>
        </div>

      </div>

      </div>
    </section>
      <TonerTable/>
      <TwoSideFAQ/>
      <TonerWhyChooseUs/>
      {/* <MainContentToners /> */}
      <AwardsSection />
      <IndustriesGrid />
      {/* <WhyChoose /> */}
      <BrochureSection />
      <CTASection />
      <PartnersSection />
      <GoogleReview />
      <TonerFaqs/>
    </div>
  );
}
