"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Star,
  Shield,
  Clock,
  Users,
  Award,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import StatsCounterService from "../photocopier-rental/service-stats";
import TrustServicesSectionPC from "./TrustServicesSectionpc";
import PartnersSection from "@/components/product/laptop/ourPartner";
import OurProcessPC from "./custom-pc-process";
import FAQSectionPhotocopier from "../photocopier-rental/FAQ-photocopier";
import IndustriesGrid from "@/components/industries-grid";
import CTASection from "@/components/home/bluecta-section";
import FAQSectionAlAfdhal from "../photocopier-rental/faq-end-section-service";
import FAQSectionPC from "./faq-custom-build";
import BookingModal from "@/components/book-modal";
import GoogleReview from "@/components/about/google-review";
import { AwardsSection } from "@/components/product/laptop/award-section";
import ServiceBenefitSection from "../benifit-section";
import { BenefitsSection } from "@/components/product/benefit-section";
import ConsultationForm from "@/components/service-form";

export default function CustomPCService() {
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
                Build Your Dream PC with Al‑Afdhal
              </h1>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                At <span className="font-semibold">Al‑Afdhal Trading</span>, we
                specialize in custom PC builds tailored to your needs gaming,
                content creation, or high-performance workstations. Our expert
                team ensures top quality components and reliable assembly.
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

      {/* Services Section */}
      <TrustServicesSectionPC />
      <PartnersSection />

      {/* Process Section */}
      <OurProcessPC />

      {/* Awards Section */}
      <AwardsSection />

      {/* FAQ Section */}
      <FAQSectionPC />
      {/* Testimonials Section */}

      {/* Benefits Section */}

      <IndustriesGrid />
      <ServiceBenefitSection />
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
