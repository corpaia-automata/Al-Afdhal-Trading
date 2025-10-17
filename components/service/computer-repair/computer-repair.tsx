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
import FAQSectionComputer from "./faq-section-computer";
import OurProcessComputer from "./computer-process";
import TrustServicesSectionComputer from "./service-section-computer";
import BookingModal from "@/components/book-modal";
import GoogleReview from "@/components/about/google-review";
import { AwardsSection } from "@/components/product/laptop/award-section";
import ServiceBenefitSection from "../benifit-section";

export default function ComputerLaptopRepairService() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-[#1774b3] text-white py-32 md:py-60">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <div className="space-y-8">
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                Professional Computer & Laptop Repair Services
              </h1>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                At <span className="font-semibold">Al‑Afdhal Trading</span>, we
                provide reliable and fast repair services for computers and
                laptops of all major brands. Our certified technicians ensure
                minimal downtime and cost-effective solutions for your business
                or personal needs.
              </p>
              <div className="hidden lg:block">
                <StatsCounterService />
              </div>
            </div>

            {/* Right Column */}
            <div className="bg-white rounded-xl p-8 md:p-4 shadow-xl max-w-md mx-auto md:mx-20">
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
          </div>
        </div>
      </section>
      {/* Stats Section */}
      {/* Services Section */}
      <TrustServicesSectionComputer /> {/* Rename if needed */}
      <PartnersSection />
      {/* Process Section */}
      <OurProcessComputer /> {/* Rename if needed */}
      {/* Awards Section */}
      <AwardsSection />
      {/* FAQ Section */}
      <FAQSectionComputer /> {/* Update content for computer/laptop */}
      {/* Testimonials Section */}
      {/* Benefits Section */}
        <ServiceBenefitSection />
      <IndustriesGrid />
      <CTASection />
      <FAQSectionAlAfdhal />
      <GoogleReview />
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </div>
  );
}
