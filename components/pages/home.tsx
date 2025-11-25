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
import { seo, seoMetadata } from "@/lib/seo";


export const metadata = seo({
  title:
    "Al Afdhal | #1 Wholesale IT wholesale/Retail & Repairs in Doha, Qatar",
  description:
    "Trusted for 30 years in Doha, Qatar, we provide IT wholesale/Retail and expert doorstep repair services. Skilled and experienced technicians available for all support needs.",
  url: "https://www.alafdhal.qa",
  ogTitle:
    "Al Afdhal | IT wholesale/Retail & Reliable Repair Services in Doha, Qatar",
  ogDescription:
    "Find trusted IT wholesale/Retail and professional repair services across Qatar. Enjoy doorstep support, skilled technicians, and 30 years of trust.",
  image: "/images/bannerP.jpg"
});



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
