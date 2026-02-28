"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqData } from "@/lib/faq";

export function TwoSideFAQ() {
  const categories = Object.keys(faqData);
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="max-w-5xl mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Toner & Ink Common Concerns We Solve for Our Customers
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed">
            Businesses often face compatibility, print quality, cartridge errors,
            and page yield issues. As trusted wholesale toner suppliers in Doha,
            we help you choose the right ASTA cartridge with confidence.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed mt-3">
            Call us at{" "}
            <a
              href="tel:+97450164440"
              className="font-semibold text-[#00648f] hover:underline"
            >
              +974 5016 4440
            </a>{" "}
            for expert guidance.
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="grid md:grid-cols-3 gap-12">

          {/* LEFT SIDE CATEGORY MENU */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 space-y-2 self-start">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveCategory(category);
                  setOpenIndex(0);
                }}
                className={`w-full text-left py-3 px-4 rounded-lg transition-all duration-200 text-sm ${
                  activeCategory === category
                    ? "bg-gradient-to-r from-[#00648f] to-[#3e3a7f] text-white shadow-md"
                    : "hover:bg-gray-100 text-gray-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* RIGHT SIDE FAQ */}
          <div className="md:col-span-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">

            {/* Gradient Header */}
            {/* <div className="bg-gradient-to-r from-[#00648f] to-[#3e3a7f] text-white px-8 py-5">
              <h3 className="text-xl font-semibold">
                Frequently Asked Questions
              </h3>
            </div> */}

            <div className="p-6 space-y-4">

              {faqData[activeCategory].map((faq, index) => (
                <div
                  key={index}
                  className={`rounded-xl border transition-all duration-300 ${
                    openIndex === index
                      ? "border-[#00648f] shadow-md"
                      : "border-gray-200"
                  }`}
                >
                  <button
                    onClick={() =>
                      setOpenIndex(openIndex === index ? null : index)
                    }
                    className="w-full flex justify-between items-center px-6 py-5 text-left"
                  >
                    <span className="font-medium text-gray-800">
                      {faq.question}
                    </span>

                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-300 ${
                        openIndex === index
                          ? "rotate-180 text-[#00648f]"
                          : "text-gray-400"
                      }`}
                    />
                  </button>

                  {openIndex === index && (
                    <div className="px-6 pb-6 text-gray-600 text-sm leading-relaxed whitespace-pre-line border-t border-gray-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}