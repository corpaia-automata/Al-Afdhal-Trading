"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";

const concernsDataMoneyCounters = [
  {
    id: 1,
    concern: "How do I know the machine can detect counterfeit notes?",
    answer: {
      title: "Counterfeit Detection",
      content: [
        "Our money counting machines are equipped with advanced counterfeit detection sensors (UV, MG, IR, and DD).",
        "They can identify fake, double, and half notes with high accuracy.",
        "You’ll receive both visual and audio alerts if a suspicious note is detected.",
        "All machines are tested before delivery to ensure reliable detection.",
      ],
    },
  },
  {
    id: 2,
    concern: "Can the machines handle different currencies?",
    answer: {
      title: "Multi-Currency Support",
      content: [
        "Yes, our money counters can handle multiple currencies used in Qatar and the region.",
        "They automatically detect note size and denomination where applicable.",
        "We provide training on using currency modes for different countries.",
        "Software updates are available for newly released banknotes.",
      ],
    },
  },
  {
    id: 3,
    concern: "What if I need high-speed counting for large volumes of cash?",
    answer: {
      title: "High-Speed Counting Solutions",
      content: [
        "We offer models with counting speeds of up to 1,500 notes per minute.",
        "Batching and adding functions make bulk cash management more efficient.",
        "Heavy-duty machines are available for banks, exchange houses, and retail operations.",
        "We recommend the right model based on your daily cash flow volume.",
      ],
    },
  },
  {
    id: 4,
    concern: "Do you provide after-sales support and maintenance?",
    answer: {
      title: "Support & Maintenance",
      content: [
        "Yes, we provide full technical support and periodic servicing for all machines.",
        "Our team can quickly repair or replace faulty parts if needed.",
        "Preventive maintenance contracts are available to reduce downtime.",
        "Customer satisfaction is guaranteed across Qatar.",
      ],
    },
  },
];

export default function MoneyCounterMainContent() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) =>
      prev === concernsDataMoneyCounters.length - 1 ? 0 : prev + 1
    );
  };

  const prev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? concernsDataMoneyCounters.length - 1 : prev - 1
    );
  };

  const current = concernsDataMoneyCounters[currentIndex];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Toner & Ink Concerns and Solutions
          </h2>
          <p className="text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We understand your printing challenges: from counterfeit products to
            frequent replacements and high costs. That’s why we ensure genuine
            quality, eco-friendly solutions, and reliable supply.
          </p>
        </div>

        {/* Centered Carousel with Fixed Height */}
        <div className="flex items-center justify-center min-h-[500px]">
          {/* Left Arrow */}
          <Button
            variant="outline"
            size="icon"
            className="rounded-full mr-8 hidden md:flex"
            onClick={prev}
            aria-label="Previous concern"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>

          {/* Centered Card */}
          <div className="w-full max-w-7xl">
            <Card className="border-8 border-gray-200 rounded-2xl  shadow-md overflow-hidden h-full flex flex-col">
              <CardContent className="p-10 flex-grow flex flex-col">
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-primary mb-3">
                    Customer Concern:
                  </h3>
                  <p className="text-lg text-gray-800 italic">
                    "{current.concern}"
                  </p>
                </div>

                <div className="flex-grow">
                  <h4 className="text-2xl font-bold text-gray-900 mb-5">
                    {current.answer.title}
                  </h4>
                  <div className="space-y-4">
                    {current.answer.content.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-muted-foreground leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-gray-100">
                  <div className="text-center">
                    <Button
                      variant="default"
                      className="bg-[#00648f] hover:bg-[#1a749b] text-white px-8 py-3 rounded-lg font-medium shadow-sm hover:shadow transition-shadow"
                    >
                      Contact Us
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Arrow */}
          <Button
            variant="outline"
            size="icon"
            className="rounded-full ml-8 hidden md:flex"
            onClick={next}
            aria-label="Next concern"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-10 space-x-3">
          {concernsDataMoneyCounters.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                idx === currentIndex
                  ? "bg-primary w-6"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Go to concern ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
