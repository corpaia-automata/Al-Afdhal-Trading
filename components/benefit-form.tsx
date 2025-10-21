"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";

export default function FreeConsultationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/sendquote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          subject: "Free Consultation Request",
        }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success("✅ Consultation request submitted successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          service: "",
          message: "",
        });
      } else {
        toast.error(`❌ Failed to send message: ${data.error}`);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error(
        "⚠️ An unexpected error occurred while sending your request."
      );
    }
  };

  return (
    <div className="flex-1 bg-white shadow-xl rounded-2xl p-8 sm:p-10 flex flex-col justify-center mt-10 lg:mt-0 max-w-3xl mx-auto">
      <h3 className="text-3xl sm:text-4xl font-bold mb-6 text-left text-gray-900">
        Get Your Free Consultation
      </h3>
      <p className="text-left text-gray-600 mb-6 max-w-xl mx-auto">
        Discover how Al-Afdhal can make your experience with personalized
        guidance and expert solutions tailored just for you. Take the first step
        toward smarter choices today.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="border border-gray-300 rounded-lg px-4 py-3 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none transition text-gray-700 text-base"
            required
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="border border-gray-300 rounded-lg px-4 py-3 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none transition text-gray-700 text-base"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            className="border border-gray-300 rounded-lg px-4 py-3 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none transition text-gray-700 text-base"
            required
          />
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Company Name"
            className="border border-gray-300 rounded-lg px-4 py-3 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none transition text-gray-700 text-base"
          />
        </div>

        <input
          type="text"
          name="service"
          value={formData.service}
          onChange={handleChange}
          placeholder="Service Type"
          className="border border-gray-300 rounded-lg px-4 py-3 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none transition text-gray-700 text-base"
        />

        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Your Message"
          rows={4}
          className="border border-gray-300 rounded-lg px-4 py-3 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none transition text-gray-700 text-base"
        />

        <button
          type="submit"
          className="w-full bg-[#1774b3] hover:bg-[#105c8f] text-white font-semibold py-3 sm:py-4 rounded-lg transition text-lg"
        >
          Get Consultation
        </button>
      </form>
    </div>
  );
}
