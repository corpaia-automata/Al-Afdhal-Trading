"use client";

import { motion } from "framer-motion";

export default function ProductsHero() {
  return (
    <section className="relative bg-gradient-to-r from-[#1a86c8] to-[#1565a0] text-white overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 bg-[url('/patterns/abstract-shape.svg')] opacity-10 bg-cover bg-center"></div>
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]"></div>

      {/* Main Content */}
      <div className="relative container mx-auto px-5 sm:px-8 py-20 md:py-28 lg:min-h-screen flex flex-col-reverse lg:flex-row items-center justify-center lg:justify-between gap-10 lg:gap-16">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex-1 text-center lg:text-left"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100 drop-shadow-lg">
              Explore Our Premium Product Range
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-blue-100/90 mb-8 sm:mb-10 max-w-md sm:max-w-lg md:max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Discover enterprise grade solutions trusted across Qatar and designed
            for reliability, style, and performance.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <motion.a
              href="#products"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 sm:px-8 py-3 rounded-xl bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold shadow-lg shadow-red-500/30 text-base sm:text-lg transition"
            >
              View Products
            </motion.a>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 sm:px-8 py-3 rounded-xl border-2 border-white/80 bg-white/10 hover:bg-white/20 text-white font-semibold shadow-lg text-base sm:text-lg transition"
            >
              Contact Us
            </motion.a>
          </div>
        </motion.div>

        {/* Right Side Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="flex-1 flex justify-center lg:justify-end relative w-full"
        >
          <motion.img
            src="/images/all-products3.webp"
            alt="Office Equipment Products"
            className="w-[80%] sm:w-[70%] md:w-[60%] lg:w-[85%] max-w-sm sm:max-w-md lg:max-w-lg rounded-2xl shadow-2xl object-contain"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute -z-10 w-56 sm:w-72 md:w-80 h-56 sm:h-72 md:h-80 bg-blue-400/30 blur-3xl rounded-full top-8 right-8"></div>
        </motion.div>
      </div>
    </section>
  );
}
