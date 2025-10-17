"use client";
import { motion } from "framer-motion";
import { FaPhone, FaTruck, FaTools, FaClock } from "react-icons/fa";

export default function OurProcessCashMachine() {
  const steps = [
    {
      id: 1,
      title: "Contact Us",
      description:
        "Reach out via phone, WhatsApp, or our website to schedule a cash counting machine inspection or repair service.",
      icon: <FaPhone className="text-blue-500 text-4xl" />,
    },
    {
      id: 2,
      title: "Device Pickup / Drop-off",
      description:
        "Drop off your cash counting machine at our service center or request a technician to pick it up from your location.",
      icon: <FaTruck className="text-blue-500 text-4xl" />,
    },
    {
      id: 3,
      title: "Diagnosis & Repair",
      description:
        "Our skilled technicians inspect the machine, identify issues such as jams, miscounts, or calibration errors, and perform precise repairs using genuine parts.",
      icon: <FaTools className="text-blue-500 text-4xl" />,
    },
    {
      id: 4,
      title: "Return & Support",
      description:
        "We promptly return your repaired machine and provide post-service support to ensure accurate and reliable operation.",
      icon: <FaClock className="text-blue-500 text-4xl" />,
    },
  ];

  return (
    <section className="bg-gray-50 py-16 px-4 text-center relative">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12">
        Our Cash Counting Machine Repair Process
      </h2>

      <div className="relative max-w-7xl mx-auto">
        {/* Curved Line Path */}
        <svg
          viewBox="0 0 1200 300"
          className="absolute top-0 left-0 w-full h-full hidden md:block"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M 0 150 C 300 0, 900 300, 1200 150"
            stroke="#3B82F6"
            strokeWidth="3"
            fill="transparent"
          />
        </svg>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 relative z-10">
          {steps.map((step, i) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: i * 0.3, duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true }}
              className="flex flex-col items-center bg-white rounded-2xl shadow-xl p-6 sm:p-8 hover:scale-105 transition-transform duration-300 relative"
            >
              <div className="bg-white shadow-md rounded-full p-5 sm:p-6 mb-5 sm:mb-6">
                {step.icon}
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold mb-2 sm:mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600 text-base sm:text-lg max-w-xs">
                {step.description}
              </p>
              <span className="absolute text-6xl sm:text-7xl font-bold text-gray-200 -z-10 top-2 right-2 sm:top-4 sm:right-4">
                {step.id}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
