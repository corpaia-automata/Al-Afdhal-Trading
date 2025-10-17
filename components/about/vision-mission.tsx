"use client";

import { motion } from "framer-motion";
import { Eye, Target, Handshake } from "lucide-react";

const items = [
  {
    title: "Vision",
    icon: Eye,
    text: "To be Qatar’s most trusted IT partner, empowering businesses and individuals with genuine products, innovative solutions, and reliable technical support.",
  },
  {
    title: "Mission",
    icon: Target,
    text: "To deliver high-quality IT products in bulk and provide expert repair services through certified technicians ensuring fair pricing, transparent service, and long-term customer trust.",
  },
  {
    title: "Promise",
    icon: Handshake,
    text: "Fair prices, genuine parts, and dependable service always transparent.",
  },
];

function AnimatedCard({
  title,
  text,
  Icon,
}: {
  title: string;
  text: string;
  Icon: React.ElementType;
}) {
  return (
    <motion.div
      className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300  flex flex-col items-center text-center"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex justify-center mb-5">
        <Icon className="w-12 h-12 text-[#167cb8]" />
      </div>
      <h4 className="text-2xl font-bold text-[#2A3B4C] mb-3">{title}</h4>
      <p className="text-gray-700 text-[17px] leading-relaxed max-w-md">
        {text}
      </p>
    </motion.div>
  );
}

export default function VisionMissionPromise() {
  return (
    <section className="w-full bg-white py-16 md:py-24 px-6 sm:px-10 lg:px-20 mb-4 md:mb-2">
      <div className="max-w-7xl mx-auto text-center mb-10">
        <h2 className="text-4xl md:text-5xl font-bold text-[#2A3B4C] mb-4">
          Vision, Mission & Promise
        </h2>
        <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto">
          What drives us forward and defines our commitment to excellence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {items.map((item, idx) => (
          <AnimatedCard
            key={idx}
            title={item.title}
            text={item.text}
            Icon={item.icon}
          />
        ))}
      </div>
    </section>
  );
}
