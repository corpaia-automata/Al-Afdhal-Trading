"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const faqData = [
  {
    question: "How do I request a cash counting machine?",
    answer:
      "You can contact us via phone, WhatsApp, or our website. Share your requirements, and our team will help you select the right machine for your business or personal needs.",
  },
  {
    question: "What types of cash counting machines do you offer?",
    answer:
      "We offer a wide range of machines including basic, high-speed, counterfeit-detecting, and multi-currency cash counters suitable for banks, offices, retail, and large cash-handling businesses.",
  },
  {
    question: "Do your machines detect counterfeit bills?",
    answer:
      "Yes, many of our machines come equipped with advanced counterfeit detection features including UV, MG, IR, and magnetic sensors to ensure authenticity and accuracy.",
  },
  {
    question: "How long does delivery and setup take?",
    answer:
      "Delivery and installation typically take 2–5 business days depending on your location and machine model. Our technicians can provide on-site setup and training if needed.",
  },
  {
    question: "Are your cash counting machines reliable?",
    answer:
      "Absolutely. We provide high-quality, branded machines designed for durability, accuracy, and long-term use, ensuring your cash handling is efficient and error-free.",
  },
  {
    question: "Do you provide after-sales support?",
    answer:
      "Yes, we offer post-purchase support including troubleshooting, maintenance, spare parts, and guidance to ensure your cash counting machine continues to perform optimally.",
  },
];

const TOTAL_CARDS = faqData.length;
const CARD_SCROLL_DURATION = 0.12; // faster scroll per card
export default function FAQSectionCashMachine() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const section = sectionRef.current;
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      const start = sectionTop - windowHeight;
      const end =
        sectionTop + sectionHeight + windowHeight * TOTAL_CARDS - windowHeight;

      const progress = Math.max(
        0,
        Math.min(1, (scrollY - start) / (end - start))
      );
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerOpacity = Math.max(0, 1 - scrollProgress * 3);
  const headerTranslateY = scrollProgress * -10;
  const requiredSpacerHeight = `calc(100vh + ${TOTAL_CARDS * 250}vh)`; // smaller for faster scroll

  return (
    <section
      ref={sectionRef}
      className="relative bg-gradient-to-b from-slate-50 to-white"
      style={{ height: requiredSpacerHeight }}
    >
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div
            className="text-center mb-12 transition-all duration-300"
            style={{
              opacity: headerOpacity,
              transform: `translateY(${headerTranslateY}px)`,
              pointerEvents: headerOpacity < 0.1 ? "none" : "auto",
            }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-[#1774b3] to-[#0d5a8f] bg-clip-text text-transparent">
              Common Questions About Printer Repairs
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              We provide professional printer repair services, including
              hardware fixes, software support, and maintenance tips.
            </p>
          </div>

          {/* Cards Container */}
          <div
            className="relative mx-auto w-full max-w-7xl" // wider
            style={{ height: "500px" }}
          >
            {faqData.map((faq, index) => {
              const cardStart = index * CARD_SCROLL_DURATION;
              const isPassed = index < scrollProgress * TOTAL_CARDS;

              let scale = 1;
              let translateY = 0;
              let opacity = 1;

              if (isPassed) {
                // Exit animation
                const nextCardProgress = Math.max(
                  0,
                  Math.min(
                    1,
                    (scrollProgress - cardStart) / (CARD_SCROLL_DURATION * 0.5)
                  )
                );
                scale = 1 - nextCardProgress * 0.08; // slightly smaller shrink
                translateY = nextCardProgress * -150; // reduce vertical move
                opacity = 1 - nextCardProgress;
              }

              if (index >= scrollProgress * TOTAL_CARDS) {
                // Stack below
                const stackMove = (index - scrollProgress * TOTAL_CARDS) * 3;
                scale = 1 - stackMove * 0.004;
                translateY = stackMove + (TOTAL_CARDS - 1 - index) * 4; // smaller offset
                opacity = 1;
              }

              return (
                <div
                  key={index}
                  className="absolute inset-0 transition-all duration-500 ease-out"
                  style={{
                    transform: `translateY(${translateY}px) scale(${scale})`,
                    opacity: opacity,
                    zIndex: TOTAL_CARDS - index,
                    pointerEvents: opacity < 0.1 ? "none" : "auto",
                  }}
                >
                  <Card className="bg-white shadow-2xl h-full border-2 border-[#1774b3] hover:shadow-3xl transition-shadow duration-300">
                    <CardContent className="p-8 h-full flex flex-col justify-center">
                      <div className="space-y-4">
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-[#1774b3] to-[#0d5a8f] flex items-center justify-center text-white font-bold text-sm">
                            {index + 1}
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight">
                            {faq.question}
                          </h3>
                        </div>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed pl-12">
                          {faq.answer}
                        </p>
                      </div>

                      {/* Progress indicators */}
                      <div className="mt-8 flex gap-2 justify-center">
                        {faqData.map((_, i) => (
                          <div
                            key={i}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              i === index
                                ? "w-8 bg-[#1774b3]"
                                : "w-1.5 bg-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div style={{ height: requiredSpacerHeight }} aria-hidden="true" />
    </section>
  );
}
