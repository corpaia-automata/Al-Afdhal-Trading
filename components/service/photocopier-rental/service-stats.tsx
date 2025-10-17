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
  { label: "Machines Serviced", value: 1500, suffix: "+", color: "text-white" },
  { label: "Technical Support", value: 24, suffix: "x7", color: "text-white" },
  { label: "Google Reviews", value: 4.7, suffix: "★", color: "text-white" },
  { label: "Years in Business", value: 30, suffix: "+", color: "text-white" },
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
    const duration = 2000; // animation duration (ms)
    const stepTime = 16; // ~60fps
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
    <motion.p
      ref={ref}
      className={`text-4xl md:text-5xl font-semibold tracking-tight ${
        color ?? "text-white"
      }`}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : {}}
      transition={{ duration: 0.5 }}
    >
      {count}
      {suffix}
    </motion.p>
  );
}

export default function StatsCounterService() {
  return (
    <motion.div
      className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8 shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {stats.map((stat, idx) => (
        <motion.div
          key={idx}
          whileHover={{ scale: 1.05 }}
          className="transition-transform duration-200"
        >
          <Counter value={stat.value} suffix={stat.suffix} color={stat.color} />
          <p className="text-white/90 mt-2 text-sm md:text-base font-medium">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </motion.div>
  );
}
