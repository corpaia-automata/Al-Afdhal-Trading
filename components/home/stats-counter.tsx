"use client";

import { useEffect, useState, useRef } from "react";

interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  color?: string;
}

const stats: StatItem[] = [
  {
    value: 3500,
    suffix: "+",
    label: "Projects Completed",
    color: "text-red-600",
  },
  { value: 14500, suffix: "+", label: "Laptop Serviced", color: "text-blue-600" },
  {
    value: 50000,
    suffix: "+",
    label: "Satisfied Customers",
    color: "text-yellow-400",
  },
  { value: 30, suffix: "", label: "Years Experience", color: "text-green-600" },
];

function useCounter(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime: number | null = null;
    let frame: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));

      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, start]);

  return count;
}

export default function StatsCounter() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center mt-5 mb-20 px-4 sm:px-6 md:px-0"
    >
      {stats.map((stat, idx) => {
        const count = useCounter(stat.value, 2500, isVisible);
        return (
          <div key={idx} className="flex flex-col items-center justify-center">
            <h3
              className={`text-3xl sm:text-4xl md:text-4xl font-bold ${stat.color}`}
            >
              {count}
              {stat.suffix ?? (stat.value >= 1000 ? "+" : "")}
            </h3>
            <p className="text-gray-600 mt-2">{stat.label}</p>
          </div>
        );
      })}
    </div>
  );
}
