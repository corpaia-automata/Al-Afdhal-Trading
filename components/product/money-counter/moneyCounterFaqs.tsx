"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { moneyCounterFaqs } from "@/lib/money-counter-faqs";

export function MoneyCounterFaqs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    location: "",
    message: "",
  });

  const handleSubmit = () => {
    const message = `Name: ${formData.name}
Email: ${formData.email}
Location: ${formData.location}
Message: ${formData.message}`;

    const url = `https://wa.me/97450164440?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            Frequently Asked{" "}
            <span className="text-[#00648f]">Questions</span>
          </h2>

          <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
            Get answers to common questions about our money counting machines,
            brands, pricing, and support in Qatar.
          </p>
        </div>

        {/* Grid */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* LEFT — FAQ */}
          <div className="space-y-3">
            {moneyCounterFaqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm"
              >

                {/* Question */}
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex justify-between items-center px-6 py-5 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium text-gray-800 pr-4 text-sm">
                    {faq.question}
                  </span>

                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-[#00648f]" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </button>

                {/* Answer */}
                {openIndex === index && (
                  <div className="px-6 pb-6 pt-2 border-t border-gray-100 text-gray-600 text-sm leading-relaxed space-y-3">

                    {faq.answer && (
                      <div className="whitespace-pre-line">
                        {faq.answer}
                      </div>
                    )}

                    {faq.answer2 && (
                      <div className="whitespace-pre-line text-gray-500 italic">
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
                                  className="p-3 border border-[#005a7e] font-semibold"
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
                                  i % 2 === 0
                                    ? "bg-white"
                                    : "bg-gray-50"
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

                    {/* Phone */}
                    {faq.phone && (
                      <p className="mt-2">
                        📞{" "}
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

          {/* RIGHT — Contact Form */}
          <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-8 sticky top-24">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Contact Us
            </h3>

            <div className="space-y-4">

              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00648f]"
              />

              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00648f]"
              />

              <input
                type="text"
                placeholder="Location"
                value={formData.location}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    location: e.target.value,
                  })
                }
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00648f]"
              />

              <textarea
                placeholder="Your Message"
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    message: e.target.value,
                  })
                }
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00648f] resize-none"
              />

              <button
                onClick={handleSubmit}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-4 rounded-lg transition-colors"
              >
                Submit
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}