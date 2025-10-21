"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const Preloader: React.FC = () => {
  const [showPreloader, setShowPreloader] = useState(false);

  useEffect(() => {
    // Check if preloader has already been shown in this session
    const hasLoaded = sessionStorage.getItem("preloaderShown");

    if (!hasLoaded) {
      setShowPreloader(true);

      const timer = setTimeout(() => {
        setShowPreloader(false);
        sessionStorage.setItem("preloaderShown", "true");
      }, 2500); // duration of your Lottie animation

      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence>
      {showPreloader && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 bg-white flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="w-32 h-32"
          >
            <DotLottieReact
              src="https://lottie.host/46308d2e-0fef-4d47-b403-32fc255cdb30/Te2LEO6f6G.lottie"
              loop
              autoplay
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
