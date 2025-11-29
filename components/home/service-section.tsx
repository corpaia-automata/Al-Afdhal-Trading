"use client";

import { useState } from "react";
import Image from "next/image";
import QuoteModal from "../ui/QuoteModal";
import Link from "next/link";

type Service = {
  title: string;
  slug: string;
  subtitle: string;
  description: string;
  image: string;
  benefits: string[];
};

const services: Service[] = [
  {
    title: "Computer Repairs",
    slug: "computer-repairs",
    subtitle: "PC Computer gone down?",
    description:
      "Downtime is costly. We provide efficient, reliable computer repair services to minimize disruption to your business operations. Our certified technicians handle both hardware and software issues promptly, ensuring your systems are back online quickly.",
    image: "/service/computer-repair.webp",
    benefits: [
      "Skilled technicians for all issues",
      "Quick turnaround time",
      "Support for business & home users",
      "Upgrades and preventive maintenance available",
      "Cost-effective and reliable solutions",
    ],
  },
  {
    title: "Printer Repair",
    slug: "printer-repairs",
    subtitle: "Printer Repair",
    description:
      "A malfunctioning printer can halt productivity. We offer comprehensive repair services for all major printer brands. Our on-site and in-store options ensure minimal downtime, keeping your office running smoothly.",
    image: "/service/printer-repair.webp",
    benefits: [
      "Flexible short-term & long-term rental plans",
      "Access to the latest models & major brands",
      "Maintenance & servicing included",
      "Affordable pricing with no hidden charges",
      "Reliable support for businesses of all sizes",
    ],
  },
  {
    title: "Photocopier Rental",
    slug: "photocopier-rental",
    subtitle: "Photocopier Rental",
    description:
      "Optimize your office efficiency with our flexible photocopier rental plans. Access the latest models without significant capital investment. We provide full maintenance and support, allowing you to focus on your core business activities.",
    image: "/service/photocopier-repair.webp",
    benefits: [
      "Repairs for all major photocopier brands",
      "On-site and in-store service options",
      "Regular maintenance to prevent future issues",
      "Skilled technicians with years of expertise",
      "Quality-tested repairs for lasting results",
    ],
  },
  {
    title: "Cash Counting Machine Repair",
    slug: "cash-counting-machine",
    subtitle: "Cash Counting Machine Repair",
    description:
      "Inaccurate or faulty cash counting machines can slow down transactions and impact business efficiency. At Al Afdhal, we provide expert repair and maintenance services for all major cash counting machine brands. Our technicians ensure accurate calibration, smooth operation, and quick turnaround so your business runs without interruptions.",
    image: "service/cash-counting.webp",
    benefits: [
      "Expertise in repairing all major cash counting machine models",
      "Quick diagnosis and reliable repair services",
      "Use of genuine parts for accuracy and durability",
      "On-site and in-store service options available",
      "Cost-effective solutions with ongoing support",
    ],
  },
  {
    title: "Custom PC Build",
    slug: "custom-pc-build",
    subtitle: "Custom PC Build",
    description:
      "Enhance your team's productivity with our custom PC solutions. We build high-performance computers tailored to your specific business needs, ensuring optimal efficiency and reliability.",
    image: "/service/custom-pc.webp",
    benefits: [
      "Multi-device repair expertise",
      "Skilled and certified technicians",
      "Quick and reliable service",
      "Use of genuine and tested parts",
      "Affordable pricing tailored to your needs",
    ],
  },
  {
    title: "Electronic Repair",
    slug: "electronic-repair",
    subtitle: "Electronic Repair",
    description:
      "Ensure your essential office electronics operate at peak performance. We repair a wide range of devices, from scanners to UPS, with reliable and efficient service, reducing potential downtime.",
    image: "/service/electronic-support.webp",
    benefits: [
      "Experienced in repairing multiple electronic devices",
      "Use of quality parts and components",
      "Affordable pricing with no hidden charges",
      "Quick turnaround for minimal downtime",
      "Support for both individuals and businesses",
    ],
  },
];

export default function ServicesSection() {
  const [active, setActive] = useState<Service>(services[0]);
  const [open, setOpen] = useState(false);

  return (
    <section className="px-6 sm:px-16 py-20">
      {/* Section Heading */}
      <div className="text-center mb-12">
        <h2 className="text-5xl sm:text-6xl font-bold mb-6">Our Repair Services</h2>
        <p className="text-gray-600 text-lg sm:text-xl max-w-6xl mx-auto">
        We provide fast and convenient repair services with doorstep support. Our skilled technicians visit your location, inspect your device, and deliver the right solution on the spot. With expertise across all IT products, we ensure reliable repairs, genuine parts, and continuous service support to keep your devices running without interruption.
        </p>
      </div>

      {/* Tabs */}
      <div
        className="flex overflow-x-auto sm:overflow-x-auto items-center justify-center md:overflow-visible gap-3 sm:gap-4 mb-12 px-2 md:px-8"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }} // hide scrollbar for Firefox & IE
      >
        <style jsx>{`
          div::-webkit-scrollbar {
            display: none; /* hide scrollbar for Chrome/Safari */
          }
        `}</style>

        {services.map((service) => (
          <button
            key={service.title}
            onMouseEnter={(e) => {
              if (window.matchMedia("(hover: hover)").matches) {
                setActive(service);
              }
            }}
            onClick={() => {
              if (!window.matchMedia("(hover: hover)").matches) {
                setActive(service);
              }
            }}
            className={`flex-shrink-0 px-4 sm:px-6 py-2 text-base sm:text-lg font-medium rounded-md transition ${
              active.title === service.title
                ? "bg-red-600 text-white"
                : "bg-[#167DB8] text-white hover:bg-[#0f5d8a]"
            }`}
          >
            {service.title}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Image */}
        <div className="flex justify-center">
          <Image
            src={active.image}
            alt={active.title}
            width={600}
            height={450}
            className="rounded-lg shadow-lg"
          />
        </div>

        {/* Text */}
        <div>
          <h3 className="text-2xl font-semibold mb-3">{active.subtitle}</h3>
          <p className="text-gray-600 text-base sm:text-lg mb-6 leading-relaxed">
            {active.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Link
              href={`/services/${active.slug}`}
              className="bg-[#167DB8] text-white px-6 py-2 rounded-md hover:bg-[#287eac] text-lg transition-colors font-semibold duration-300 shadow-lg sm:px-4 sm:py-2 sm:text-sm md:px-4 md:py-2 md:text-lg text-center"
            >
              Know more
            </Link>

            <a
              href="tel:+97450164440"
              className="bg-red-600 text-white rounded-md hover:bg-red-700 flex items-center justify-center font-semibold text-lg transition-colors duration-300 shadow-lg px-6 py-2 sm:px-4 sm:py-2 sm:text-sm md:px-6 md:py-2 md:text-lg text-center"
            >
              Call Us
            </a>
          </div>

          {/* Benefits Table */}
          <section aria-labelledby="benefits-title">
            <header>
              <h4
                id="benefits-title"
                className="text-xl font-semibold mb-6 text-gray-900"
              >
                Benefits of Choosing Us
              </h4>
            </header>
            <ul className="grid sm:grid-cols-2 gap-4">
              {active.benefits.map((benefit, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 p-5 rounded-lg border border-gray-200 bg-white shadow-md hover:shadow-lg transition-all duration-300 hover:border-blue-500"
                >
                  <span
                    role="img"
                    aria-label="checkmark"
                    className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-bold"
                  >
                    ✓
                  </span>
                  <p className="text-gray-700 text-base">{benefit}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
