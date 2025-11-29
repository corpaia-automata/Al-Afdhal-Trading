"use client";

import { motion } from "framer-motion";
import { Pointer } from "lucide-react";
import { useState } from "react";
import QuoteModal from "../ui/QuoteModal";

export default function AboutSection() {

    const [open, setOpen] = useState(false);
  
  return (
    <section className="w-full bg-white py-12 px-6 md:px-16 mb-20 overflow-x-hidden">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left Video */}
        <motion.div
          className="relative w-full h-full max-w-full overflow-hidden"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <video
  src="/hero-video.mp4"
  autoPlay
  muted
  loop
  playsInline
  className="rounded-lg shadow-md w-full h-[500px] object-cover"
 />

        </motion.div>

        {/* Right Content */}
        <motion.div
          className="max-w-full overflow-hidden"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="heading-outline text-3xl md:text-4xl font-bold mb-4">
            Over 3 Decades of Trust in IT Wholesale/Retail & Repair Services
          </h2>

          <style jsx>{`
            .heading-outline {
              color: transparent;
              -webkit-text-stroke: 1px #1f2937;
              animation: fillText 4s ease forwards;
            }

            @keyframes fillText {
              0% {
                color: transparent;
                -webkit-text-stroke: 1px #1f2937;
              }
              100% {
                color: #1f2937;
                -webkit-text-stroke: 0px transparent;
              }
            }
          `}</style>

          <p className="text-gray-600 mb-4">
            For more than <span className="font-semibold">three decades, </span>,  Al Afdhal has stood as a trusted leader in Qatar’s IT industry.
             We specialize in the wholesale supply of genuine branded IT products and deliver expert repair and maintenance services for computers, printers, and related accessories.

          </p>
          <p className="text-gray-600 mb-3">
            Our long-standing reputation is built on trust, quality, and service excellence. Over the years, we have proudly partnered with prestigious organizations such as Qatar Airways, Qatar Foundation, Qatar University, and many others across the healthcare, hospitality, and government sectors.
          </p>

          <p className="text-gray-600 mb-3">
              At Al Afdhal, we continue to empower our clients with reliable solutions ensuring their technology performs at its best, every time.          </p>

          <ul className="grid grid-cols-2 gap-y-1 sm:gap-y-2 text-gray-700 mb-4 sm:mb-6 text-[11px] sm:text-sm md:text-base">
            {[
              "Complete IT Solutions",
              "Fast & Convenient Delivery",
              "Professional Repairs",
              "Authentic Products",
              "Affordable Wholesale Pricing",
              "Trusted by Top Organizations",
            ].map((text, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <Pointer className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 animate-pulse rotate-90 shrink-0" />
                {text}
              </li>
            ))}
          </ul>

          <div className="flex gap-4">
  <a
    href="tel:+974 5016 4440" // replace with your actual number
    className="bg-red-600 text-white w-full xs:w-32 h-11 rounded-3xl shadow hover:bg-red-700 text-sm flex items-center justify-center transition-colors duration-300"
  >
    Call Us
  </a>

  <button
    onClick={() => setOpen(true)}
    className="bg-green-600 text-white w-full xs:w-32 h-11 rounded-3xl shadow hover:bg-green-700 text-sm flex items-center justify-center transition-colors duration-300"
  >
    Get a Quote
  </button>
</div>


        </motion.div>
      </div>
      <QuoteModal isOpen={open} onClose={() => setOpen(false)} />
    </section>
  );
}
