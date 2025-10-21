"use client";

import React from "react";
import FreeConsultationForm from "../benefit-form";

export default function ServiceBenefitSection() {
  return (
    <section className="py-16 bg-gray-50 mb-22">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:gap-16 items-stretch">
          {/* Left Side - Benefits */}
          <div className="flex-1 space-y-10 flex flex-col items-center lg:items-start text-center lg:text-left">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
              Benefit of choosing us
            </h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-xl">
              We ensure every repair is done right the first time. Your trust is
              our priority, and your satisfaction is our guarantee.
            </p>

            <div className="space-y-6 max-w-xl">
              <h3 className="text-2xl font-semibold text-gray-900">
                Why Choose Us
              </h3>
              <p className="text-gray-600 leading-relaxed">
                At Al-Afdhal Trading, we bring a wealth of experience and a
                refined approach to every project. Our process ensures that we
                not only meet but exceed your expectations, delivering solutions
                that are both innovative and effective.
              </p>
            </div>

            <div className="space-y-6 max-w-xl">
              <h4 className="text-2xl font-semibold text-gray-900">
                Our Process Explained
              </h4>
              <p className="text-gray-600 leading-relaxed">
                Our workflow begins with thorough research and discovery, where
                we delve deep into your business, understanding your goals,
                challenges, and target audience. This foundational knowledge
                informs our creative execution, ensuring every element is
                strategically aligned with your objectives. From initial concept
                to final delivery, we maintain a collaborative and transparent
                approach, keeping you informed and involved every step of the
                way.
              </p>
            </div>
          </div>

          {/* Right Side - Form */}
          <FreeConsultationForm />
        </div>
      </div>
    </section>
  );
}
