import About from "@/components/pages/about";
import React from "react";
import { seo } from "@/lib/seo";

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

function page() {
  return (
    <div>
      <About />
    </div>
  );
}

export default page;
