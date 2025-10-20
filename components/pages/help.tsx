"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import React from "react";
import toast from "react-hot-toast";

const faqList = [
  {
    question: "What services does Al-Afdhal offer?",
    answer:
      "We provide repair services for laptops, desktops, mobile phones, and printers, and also supply IT hardware and accessories.",
  },
  {
    question: "How can I book a repair service?",
    answer:
      "You can book via our website repair portal, or contact us at +974 5016 4440 or email <a href='mailto:sales@afdhalqatar.com' class='text-[#1774b3] hover:underline'>sales@afdhalqatar.com</a>.",
  },
  {
    question: "What are your business hours?",
    answer:
      "We are open Sunday–Thursday, 08:00 AM – 09:00 PM. (Other days by appointment.)",
  },
  {
    question: "Do you offer doorstep pickup?",
    answer:
      "Yes! For calls within Qatar, our technicians can visit your place at a scheduled time to pick up or deliver devices.",
  },
  {
    question: "What is your service area?",
    answer:
      "We cover all of Qatar, including Doha and surrounding areas. See our branches on the <a href='/contact' class='text-[#1774b3] hover:underline'>Contact page</a>.",
  },
  {
    question: "How do I contact support?",
    answer: `Call us at <a href="tel:+97450164440" class="text-[#1774b3] hover:underline">+974 5016 4440</a> or email <a href="mailto:sales@afdhalqatar.com" class="text-[#1774b3] hover:underline">sales@afdhalqatar.com</a>.`,
  },
];

export default function HelpCenter() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const filteredFaqs = faqList.filter((faq) =>
    faq.question.toLowerCase().includes(query.toLowerCase())
  );

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      const res = await fetch("/api/send-help-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success) {
        setSuccess(true);
        toast("Form submitted successfully")
        setFormData({ name: "", email: "", message: "" });
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-full bg-gray-50 py-20 md:py-28 relative">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto py-16 px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-4xl font-bold tracking-tight text-gray-900"
          >
            <span className="text-4xl bg-gradient-to-r from-[#1774b3] to-[#3379e9] bg-clip-text text-transparent ">
              How can we help?
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-6 max-w-3xl mx-auto"
          >
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              Find answers to common questions, get support, and learn how{" "}
              <span className="font-semibold text-[#1774b3]">Al-Afdhal</span>{" "}
              can assist you with IT services, repairs, and solutions.
            </p>
            <p className="mt-2 text-gray-500 text-base md:text-lg">
              Our goal is to make your experience seamless and stress-free.
            </p>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-20">
        {/* FAQ Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="text-4xl font-semibold  sm:text-4xl text-[#1774b3]">
              Frequently Asked Questions
            </h2>
            <div className="w-16 h-1 bg-[#1774b3] mx-auto mt-3 rounded-full"></div>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <input
              type="text"
              placeholder="Search FAQs..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:border-[#1774b3] focus:ring-1 focus:ring-[#1774b3]/20 outline-none"
            />
          </motion.div>

          {/* FAQ Accordion */}
          <div className="space-y-3">
            {filteredFaqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.4 }}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 cursor-pointer hover:shadow-md transition-shadow duration-300"
                onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
              >
                <h3 className="text-lg font-medium text-gray-800 flex justify-between items-center">
                  {faq.question}
                  <span
                    className={`text-2xl font-bold transition-transform ${
                      activeIndex === idx ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </h3>
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={
                    activeIndex === idx
                      ? { height: "auto", opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden mt-2 text-gray-600 text-sm md:text-base"
                  dangerouslySetInnerHTML={{ __html: faq.answer }}
                />
              </motion.div>
            ))}
            {filteredFaqs.length === 0 && (
              <p className="text-gray-500 text-center mt-5">
                No FAQs found for "{query}".
              </p>
            )}
          </div>
        </section>

        {/* Contact Section */}
        {/* <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8"
          >
            <h2 className="text-4xl font-semibold text-[#1774b3] mb-5">
              Contact & Support
            </h2>
            <div className="space-y-3 text-gray-700">
              <p>
                <span className="font-medium">Phone:</span>{" "}
                <a
                  href="tel:+97450114515"
                  className="text-[#1774b3] hover:underline"
                >
                  +974 50114515
                </a>
              </p>
              <p>
                <span className="font-medium">Email:</span>{" "}
                <a
                  href="mailto:sales@afdhalqatar.com"
                  className="text-[#1774b3] hover:underline"
                >
                  sales@afdhalqatar.com
                </a>
              </p>
              <p className="mt-2 text-sm text-gray-600">
                Our support team is available Sunday through Thursday, 8:00 AM –
                9:00 PM.
              </p>
            </div>
          </motion.div>
        </section> */}

        {/* Support Form */}
        <section>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8"
          >
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-[#1774b3]">
                Didn’t find your answer?
              </h2>
              <p className="text-gray-600 mt-2">
                Send us a message and our support team will get back to you as
                soon as possible.
              </p>
            </div>

           <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Name */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="relative"
                >
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder=" "
                    className="peer w-full border border-gray-300 rounded-lg px-4 pt-5 pb-2 text-gray-900 placeholder-transparent focus:border-[#1774b3] focus:ring-1 focus:ring-[#1774b3]/20 outline-none transition"
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm peer-focus:text-[#1774b3]"
                  >
                    Full Name
                  </label>
                </motion.div>

                {/* Email */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 }}
                  className="relative"
                >
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder=" "
                    className="peer w-full border border-gray-300 rounded-lg px-4 pt-5 pb-2 text-gray-900 placeholder-transparent focus:border-[#1774b3] focus:ring-1 focus:ring-[#1774b3]/20 outline-none transition"
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm peer-focus:text-[#1774b3]"
                  >
                    Email Address
                  </label>
                </motion.div>
              </div>

              {/* Message */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="relative"
              >
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder=" "
                  className="peer w-full border border-gray-300 rounded-lg px-4 pt-5 pb-2 text-gray-900 placeholder-transparent focus:border-[#1774b3] focus:ring-1 focus:ring-[#1774b3]/20 outline-none transition resize-none"
                />
                <label
                  htmlFor="message"
                  className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm peer-focus:text-[#1774b3]"
                >
                  Your Message
                </label>
              </motion.div>

              {/* Submit Button */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 }}
                className="pt-2"
              >
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full md:w-auto px-6 py-3 bg-[#1774b3] hover:bg-[#136099] text-white font-medium rounded-lg shadow-sm hover:shadow transition duration-200 focus:outline-none focus:ring-2 focus:ring-[#1774b3]/50 ${
                    loading ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                >
                  {loading ? "Submitting..." : "Submit Request"}
                </button>
              </motion.div>
            </form>
          </motion.div>
        </section>
      </main>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 bg-[#1774b3] hover:bg-[#136099] text-white p-3 rounded-full shadow-lg z-50"
      >
        ↑
      </button>
    </div>
  );
}
