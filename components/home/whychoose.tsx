"use client";

import { Headphones, Wrench, Cpu, Settings, Truck } from "lucide-react";

export default function WhyChoose() {
  return (
    <div className="relative bg-[#0076ba] text-white flex flex-col md:flex-row items-center md:items-start justify-between px-6 md:px-16 py-12">
      {/* Left Content */}
      <div className="max-w-lg relative z-10">
        <p className="uppercase text-xs font-semibold mb-2 tracking-widest text-white/80">
          Why Choose Al Afdhal
        </p>
        <h3 className="text-2xl md:text-3xl font-bold leading-snug mb-4">
          Trusted Partner for <br />
          IT Products & Repairs
        </h3>
        <p className="text-white/90 text-sm md:text-base mb-6 leading-relaxed">
          We understand that when your devices stop working, your work stops
          too. That’s why we provide fast, reliable, and expert repair, rental
          services, and IT products designed to keep your business moving
          without delays. With genuine parts, skilled technicians, and trusted
          delivery, we ensure peace of mind every step of the way.
        </p>
        <a
          href="#contact"
          className="inline-block rounded-full bg-red-600 px-6 py-3 text-sm font-semibold shadow hover:bg-red-700 transition-colors"
        >
          Contact Us
        </a>
      </div>

      {/* Curved Arrow */}
      <div className="hidden md:block absolute  top-1/2 left-2/5 -translate-x-1/2 -translate-y-1/2 z-0">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 400 200"
          className="w-80 h-44 text-white/90"
        >
          {/* Curved Path */}
          <path
            d="M10,150 C120,40 280,60 360,100"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeDasharray="6 8"
            className="animate-dash"
          />
          {/* Arrowhead */}
          <polygon points="348,78 340,114 380,100" fill="currentColor" />
        </svg>
      </div>

      {/* Right Feature List */}
      <div className="flex flex-col gap-4 mt-8 md:mt-0 md:ml-12 w-full md:w-1/2 relative z-10">
        <div className="flex items-center gap-4 bg-white text-gray-900 rounded-lg px-5 py-4 shadow-md">
          <Wrench className="text-blue-600 w-6 h-6 flex-shrink-0" />
          <span className="text-sm md:text-base font-medium">
            Expert service team with years of experience
          </span>
        </div>
        <div className="flex items-center gap-4 bg-white text-gray-900 rounded-lg px-5 py-4 shadow-md">
          <Settings className="text-blue-600 w-6 h-6 flex-shrink-0" />
          <span className="text-sm md:text-base font-medium">
            Hassle-free repair process you can trust
          </span>
        </div>
        <div className="flex items-center gap-4 bg-white text-gray-900 rounded-lg px-5 py-4 shadow-md">
          <Headphones className="text-blue-600 w-6 h-6 flex-shrink-0" />
          <span className="text-sm md:text-base font-medium">
            Professional care for every device
          </span>
        </div>
        <div className="flex items-center gap-4 bg-white text-gray-900 rounded-lg px-5 py-4 shadow-md">
          <Cpu className="text-blue-600 w-6 h-6 flex-shrink-0" />
          <span className="text-sm md:text-base font-medium">
            Genuine parts for lasting performance
          </span>
        </div>

        <div className="flex items-center gap-4 bg-white text-gray-900 rounded-lg px-5 py-4 shadow-md">
          <Truck className="text-blue-600 w-6 h-6 flex-shrink-0" />
          <span className="text-sm md:text-base font-medium">
            Timely delivery & doorstep service
          </span>
        </div>
      </div>

      {/* Arrow Dash Animation */}
      <style jsx>{`
        .animate-dash {
          stroke-dasharray: 6 8;
          stroke-dashoffset: 0;
          animation: dashmove 3s linear infinite;
        }
        @keyframes dashmove {
          to {
            stroke-dashoffset: -14;
          }
        }
      `}</style>
    </div>
  );
}
