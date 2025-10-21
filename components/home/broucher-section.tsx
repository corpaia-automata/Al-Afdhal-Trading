"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import toast, { Toaster } from "react-hot-toast";

export default function BrochureSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasDownloaded, setHasDownloaded] = useState(false);

  useEffect(() => {
    // Check if user already downloaded brochure
    const downloaded = localStorage.getItem("brochureLead");
    if (downloaded === "true") setHasDownloaded(true);
  }, []);

  const triggerDownload = () => {
    const link = document.createElement("a");
    link.href = "/broucher.pdf"; // Replace with your brochure path
    link.download = "broucher.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // const handleDownloadClick = () => {
  //   // If already submitted lead, allow direct download
  //   if (hasDownloaded) {
  //     triggerDownload();
  //     toast.success("Your download has started!");
  //   } else {
  //     setIsModalOpen(true);
  //   }
  // };
  const handleDownloadClick = () => {
  setIsModalOpen(true);
};



const handleFormSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  // Get form data
  const form = e.target as HTMLFormElement;
  const formData = {
    name: (form.name as HTMLInputElement).value,
    email: (form.email as HTMLInputElement).value,
    message: (form.message as HTMLTextAreaElement).value,
  };

  // Close modal and trigger download immediately
  setIsModalOpen(false);

  const link = document.createElement("a");
  link.href = "/broucher.pdf";
  link.download = "broucher.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Send lead via email asynchronously
  try {
    const res = await fetch("/api/sendbrochure", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (data.success) {
      toast.success("Brochure downloaded & lead sent successfully!");
    } else {
      toast.error(`Lead submission failed: ${data.error}`);
    }
  } catch (error) {
    console.error(error);
    toast.error("An unexpected error occurred while sending the lead.");
  }

  // Optionally, save in localStorage to prevent duplicate downloads
  localStorage.setItem("brochureLead", "true");
};



  return (
    <section className="relative py-20 px-6 md:px-12 lg:px-24 bg-black text-white overflow-hidden">
      <Toaster position="top-right" reverseOrder={false} />
      <div className="absolute inset-0 bg-gray-900 z-0"></div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto gap-12">
        {/* Logo */}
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

        {/* Description & Button */}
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
            Download Brochure
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50"
                  onClick={() => setIsModalOpen(false)} // close when clicking outside
>
          <div className="bg-white rounded-xl p-8 max-w-xl w-full relative shadow-lg"
                      onClick={(e) => e.stopPropagation()} // prevent close when clicking inside
>
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-7 right-7 text-gray-600 hover:text-gray-900 font-bold text-4xl"
            >
              &times;
            </button>
            <h2 className="text-3xl font-semibold mb-3 text-black">
              Fill this form to download
            </h2>
            <p className="mb-4 text-md md:text-md lg:text-lg font-light leading-relaxed text-gray-800">
              Discover all of Al-Afdhal’s premium products and services in one
              convenient brochure.
            </p>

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
              <textarea
                name="message"
                placeholder="Message (optional)"
                className="p-3 border border-gray-300 rounded-md placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
              />
              <button 
                type="submit"
                className="px-6 py-3 bg-red-500 text-white rounded-full font-semibold hover:bg-gray-800 transition"
              >
                Submit & Download
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
