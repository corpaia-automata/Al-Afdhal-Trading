"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface StatItem {
  label: string;
  value: number;
  suffix?: string;
  color?: string;
}

const stats: StatItem[] = [
  { label: "Projects Done", value: 2000, suffix: "+", color: "text-red-600" },
  {
    label: "Support Presence",
    value: 24,
    suffix: "x7",
    color: "text-blue-600",
  },
  {
    label: "Google Reviews",
    value: 4.7,
    suffix: " Rating",
    color: "text-yellow-400",
  },
  {
    label: "Years in Business",
    value: 30,
    suffix: " Years",
    color: "text-green-600",
  },
];

function Counter({
  value,
  suffix,
  color,
}: {
  value: number;
  suffix?: string;
  color?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const stepTime = 16;
    const increment = value / (duration / stepTime);

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        clearInterval(timer);
        setCount(value);
      } else {
        setCount(
          Number.isInteger(value)
            ? Math.floor(start)
            : parseFloat(start.toFixed(1))
        );
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <p ref={ref} className={`text-4xl font-bold ${color ?? "text-[#2A3B4C]"}`}>
      {count}
      {suffix}
    </p>
  );
}

export default function StatsCounterabout() {
  return (
    <motion.div
      className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center bg-gray-100 p-10 rounded-lg"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      {stats.map((stat, idx) => (
        <div key={idx}>
          <Counter value={stat.value} suffix={stat.suffix} color={stat.color} />
          <p className="text-gray-600">{stat.label}</p>
        </div>
      ))}
    </motion.div>
  );
}
