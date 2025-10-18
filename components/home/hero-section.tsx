"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import QuoteModal from "../ui/QuoteModal";
import { useRouter } from "next/router";

const slides = [
  {
    // topText:
    //   "Want a partner for genuine IT hardware at the best wholesale prices?",
    title: "Delivering Guaranteed IT Products Since 1995",
    description:
      "Qatar’s trusted wholesaler of computers, printers, and IT accessories. 30+ years of experience, competitive pricing, and on-time supply.",
    image: "/images/bannerP.jpg",
  },
  {
    // topText: "Need fast, reliable IT repair services?",
    title: "Experts in IT Repairs & Maintenance",
    description:
      "Certified technicians ensuring quick, reliable fixes for computers and printers keeping your business running without interruptions.",
    image: "/images/hero-repair.webp",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const router = useRouter();


  useEffect(() => {
    const interval = setInterval(
      () => setIndex((prev) => (prev + 1) % slides.length),
      6000
    );
    return () => clearInterval(interval);
  }, []);

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -50 },
  };

  const slide = slides[index];

  return (
    <section className="relative h-[700px] md:h-[900px] overflow-hidden">
      <AnimatePresence mode="wait">
        {/* Background Image */}
        <motion.div
          key={`bg-${index}`}
          variants={variants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt="Hero Background"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </motion.div>
      </AnimatePresence>

      {/* Foreground Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-6 sm:px-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${index}`}
            variants={variants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="max-w-4xl text-center space-y-6"
          >
            {/* <p className="text-gray-200 text-lg md:text-xl">
              {slide.topText}
            </p> */}
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight text-white drop-shadow-xl tracking-tight">
              {slide.title}
            </h1>
            <p className="text-white text-base md:text-lg">
              {slide.description}
            </p>

            {/* Buttons */}
            <div className="flex justify-center gap-4 mt-6 flex-wrap">
              <Button
                onClick={() => router.push("/products")}
                className="bg-[#1774b3] hover:bg-[#146298] text-white rounded-[30px] font-semibold shadow-lg
                          px-6 py-3 text-lg sm:px-4 sm:py-2 sm:text-sm md:px-6 md:py-3 md:text-lg"
              >
                Browse Products
              </Button>

              <Button
                onClick={() => setOpen(true)}
                className="bg-[#d92525] hover:bg-[#b12221] text-white rounded-[30px] font-semibold shadow-lg
                          px-6 py-3 text-lg sm:px-4 sm:py-2 sm:text-sm md:px-6 md:py-3 md:text-lg"
              >
                Get a Quote
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <QuoteModal isOpen={open} onClose={() => setOpen(false)} />
    </section>
  );
}
