"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqData } from "@/lib/faq";

export function TwoSideFAQ() {
  const categories = Object.keys(faqData);
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">

        <div className="max-w-6xl mb-12">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Toner & Ink Common Concerns We Solve for Our Customers
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed">
            Businesses often face issues like compatibility, print quality,
            cartridge errors, and page yield when choosing toner and ink.
            As trusted toner cartridge wholesale suppliers in Doha, Qatar,
            we address every concern clearly so you can choose the right
            ASTA toner cartridge with confidence.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed mt-2">
            For any specific requirements, you can always reach us at{" "}
            <a
              href="tel:+97450164440"
              className="font-semibold text-[#00648f] hover:underline"
            >
              +974 5016 4440
            </a>{" "}
            and our team will guide you to the correct solution.
          </p>
        </div>
        </div>
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-10">

        {/* LEFT SIDE CATEGORY MENU */}
        <div className="bg-[#00648f] text-white rounded-xl p-6 space-y-3 self-start">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => {
                setActiveCategory(category);
                setOpenIndex(0);
              }}
              className={`block w-full text-left py-3 px-3 rounded-md transition text-sm ${
                activeCategory === category
                  ? "bg-white text-[#3e3a7f] font-semibold"
                  : "hover:bg-white/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* RIGHT SIDE FAQ ACCORDION */}
        <div className="md:col-span-2 space-y-4">
          {faqData[activeCategory].map((faq, index) => (
            <div
              key={index}
              className="border-b-4 border-[#00648f] overflow-hidden "
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex justify-between items-center p-5 text-left font-medium text-gray-800 hover:bg-gray-50 transition"
              >
                {faq.question}
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="p-5 pt-0 text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}