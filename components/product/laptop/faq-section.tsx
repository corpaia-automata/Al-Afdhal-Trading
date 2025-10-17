"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqData = [
  {
    question: "How does this service work?",
    answer:
      "We provide complete service from diagnostics to resolution. Our certified technicians handle hardware, software, and product-related issues efficiently.",
  },
  {
    question: "What types of products do you support?",
    answer:
      "We support all major brands and product categories, including laptops, desktops, printers, and other electronic devices, for both personal and business use.",
  },
  {
    question: "How long does the repair or service take?",
    answer:
      "Service times vary depending on the issue, typically between 24–72 hours for standard repairs. Complex repairs may take longer.",
  },
  {
    question: "Do you provide warranty on repairs or services?",
    answer:
      "Yes, all services come with a warranty on parts and labor to ensure your product works reliably after service.",
  },
  {
    question: "Can I get on-site support?",
    answer:
      "We provide on-site support for businesses. For individual users, products are serviced at our workshop or collection point.",
  },
  {
    question: "How can I track the status of my service request?",
    answer:
      "You can track your service request online via our portal or receive regular updates from our support team via email or phone.",
  },
  {
    question: "What payment methods are accepted?",
    answer:
      "We accept multiple payment methods including credit/debit cards, bank transfers, and cash on delivery for services.",
  },
];

export default function FAQSectionLaptop() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Frequently Asked <span className="text-blue-600">Questions</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Get answers to common questions about our laptop repair services and
            process.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqData.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden"
              >
                <button
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? null : index)
                  }
                  className="w-full flex justify-between items-center p-5 text-left font-medium text-gray-800 hover:bg-gray-100 transition"
                >
                  {item.question}
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-300 ${
                      activeIndex === index ? "rotate-180 text-blue-600" : ""
                    }`}
                  />
                </button>
                <div
                  className={`px-5 overflow-hidden transition-all duration-300 ${
                    activeIndex === index ? "max-h-96 py-4" : "max-h-0"
                  }`}
                >
                  <p className="text-gray-600">{item.answer}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg p-10 flex flex-col justify-between hover:shadow-2xl transition-all duration-300 ease-in-out">
            <h3 className="text-2xl font-semibold mb-6 text-gray-900">
              Contact Us
            </h3>
            <form className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-lg px-5 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border border-gray-300 rounded-lg px-5 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
              />
              <input
                type="text"
                placeholder="Location"
                className="w-full border border-gray-300 rounded-lg px-5 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
              />
              <textarea
                placeholder="Your Message"
                className="w-full border border-gray-300 rounded-lg px-5 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none transition"
                rows={5}
              />
              <button
                type="submit"
                className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition"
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
