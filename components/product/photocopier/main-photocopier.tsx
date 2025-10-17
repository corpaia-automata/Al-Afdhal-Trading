"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";

const concernsDataPhotocopiers = [
  {
    id: 1,
    concern: "How do I choose the right photocopier for my business?",
    answer: {
      title: "Selecting the Right Photocopier",
      content: [
        "We provide photocopiers for small offices, enterprises, and copy/print centers.",
        "Our team guides you based on speed, duty cycle, and functionality requirements.",
        "We offer mono, color, and multifunction copiers tailored to your business needs.",
        "All models come with manufacturer warranty and installation support.",
      ],
    },
  },
  {
    id: 2,
    concern: "Do you offer photocopiers for high-volume printing and copying?",
    answer: {
      title: "High-Volume Solutions",
      content: [
        "Yes, we supply high-speed photocopiers built for large volume workloads.",
        "Automatic duplexing and finishing options (stapling, collating) are available.",
        "We provide maintenance and toner supply packages to ensure smooth operation.",
        "Our devices are designed to handle heavy-duty cycles reliably.",
      ],
    },
  },
  {
    id: 3,
    concern: "Can I rent or lease a photocopier instead of buying?",
    answer: {
      title: "Flexible Rental & Leasing Options",
      content: [
        "We offer short-term and long-term photocopier rental plans.",
        "Leasing options are available with maintenance and service included.",
        "This helps businesses avoid upfront costs and manage budgets effectively.",
        "Our rental fleet includes the latest models with advanced features.",
      ],
    },
  },
  {
    id: 4,
    concern: "What if my photocopier breaks down or has issues?",
    answer: {
      title: "Support & Maintenance",
      content: [
        "We provide quick-response technical support and on-site service.",
        "Preventive maintenance packages are available to reduce downtime.",
        "We maintain spare parts, drums, and toner for fast replacement.",
        "Customer satisfaction is our priority — your office never has to stop copying and printing.",
      ],
    },
  },
];

export default function PhotocopMainContent() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) =>
      prev === concernsDataPhotocopiers.length - 1 ? 0 : prev + 1
    );
  };

  const prev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? concernsDataPhotocopiers.length - 1 : prev - 1
    );
  };

  const current = concernsDataPhotocopiers[currentIndex];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Photocopier Concerns and Solutions
          </h2>
          <p className="text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            From choosing the right photocopier to managing high-volume
            workloads or handling breakdowns, we provide reliable devices,
            rental options, and dedicated support for your business needs.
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
          {concernsDataPhotocopiers.map((_, idx) => (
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
