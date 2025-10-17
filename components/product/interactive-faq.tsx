"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";

const problems = [
  {
    id: 1,
    title: "Network Infrastructure Setup",
    description: "Complete network design and implementation",
    solution: {
      title: "Enterprise Network Solutions",
      description:
        "We design and implement robust network infrastructures tailored to your business needs. Our solutions include secure wireless networks, fiber optic installations, and scalable architectures that grow with your business.",
      features: [
        "Wireless Network Monitoring",
        "Scalable Architecture",
        "Security Integration",
        "Performance Optimization",
      ],
      icon: "🌐",
    },
  },
  {
    id: 2,
    title: "Cloud Migration Services",
    description: "Seamless transition to cloud platforms",
    solution: {
      title: "Cloud Transformation",
      description:
        "Migrate your business to the cloud with zero downtime. We handle everything from data migration to application modernization, ensuring your team can work from anywhere securely.",
      features: [
        "Zero Downtime Migration",
        "Multi-Cloud Support",
        "Cost Optimization",
        "Security Compliance",
      ],
      icon: "☁️",
    },
  },
  {
    id: 3,
    title: "Cybersecurity Solutions",
    description: "Comprehensive security implementation",
    solution: {
      title: "Advanced Security Protection",
      description:
        "Protect your business with enterprise-grade cybersecurity solutions. From threat detection to employee training, we create multiple layers of defense against cyber attacks.",
      features: [
        "Real-time Threat Detection",
        "Employee Security Training",
        "Compliance Management",
        "Incident Response",
      ],
      icon: "🔒",
    },
  },
  {
    id: 4,
    title: "Data Recovery & Backup",
    description: "Reliable data protection strategies",
    solution: {
      title: "Business Continuity Solutions",
      description:
        "Never lose critical business data again. Our automated backup solutions and disaster recovery plans ensure your business can continue operating even in the worst-case scenarios.",
      features: [
        "Automated Daily Backups",
        "Disaster Recovery Planning",
        "Quick Data Restoration",
        "Compliance Ready",
      ],
      icon: "💾",
    },
  },
  {
    id: 5,
    title: "Digital Transformation",
    description: "Modernize your business processes",
    solution: {
      title: "Complete Digital Overhaul",
      description:
        "Transform your business with modern digital solutions. We help you automate processes, improve efficiency, and create better customer experiences through technology.",
      features: [
        "Process Automation",
        "Customer Experience",
        "Analytics & Insights",
        "Mobile Solutions",
      ],
      icon: "🚀",
    },
  },
];

export function InteractiveFaqSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const rightSectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (rightSectionRef.current) {
        const rect = rightSectionRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const elementTop = rect.top;
        const elementHeight = rect.height;

        // Calculate scroll progress when element is in view
        if (elementTop < windowHeight && elementTop + elementHeight > 0) {
          const visibleHeight = Math.min(
            windowHeight - elementTop,
            elementHeight
          );
          const progress = Math.max(
            0,
            Math.min(1, visibleHeight / elementHeight)
          );
          setScrollProgress(progress);

          // Change active index based on scroll progress
          const newIndex = Math.floor(progress * problems.length);
          if (newIndex !== activeIndex && newIndex < problems.length) {
            setActiveIndex(newIndex);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial call
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeIndex]);

  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(() => {
        setIsAnimating(true);
        setTimeout(() => {
          setActiveIndex((prev) => (prev + 1) % problems.length);
          setIsAnimating(false);
        }, 150);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isHovered]);

  const handleMouseEnter = (index: number) => {
    if (index !== activeIndex) {
      setIsAnimating(true);
      setTimeout(() => {
        setActiveIndex(index);
        setIsAnimating(false);
      }, 150);
    }
    setIsHovered(true);
  };

  const activeSolution = problems[activeIndex].solution;

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Common Questions We Solve
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our expert team addresses the most challenging IT problems that
            businesses face today
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Section - Problems (unchanged) */}
          <div className="space-y-4">
            {problems.map((problem, index) => (
              <div
                key={problem.id}
                className={`p-6 rounded-lg cursor-pointer transition-all duration-300 ${
                  activeIndex === index
                    ? "bg-primary text-primary-foreground shadow-lg scale-105"
                    : "bg-white hover:bg-primary/5 hover:shadow-md"
                }`}
                onMouseEnter={() => handleMouseEnter(index)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-3 h-3 rounded-full mt-2 transition-colors ${
                      activeIndex === index
                        ? "bg-primary-foreground"
                        : "bg-primary"
                    }`}
                  ></div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg mb-2">
                      {problem.title}
                    </h4>
                    <p
                      className={`text-sm transition-colors ${
                        activeIndex === index
                          ? "text-primary-foreground/90"
                          : "text-muted-foreground"
                      }`}
                    >
                      {problem.description}
                    </p>
                  </div>
                  <div
                    className={`text-2xl transition-transform duration-300 ${
                      activeIndex === index ? "scale-110" : ""
                    }`}
                  >
                    {problem.solution.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Section - Solution Cards with scroll animations */}
          <div
            ref={rightSectionRef}
            className="lg:sticky lg:top-8 relative overflow-hidden"
            style={{ minHeight: "600px" }}
          >
            <div className="relative">
              <Card
                className={`bg-white shadow-xl border-0 overflow-hidden transition-all duration-500 ease-out transform ${
                  isAnimating
                    ? "translate-y-8 opacity-0 scale-95"
                    : "translate-y-0 opacity-100 scale-100"
                }`}
                style={{
                  animation: isAnimating
                    ? "slideOutUp 0.3s ease-in forwards"
                    : "slideInUp 0.5s ease-out forwards",
                }}
              >
                <CardContent className="p-0">
                  <div className="bg-gradient-to-r from-primary to-blue-600 p-8 text-primary-foreground">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="text-4xl animate-bounce">
                        {activeSolution.icon}
                      </div>
                      <h3 className="text-2xl font-bold">
                        {activeSolution.title}
                      </h3>
                    </div>
                    <p className="text-primary-foreground/90 leading-relaxed">
                      {activeSolution.description}
                    </p>
                  </div>

                  <div className="p-8">
                    <h4 className="font-semibold text-lg mb-4 text-gray-900">
                      Key Features:
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {activeSolution.features.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 animate-fadeInUp"
                          style={{ animationDelay: `${index * 0.1}s` }}
                        >
                          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                          <span className="text-sm text-gray-700">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          Solution {activeIndex + 1} of {problems.length}
                        </span>
                        <div className="flex gap-2">
                          {problems.map((_, index) => (
                            <div
                              key={index}
                              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                activeIndex === index
                                  ? "bg-primary scale-125"
                                  : "bg-gray-300"
                              }`}
                            ></div>
                          ))}
                        </div>
                      </div>
                      <div className="mt-4">
                        <div className="w-full bg-gray-200 rounded-full h-1">
                          <div
                            className="bg-primary h-1 rounded-full transition-all duration-300"
                            style={{ width: `${scrollProgress * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInUp {
          from {
            transform: translateY(30px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes slideOutUp {
          from {
            transform: translateY(0);
            opacity: 1;
          }
          to {
            transform: translateY(-30px);
            opacity: 0;
          }
        }

        @keyframes fadeInUp {
          from {
            transform: translateY(10px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
}
