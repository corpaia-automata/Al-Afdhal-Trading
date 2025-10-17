// app/page.tsx or pages/index.tsx
"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import HeroSlider from "../home/hero-section";
import ServicesSection from "../home/service-section";
import LogoSection from "../home/logo-section";
import ProductSection from "../home/product-section";
import StatsCounter from "../home/stats-counter";
import AboutSection from "../home/about-section";
import ClientIndustrySection from "../home/client-industry-section";
import FAQSection from "../home/faq-section";
import GoogleReview from "../about/google-review";
import CTASection from "../home/bluecta-section";
import WhatsAppButton from "../home/whatsapp.btn";
import { AwardsSection } from "../product/laptop/award-section";
import Preloader from "../ui/preloader";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Preloader isLoading={isLoading} />

      {!isLoading && (
        <>
          {/* Hero Section */}
          <HeroSlider />

          {/* Partners Section */}
          <LogoSection />

          {/* About Section */}
          <AboutSection />

          {/* Stats Section */}
          <StatsCounter />

          {/* Products Section */}
          <ProductSection />

          {/* Awards Section */}
          <AwardsSection />

          {/* Services Section */}
          <ServicesSection />

          {/* Client Industry Section */}
          <ClientIndustrySection />

          {/* WhatsApp Floating Button */}
          <WhatsAppButton />

          {/* CTA Section */}
          <CTASection />

          {/* Google Reviews */}
          <GoogleReview />

          {/* FAQ Section */}
          <FAQSection />
        </>
      )}
    </>
  );
}
