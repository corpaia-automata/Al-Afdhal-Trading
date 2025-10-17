"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const features = [
  {
    title: "30+ Years of Expertise & Trust",
    description:
      "With over three decades in IT wholesale and repair, we’re known for reliability and lasting customer trust.",
  },
  {
    title: "Quality Guarantee",
    description:
      "We use only genuine, certified parts and back every service with a money-back guarantee you can trust.",
  },
  {
    title: "Expert Technicians",
    description:
      "Our certified technicians deliver precise, professional repairs with care and commitment to long-term performance.",
  },
  {
    title: "Comprehensive IT Solutions",
    description:
      "From wholesale supply to expert repairs, we provide complete IT solutions under one trusted roof.",
  },
  {
    title: "Fast & Efficient Service",
    description:
      "We ensure quick turnarounds, doorstep service, and on-time delivery across Qatar to save you time.",
  },
  {
    title: "Customer-Centric Approach",
    description:
      "We put your satisfaction first, offering transparent, dependable IT services built on fairness and trust.",
  },
];

const WhatMakesUsDifferent = () => {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  // split features into two equal columns
  const leftFeatures = features.slice(0, Math.ceil(features.length / 2));
  const rightFeatures = features.slice(Math.ceil(features.length / 2));

  return (
    <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <motion.h2
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="text-center text-5xl font-extrabold text-gray-900 mb-12"
      >
        WHAT MAKES <span className="text-[#167cb8]"> US DIFFERENT</span>
      </motion.h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-y-12 lg:gap-x-8 items-center">
        {/* Left column */}
        <div className="flex flex-col items-center lg:items-end text-center lg:text-left space-y-8">
          {leftFeatures.map((item, index) => (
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
            className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full flex items-center justify-center bg-white shadow-xl overflow-hidden"
          >
            {/* Rotating Border */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 10,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full border-[4px] border-dotted border-gray-400"
            />

            {/* Image */}
            <Image
              src="/al-afdhal-logo.png"
              alt="Al Afdhal Logo"
              fill
              className="object-contain p-6"
            />
          </motion.div>
        </div>

        {/* Right column */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
          {rightFeatures.map((item, index) => (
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

export default WhatMakesUsDifferent;
