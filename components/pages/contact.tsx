"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import WhatsAppButton from "../home/whatsapp.btn";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  setSuccess(false);

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await response.json();

    if (data.success) {
      setForm({ name: "", email: "", subject: "", message: "" });
      setSuccess(true);
      toast("The form submitted successfully")
    } else {
      alert("Failed to send message. Please try again.");
    }
  } catch (err) {
    console.error(err);
    alert("An error occurred. Please try again.");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen py-40 px-6 md:px-20 overflow-x-hidden">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Contact  Us
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Reach out with any inquiries, we’re here to help.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-xl shadow-md space-y-4"
          >
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </motion.form>
          <WhatsAppButton />
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-white p-8 rounded-xl shadow-md space-y-4 break-words">
              <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
              <p className="flex items-center gap-3 text-gray-700 break-words">
                <MapPin className="text-blue-600 shrink-0" />
                <a
                  href="https://www.google.com/maps/place/Al+Afdhal+Trading+Co+WLL/@25.2835991,51.5252499,17z/data=!3m1!4b1!4m6!3m5!1s0x3e45db3fb8efffff:0xff101309ba2b7bfc!8m2!3d25.2835991!4d51.5278248!16s%2Fg%2F11c2nhgpmc?entry=ttu&g_ep=EgoyMDI1MTAwNC4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Masafi Street, Musheireb, Doha, Qatar, P.O. Box 31810
                </a>
              </p>

              <p className="flex items-center gap-3 text-gray-700 break-words">
                <Phone className="text-blue-600 shrink-0" />
                <a href="tel:+44154150" className="hover:underline">
                  Tel: +974 5016 4440
                </a>
              </p>

              <p className="flex items-center gap-3 text-gray-700 break-words">
                <Mail className="text-blue-600 shrink-0" />
                sales@afdhalqatar.com
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <h2 className="text-2xl font-bold mb-4">Find Us</h2>
              <div className="w-full h-64 bg-gray-200 rounded-lg overflow-hidden">
                <iframe
                  title="Al-Afdhal Location"
                  src="https://maps.google.com/maps?q=Masafi%20Street,%20Doha,%20Qatar&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0 block"
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
