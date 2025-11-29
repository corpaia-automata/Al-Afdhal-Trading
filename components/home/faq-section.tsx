"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import toast from "react-hot-toast";

export default function FAQSection() {
  const faqs = [
    {
      q: "What services does Al Afdhal provide?",
      a: (
        <>
          Al Afdhal offers professional IT repair services (computers, printers, 
          photocopiers, electronics, cash counting machines) and provides IT product 
          wholesale and retail supply across Qatar. You can explore all services on our{" "}
          <a
            href="/services"
            className="text-blue-500 underline"
          >
            Services Page
          </a>.
        </>
      ),
    },
    {
      q: "Do you offer doorstep repair services?",
      a: "Yes. Our skilled technicians provide on-site diagnostics and repair services for all our services",
    },
    {
      q: "Can I request bulk orders for IT products?",
      a: "Absolutely, we specialize in wholesale and retail supplies.",
    },
    {
      q: "Can I request bulk orders for IT products?",
      a: (
        <>
          Absolutely. We specialize in wholesale IT product supply, including printers,
          laptops, toners, routers, and business equipment. Visit our{" "}
          <a
            href="https://www.alafdhal.qa/products"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline"
          >
            Wholesale Products Page
          </a>{" "}
          to submit bulk order requests.
        </>
      ),
    },    
    {
      q: "Do your products come with installation and support?",
      a: "Yes. All IT products purchased from Al Afdhal include free installation, setup, and after-sales support. You can learn more on our Product Support page",
    },
    {
      q: "Do you provide warranties for repairs and products?",
      a: "Yes. All repairs come with a service warranty, and all products include brand/manufacturer warranty",
    },
    // {
    //     q: "What payment methods do you accept?",
    //     a: (
    //       <>
    //         We support multiple secure payment options, including cash, card payments,
    //         bank transfers, and online payment methods depending on the service or product.
    //         For detailed information, please review our{" "}
    //         <a
    //           href="https://www.alafdhal.qa/products"
    //           target="_blank"
    //           rel="noopener noreferrer"
    //           className="text-blue-500 underline"
    //         >
    //           terms and conditions page
    //         </a>.
    //       </>
    //     ),
    //   },
    //   {
    //     q: "How long does a typical repair take?",
    //     a: "Most repairs are completed within 24 hours, depending on the issue. Complex repairs may need additional testing time. ",
    //   },      
    //   {
    //     q: "Can I bring my device to your service center?",
    //     a: (
    //       <>
    //         Yes, you can bring your device directly to our store. Here is the{" "}
    //         <a
    //           href="https://www.alafdhal.qa/contact" // <-- replace with your real location URL
    //           target="_blank"
    //           rel="noopener noreferrer"
    //           className="text-blue-500 underline"
    //         >
    //           store location
    //         </a>.
    //       </>
    //     ),
    //   },
      {
        q: "How does your repair process work?",
        a: "Most repairs are completed within 24 hours, depending on the issue. Complex repairs may need additional testing time. ",
      }, 
    //   {
    //     q: "How does your repair process work?",
    //     a: (
    //       <>
    //         Our repair process is straightforward and transparent:
    //         <ul className="list-disc ml-5 mt-2 space-y-1">
    //           <li>Book a service online or by phone</li>
    //           <li>Technician visit or store drop-off</li>
    //           <li>Diagnosis & cost confirmation</li>
    //           <li>Repair</li>
    //           <li>Quality check</li>
    //           <li>Delivery or pickup</li>
    //         </ul>
    //       </>
    //     ),
    //   }      
            
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };


   const handleFormSubmit = async (e: React.FormEvent) => {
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
      toast.error("An unexpected error occurred while sending your message.");
    }
  };

  return (
    <section className="w-full bg-white py-16 px-6 md:px-16">
      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl font-bold">
          Frequently Asked <span className="text-[#167DB8]">Questions</span>
        </h2>
        <p className="text-gray-600 mt-4">
          Get answers to common questions about our repair services and process.
        </p>
      </div>

      {/* Two-column layout */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* FAQ List */}
        <div className="space-y-4 h-full flex flex-col">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border rounded-xl shadow-sm bg-gray-50 overflow-hidden"
            >
              <button
                className="w-full flex justify-between items-center px-5 py-4 text-left font-medium text-gray-800 hover:bg-gray-100 transition-colors"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${
                    openIndex === idx ? "rotate-180 text-[#167DB8]" : "rotate-0"
                  }`}
                />
              </button>

              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  >
                    <div className="px-5 py-4 text-gray-700 bg-white">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          {/* Spacer to balance with form height */}
          <div className="flex-grow" />
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleFormSubmit}
          className="p-6 border rounded-xl shadow-md bg-white flex flex-col gap-4"
        >
          <h3 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-2">Still have questions?</h3>

          <input
            type="text"
            name="name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleInputChange}
            className="border rounded-md p-3 w-full focus:ring-2 focus:ring-[#167DB8] outline-none"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your email"
            value={formData.email}
            onChange={handleInputChange}
            className="border rounded-md p-3 w-full focus:ring-2 focus:ring-[#167DB8] outline-none"
            required
          />
          <input
            type="phone"
            name="phone"
            placeholder="Your phone"
            value={formData.phone}
            onChange={handleInputChange}
            className="border rounded-md p-3 w-full focus:ring-2 focus:ring-[#167DB8] outline-none"
            required
          />

          <textarea
            name="message"
            placeholder="Your message..."
            value={formData.message}
            onChange={handleInputChange}
            className="border rounded-md p-3 w-full h-32 focus:ring-2 focus:ring-[#167DB8] outline-none resize-none"
            required
          />

          <button
            type="submit"
            className="bg-[#d92525] text-white px-6 py-3 rounded-md hover:bg-red-600 transition-colors font-medium"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}
