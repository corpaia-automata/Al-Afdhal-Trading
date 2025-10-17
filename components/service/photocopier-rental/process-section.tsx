"use client";
import { motion } from "framer-motion";
import { FaRegLightbulb, FaBoxOpen, FaTools } from "react-icons/fa";

export default function OurProcessRental() {
  const steps = [
    {
      id: 1,
      title: "Needs Assessment",
      description:
        "We analyze your office requirements and recommend the best photocopier rental plan.",
      icon: <FaRegLightbulb className="text-blue-500 text-4xl" />,
    },
    {
      id: 2,
      title: "Delivery & Installation",
      description:
        "Our team delivers, sets up, and ensures your photocopier is fully operational on-site.",
      icon: <FaBoxOpen className="text-blue-500 text-4xl" />,
    },
    {
      id: 3,
      title: "Support & Maintenance",
      description:
        "We provide ongoing maintenance, troubleshooting, and technical support to keep your equipment running smoothly.",
      icon: <FaTools className="text-blue-500 text-4xl" />,
    },
  ];

  return (
    <section className="bg-gray-50 py-20 px-6 text-center relative">
      <h2 className="text-4xl md:text-5xl font-bold mb-16">
        Our Photocopier Rental Process
      </h2>

      <div className="relative max-w-6xl mx-auto">
        {/* Curved Line Path */}
        <svg
          viewBox="0 0 1200 250"
          className="absolute top-0 left-0 w-full h-full"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M 0 125 C 300 0, 900 250, 1200 125"
            stroke="#3B82F6"
            strokeWidth="3"
            fill="transparent"
          />
        </svg>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative z-10">
          {steps.map((step, i) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: i * 0.3, duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true }}
              className="flex flex-col items-center bg-white rounded-2xl shadow-xl p-8 hover:scale-105 transition-transform duration-300 relative"
            >
              <div className="bg-white shadow-md rounded-full p-6 mb-6">
                {step.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-3">{step.title}</h3>
              <p className="text-gray-600 text-lg max-w-xs">
                {step.description}
              </p>
              <span className="absolute text-7xl font-bold text-gray-200 -z-10 top-4 right-4">
                {step.id}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
