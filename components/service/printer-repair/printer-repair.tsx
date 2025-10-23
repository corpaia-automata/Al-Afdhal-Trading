"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { use, useState } from "react";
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
  AwardIcon,
} from "lucide-react";
import StatsCounterService from "../photocopier-rental/service-stats";
import TrustServicesSection from "../photocopier-rental/trustedService-section";
import FAQSectionPhotocopier from "../photocopier-rental/FAQ-photocopier";
import IndustriesGrid from "@/components/industries-grid";
import CTASection from "@/components/home/bluecta-section";
import FAQSectionAlAfdhal from "../photocopier-rental/faq-end-section-service";
import OurProcessPrinter from "./printer-process";
import TrustServicesSectionPrinter from "./service-section-printer";
import FAQSectionPrinter from "./faq-printer";
import PartnersSection from "@/components/product/laptop/ourPartner";
import BookingModal from "@/components/book-modal";
import { AwardsSection } from "@/components/product/laptop/award-section";
import GoogleReview from "@/components/about/google-review";
import ServiceBenefitSection from "../benifit-section";
import ConsultationForm from "@/components/service-form";

export default function PrinterRepairService() {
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
                Reliable Printer Repair Services for Your Business
              </h1>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                At <span className="font-semibold">Al‑Afdhal Trading</span>, we
                offer professional printer repair services for all major brands.
                Our certified technicians ensure fast, reliable, and affordable
                solutions so your office stays productive.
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
      <TrustServicesSectionPrinter />
      <PartnersSection />

      {/* Process Section */}
      <OurProcessPrinter />

      {/* Awards Section */}
      <AwardsSection />
      {/* FAQ Section */}
      <FAQSectionPrinter />

      <IndustriesGrid />
      {/* Testimonials Section */}
      <GoogleReview />
      {/* Benefits Section */}

      <ServiceBenefitSection />
      <CTASection />
      <FAQSectionAlAfdhal />
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </div>
  );
}
