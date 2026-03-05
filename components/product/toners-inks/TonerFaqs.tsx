"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

export function TonerFaqs() {
  const faqs = [
    {
      question:
        "Do you supply ASTA toner cartridges for HP, Canon, Brother, Samsung, and xerox Printers",
      answer: {
        type: "list",
        intro: "Yes. We supply ASTA toner cartridges compatible with:",
        points: [
          "HP LaserJet printers",
          "Canon laser printers",
          "Brother HL / DCP / MFC series",
          "Samsung laser printers",
          "Xerox WorkCentre & Phaser printers",
        ],
        footer: {
          textBefore: "You can check compatible models on our ",
          linkText: "Printer Product Page",
          url: "/products/printer",
        },
      },
    },
    {
      question:
        "What is the difference between ASTA toner and original (OEM) toner?",
      answer: {
        type: "table",
        rows: [
          { feature: "Price", asta: "More affordable", oem: "Expensive" },
          { feature: "Print Quality", asta: "OEM-level quality", oem: "High quality" },
          { feature: "Page Yield", asta: "Same yield as OEM", oem: "Standard" },
          { feature: "Warranty", asta: "Performance warranty", oem: "Manufacturer warranty" },
          { feature: "Availability", asta: "Always in stock", oem: "Sometimes limited" },
        ],
        footer:
          "ASTA toner provides OEM-like performance at a lower cost — ideal for everyday and high-volume printing.",
      },
    },
    {
      question:
        "Is ASTA toner safe to use, and will it void my printer warranty?",
      answer:
        "Yes. ASTA toner is safe for all compatible printers. Using compatible cartridges does not void your printer warranty unless there is physical damage caused by the cartridge.",
    },
    {
      question: "How do I choose the correct toner cartridge for my printer?",
      answer: {
        type: "ordered-list",
        intro:
          "Share one of the following and we will recommend the correct ASTA toner cartridge:",
        points: [
          "Printer model",
          "Cartridge number",
          "A photo of your current cartridge",
        ],
        footer: "Our team will match the correct toner for you instantly.",
      },
    },
    {
      question: "What is the page yield of ASTA toner cartridges?",
      answer: {
        type: "table-simple",
        headers: ["Printer Brand", "ASTA Toner Page Yield (Approx.)"],
        rows: [
          { brand: "HP", yield: "1,500 – 3,000 pages" },
          { brand: "Canon", yield: "1,500 – 2,500 pages" },
          { brand: "Brother", yield: "1,800 – 3,000 pages" },
          { brand: "Samsung", yield: "1,000 – 2,000 pages" },
        ],
        footer:
          "Page yield depends on the specific model and printing volume, but ASTA laser toner cartridges match OEM performance.",
      },
    },
    {
      question: "Do you provide wholesale and retail supply?",
      answer: {
        type: "list",
        intro: "Yes. Al Afdhal supplies both wholesale and retail quantities:",
        points: [
          "Bulk orders for corporates and resellers",
          "Single-unit orders for retail and small offices",
          "Special pricing for long-term buyers",
          "Support for retailers and IT shops",
        ],
        footer:
          "This makes us one of Qatar’s reliable toner cartridge wholesale suppliers.",
      },
    },
    {
      question:
        "Do you offer return, replacement, and warranty for toner cartridges?",
      answer:
        "Yes. All ASTA toner cartridges come with a performance warranty, and faulty units can be returned or replaced according to our service policy.",
    },
    {
      question: "Do you offer fast delivery in Qatar?",
      answer:
        "Yes. As a printer ink wholesale supplier in Doha, Qatar, we offer fast doorstep delivery for small and large orders across Qatar, making it easy for businesses to restock toner and ink whenever needed.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="md:text-center text-left mb-14">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            Frequently Asked <span className="text-[#00648f]">Questions</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Get answers to common questions about our toner and ink supplies.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* FAQ LEFT */}
          <div className="space-y-5">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm border overflow-hidden"
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex justify-between items-center px-6 py-5 text-left hover:bg-gray-50 transition"
                >
                  <h3 className="text-gray-800 font-medium text-base">
                    {faq.question}
                  </h3>

                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openIndex === index && (
                  <div className="px-6 pb-6 text-gray-600 text-sm leading-relaxed space-y-3">

                    {/* STRING */}
                    {typeof faq.answer === "string" && <p>{faq.answer}</p>}

                    {/* LIST */}
                    {faq.answer?.type === "list" && (
                      <>
                        {faq.answer.intro && <p>{faq.answer.intro}</p>}

                        <ul className="list-disc pl-5 space-y-1">
                          {faq.answer.points.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>

                        {faq.answer.footer &&
                          (typeof faq.answer.footer === "string" ? (
                            <p>{faq.answer.footer}</p>
                          ) : (
                            <p>
                              {faq.answer.footer.textBefore}
                              <Link
                                href={faq.answer.footer.url}
                                className="text-[#00648f] font-semibold hover:underline"
                              >
                                {faq.answer.footer.linkText}
                              </Link>
                            </p>
                          ))}
                      </>
                    )}

                    {/* ORDERED LIST */}
                    {faq.answer?.type === "ordered-list" && (
                      <>
                        {faq.answer.intro && <p>{faq.answer.intro}</p>}
                        <ol className="list-decimal pl-5 space-y-1">
                          {faq.answer.points.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ol>
                        {faq.answer.footer && <p>{faq.answer.footer}</p>}
                      </>
                    )}

                    {/* COMPARISON TABLE */}
                    {faq.answer?.type === "table" && (
                      <>
                        <div className="overflow-x-auto">
                          <table className="w-full border text-sm">
                            <thead className="bg-gray-100">
                              <tr>
                                <th className="border px-3 py-2 text-left">
                                  Feature
                                </th>
                                <th className="border px-3 py-2 text-left">
                                  ASTA Toner
                                </th>
                                <th className="border px-3 py-2 text-left">
                                  OEM Toner
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {faq.answer.rows.map((row, i) => (
                                <tr key={i}>
                                  <td className="border px-3 py-2 font-medium">
                                    {row.feature}
                                  </td>
                                  <td className="border px-3 py-2">
                                    {row.asta}
                                  </td>
                                  <td className="border px-3 py-2">
                                    {row.oem}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        {faq.answer.footer && <p>{faq.answer.footer}</p>}
                      </>
                    )}

                    {/* SIMPLE TABLE */}
                    {faq.answer?.type === "table-simple" && (
                      <>
                        <div className="overflow-x-auto">
                          <table className="w-full border text-sm">
                            <thead className="bg-gray-100">
                              <tr>
                                {faq.answer.headers.map((header, i) => (
                                  <th
                                    key={i}
                                    className="border px-3 py-2 text-left"
                                  >
                                    {header}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {faq.answer.rows.map((row, i) => (
                                <tr key={i}>
                                  <td className="border px-3 py-2 font-medium">
                                    {row.brand}
                                  </td>
                                  <td className="border px-3 py-2">
                                    {row.yield}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        {faq.answer.footer && <p>{faq.answer.footer}</p>}
                      </>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CONTACT FORM RIGHT */}
          <div className="bg-white rounded-2xl shadow-lg p-8 self-start">
            <p className="text-2xl font-semibold mb-6 text-gray-900">
              Contact Us
            </p>

            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Form submitted");
              }}
            >
              <input
                type="text"
                placeholder="Your Name"
                required
                className="w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#00648f]"
              />

              <input
                type="email"
                placeholder="Your Email"
                required
                className="w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#00648f]"
              />

              <input
                type="text"
                placeholder="Location"
                className="w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#00648f]"
              />

              <textarea
                rows={5}
                placeholder="Your Message"
                required
                className="w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#00648f]"
              />

              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition"
              >
                Submit
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}