"use client";
import React from "react";
import { useState } from "react";

import Link from "next/link";
import LogoSection from "@/components/home/logo-section";
import { Check, Phone } from "lucide-react";
import WhyChoose from "@/components/home/whychoose";

import Image from "next/image";

// Add these dynamic imports at the top
import dynamic from "next/dynamic";

const TonerTable = dynamic(
  () => import("./TonerTable").then(m => ({ default: m.TonerTable })),
  { ssr: false }
);

const TwoSideFAQ = dynamic(
  () => import("./TwoSideFAQ").then(m => ({ default: m.TwoSideFAQ })),
  { ssr: false }
);

const TonerWhyChooseUs = dynamic(
  () => import("./tonerwhychooseus").then(m => ({ default: m.TonerWhyChooseUs })),
  { ssr: false }
);

const AwardsSection = dynamic(
  () => import("../laptop/award-section").then(m => ({ default: m.AwardsSection })),
  { ssr: false }
);

const IndustriesGrid = dynamic(
  () => import("@/components/industries-grid"),
  { ssr: false }
);

const BrochureSection = dynamic(
  () => import("@/components/home/broucher-section"),
  { ssr: false }
);

const CTASection = dynamic(
  () => import("@/components/home/bluecta-section"),
  { ssr: false }
);

const PartnersSection = dynamic(
  () => import("../laptop/ourPartner"),
  { ssr: false }
);

const GoogleReview = dynamic(
  () => import("@/components/about/google-review"),
  { ssr: false }
);

const TonerFaqs = dynamic(
  () => import("./TonerFaqs").then(m => ({ default: m.TonerFaqs })),
  { ssr: false }
);

// Keep these SSR
import { HeaderToners } from "./header-toner";
import ClientLogoSection from "@/components/client-logo";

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
  <div className="max-w-[85rem] mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">

    {/* LEFT SIDE IMAGE */}
    <div className="w-full">
      // Add priority to the hero/first image
        <Image
          src="/products/asta-toner.webp"
          alt="ASTA Toner Cartridge Wholesale Suppliers in Qatar"
          width={800}
          height={400}
          priority                    // ← ADD THIS
          fetchPriority="high"        // ← ADD THIS
          sizes="(max-width: 768px) 100vw, 50vw"
        />
    </div>

    {/* RIGHT SIDE CONTENT */}
    <div>

      {/* Section Heading */}
      <div className="mb-8">
        <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 leading-tight">
          Trusted <span className="text-[#00648f]">
          ASTA Toner Cartridge & Ink Wholesale Suppliers
          </span> in Qatar
        </h2>
      </div>

      {/* Content */}
      <div className="text-gray-600 text-justify text-lg md:text-xl leading-relaxed space-y-3">

        <p>
          <Link href="/" className="text-blue-600 hover:underline font-medium">
            Al Afdhal
          </Link>{" "}
          is the official distributor of ASTA toner cartridges in Doha, Qatar,
          supplying both wholesale and retail customers with genuine,
          high-quality printing consumables. Our ASTA toner and ASTA laser
          toner cartridges are more affordable compared to other brands while
          delivering consistent print quality and high page yield.
        </p>

        <p>
          As trusted toner cartridge wholesale suppliers, we provide a
          warranty on all cartridges, fast doorstep delivery for small and
          large quantity orders, and reliable support for businesses across
          Qatar.{" "}
          <Link
            href="/about-us"
            className="text-blue-600 hover:underline font-medium"
          >
            With 30+ years of experience
          </Link>
          , we help companies choose the right toner cartridges that fit for
          laser and inkjet printers.
        </p>

      </div>

      {/* Call Section */}
      <div className="mt-8 flex items-center gap-6">

        <div className="bg-red-600 w-20 h-20 flex items-center justify-center rounded-xl shadow-md">
          <Phone className="w-8 h-8 text-white" />
        </div>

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
