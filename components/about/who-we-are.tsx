"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Pointer } from "lucide-react";

export default function WhoWeAre() {
  return (
    <section className="w-full bg-white py-12 px-6 md:px-16 mb-20 overflow-x-hidden">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="order-2 md:order-1"
        >
          {/* Section label */}
          <h2 className="text-[11px] sm:text-xs md:text-sm font-semibold text-red-500 mb-2 sm:mb-3">
            WHO WE ARE
          </h2>

          {/* Main title */}
          <h3 className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-snug">
            30 Years of Trusted IT Products and Repair Solutions
          </h3>

          {/* Paragraphs */}
          <p className="text-[13px] sm:text-sm md:text-base text-gray-600 mb-4 leading-relaxed">
            Established in 1995, Al Afdhal Trading Co. W.L.L has grown into one
            of Qatar’s most leading names in IT products and repair solutions.
            As an official distribution partner of global manufacturers such as
            ASTA, Intel, Brother, Sharp, Canon, and Panasonic, we deliver
            genuine products at fair and competitive prices.
          </p>

          <p className="text-[13px] sm:text-sm md:text-base text-gray-600 mb-6 leading-relaxed">
            Our expertise lies in bulk IT product supply and certified repair
            services. With over two decades of experience, long-standing
            customer relationships, and a reputation for honesty, Al Afdhal
            continues to be the trusted choice for organizations seeking
            quality, value, and dependable technical support.
          </p>

          {/* List items */}
          <ul className="grid grid-cols-2 gap-y-2 text-gray-700 mb-6 text-[12px] sm:text-sm md:text-base">
            {[
              "Global brands",
              "Fair prices",
              "Expert care",
              "Bulk Product & Repair",
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <Pointer className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 animate-pulse rotate-90 shrink-0" />
                <span className="leading-tight">{item}</span>
              </li>
            ))}
          </ul>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a href="tel:+97450164440" className="w-full sm:w-32">
              <button className="bg-red-600 text-white w-full h-11 rounded-3xl shadow hover:bg-red-700 text-sm">
                Call Us
              </button>
            </a>
            <a
              href="https://wa.me/97450164440"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-32"
            >
              <button className="bg-green-600 text-white w-full h-11 rounded-3xl shadow hover:bg-green-700 text-sm">
                WhatsApp
              </button>
            </a>
          </div>
        </motion.div>

        {/* Right Image with rings */}
        <div className="px-22 order-1 md:order-2">
          <motion.div
            className="relative flex items-center justify-center overflow-visible py-6 sm:py-20 md:py-28 px-12 sm:px-10 md:px-16 w-full order-1 md:order-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* Pulsing dark background */}
            <motion.div
              className="absolute w-[260px] sm:w-[380px] md:w-[420px] h-[260px] sm:h-[380px] md:h-[420px] rounded-full bg-[#1774b3] shadow-[0_0_60px_rgba(0,0,0,0.7)]"
              animate={{ scale: [1, 1.05, 1], opacity: [0.9, 1, 0.9] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Glow rings */}
            <motion.div
              className="absolute w-[400px] sm:w-[500px] h-[400px] sm:h-[500px] rounded-full border border-white/10"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute w-[480px] sm:w-[600px] md:w-[620px] h-[480px] sm:h-[600px] md:h-[620px] rounded-full border border-white/20"
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Center Logo */}
            <Image
              src="/images/30-year.jpg"
              alt="30 Years of Excellence"
              width={320}
              height={320}
              className="relative object-contain drop-shadow-[0_0_30px_rgba(255,255,255,0.4)] max-w-full h-auto"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
