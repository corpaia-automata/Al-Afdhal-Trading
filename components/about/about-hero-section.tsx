"use client";

import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <header className="relative h-screen shadow-md mb-12 overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/hero-video.mp4"
        autoPlay
        loop
        muted
        playsInline
      ></video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Foreground Content with Animation */}
      <div className="relative flex flex-col items-center justify-center h-full text-center px-6 z-10">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0, scale: [1, 1.05, 1] }}
          transition={{
            duration: 1,
            ease: "easeOut",
            scale: {
              repeat: Infinity,
              repeatType: "mirror",
              duration: 2,
              delay: 1,
            },
          }}
          className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg"
        >
          About Us
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0, scale: [1, 1.02, 1] }}
          transition={{
            duration: 1,
            delay: 0.4,
            ease: "easeOut",
            scale: {
              repeat: Infinity,
              repeatType: "mirror",
              duration: 3,
              delay: 2,
            },
          }}
          className="mt-8 text-gray-200 text-lg md:text-xl max-w-2xl drop-shadow-md"
        >
          Every step of our journey has been guided by our mission to make
          technology accessible and dependable for all our customers
        </motion.p>

        {/* Scroll Down Arrow */}
        <motion.div
          className="absolute bottom-8 text-white text-3xl animate-bounce"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          ↓
        </motion.div>
      </div>
    </header>
  );
}
