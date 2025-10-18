"use client";

import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import QuoteModal from "../ui/QuoteModal";
import { useState } from "react";

export default function CTASection() {

  const [open, setOpen] = useState(false);

  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.4 }}
      className="relative z-10 max-w-6xl mx-auto -mt-10 bg-[#065987] text-white py-12 px-10 md:px-16 rounded-xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-10"
    >
      {/* Left: Phone */}
      <div className="flex items-center gap-6 border-b md:border-b-0 md:border-r border-gray-300 pb-5 md:pb-0 md:pr-10">
        <Phone className="text-red-600 w-9 h-9 flex-shrink-0" />
        <div>
          <p className="text-red-500 font-semibold text-lg md:text-xl">
            Have question:
          </p>
          <p className="text-2xl md:text-3xl font-bold">+974 5016 4440</p>
        </div>
      </div>

      {/* Middle: Message */}
      <p className="text-lg md:text-xl text-center md:text-left flex-1 leading-relaxed">
        If you’re still confused, book your free consultation now.
      </p>

      {/* Right: Button */}
      <motion.button
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="bg-red-600 text-white text-lg md:text-xl font-semibold px-8 py-4 rounded-full hover:bg-red-700 transition"
      >
        Book Now
      </motion.button>
            <QuoteModal isOpen={open} onClose={() => setOpen(false)} />

    </motion.section>
  );
}
