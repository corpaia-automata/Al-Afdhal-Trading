// components/Footer.tsx
import Image from "next/image";
import {
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaFacebookF,
  FaMapMarkerAlt,
  FaClock,
  FaPhoneAlt
} from "react-icons/fa";

export function Footer() {
  return (
    <footer className="relative text-white mt-16 lg:mt-20">
      {/* Qatar skyline image */}
      <div className="relative flex justify-center">
        <Image
          src="/images/qatar-black.png"
          alt="Qatar Skyline"
          width={1014}
          height={397}
          className="hidden lg:block rounded-xl w-full max-w-6xl mb-14"
          priority
        />
      </div>

      <div className="relative bg-black px-6 sm:px-12 md:px-24 pb-16 rounded-t-[60px] sm:rounded-t-[190px] md:rounded-t-[220px]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 -mt-10 sm:-mt-14 md:-mt-20">
          {/* LEFT COLUMN */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <Image
              src="/white-logo.png"
              alt="Al Afdhal Trading"
              width={240}
              height={120}
              className="mb-2 w-44 sm:w-52 md:w-64 h-auto py-10"
            />
            <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-md mb-4">
              Unsure about what’s right for you? Let’s clear it up with a free
              consultation.
            </p>

            <a href="tel:+97450164440" className="mb-6">
              <button className="px-6 sm:px-8 py-3 rounded-full border border-gray-400 text-sm sm:text-base md:text-lg hover:bg-white hover:text-black transition-all shadow-md">
                Schedule a Call
              </button>
            </a>

            <div className="flex gap-6 text-xl sm:text-2xl mb-6 lg:mb-0">
              <a
                href="https://www.instagram.com/alafdhal.qa/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-400 transition"
              >
                <FaInstagram />
              </a>
              <a
                href="https://x.com/afdhal_qa"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-400 transition"
              >
                <FaTwitter />
              </a>
              <a
                href="https://www.linkedin.com/company/al-afdhal-trading-company"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-400 transition"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=100075857293471#"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-400 transition"
              >
                <FaFacebookF />
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col justify-center space-y-8 text-center lg:text-left pt-10 lg:pt-2 lg:px-20">
            {/* Working Hours */}
            {/* Address */}
            <address className="text-gray-400 not-italic">
              <p className="text-sm sm:text-base md:text-lg">
                <a
                  href="https://www.google.com/maps/place/Al+Afdhal+Trading+Co+WLL/@25.2835991,51.5252499,17z/data=!3m1!4b1!4m6!3m5!1s0x3e45db3fb8efffff:0xff101309ba2b7bfc!8m2!3d25.2835991!4d51.5278248!16s%2Fg%2F11c2nhgpmc?entry=ttu&g_ep=EgoyMDI1MTAwNC4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Al Afdhal Trading Co W.L.L, Musheireb,
                  <br /> Sofitel Branch, Doha – Qatar
                </a>
              </p>
            </address>
            <div className="text-gray-400">
              <p className="text-sm sm:text-base md:text-lg font-medium mb-2">
                Sunday - Thursday: 08:00 AM - 09:00 PM
              </p>
            </div>


            {/* Contact Numbers */}
            <div className="text-gray-400">
              <p className="font-semibold text-sm sm:text-base md:text-lg mb-2">
                Contact Us:
              </p>
              <p className="text-sm sm:text-base md:text-lg">
                <a href="tel:+97450164440" className="hover:underline">
                  +974 5016 4440
                </a>
              </p>
              <p className="text-sm sm:text-base md:text-lg">
                <a href="tel:+97444154150" className="hover:underline">
                  +974 4415 4150
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center gap-6 sm:gap-8 mt-12 text-sm sm:text-base md:text-lg text-gray-400">
          <a href="/" className="hover:text-white transition">
            Home
          </a>
          <a href="/about" className="hover:text-white transition">
            About
          </a>
          <a href="/services" className="hover:text-white transition">
            Services
          </a>
          <a href="/terms" className="hover:text-white transition">
            Terms & Conditions
          </a>
          <a href="/help" className="hover:text-white transition">
            Help
          </a>
          <a href="/contact" className="hover:text-white transition">
            Contact
          </a>
        </nav>

        {/* Copyright */}
        <p className="mt-7 text-xs sm:text-sm md:text-base text-gray-500 text-center">
          © 2025 Al Afdhal Trading, All Rights Reserved. Designed by{" "}
          <a
            href="https://www.corpaia.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Corpaia
          </a>
        </p>
      </div>
    </footer>
  );
}
