"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";

const concernsDataScanners = [
  {
    id: 1,
    concern: "How do I choose the right scanner for my office?",
    answer: {
      title: "Selecting the Perfect Scanner",
      content: [
        "We offer a wide range of scanners for different needs: document, photo, and multifunctional scanners.",
        "Our team can guide you to select the right scanner based on volume, resolution, and speed requirements.",
        "We provide detailed compatibility info for both Windows and Mac systems.",
        "All scanners come with manufacturer warranties for peace of mind.",
      ],
    },
  },
  {
    id: 2,
    concern: "Do you provide high-resolution scanners for photos and artwork?",
    answer: {
      title: "High-Resolution Scanning Solutions",
      content: [
        "Yes, we offer scanners with high DPI (600–9600) suitable for professional photo and artwork scanning.",
        "Our scanners preserve color accuracy, details, and texture.",
        "We can provide demo sessions to test scanner quality before purchase.",
        "Bulk purchase options are available for studios and educational institutions.",
      ],
    },
  },
  {
    id: 3,
    concern: "Can I get scanners for bulk document digitization?",
    answer: {
      title: "Bulk Document Scanning Services",
      content: [
        "We supply high-speed document scanners ideal for offices and businesses handling large volumes.",
        "Batch scanning and automatic document feeders (ADF) are available for efficiency.",
        "We also provide service packages including maintenance and consumables.",
        "Customized packages ensure uninterrupted workflow and cost savings.",
      ],
    },
  },
  {
    id: 4,
    concern: "What if I face technical issues with the scanner?",
    answer: {
      title: "Technical Support & Maintenance",
      content: [
        "Our team offers remote guidance and on-site support for scanner issues.",
        "We maintain a stock of replacement parts and accessories for quick resolution.",
        "Warranty and extended service packages are available for all models.",
        "Customer satisfaction is our top priority — your scanning needs stay uninterrupted.",
      ],
    },
  },
];

export default function MainContentScanners() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) =>
      prev === concernsDataScanners.length - 1 ? 0 : prev + 1
    );
  };

  const prev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? concernsDataScanners.length - 1 : prev - 1
    );
  };

  const current = concernsDataScanners[currentIndex];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Scanner Concerns and Solutions
          </h2>
          <p className="text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We understand your scanning challenges: from choosing the right
            scanner to handling large volumes and technical issues. Our
            solutions ensure efficiency, high quality, and peace of mind.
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
          {concernsDataScanners.map((_, idx) => (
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
