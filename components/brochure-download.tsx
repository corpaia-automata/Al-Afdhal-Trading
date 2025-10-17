"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function BrochureSection() {
  // Scroll-based animation
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0.7, 0.9], [0, 1]);
  const scale = useTransform(scrollYProgress, [0.7, 0.9], [0.9, 1]);

  return (
    <section className="relative py-20 px-6 md:px-12 lg:px-24 bg-black text-white overflow-hidden">
      {/* Background gradient overlay (optional) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black to-gray-900 z-0"></div>

      <motion.div
        className="relative z-10 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto gap-12"
        style={{
          opacity,
          transform: `scale(${scale})`,
        }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -100px 0px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Left Side: Logo */}
        <div className="flex-shrink-0 w-full md:w-1/3 flex justify-center md:justify-start">
          <Image
            src="/al-afdhal-logo.png" // Replace with actual path to your logo
            alt="Al Afdhal Trading Co WLL Logo"
            width={300}
            height={100}
            className="object-contain"
            loading="lazy"
          />
        </div>

        {/* Right Side: Text & CTA */}
        <div className="w-full md:w-2/3 text-center md:text-left">
          <p className="text-lg md:text-xl lg:text-2xl font-light leading-relaxed mb-8 text-gray-100">
            All our products and services,
            <br />
            simplified in one brochure. Download
            <br />
            and keep it handy.
          </p>
          <motion.button
            className="px-8 py-3 bg-white text-black font-semibold rounded-full shadow-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white transition-all duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Download brochure"
          >
            Download
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
