"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";

const concernsDataKeyboardMouse = [
  {
    id: 1,
    concern: "What types of keyboards do you offer?",
    answer: {
      title: "Keyboard Options We Provide",
      content: [
        "We offer mechanical, membrane, wireless, and ergonomic keyboards for gaming, office, and creative work.",
        "Our mechanical keyboards feature tactile feedback and long-lasting switches.",
        "Membrane keyboards are silent, lightweight, and ideal for daily use.",
        "Wireless and ergonomic models ensure comfort, flexibility, and efficient workflow.",
      ],
    },
  },
  {
    id: 2,
    concern: "Do you sell different types of mice?",
    answer: {
      title: "Mouse Options We Offer",
      content: [
        "Our range includes wired, wireless, gaming, and ergonomic mice from trusted global brands.",
        "Wireless mice provide freedom of movement through Bluetooth or 2.4GHz connectivity.",
        "Gaming mice feature RGB lighting, high DPI sensors, and customizable buttons.",
        "Ergonomic designs reduce wrist fatigue during extended computer use.",
      ],
    },
  },
  {
    id: 3,
    concern: "Do your keyboards and mice support RGB lighting?",
    answer: {
      title: "RGB Lighting & Customization",
      content: [
        "Yes, we offer a variety of RGB-backlit keyboards and mice with adjustable lighting effects.",
        "Users can customize brightness, colors, and animation modes via onboard controls or software.",
        "Our models include effects such as wave, breathing, and reactive lighting.",
      ],
    },
  },
  {
    id: 4,
    concern: "Do you provide warranty and after-sales support?",
    answer: {
      title: "Warranty & Support",
      content: [
        "All our keyboards and mice come with a 1-year manufacturer warranty.",
        "We provide troubleshooting assistance for connectivity and setup issues.",
        "Extended support and maintenance contracts are available for enterprise clients.",
        "Our goal is to ensure long-lasting, smooth performance for all devices.",
      ],
    },
  },
];

export default function KeyboardMainContent() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) =>
      prev === concernsDataKeyboardMouse.length - 1 ? 0 : prev + 1
    );
  };

  const prev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? concernsDataKeyboardMouse.length - 1 : prev - 1
    );
  };

  const current = concernsDataKeyboardMouse[currentIndex];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Keyboard & Mouse Concerns and Solutions
          </h2>
          <p className="text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            From mechanical switches to wireless precision — Al-Afdhal Trading
            offers top-quality input devices backed by expert guidance and
            reliable support for your everyday and professional needs.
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
          {concernsDataKeyboardMouse.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                idx === currentIndex
                  ? "bg-[#00648f] w-6"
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
