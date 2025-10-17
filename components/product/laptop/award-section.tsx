"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import Image from "next/image";

export function AwardsSection() {
  const boxStyle =
    "bg-white text-gray-800 shadow-md rounded-xl hover:shadow-xl transition-all duration-300";
  const boxContentStyle = "p-5 sm:p-6 flex flex-col h-full";

  const missionText =
    "Deliver reliable, affordable, and high-quality IT solutions with customer convenience at the core.";
  const visionText =
    "To be Qatar's most trusted and accessible IT partner, delivering innovative solutions.";
  const promiseText =
    "We are committed to continuous innovation and customer-first service, ensuring reliability and trust in every solution.";

  const items = [
    { title: "Mission", text: missionText },
    { title: "Vision", text: visionText },
    { title: "Promise", text: promiseText },
  ];

  return (
    <section className="py-12 md:py-16 bg-[#00648f] text-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Title */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight uppercase">
            Our Commitment & Recognition
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-200 max-w-2xl mx-auto leading-relaxed">
            We are guided by a strong mission, vision, and promise — and honored
            to be recognized for excellence in delivering top-tier IT solutions
            across Qatar.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left side - Mission, Vision, Promise */}
          <div className="space-y-6">
            {items.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                  delay: idx * 0.1,
                }}
              >
                <Card className={boxStyle}>
                  <CardContent className={boxContentStyle}>
                    <h3 className="font-semibold text-center text-lg sm:text-xl mb-2 text-gray-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-center sm:text-base text-gray-600 leading-relaxed">
                      {item.text}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Right side - Award Certificate */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          >
            <Card className="bg-white shadow-lg rounded-xl p-4 flex justify-center">
              <CardContent className="p-0 flex justify-center">
                <Image
                  src="/images/asta-award.webp"
                  alt="Award Certificate"
                  width={500}
                  height={800}
                  className="max-h-[570px] w-auto object-contain mx-auto"
                />
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
