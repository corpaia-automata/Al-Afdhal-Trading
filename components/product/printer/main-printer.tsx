"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";

const concernsDataPrinters = [
  {
    id: 1,
    concern: "How do I choose the right printer for my office?",
    answer: {
      title: "Selecting the Right Printer",
      content: [
        "We provide printers suitable for small offices, large enterprises, and professional studios.",
        "Our team can help you select based on printing volume, speed, and quality requirements.",
        "We offer guidance on laser, inkjet, and multifunction printers for various use cases.",
        "All printers come with manufacturer warranty for peace of mind.",
      ],
    },
  },
  {
    id: 2,
    concern: "Do you offer high-quality color printing?",
    answer: {
      title: "Professional Color Printing",
      content: [
        "Yes, our printers deliver high-resolution color prints suitable for marketing materials and photos.",
        "We offer both laser and inkjet options optimized for vibrant colors and sharp details.",
        "Printer setup and calibration support is provided for perfect output.",
        "Bulk and office printing solutions are available to ensure efficiency.",
      ],
    },
  },
  {
    id: 3,
    concern: "Can I get printers for high-volume printing?",
    answer: {
      title: "High-Volume Printing Solutions",
      content: [
        "We supply printers with high-capacity cartridges and fast printing speeds for offices and institutions.",
        "Automatic duplex printing and batch processing are available to save time and resources.",
        "Maintenance packages and spare parts ensure uninterrupted operation.",
        "We also offer customized solutions based on your workflow and volume needs.",
      ],
    },
  },
  {
    id: 4,
    concern: "What if my printer encounters technical issues?",
    answer: {
      title: "Technical Support & Maintenance",
      content: [
        "Our support team provides troubleshooting assistance via phone, chat, or on-site visits.",
        "We maintain a stock of replacement parts and accessories for quick resolution.",
        "Warranty and extended service packages are available for all printers.",
        "Customer satisfaction is our priority — keeping your printing workflow smooth and efficient.",
      ],
    },
  },
];

export default function PrinterMainContent() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) =>
      prev === concernsDataPrinters.length - 1 ? 0 : prev + 1
    );
  };

  const prev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? concernsDataPrinters.length - 1 : prev - 1
    );
  };

  const current = concernsDataPrinters[currentIndex];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Printer Concerns and Solutions
          </h2>
          <p className="text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We understand your printing challenges: from choosing the right
            printer to handling high volumes and technical issues. Our solutions
            ensure high quality, efficiency, and reliability.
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
          {concernsDataPrinters.map((_, idx) => (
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
