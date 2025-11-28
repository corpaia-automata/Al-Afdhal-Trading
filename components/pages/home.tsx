"use client";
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



export default function Home() {
  return (
    <>
      {/* Preloader will handle showing once internally */}
      {/* <Preloader /> */}

      {/* Main content */}
      <HeroSlider />
      <LogoSection />
      <AboutSection />
      <StatsCounter />
      <ProductSection />
      <AwardsSection />
      <ServicesSection />
      <ClientIndustrySection />
      <WhatsAppButton />
      <CTASection />
      <GoogleReview />
      <FAQSection />
    </>
  );
}
