"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import toast from "react-hot-toast";

const faqData = [
  {
    question: "What types of products do you offer?",
    answer:
      "Al-Afdhal Trading Qatar provides a wide range of electronic products including laptops, desktops, printers, and accessories. We also offer IT hardware, networking devices, and office equipment for businesses and individuals.",
  },
  {
    question: "Do you provide installation or setup services?",
    answer:
      "Yes, we offer installation, setup, and configuration services for all hardware and networking products purchased from us, ensuring a smooth and hassle-free experience.",
  },
  {
    question: "Can I request on-site support for my business?",
    answer:
      "Absolutely! We provide on-site support for corporate clients and large installations. Our team can visit your premises to install, repair, or maintain your IT equipment.",
  },
  {
    question: "Do you offer warranties on products and services?",
    answer:
      "All products come with manufacturer warranties, and services such as repairs or installations include service guarantees to ensure reliability and customer satisfaction.",
  },
  {
    question: "How long does delivery or service take?",
    answer:
      "Delivery times vary depending on the product and location, typically between 24–72 hours. Services and installations are scheduled based on client availability and project complexity.",
  },
  {
    question: "What payment methods are accepted?",
    answer:
      "We accept multiple payment options including bank transfers, credit/debit cards, and cash payments. For corporate clients, invoicing options are available.",
  },
  // {
  //   question: "How can I track my order or service request?",
  //   answer:
  //     "You can track your orders and service requests via our online portal, or you can contact our support team directly for updates via phone or email.",
  // },
];

export default function FAQSectionAlAfdhal() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/send-faq-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success) {
        toast.success("Your message has been sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast.error(`Failed to send message: ${data.error}`);
      }
    } catch (error) {
      console.error(error);
      toast.error("An unexpected error occurred.");
    }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Frequently Asked <span className="text-blue-600">Questions</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Get answers to common questions about our services, products, and
            support at Al-Afdhal Trading Qatar.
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
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-lg px-5 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                required
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="w-full border border-gray-300 rounded-lg px-5 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                required
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                className="w-full border border-gray-300 rounded-lg px-5 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none transition"
                rows={5}
                required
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
