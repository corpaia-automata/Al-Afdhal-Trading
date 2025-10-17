"use client";

import LogoSection from "@/components/home/logo-section";

export default function PartnersSection() {
  return (
    <section className="w-full bg-white py-16 px-6">
      {/* Heading */}
      <div className="text-center mb-8">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
          Our partners
        </h2>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto text-lg md:text-base">
          We’re proud to work with leading brands and service providers who
          share our commitment to quality. Our trusted partners ensure you
          receive authentic parts, reliable products, and professional support.
        </p>
      </div>

      {/* Logos */}
      <div className="mt-8">
        <LogoSection />
      </div>
    </section>
  );
}
