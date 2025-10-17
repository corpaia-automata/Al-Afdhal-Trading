"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";

const concernsDataNetworking = [
  {
    id: 1,
    concern: "How do I choose the right router or switch for my network?",
    answer: {
      title: "Selecting the Right Network Device",
      content: [
        "We offer routers and switches suitable for small offices, large enterprises, and data centers.",
        "Our team can guide you based on network size, speed requirements, and device compatibility.",
        "We provide detailed specs for throughput, port numbers, and security features.",
        "All devices come from trusted brands with manufacturer warranty.",
      ],
    },
  },
  {
    id: 2,
    concern: "Do you offer high-speed switches for enterprise networks?",
    answer: {
      title: "High-Performance Networking",
      content: [
        "Yes, we provide gigabit and multi-gig switches optimized for enterprise and data-intensive environments.",
        "Our switches support VLANs, QoS, and advanced management features.",
        "We can recommend devices based on your current infrastructure and future growth.",
        "Bulk purchase and installation packages are available for businesses.",
      ],
    },
  },
  {
    id: 3,
    concern: "Can I get routers for secure remote access?",
    answer: {
      title: "Secure Networking Solutions",
      content: [
        "We offer routers with built-in VPN, firewall, and intrusion prevention features for remote connectivity.",
        "Our solutions ensure reliable and secure connections for employees working from anywhere.",
        "We provide setup guidance and configuration support to minimize downtime.",
        "Regular firmware updates and support are included to keep your network secure.",
      ],
    },
  },
  {
    id: 4,
    concern: "What if I face technical issues with my router or switch?",
    answer: {
      title: "Technical Support & Maintenance",
      content: [
        "Our support team offers troubleshooting guidance via phone, chat, or on-site visits.",
        "We maintain replacement parts and accessories for quick resolution.",
        "Warranty and extended service packages are available for all devices.",
        "Customer satisfaction is our priority — your network will stay reliable and secure.",
      ],
    },
  },
];

export default function NetworkMainContent() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) =>
      prev === concernsDataNetworking.length - 1 ? 0 : prev + 1
    );
  };

  const prev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? concernsDataNetworking.length - 1 : prev - 1
    );
  };

  const current = concernsDataNetworking[currentIndex];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Routers & Switches Concerns and Solutions
          </h2>
          <p className="text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We understand your networking challenges: from selecting the right device to ensuring secure and high-speed connectivity. Our solutions help you build a reliable, scalable, and secure network infrastructure.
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
          {concernsDataNetworking.map((_, idx) => (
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
