"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Image from "next/image";

export default function FoundersNote() {
  return (
    <motion.section
      className="bg-gray-50 p-10 md:p-16 rounded-2xl shadow-lg relative overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {/* Decorative quote icon */}
      <Quote className="absolute top-6 right-6 w-12 h-12 text-gray-400" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left - Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#2A3B4C] mb-8">
            Founder&apos;s Note
          </h2>

          <div className="space-y-6 text-gray-700">
            <p className="text-lg leading-relaxed">
              "When I started{" "}
              <span className="font-semibold text-[#2A3B4C]">Al Afdhal</span>{" "}
              back in 1995, my vision was simple to make technology accessible,
              reliable, and affordable for everyone. Over the years, we have
              grown into one of Qatar’s trusted partners for IT products and
              services, but our foundation has always remained the same:{" "}
              <span className="font-semibold text-[#2A3B4C]">
                honesty, quality, and care
              </span>{" "}
              for our customers.
            </p>

            <p className="text-lg leading-relaxed">
              At Al Afdhal, we don’t just sell products or repair devices;{" "}
              <span className="font-regular text-[#2A3B4C]">
                we build relationships based on trust.
              </span>{" "}
              Every product we supply is genuine, every service we provide is
              handled with skill, and every customer we serve is valued as part
              of our journey.
            </p>

            <p className="text-lg leading-relaxed">
              Our promise is clear{" "}
              <span className="font-semibold text-[#2A3B4C]">
                fair prices, genuine brands, and dependable service
              </span>{" "}
              you can count on. This commitment has earned us the loyalty of
              many long-standing clients, and it continues to inspire us every
              day.
            </p>

            <p className="text-lg font-semibold text-[#2A3B4C] leading-relaxed">
              I thank you for trusting Al Afdhal, and I assure you that our team
              will always be here to deliver solutions that keep your business
              and technology running with confidence"
            </p>
          </div>
        </div>

        {/* Right - Founder Image */}
        <div className="flex justify-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/founder.jpg" //
              alt="Founder of Al Afdhal"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
