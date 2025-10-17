"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Award } from "lucide-react";
import StatsCounterService from "../photocopier-rental/service-stats";

import PartnersSection from "@/components/product/laptop/ourPartner";
import IndustriesGrid from "@/components/industries-grid";
import CTASection from "@/components/home/bluecta-section";
import FAQSectionAlAfdhal from "../photocopier-rental/faq-end-section-service";
import OurProcessCashMachine from "./cashcounting-process";
import FAQSectionCashMachine from "./faq-cash-counting";
import TrustServicesSectionCashMachine from "./cash-counting-section";
import BookingModal from "@/components/book-modal";
import { AwardsSection } from "@/components/product/laptop/award-section";
import GoogleReview from "@/components/about/google-review";
import ServiceBenefitSection from "../benifit-section";

export default function CashCountingMachineRepairService() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-[#1774b3] text-white py-32 md:py-60">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <div className="space-y-8 order-1 lg:order-1">
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                Professional Cash Counting Machine Repair Services
              </h1>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                At <span className="font-semibold">Al-Afdhal Trading</span>, we
                offer fast, reliable repair and maintenance services for cash
                counting machines of all brands. Our certified technicians
                ensure accurate counting, minimal downtime, and cost-effective
                solutions for your business.
              </p>

              {/* Stats Counter — visible under text on desktop */}
              <div className="hidden lg:block">
                <StatsCounterService />
              </div>
            </div>

            {/* Right Column (Form) */}
            <div className="bg-white rounded-xl p-8 md:p-4 shadow-xl max-w-md mx-auto md:mx-20 order-2 lg:order-2">
              <h3 className="text-2xl font-bold text-gray-900 text-center md:text-center">
                Request a Free Consultation
              </h3>
              <p className="text-gray-600 mb-6 text-center md:text-center text-sm">
                Share your requirements and our specialists will provide the
                best solution for your needs.
              </p>
              <form className="space-y-4">
                <Input
                  placeholder="Your Name"
                  className="w-full border border-gray-300 text-gray-900 placeholder-gray-400 rounded-md px-4 py-3 focus:ring-2 focus:ring-[#1774b3] focus:border-transparent transition"
                />
                <Input
                  placeholder="Email Address"
                  type="email"
                  className="w-full border border-gray-300 text-gray-900 placeholder-gray-400 rounded-md px-4 py-3 focus:ring-2 focus:ring-[#1774b3] focus:border-transparent transition"
                />
                <Input
                  placeholder="Phone Number"
                  className="w-full border border-gray-300 text-gray-900 placeholder-gray-400 rounded-md px-4 py-3 focus:ring-2 focus:ring-[#1774b3] focus:border-transparent transition"
                />
                <textarea
                  placeholder="Message / Requirements"
                  className="w-full border border-gray-300 text-gray-900 placeholder-gray-400 rounded-md px-4 py-3 focus:ring-2 focus:ring-[#1774b3] focus:border-transparent transition resize-none h-24"
                />
                <Button className="w-full bg-[#1774b3] text-white font-semibold rounded-md py-3 hover:bg-[#135d91] transition">
                  Submit Request
                </Button>
              </form>
            </div>

            {/* Stats Counter — only shown at bottom on mobile */}
            <div className="block lg:hidden order-3 mt-10">
              <StatsCounterService />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}

      {/* Services Section */}
      <TrustServicesSectionCashMachine />
      <PartnersSection />

      {/* Process Section */}
      <OurProcessCashMachine />

      {/* Awards Section */}
      <AwardsSection />

      {/* FAQ Section */}
      <FAQSectionCashMachine />

      {/* Testimonials Section */}

      {/* Benefits Section */}
      <ServiceBenefitSection />

      <IndustriesGrid />
      <CTASection />
      <GoogleReview />
      <FAQSectionAlAfdhal />
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </div>
  );
}
