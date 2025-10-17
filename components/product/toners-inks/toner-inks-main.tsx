"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";

const concernsDataToners = [
  {
    id: 1,
    concern: "How do I know the toner & ink cartridges are genuine?",
    answer: {
      title: "Authenticity & Quality Assurance",
      content: [
        "We supply only OEM-certified and original toners & inks from trusted brands like HP, Canon, Brother, and Epson.",
        "Every cartridge is verified with serial numbers and authenticity seals.",
        "Our products come with genuine manufacturer warranty for complete peace of mind.",
        "We never deal with refilled or counterfeit cartridges — guaranteed 100% genuine.",
      ],
    },
  },
  {
    id: 2,
    concern: "Do you provide eco-friendly toner & ink options?",
    answer: {
      title: "Sustainability & Eco-Solutions",
      content: [
        "Yes, we offer eco-friendly, high-yield toner and ink cartridges that reduce waste and last longer.",
        "We promote responsible recycling programs to safely dispose of used cartridges.",
        "Our eco-certified products help businesses meet sustainability goals without compromising on quality.",
        "We also offer bulk supply options to cut down on packaging and shipping frequency.",
      ],
    },
  },
  {
    id: 3,
    concern: "Do you offer bulk supply and business pricing?",
    answer: {
      title: "Flexible Supply Options",
      content: [
        "We support businesses, schools, and organizations with tailored toner & ink supply solutions at competitive pricing.",
        "Discounted rates for large volume purchases.",
        "Scheduled supply to ensure uninterrupted printing.",
        "Printer + cartridge packages for businesses.",
      ],
    },
  },
  {
    id: 4,
    concern: "What if I order the wrong cartridge for my printer?",
    answer: {
      title: "Hassle-Free Replacement",
      content: [
        "Our team will guide you to choose the right cartridge compatible with your printer model.",
        "In case of mismatch, we provide quick replacement to minimize downtime.",
        "We also maintain compatibility lists and provide consultation before purchase.",
        "Customer satisfaction is our top priority — your business never has to stop printing.",
      ],
    },
  },
];

export default function MainContentToners() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) =>
      prev === concernsDataToners.length - 1 ? 0 : prev + 1
    );
  };

  const prev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? concernsDataToners.length - 1 : prev - 1
    );
  };

  const current = concernsDataToners[currentIndex];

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
          {concernsDataToners.map((_, idx) => (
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
