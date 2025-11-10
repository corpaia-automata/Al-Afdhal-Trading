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
import ConsultationForm from "@/components/service-form";

export default function ComputerLaptopRepairService() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-[#1774b3] text-white py-32 md:pl-22 md:py-40">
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
            <ConsultationForm />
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
      <IndustriesGrid />
      <ServiceBenefitSection />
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
