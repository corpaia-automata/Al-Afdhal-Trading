import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;

      if (scrollPercent > 20) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!showButton) return null;

  return (
    <div
      className="fixed bottom-12 right-6 z-50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Tooltip Bubble */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1 : 0.8,
        }}
        transition={{ duration: 0.2 }}
        className="absolute -top-10 right-11 bg-white border-green-400 text-black text-sm font-medium px-4 py-1 rounded-full shadow-md whitespace-nowrap flex items-center before:content-[''] before:absolute before:-right-2 before:top-1/2 before:w-2 before:h-2 before:bg-white before:rotate-45 z-10"
      >
        Need help?
      </motion.div>

      {/* WhatsApp Button */}
      <motion.a
        href="https://wa.me/+97450164440"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-center w-16 h-16 bg-green-500 rounded-full text-white shadow-lg hover:bg-green-600 transition-transform transform hover:scale-110"
      >
        <FaWhatsapp size={45} color="white" />
      </motion.a>
    </div>
  );
};

export default WhatsAppButton;
