"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaStar } from "react-icons/fa";

export default function GoogleReview() {
  const reviews = [
    {
      name: "Hydrose Shehim",
      daysAgo: "a year ago",
      content:
        "I recently purchased an original HP toner, and I must say, the price offered here is unbeatable. Genuine quality at a fantastic rate – it's a deal that speaks for itself. Highly recommended for those seeking both value and authenticity.",
      rating: 5,
      image: "/images/shehim.png",
    },
    {
      name: "Mohammed Shafeeq",
      daysAgo: "a year ago",
      content:
        "Afdhal Trading stands out as the premier destination for office supplies, offering unparalleled affordability on IT accessories and printing consumables. A commendable choice for those seeking optimal value without sacrificing quality. Highly endorsed.",
      rating: 5,
      image: "/images/mohammed.png",
    },
    {
      name: "Shahzin",
      daysAgo: "a month ago",
      content: "Best price for printing supplies and stationery",
      rating: 5,
      image: "/images/shahzin.png",
    },
    {
      name: "Muhammed Shabeer",
      daysAgo: "a year ago",
      content:
        "Reliable source for office supplies with unmatched affordability on IT accessories and printing consumables.",
      rating: 5,
      image: "/images/shabeer.png",
    },
    {
      name: "Imperium Business Solution",
      daysAgo: "a month ago",
      content: "Low price and good quality — exactly what our office needs.",
      rating: 5,
      image: "/images/solution.png",
    },
    {
      name: "Talks",
      daysAgo: "4 years ago",
      content:
        "Great customer care service — all staff are so friendly. Products are genuine and priced affordably. Trusted partner for years.",
      rating: 5,
      image: "/images/talks.png",
    },
    {
      name: "Your Choice",
      daysAgo: "4 years ago",
      content:
        "I purchased some cartridges from here. Best price in the market, and delivery was prompt. Will return again.",
      rating: 5,
      image: "/images/choice.png",
    },
    {
      name: "Nawaf Eng",
      daysAgo: "5 years ago",
      content: "I recommend others to visit it.",
      rating: 5,
      image: "/images/nawaf.png",
    },
    {
      name: "Hussain Mohamed",
      daysAgo: "5 years ago",
      content: "Customer care&service very good",
      rating: 5,
      image: "/images/hussain.png",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  // Auto-slide every 6s (slower for better readability)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  // Framer Motion scroll animation for subtle fade-in on viewport entry
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0.7, 0.9], [0.3, 1]);

  return (
    <section className="py-20 px-6 md:px-8 lg:px-16 bg-white text-gray-800 overflow-hidden">
      {/* Section Title */}
      <div className="text-center mb-16 max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Hear From Our{" "}
          <span className="text-[#167cb8]">Trusted Customers</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
          Discover why businesses across Qatar rely on Al Afdhal Trading Co WLL
          for authentic IT products, fast repairs, and transparent service.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 items-center justify-center max-w-7xl mx-auto">
        {/* Left Column: Company Rating Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white shadow-2xl rounded-3xl p-8 text-center w-full lg:w-1/3 border border-gray-100 hover:shadow-3xl transition-shadow duration-300"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Al Afdhal Trading Co WLL
          </h3>

          <div className="flex items-center justify-center gap-1 mb-4">
            <span className="text-3xl font-bold text-yellow-500">4.7</span>
            <FaStar className="text-yellow-500 text-2xl" />
          </div>

          <p className="text-gray-600 text-sm mb-6">
            Based on 20+ verified Google reviews
          </p>

          <a
            href="https://www.google.com/search?sca_esv=938a2813bfda1cd4&sxsrf=AE3TifPSMMyx25NtjA-KQ6rP0DMKgVzmkg:1761027177301&si=AMgyJEtREmoPL4P1I5IDCfuA8gybfVI2d5Uj7QMwYCZHKDZ-ExRdnRk09-xSfdYA2RRBUW-gw9Ru9MMkvDr7F1bcmG39W4DfRT0MYyDURSvOCH19PM1dkOHOtelQyLzZinfirmPzyx1QQsYPi3woqmi2TrcuZdja3w%3D%3D&q=Al+Afdhal+Trading+Co+WLL+Reviews&sa=X&ved=2ahUKEwiE8N660bSQAxWmwTgGHdOMN0kQ0bkNegQIJBAE&biw=1536&bih=776&dpr=1.25#lrd=0x3e45db3fb8efffff:0xff101309ba2b7bfc,3,,,,"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="px-8 py-3 bg-[#167cb8] text-white font-semibold rounded-full text-base hover:bg-[#175e88] transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg">
              Leave a Review on Google
            </button>
          </a>
        </motion.div>

        {/* Right Column: Carousel */}
        <div className="relative w-full lg:w-2/3">
          {/* Carousel Container */}
          <div className="relative overflow-hidden rounded-3xl bg-gray-50 p-2">
            <motion.div
              className="flex gap-6 pr-6"
              drag="x"
              dragConstraints={{ left: -(reviews.length * 360), right: 0 }}
              dragElastic={0.3}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={() => setIsDragging(false)}
              animate={{ x: `-${current * 360}px` }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 25,
                mass: 0.8,
                duration: isDragging ? 0 : 0.6,
                ease: "easeInOut",
              }}
            >
              {reviews.map((review, index) => (
                <motion.div
                  key={index}
                  className="bg-white shadow-xl rounded-2xl p-6 md:p-7 min-w-[340px] h-[340px] flex flex-col justify-between hover:shadow-2xl transition-all duration-300 cursor-pointer group"
                  whileHover={{ scale: 1.01, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Header: Avatar + Google Icon */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <Image
                        src={review.image}
                        alt={review.name}
                        width={56}
                        height={56}
                        className="rounded-full border-2 border-gray-100 shadow-sm object-cover"
                        loading="lazy"
                      />
                      <div>
                        <p className="font-semibold text-gray-900 text-base md:text-lg">
                          {review.name}
                        </p>
                        <p className="text-gray-500 text-xs md:text-sm mt-1">
                          {review.daysAgo}
                        </p>
                      </div>
                    </div>
                    <Image
                      src="/google-icon.png"
                      alt="Google"
                      width={24}
                      height={24}
                      className="opacity-70 group-hover:opacity-100 transition-opacity"
                    />
                  </div>

                  {/* Star Rating */}
                  <div className="flex mt-3 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <FaStar
                        key={i}
                        className="text-yellow-400 text-sm md:text-base"
                      />
                    ))}
                  </div>

                  {/* Review Content */}
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-4 flex-1 line-clamp-5">
                    {review.content}
                  </p>

                  {/* Decorative bottom accent */}
                  <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[#167cb8] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </motion.div>
              ))}
            </motion.div>
          </div>
          {/* Dots Indicator */}
          <div className="absolute py-10 left-1/2 transform -translate-x-1/2 flex gap-2">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === current
                    ? "bg-[#167cb8]"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to review ${index + 1}`}
              />
            ))}
          </div>
          {/* Subtle overlay hint for dragging */}
          {/* <div className="absolute top-1/2 left-4 text-gray-400 hidden lg:block pointer-events-none">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12H19M19 12L12 5M19 12L12 19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div> */}
        </div>
      </div>
    </section>
  );
}
