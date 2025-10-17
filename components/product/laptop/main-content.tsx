"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";

const concernsDataLaptops = [
  {
    id: 1,
    concern: "My laptop battery drains quickly. Can you replace it?",
    answer: {
      title: "Battery & Charging Issues",
      content: [
        "We replace worn-out or faulty laptop batteries with high-quality replacements.",
        "Our team also fixes charging problems including faulty adapters or charging ports.",
        "We ensure safe installation and test your laptop after service.",
        "Extended battery life solutions are also available based on usage needs.",
      ],
    },
  },
  {
    id: 2,
    concern: "Do you repair broken laptop screens and keyboards?",
    answer: {
      title: "Screen & Keyboard Repairs",
      content: [
        "Yes, we replace cracked or flickering laptop screens with original parts.",
        "Keyboard repairs and replacements are available for stuck or unresponsive keys.",
        "We also service touchpads, hinges, and backlight issues.",
        "Our repairs restore both functionality and professional look.",
      ],
    },
  },
  {
    id: 3,
    concern: "My laptop overheats and shuts down. What can be done?",
    answer: {
      title: "Overheating & Cooling Solutions",
      content: [
        "We clean and service laptop cooling fans and vents.",
        "Thermal paste replacement improves heat transfer efficiency.",
        "We check for hardware issues like faulty fans or sensors.",
        "Our service ensures stable temperature and smooth performance.",
      ],
    },
  },
  {
    id: 4,
    concern: "Can you recover data from a damaged laptop?",
    answer: {
      title: "Data Recovery & Backup",
      content: [
        "We recover files from laptops with corrupted drives or accidental deletion.",
        "Data recovery is supported for SSDs, HDDs, and hybrid storage.",
        "We offer secure backup solutions to protect your future data.",
        "Confidentiality and data security are guaranteed.",
      ],
    },
  },
];

export default function MainContent() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) =>
      prev === concernsDataLaptops.length - 1 ? 0 : prev + 1
    );
  };

  const prev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? concernsDataLaptops.length - 1 : prev - 1
    );
  };

  const current = concernsDataLaptops[currentIndex];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Laptop Concerns and Solutions
          </h2>
          <p className="text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            From battery issues and overheating to screen damage and data
            recovery, we provide expert laptop repair and maintenance services
            to keep your device running smoothly.
          </p>
        </div>

        {/* Centered Carousel */}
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

          {/* Card */}
          <div className="w-full max-w-7xl">
            <Card className="border-8 border-gray-200 rounded-2xl shadow-md overflow-hidden h-full flex flex-col">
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
          {concernsDataLaptops.map((_, idx) => (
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
