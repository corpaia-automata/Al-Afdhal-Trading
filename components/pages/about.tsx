"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import WhoWeAre from "../about/who-we-are";
import { Stats } from "fs";
import StatsCounterabout from "../about/counter-animation";
// import VisionMissionPromise from "../about/vision-mission";
// import FoundersNote from "../about/foundersNote";
import GoogleReview from "../about/google-review";
import CallToAction from "../about/call-to-action";
import WhatMakesUsDifferent from "../about/what-makes-us-unique";
import LogoSection from "../home/logo-section";
import Milestone from "../about/milestone";
import AboutHero from "../about/about-hero-section";
import { AwardsSection } from "../product/laptop/award-section";
import { seo, seoMetadata } from "@/lib/seo";

export const metadata = seo({
  title:
    "A Afdhal | 30 Years of Trusted IT wholesale/Retail and Repair Solutions",
  description:
    "Al Afdhal has been a trusted name in IT wholesale/Retail and technical repair services in Doha, Qatar over 30 years. Wholesale supply, expert technicians, and doorstep repair solutions.",
  url: "https://www.alafdhal.qa/about",
  ogTitle:
    "Al Afdhal | 30 Years of Trusted IT wholesale/Retail & Repair Service Excellence in Doha, Qatar",
  ogDescription:
    "Al Afdhal has served Qatar over 30 years with reliable IT products, skilled technicians, and professional technical services. Learn more about our story and commitment to quality.",
  image: "/images/30-year.jpg"
});



// Reusable component for scroll-triggered fade-in
const AnimatedSection = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "0.7 1"],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.1, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [50, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function AboutUsPage() {
  return (
    <div className=" bg-white  text-gray-800">
      {/* Header */}
      <AboutHero />

      {/* Who We Are Section */}
      <WhoWeAre />

      {/* Stats Section */}
      <StatsCounterabout />
      {/* Vision, Mission, Promise Section */}
      {/* <VisionMissionPromise /> */}

      {/* Milestone / Timeline Section */}
      <Milestone />
      {/* Founder’s Note */}
      <AwardsSection />
      {/* <FoundersNote /> */}
      <WhatMakesUsDifferent />

      <GoogleReview />
      <CallToAction />
      {/* Footer */}

      <LogoSection />
    </div>
  );
}
