"use client";

import { motion } from "framer-motion";
import { Pointer } from "lucide-react";

export default function AboutSection() {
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
            className="rounded-lg shadow-md w-full h-auto max-w-full block object-cover"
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
          <h2 className="heading-outline text-4xl font-bold mb-4">
            Over 3 decades of Trust in IT Products & Repair Services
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
            Over <span className="font-semibold">3 decades</span>, Al Afdhal has
            been a trusted name in Qatar’s IT industry. We specialise in the
            wholesale supply of genuine branded IT products and provide expert
            repair and maintenance services for computers, printers, and
            accessories.
          </p>
          <p className="text-gray-600 mb-6">
            Over the years, we’ve built strong partnerships with leading
            organisations such as Qatar Airways, Qatar Foundation, Qatar
            University, and top names in healthcare, hospitality, and government
            sectors. Customers choose us for our reliability, quality, and
            service excellence.
          </p>

          <ul className="grid grid-cols-2 gap-y-1 sm:gap-y-2 text-gray-700 mb-4 sm:mb-6 text-[11px] sm:text-sm md:text-base">
            {[
              "All types of IT products",
              "Doorstep delivery",
              "Skilled technicians for repair",
              "Genuine products from global brands",
              "Competitive wholesale pricing",
              "Trusted by Qatar’s leading organizations",
            ].map((text, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <Pointer className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 animate-pulse rotate-90 shrink-0" />
                {text}
              </li>
            ))}
          </ul>

          <div className="flex gap-4">
            <button className="bg-red-600 text-white w-full xs:w-32 h-11 rounded-3xl shadow hover:bg-red-700 text-sm">
              Call Us
            </button>
            <button className="bg-green-600 text-white w-full xs:w-32 h-11 rounded-3xl shadow hover:bg-green-700 text-sm">
              Get a Quote
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
