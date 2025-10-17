"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";

const concernsData = [
  {
    id: 1,
    concern: "What types of Hard Disks do you offer?",
    answerType: "cards",
    answer: {
      title: "Hard Disk Options We Provide:",
      description:
        "We supply both HDDs and SSDs to suit personal, business, and enterprise storage needs.",
      cards: [
        {
          title: "HDD (Hard Disk Drive)",
          description:
            "Reliable storage for everyday use and large capacity needs",
          image: "/hdd.jpg",
        },
        {
          title: "SSD (Solid State Drive)",
          description: "High-speed storage for faster boot and load times",
          image: "/ssd.jpg",
        },
        {
          title: "External Drives",
          description:
            "Portable storage solutions with plug-and-play convenience",
          image: "/external-drive.jpg",
        },
        {
          title: "Enterprise Storage",
          description: "High-capacity drives for servers and data centers",
          image: "/enterprise-storage.jpg",
        },
      ],
    },
  },
  {
    id: 2,
    concern: "Do you provide different types of RAM?",
    answerType: "cards",
    answer: {
      title: "RAM Categories We Offer:",
      description:
        "We supply high-quality memory modules to improve performance for laptops, desktops, and servers.",
      cards: [
        {
          title: "DDR3 RAM",
          description: "Affordable option for older systems",
          image: "/ddr3.jpg",
        },
        {
          title: "DDR4 RAM",
          description: "Most common memory type for current systems",
          image: "/ddr4.jpg",
        },
        {
          title: "DDR5 RAM",
          description:
            "Next-gen performance for gaming and high-end workstations",
          image: "/ddr5.jpg",
        },
        {
          title: "Server RAM (ECC)",
          description: "Reliable memory modules for enterprise systems",
          image: "/server-ram.jpg",
        },
      ],
    },
  },
  {
    id: 3,
    concern: "What graphics cards are available?",
    answerType: "cards",
    answer: {
      title: "Graphics Card Options:",
      description:
        "We deliver powerful GPUs suitable for gamers, designers, and businesses.",
      cards: [
        {
          title: "NVIDIA GeForce",
          description: "Perfect for gaming and creative professionals",
          image: "/nvidia-geforce.jpg",
        },
        {
          title: "NVIDIA Quadro",
          description: "Workstation-grade GPUs for 3D, CAD, and rendering",
          image: "/nvidia-quadro.jpg",
        },
        {
          title: "AMD Radeon",
          description: "High-performance graphics for gaming and multimedia",
          image: "/amd-radeon.jpg",
        },
        {
          title: "Enterprise GPUs",
          description: "Data science and AI acceleration cards",
          image: "/enterprise-gpu.jpg",
        },
      ],
    },
  },
  {
    id: 4,
    concern: "Do you provide warranty and support?",
    answerType: "text",
    answer: {
      title: "Warranty & Support",
      content: [
        "All hard disks, RAM, and graphics cards are sourced from authorized distributors with genuine warranties.",
        "We provide installation, setup, and troubleshooting support.",
        "Extended warranty and service contracts are available for business clients.",
      ],
    },
  },
];

export function ComponentsMainContent() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % concernsData.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const currentConcern = concernsData[currentIndex];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold mb-6 text-balance">
              Addressing Your Component Concerns
            </h2>
            <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Whether it’s Hard Disks, RAM, or Graphics Cards, we understand
              your concerns about performance, compatibility, and reliability.
              That’s why Al-Afdhal Trading provides only genuine products, with
              warranty and expert support.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Concerns */}
            <div className="space-y-6 flex flex-col justify-start lg:justify-center pt-8 lg:pt-16">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`concern-${currentIndex}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-2xl font-bold text-primary mb-6">
                      User Concern:
                    </h3>
                    <p className="text-xl font-semibold text-gray-800 leading-relaxed mb-8">
                      "{currentConcern.concern}"
                    </p>
                  </div>

                  <div className="pt-6">
                    <Button className="bg-[#00648f] hover:bg-[#1a749b] text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                      Contact Us
                    </Button>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex space-x-2 pt-4">
                {concernsData.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentIndex ? "bg-[#00648f]" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right Column - Answers */}
            <div className="min-h-[500px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`answer-${currentIndex}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                  className="h-full"
                >
                  {currentConcern.answerType === "cards" ? (
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-xl font-bold text-primary mb-4">
                          {currentConcern.answer.title}
                        </h4>
                        <p className="text-muted-foreground leading-relaxed mb-6">
                          {currentConcern.answer.description}
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        {currentConcern.answer.cards?.map((card, index) => (
                          <Card
                            key={index}
                            className="group hover:shadow-lg transition-all duration-300 border border-gray-200"
                          >
                            <CardContent className="p-4 text-center space-y-3">
                              <div className="w-full h-24 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
                                <img
                                  src={card.image || "/placeholder.svg"}
                                  alt={card.title}
                                  className="w-full h-full object-contain"
                                />
                              </div>
                              <div>
                                <h5 className="font-bold text-sm text-gray-800 mb-1">
                                  {card.title}
                                </h5>
                                <p className="text-xs text-muted-foreground leading-relaxed">
                                  {card.description}
                                </p>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <h4 className="text-xl font-bold text-primary mb-4">
                        {currentConcern.answer.title}
                      </h4>
                      <div className="space-y-4">
                        {currentConcern.answer.content?.map(
                          (paragraph, index) => (
                            <p
                              key={index}
                              className="text-muted-foreground leading-relaxed"
                            >
                              {paragraph}
                            </p>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
