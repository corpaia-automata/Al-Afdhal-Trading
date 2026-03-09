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
import Link from "next/link";
import { TwoSideFAQMoneyCounter } from "./TwoSideMoneyFaqs";
import { CounterWhyChooseUs } from "./counterWhyChooseUs";
import { MoneyCounterFaqs } from "./moneyCounterFaqs";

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
      <section className="bg-white py-20">
        <div className="max-w-[85rem] mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE IMAGE */}
          <div className="w-full">
              <Image
                src="/images/money-counter.png"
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
                Professional Cash Counting Machine Supplier in Doha,Qatar for All Financial Business Needs
              </h2>
            </div>

            {/* Content */}
            <div className="text-gray-600 text-justify text-lg md:text-lg leading-relaxed space-y-3">

              <p>
                <Link href="/" className="text-blue-600 hover:underline font-base">
                  Al Afdhal trading
                </Link>{" "}
               supplies reliable and business-grade money counting machines in Doha Qatar, to support high-volume cash handling operations across retail shops, hypermarkets,exchange houses, and corporate environments. As a trusted cash counting machine supplier in Doha Qatar, we provide branded, durable, and accurate solutions that help businesses improve counting efficiency, reduce manual errors, and maintain smooth financial workflows. Our branded cash counting machines support automatic counting, counterfeit detection,mixed value currency counters, banking grade fitness sorters, multi currency discriminators and high-speed processing for daily operational needs and more .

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
      <MoneyCounterBrandsAccordion />
      <TwoSideFAQMoneyCounter />
      <CounterWhyChooseUs/>
      <AwardsSection />
      <IndustriesGrid />
      <BrochureSection />
      <CTASection />
      <PartnersSection />
      <GoogleReview />
      <MoneyCounterFaqs/>
    </div>
  );
}
