"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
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
import FAQSectionPhotocopier from "./FAQ-photocopier";
import { Counter } from "@/components/counter";
import StatsCounter from "@/components/home/stats-counter";
import StatsCounterService from "./service-stats";
import TrustServicesSection from "./trustedService-section";
import IndustriesGrid from "@/components/industries-grid";
import CTASection from "@/components/home/bluecta-section";
import FAQSectionAlAfdhal from "./faq-end-section-service";
import OurProcessRental from "./process-section";
import PartnersSection from "@/components/product/laptop/ourPartner";
import BookingModal from "@/components/book-modal";
import GoogleReview from "@/components/about/google-review";
import { AwardsSection } from "@/components/product/laptop/award-section";
import ServiceBenefitSection from "../benifit-section";
import ConsultationForm from "@/components/service-form";

export default function PhotocopierService() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background ">
      {/* Hero Section */}
      <section className="bg-[#1774b3]  text-white py-32 md:pl-22 md:py-40">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <div className="space-y-8">
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                Reliable Photocopier Rental Solutions for Your Business
              </h1>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                At <span className="font-semibold">Al‑Afdhal</span>, we provide
                high‑quality photocopier rental services with flexible plans,
                expert maintenance, and support helping you focus on what
                matters most: your business.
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
      <TrustServicesSection />
      <PartnersSection />
      {/* Process Section */}
      <OurProcessRental />
      {/* Awards Section */}
      <AwardsSection />
      {/* FAQ Section */}
      <FAQSectionPhotocopier />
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
