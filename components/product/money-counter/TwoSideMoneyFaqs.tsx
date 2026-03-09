"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { moneyCounterFaqData } from "@/lib/money-counter-faq";
import Link from "next/link";

export function TwoSideFAQMoneyCounter() {
  const categories = Object.keys(moneyCounterFaqData);
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const currentFaqs = moneyCounterFaqData[activeCategory] ?? [];

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="mb-10 text-left md:text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Money Counter{" "}
            <span className="text-[#00648f]">Common Concerns We Solve</span>
          </h2>

          <p className="text-gray-600 text-lg max-w-5xl mx-auto leading-relaxed">
            Businesses often face questions about accuracy, fake note detection,
            multi-currency support, and machine durability. As trusted cash
            counting machine suppliers in Doha, we help you choose the right
            model with confidence.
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

          {/* LEFT — Category Menu */}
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
                  className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl text-left transition-all duration-200 ${
                    activeCategory === category
                      ? "bg-blue-600 text-white shadow-md"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <span
                    className={`w-8 text-sm font-semibold text-center ${
                      activeCategory === category
                        ? "text-white"
                        : "text-gray-400"
                    }`}
                  >
                    {number}
                  </span>

                  <h3 className="flex-1 text-sm font-medium leading-snug">
                    {category}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* RIGHT — FAQ Accordion */}
          <div className="md:col-span-2">
            <div className="space-y-4">
              {currentFaqs.map((faq, index) => (
                <div
                  key={index}
                  className={`rounded-xl border transition-all duration-300 bg-white ${
                    openIndex === index
                      ? "border-[#00648f] shadow-md"
                      : "border-gray-200"
                  }`}
                >
                  {/* Question */}
                  <button
                    onClick={() =>
                      setOpenIndex(openIndex === index ? null : index)
                    }
                    className="w-full flex justify-between items-center px-6 py-5 text-left"
                  >
                    <span className="font-medium text-gray-800 pr-4">
                      {faq.question}
                    </span>

                    {openIndex === index ? (
                      <Minus className="w-5 h-5 text-[#00648f]" />
                    ) : (
                      <Plus className="w-5 h-5 text-gray-400" />
                    )}
                  </button>

                  {/* Answer */}
                  {openIndex === index && (
                    <div className="px-6 pb-6 border-t border-gray-100 pt-4 space-y-3 text-gray-600 text-sm leading-relaxed">

                      {/* External Link */}
                      {faq.externalLink && (
                        <a
                          href={faq.externalLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#00648f] font-semibold hover:underline block"
                        >
                          {faq.externalLink.text}
                        </a>
                      )}

                      {/* Answer */}
                      {faq.answer && (
                        <div className="whitespace-pre-line">
                          {faq.answer}
                        </div>
                      )}

                      {/* Answer 2 */}
                      {faq.answer2 && (
                        <div className="whitespace-pre-line">
                          {faq.answer2}
                        </div>
                      )}

                      {/* Table */}
                      {faq.table && faq.table.length > 0 && (
                        <div className="overflow-x-auto mt-3">
                          <table className="w-full border border-gray-200 text-sm">
                            <thead>
                              <tr className="bg-[#00648f] text-white text-left">
                                {faq.table[0].map((header, i) => (
                                  <th
                                    key={i}
                                    className="p-3 border border-[#005a7e]"
                                  >
                                    {header}
                                  </th>
                                ))}
                              </tr>
                            </thead>

                            <tbody>
                              {faq.table.slice(1).map((row, i) => (
                                <tr
                                  key={i}
                                  className={
                                    i % 2 === 0 ? "bg-white" : "bg-gray-50"
                                  }
                                >
                                  {row.map((cell, j) => (
                                    <td
                                      key={j}
                                      className="p-3 border border-gray-200"
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {/* Internal Link */}
                      {faq.link && (
                        <p>
                          <Link
                            href={faq.link.url}
                            className="text-[#00648f] font-semibold hover:underline"
                          >
                            {faq.link.text}
                          </Link>
                        </p>
                      )}

                      {/* WhatsApp */}
                      {faq.whatsapp && (
                        <p>
                          💬{" "}
                          <a
                            href={`https://wa.me/${faq.whatsapp.number}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#00648f] font-semibold hover:underline"
                          >
                            {faq.whatsapp.text}
                          </a>
                        </p>
                      )}

                      {/* Phone */}
                      {faq.phone && (
                        <p>
                          📞 Call us at{" "}
                          <a
                            href={`tel:${faq.phone.number}`}
                            className="text-[#00648f] font-semibold hover:underline"
                          >
                            {faq.phone.text}
                          </a>
                        </p>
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