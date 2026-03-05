"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { faqData } from "@/lib/faq";
import Link from "next/link";

export function TwoSideFAQ() {
  const categories = Object.keys(faqData);
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="max-w-7xl mb-10 text-left md:text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Toner & Ink <span className="text-[#00648f] ">Common Concerns We Solve </span>
          </h2>

          <p className="text-gray-600 text-lg max-w-5xl mx-auto leading-relaxed">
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
        <div className="grid md:grid-cols-3 gap-10">

          {/* LEFT SIDE CATEGORY MENU */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 space-y-2 self-start">
              {categories.map((category, index) => {
                const number = String(index + 1).padStart(2, "0");

                return (
                  <button
                    key={index}
                    onClick={() => {
                      setActiveCategory(category);
                      setOpenIndex(0);
                    }}
                    className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl text-left transition-all duration-200
                    ${
                      activeCategory === category
                        ? "bg-blue-600 text-white shadow-md"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {/* Number */}
                    <span
                      className={`w-8 text-sm font-semibold text-center
                      ${
                        activeCategory === category
                          ? "text-white"
                          : "text-gray-400"
                      }`}
                    >
                      {number}
                    </span>

                    {/* Title */}
                    <h3 className="flex-1 text-sm font-medium leading-snug">
                      {category.replace(/^\d+\s*/, "")}
                    </h3>
                  </button>
                );
              })}
            </div>

          {/* RIGHT SIDE FAQ */}
          <div className="md:col-span-2 overflow-hidden">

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

                    {openIndex === index ? (
                      <Minus className="w-5 h-5 text-[#00648f]" />
                    ) : (
                      <Plus className="w-5 h-5 text-gray-400" />
                    )}
                  </button>

                  {openIndex === index && (
                    <div className="px-6 pb-6 text-gray-600 text-sm leading-relaxed border-t border-gray-100">

                      {faq.answer && (
  <div className="whitespace-pre-line mb-2">
    {faq.externalLink && (
      <>
        •{" "}
        <a
          href={faq.externalLink.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#00648f] font-semibold hover:underline"
        >
          {faq.externalLink.text}
        </a>
        {"\n"}
      </>
    )}

    {faq.answer}

    {faq.whatsapp && (
      <>
        <a
          href={`https://wa.me/${faq.whatsapp.number}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#00648f] font-semibold hover:underline"
        >
          {faq.whatsapp.text}
        </a>
      </>
    )}

    {faq.link && (
      <>
        {" "}
        <Link
          href={faq.link.url}
          className="text-[#00648f] font-semibold hover:underline"
        >
          {faq.link.text}
        </Link>
      </>
    )}

    {faq.answer2 && <> {faq.answer2}</>}
  </div>
)}

                  

                  

    {faq.phone && (
      <p className="mt-3">
        📞 Call us at{" "}
        <a
          href={`tel:${faq.phone.number}`}
          className="text-[#00648f] font-semibold hover:underline"
        >
          {faq.phone.text}
        </a>
      </p>
    )}

    {faq.table && (
      <table className="w-full mt-4 border border-gray-200 text-sm">
        <thead>
          <tr className="bg-[#00648f] text-left text-white">
            <th className="p-3 border">Cause</th>
            <th className="p-3 border">Solution</th>
          </tr>
        </thead>

        <tbody>
          {faq.table.map((row, i) => (
            <tr key={i}>
              <td className="p-3 border">{row[0]}</td>
              <td className="p-3 border">{row[1]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    )}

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