"use client";

import { Check } from "lucide-react";

export function LaptopSuppliesSection() {
  const features = [
    "Wide range of laptops from top global brands",
    "Competitive wholesale & retail pricing",
    "Fast delivery across Qatar",
    "Reliable after-sales support & warranty",
    "Stock of accessories and spare parts available",
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-8 text-center lg:text-left">
          LAPTOP SUPPLIES / ACCESSORIES SUPPLIER
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="flex justify-center lg:justify-start">
            <img
              src="/images/laptop.png"
              alt="Laptop Supplier in Qatar"
              className="w-full max-w-sm object-contain"
            />
          </div>

          {/* Right: Content */}
          <div>
            {/* Description */}
            <p className="text-gray-700 leading-relaxed mb-8">
              Al-Afdhal Trading is your trusted partner for{" "}
              <span className="font-medium">
                high-quality laptops and IT accessories
              </span>{" "}
              in Doha, Qatar. With years of experience as a leading IT
              wholesaler, we provide a complete range of laptops from globally
              recognized brands including{" "}
              <span className="font-medium">
                Dell, HP, Lenovo, Asus, Acer, Apple
              </span>
              . Whether you require laptops for{" "}
              <span className="font-medium">
                personal, business, or educational purposes
              </span>
              , we ensure competitive pricing, fast delivery, and reliable
              after-sales support.
              <br />
              <br />
              Our strong supply chain guarantees consistent stock availability,
              helping customers across Qatar access the latest technology
              without delays.
            </p>

            {/* Features checklist (two columns) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Check className="text-[#00648f] w-5 h-5 flex-shrink-0" />
                  <p className="text-gray-700">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
