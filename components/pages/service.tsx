// app/services/page.tsx
"use client";

import Image from "next/image";
import {
  Phone,
  CheckCircle,
  ClipboardList,
  Wrench,
  Copy,
  Printer,
  Cpu,
  Laptop,
  Wallet,
  Cog,
} from "lucide-react";

import { FaStar } from "react-icons/fa";
import LogoLoop from "../logoLoop";
import LogoSection from "../home/logo-section";
import GoogleReview from "../about/google-review";
import WhatWeDo from "../bring-book";
import RepairServicesSection from "../service/repair-service-section";
import { seo } from "@/lib/seo";


export const metadata = seo({
  title:
    "Al Afdhal | 30 Years of Trusted IT & Technical Repair Services in Doha, Qatar",
  description:
    "Complete IT product repair services in Doha, Qatar from Al Afdhal. Skilled technicians, doorstep service, and 30 years of trusted experience for business industry.",
  url: "https://www.alafdhal.qa/services",
  ogTitle:
    "Al Afdhal | IT Support, Repair & Technical Services in Doha, Qatar",
  ogDescription:
    "Al Afdhal provides complete IT repair services in Doha, Qatar. Skilled technicians, doorstep service, and over 30 years of trust.",
  image: "/images/service-bg.png"
});



const steps = [
  {
    icon: ClipboardList,
    title: "Connect With Us",
    desc: "Reach out to us through our website, social media, referrals, or other platforms. Share your concerns, and our team will guide you through the next steps.",
  },
  {
    icon: Wrench,
    title: "Handover Your Device",
    desc: "Our technician can collect your device from your location, or you can drop it off at our store — whichever is more convenient for you.",
  },
  {
    icon: Laptop,
    title: "Diagnosis & Repair",
    desc: "We carefully inspect and analyze the issue, inform you of the findings, and then carry out the repair using genuine parts and expert techniques.",
  },
  {
    icon: CheckCircle,
    title: "On-Time Delivery",
    desc: "Once repaired, your device will be delivered promptly to your doorstep, ensuring minimal downtime and maximum convenience.",
  },
];
export default function ServicesPage() {
  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section */}
      <section className="relative h-[100vh] flex items-center justify-center">
        {/* Background Image */}
        <Image
          src="/images/service-bg.png" // <-- replace with your actual image in /public/images
          alt="Service Background"
          fill
          className="object-cover brightness-75"
          priority
        />

        {/* Overlay Text */}
        <div className="relative text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold ">Our Service</h1>
          <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto ">
            We provide top-notch IT products and repair services, ensuring
            quality and reliability for your business and home needs.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 px-6 md:px-20 text-center max-w-5xl mx-auto">
        <p className="uppercase text-sm tracking-wide text-gray-500">
          Your Trusted Partner in Growth
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mt-2">
          <span className="text-blue-900">AL AFDHAL’S </span>
          <span className="text-red-600">SERVICES</span>
        </h2>
        <p className="text-gray-600 mt-6 leading-relaxed">
          At Al Afdhal Qatar, we are committed to providing trusted,
          high-quality solutions that meet the diverse needs of businesses and
          individuals across the country. With years of expertise in trading,
          wholesale, and retail, we have built a reputation for reliability,
          efficiency, and excellence.
        </p>
        <p className="text-gray-600 mt-4 leading-relaxed">
          We specialize in the wholesale distribution of a wide range of
          products, catering to businesses of all sizes. From electronics and IT
          equipment to household goods and lifestyle solutions, we ensure
          competitive pricing, timely delivery, and customer satisfaction.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 mt-8 text-red-600 font-semibold text-center sm:text-left">
          <Phone className="w-5 h-5" />
          <span>Call us today for any queries: +974 5016 4440</span>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-blue-50 py-16 px-6 md:px-20">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">How It Works</h2>
          <p className="text-gray-600 mb-12">
            Our seamless 4-step repair process is designed for your convenience.
          </p>
          <div className="space-y-10 text-left">
            {[
              {
                icon: ClipboardList,
                title: "Connect With Us",
                desc: "Reach out to us through our website, social media, referrals, or other platforms. Share your concerns, and our team will guide you through the next steps.",
              },
              {
                icon: Wrench,
                title: "Handover Your Device",
                desc: "Our technician can collect your device from your location, or you can drop it off at our store whichever is more convenient for you.",
              },
              {
                icon: Laptop,
                title: "Diagnosis & Repair",
                desc: "We carefully inspect and analyze the issue, inform you of the findings, and then carry out the repair using genuine parts and expert techniques.",
              },
              {
                icon: CheckCircle,
                title: "On-Time Delivery",
                desc: "Once repaired, your device will be delivered promptly to your doorstep, ensuring minimal downtime and maximum convenience.",
              },
            ].map((step, index) => (
              <div key={index} className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <step.icon className="w-10 h-10 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="text-gray-600 mt-2">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Our Repair Services Section */}
      <RepairServicesSection />
      <WhatWeDo />
      <GoogleReview />
      <LogoSection />
    </div>
  );
}
