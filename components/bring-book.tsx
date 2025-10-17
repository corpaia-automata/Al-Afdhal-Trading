"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const bringItFeatures = [
  {
    title: "All Brands & Models",
    description:
      "We repair devices of every brand and model. Book online or walk in, and we’ll guide you through the process.",
  },
  {
    title: "Same-Day Service",
    description:
      "Drop off your faulty device, and we’ll confirm the repair time and create a service ticket. Most repairs are completed within a day.",
  },
  {
    title: "Expert Technicians",
    description:
      "Every repair is handled by certified technicians. Before you leave, we’ll ask you to check and approve the repair quality yourself.",
  },
];

const bookItFeatures = [
  {
    title: "Flexible Time Slot",
    description:
      "Choose a convenient time slot that works perfectly for you, and our technician will arrive at your doorstep.",
  },
  {
    title: "Quick Pickup & Diagnostics",
    description:
      "Our technician will run an initial check, explain the issue, and collect your device only after your approval.",
  },
  {
    title: "Hassle-Free Delivery",
    description:
      "Once repaired, your device will be safely delivered back to your doorstep or you can collect it from our store if preferred.",
  },
];

const WhatWeDo = () => {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        {/* Subheading */}
        <p className="text-lg font-medium text-red-600 uppercase tracking-wide mb-4">
          What We Do
        </p>

        {/* Main heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-snug">
          Two Easy Ways to Get Your <br />
          <span className="text-[#167cb8]">Device Fixed</span>
        </h2>
      </motion.div>

      {/* Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-y-12 lg:gap-x-12 items-center">
        {/* Left column: Bring It */}
        <div className="flex flex-col items-center lg:items-end text-center lg:text-center space-y-8">
          <h3 className="text-2xl font-bold text-red-600 mb-4">
            IF YOU BRING IT
          </h3>
          {bringItFeatures.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="bg-white p-6 rounded-lg shadow-md border border-gray-100 max-w-sm"
            >
              <h4 className="text-lg font-semibold text-red-600 mb-2">
                {item.title}
              </h4>
              <p className="text-gray-700">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Center circular image */}
        <div className="flex justify-center items-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full flex items-center justify-center shadow-xl"
          >
            {/* Image inside circle */}
            <div className="relative w-full h-full rounded-full overflow-hidden">
              <Image
                src="/images/repair.webp"
                alt="Device Repair"
                fill
                className="object-cover rounded-full p-2"
              />
            </div>

            {/* Rotating Border Overlay */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 12,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full  border-[6px] border-dotted border-[#1692b8] pointer-events-none"
            />
          </motion.div>
        </div>

        {/* Right column: Book It */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-center space-y-8">
          <h3 className="text-2xl font-bold text-red-600 mb-4">
            IF YOU BOOK IT
          </h3>
          {bookItFeatures.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="bg-white p-6 rounded-lg shadow-md border border-gray-100 max-w-sm"
            >
              <h4 className="text-lg font-semibold text-red-600 mb-2">
                {item.title}
              </h4>
              <p className="text-gray-700">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
