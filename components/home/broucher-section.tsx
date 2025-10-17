"use client";

import Image from "next/image";
import Link from "next/link";

export default function BrochureSection() {
  return (
    <section className="relative py-20 px-6 md:px-12 lg:px-24 bg-black text-white overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gray-900 z-0"></div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto gap-12">
        {/* Left Side: Logo */}
        <div className="flex-shrink-0 w-full md:w-1/3 flex justify-center md:justify-start">
          <Image
            src="/al-afdhal-logo.png"
            alt="Al Afdhal Trading Co WLL Logo"
            width={300}
            height={100}
            className="object-contain"
            loading="lazy"
          />
        </div>

        {/* Right Side: Text & CTA */}
        <div className="w-full md:w-2/3 text-center md:text-center">
          <p className="text-lg md:text-xl lg:text-2xl font-light leading-relaxed mb-8 text-gray-100">
            All our products and services,
            <br />
            simplified in one brochure. Download
            <br />
            and keep it handy.
          </p>

          {/* Download button with link */}
          <Link
            href="/broucher.pdf"
            download
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download brochure"
            className="inline-block px-8 py-3 bg-white text-black font-semibold rounded-full shadow-md 
             hover:bg-gray-200 hover:scale-105 
             focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white 
             transition-all duration-300 ease-in-out"
          >
            Download
          </Link>
        </div>
      </div>
    </section>
  );
}
