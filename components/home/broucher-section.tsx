"use client";

import { useState } from "react";
import Image from "next/image";

export default function BrochureSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleDownloadClick = () => {
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);

    const link = document.createElement("a");
    link.href = "/broucher.pdf";
    link.download = "broucher.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => setIsModalOpen(false), 1500);
  };

  return (
    <section className="relative py-20 px-6 md:px-12 lg:px-24 bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-gray-900 z-0"></div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto gap-12">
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

        <div className="w-full md:w-2/3 text-center md:text-center">
          <p className="text-lg md:text-xl lg:text-2xl font-light leading-relaxed mb-8 text-gray-100">
            Discover all of Al-Afdhal’s premium products and services in one
            convenient brochure.
          </p>

          <button
            onClick={handleDownloadClick}
            className="inline-block px-8 py-3 bg-white text-black font-semibold rounded-full shadow-md 
             hover:bg-gray-200 hover:scale-105 
             focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white 
             transition-all duration-300 ease-in-out"
          >
            Download
          </button>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="bg-white rounded-xl p-8 max-w-md w-full relative pointer-events-auto shadow-lg">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 font-bold text-xl"
            >
              &times;
            </button>

            {!formSubmitted ? (
              <>
                <h2 className="text-2xl font-semibold mb-4 text-black">
                  Fill this form to download
                </h2>
                <form
                  onSubmit={handleFormSubmit}
                  className="flex flex-col gap-4 text-black"
                >
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                    className="p-3 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    required
                    className="p-3 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
                  />
                  <input
                    type="text"
                    name="company"
                    placeholder="Company Name"
                    className="p-3 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    className="p-3 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition"
                  >
                    Submit
                  </button>
                </form>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-semibold mb-4 text-black">
                  Thank you!
                </h2>
                <p className="mb-6 text-gray-700">Your download has started.</p>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
