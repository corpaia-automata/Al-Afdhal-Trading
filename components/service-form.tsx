"use client";

import { useState } from "react";
import { toast } from "react-hot-toast"; // optional but recommended

export default function ConsultationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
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
          subject: "Free Consultation Request", // optional custom field for clarity
        }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success(" Consultation request submitted successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",

        });
      } else {
        toast.error(` Failed to send message: ${data.error}`);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error(
        "⚠️ An unexpected error occurred while sending your request."
      );
    }
  };

  return (
    <div className="bg-white rounded-xl p-8 md:p-4 shadow-xl max-w-md mx-auto md:mx-20 order-2 lg:order-2">
      <h3 className="text-2xl font-bold text-gray-900 text-left">
        Request a Free Consultation
      </h3>
      <p className="text-gray-600 mb-6 text-left text-sm">
        Share your requirements and our specialists will provide the best
        solution for your needs.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your Name"
          className="w-full border border-gray-300 text-gray-900 placeholder-gray-400 rounded-md px-4 py-3 focus:ring-2 focus:ring-[#1774b3] focus:border-transparent transition"
          required
        />
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email Address"
          className="w-full border border-gray-300 text-gray-900 placeholder-gray-400 rounded-md px-4 py-3 focus:ring-2 focus:ring-[#1774b3] focus:border-transparent transition"
          required
        />
        <input
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone Number"
          className="w-full border border-gray-300 text-gray-900 placeholder-gray-400 rounded-md px-4 py-3 focus:ring-2 focus:ring-[#1774b3] focus:border-transparent transition"
          required
        />
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Message / Requirements"
          className="w-full border border-gray-300 text-gray-900 placeholder-gray-400 rounded-md px-4 py-3 focus:ring-2 focus:ring-[#1774b3] focus:border-transparent transition resize-none h-24"
        />
        <button
          type="submit"
          className="w-full bg-[#1774b3] text-white font-semibold rounded-md py-3 hover:bg-[#135d91] transition"
        >
          Submit Request
        </button>
      </form>
    </div>
  );
}
