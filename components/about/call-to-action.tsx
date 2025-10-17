"use client";
import { motion } from "framer-motion";
import Link from "next/link";
const CallToAction = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center justify-center py-16 px-4 text-center bg-white"
    >
      <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
        Trusted Tech <span className="text-[#167cb8]">Services</span>
      </h2>
      <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mb-8">
        We ensure reliable, affordable, and quality IT solutions because
        <br />
        your trust is what drives us
      </p>
      <Link href="/products">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 bg-[#167cb8] text-white font-semibold rounded-full shadow-lg hover:bg-[#166593] transition-colors duration-300"
        >
          Get started
        </motion.button>
      </Link>
    </motion.section>
  );
};

export default CallToAction;
