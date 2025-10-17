"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";

const concernsDataComputers = [
  {
    id: 1,
    concern: "My computer is very slow. Can you fix performance issues?",
    answer: {
      title: "Computer Speed & Performance",
      content: [
        "We perform in-depth diagnostics to identify what’s slowing down your system.",
        "Our services include hardware upgrades (RAM, SSD), software optimization, and malware removal.",
        "We ensure your system runs at peak performance for both work and home use.",
        "We also provide advice on preventive maintenance to keep it fast long-term.",
      ],
    },
  },
  {
    id: 2,
    concern:
      "Do you repair computer hardware like motherboards or power supplies?",
    answer: {
      title: "Hardware Repairs & Replacement",
      content: [
        "Yes, we handle repairs and replacements for motherboards, power supplies, fans, and other core components.",
        "We source genuine parts and ensure compatibility with your system.",
        "Our technicians are skilled in soldering, component-level repair, and diagnostics.",
        "Repairs are backed with warranty for your peace of mind.",
      ],
    },
  },
  {
    id: 3,
    concern: "What if my computer doesn’t start or keeps crashing?",
    answer: {
      title: "System Boot & Crash Issues",
      content: [
        "We troubleshoot startup failures, blue screens, and system crashes.",
        "Services include BIOS/firmware repair, OS reinstallation, and hardware stress tests.",
        "Our team quickly identifies whether it’s a software or hardware-related issue.",
        "We provide fast solutions to get your PC running again reliably.",
      ],
    },
  },
  {
    id: 4,
    concern: "Can you recover lost files from my computer?",
    answer: {
      title: "Data Recovery & Backup",
      content: [
        "We recover data from formatted, crashed, or virus-infected drives.",
        "Our team handles HDDs, SSDs, and external storage recovery.",
        "We also set up automated backup systems to prevent future data loss.",
        "Your data privacy and security are our highest priority.",
      ],
    },
  },
];

export default function MainContentComputers() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) =>
      prev === concernsDataComputers.length - 1 ? 0 : prev + 1
    );
  };

  const prev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? concernsDataComputers.length - 1 : prev - 1
    );
  };

  const current = concernsDataComputers[currentIndex];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Computer Concerns and Solutions
          </h2>
          <p className="text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            From performance issues to hardware repairs, data recovery, and
            startup failures, we provide expert computer repair services to keep
            your system running smoothly.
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
          {concernsDataComputers.map((_, idx) => (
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
