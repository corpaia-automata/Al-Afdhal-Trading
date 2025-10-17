"use client";

import { motion } from "framer-motion";
import FAQSection from "../home/faq-section";

export default function ServiceBanner() {
  return (
    <>
      <section className="bg-gradient-to-r from-[#1a86c8] to-[#1565a0] py-20 px-6 shadow-xl mb-20">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo - Fade in */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex items-center gap-3"
          >
            <img
              src="/white-logo.png"
              alt="Al Afdhal Trading"
              className="h-14 w-auto md:h-28"
            />
          </motion.div>

          {/* Text - Slide up */}
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="text-white font-semibold text-2xl md:text-3xl text-center md:text-left leading-snug max-w-2xl"
          >
            Looking for <span className="font-bold">Reliable Servicing</span> &{" "}
            <span className="font-bold">Repairs</span>? Contact Us Today
          </motion.h2>

          {/* Call Button - Pop-in */}
          <motion.a
            href="tel:+97450164440"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 8px 20px rgba(22, 163, 74, 0.4)",
            }}
            whileTap={{ scale: 0.97 }}
            transition={{
              type: "spring",
              stiffness: 350,
              damping: 18,
            }}
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl font-bold text-lg shadow-lg whitespace-nowrap"
            aria-label="Call Al Afdhal Trading for service inquiries"
          >
            Call Now
          </motion.a>
        </div>
      </section>
    </>
  );
}
