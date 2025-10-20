'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  onClose();


  try {
    const res = await fetch('/api/sendquote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (data.success) {
      toast.success("The Quote submitted successfully");
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
      onClose();
    } else {
      alert(`❌ Failed to send message: ${data.error}`);
    }
  } catch (error) {
    console.error('Error sending mail:', error);
    alert('⚠️ An unexpected error occurred while sending your request.');
  }
};


  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center "
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose} // 👈 closes modal on background click
        >
          <motion.div
            className="bg-white max-w-3xl rounded-xl shadow-2xl overflow-hidden p-2 py-7"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()} // 👈 prevents modal click from closing it

          >
            {/* Header */}
            <div className="flex justify-between items-center text-black px-6 ">
              <h2 className="text-4xl font-bold mb-2">
                GET <span className="text-[#065987]">A QUOTE</span>
              </h2>
              <button onClick={onClose}>
                <X className=" hover:text-red-500 transition" />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 ">
              <p className="text-gray-700 mb-4  ">
                Greetings! Kindly complete the form, and our sales specialists will contact you within 24 hours. 
                We are excited to have a conversation with you about your requirements and examine possible options.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Row 1: Name + Company */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    onChange={handleChange}
                    className="w-full border text-black border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                  />
                  <input
                    type="text"
                    name="company"
                    placeholder="Company Name"
                    onChange={handleChange}
                    className="w-full border text-black border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                  />
                </div>

                {/* Row 2: Email + Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    onChange={handleChange}
                    className="w-full border text-black border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Contact Number"
                    onChange={handleChange}
                    className="w-full border text-black border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                  />
                </div>

                {/* Row 3: Subject */}
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  onChange={handleChange}
                  className="w-full border text-black border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                />

                {/* Row 4: Message */}
                <textarea
                  name="message"
                  placeholder="Type Message"
                  rows={4}
                  onChange={handleChange}
                  className="w-full border text-black border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                />

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-red-600 text-white font-semibold py-2 rounded-md hover:bg-red-700 transition"
                >
                  Submit
                </button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
