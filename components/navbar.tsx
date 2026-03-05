"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Phone, Mail } from "lucide-react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

// import BookingModal from "./book-modal";
import { usePathname } from "next/navigation";

import dynamic from "next/dynamic";

const SearchBar = dynamic(() => import("./searchbar"), {
  ssr: false,
});

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/help", label: "Help Center" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pathname = usePathname();
  // useEffect(() => {
  //   const handleScroll = () => {
      useEffect(() => {
        const timer = setTimeout(() => {
          const handleScroll = () => {
            const currentScroll = window.scrollY;

            // Get the section you want to block navbar pop-up
            const blockedSection = document.getElementById("no-navbar-toggle");
            const sectionTop = blockedSection?.offsetTop || 0;
            const sectionBottom = sectionTop + (blockedSection?.offsetHeight || 0);

            const isInBlockedSection =
              currentScroll >= sectionTop && currentScroll <= sectionBottom;

            if (!isInBlockedSection) {
              // Normal scroll logic outside blocked section
              if (currentScroll > lastScroll && currentScroll > 50) {
                setVisible(false);
              } else {
                setVisible(true);
              }
            }

            setLastScroll(currentScroll);
          };

        //   window.addEventListener("scroll", handleScroll);
        //   return () => window.removeEventListener("scroll", handleScroll);
        // }, [lastScroll]);
        window.addEventListener("scroll", handleScroll);
        }, 1000);

          return () => clearTimeout(timer);
        }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* 🔹 Top Bar (White Background) */}
      <div className="bg-white text-gray-700 text-sm border-b">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2">
          {/* Logo - centered on mobile, left on md+ */}
          <Link
            href="/"
            className="flex-1 flex justify-center md:justify-start items-center"
          >

<Image
  src="/al-afdhal-logo.png"
  alt="Al Afdhal Logo"
  width={140}
  height={48}
  priority
/>
          </Link>

          {/* Special Offers - hidden on mobile */}
          {/* <div className="hidden md:flex items-center gap-4 bg-yellow-400 text-red-700 font-semibold px-4 py-1 rounded text-xs animate-pulse mr-44">
            <span>Special OFFERS RIGHT NOW →</span>
          </div> */}

          {/* Contact Info - hidden on mobile */}
          <div className="hidden md:flex items-center gap-6">
            {/* Social Icons */}
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/alafdhal.qa/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-400"
              >
                <FaInstagram />
              </a>
              <a
                href="https://x.com/afdhal_qa"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-400"
              >
                <FaTwitter />
              </a>
              <a
                href="https://www.linkedin.com/company/al-afdhal-trading-company"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-400"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=100075857293471#"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-400"
              >
                <FaFacebookF />
              </a>
            </div>

            {/* Phone */}
            <a
              href="tel:+97450164440"
              className="flex items-center gap-2 hover:text-[#167cb8]"
            >
              <Phone size={16} className="text-red-500" /> +974 5016 4440
            </a>

            {/* Email */}
            <a
              href="mailto:sales@afdhalqatar.com"
              className="flex items-center gap-2 hover:text-[#167cb8]"
            >
              <Mail size={16} className="text-red-500" /> sales@afdhalqatar.com
            </a>
          </div>
        </div>
      </div>

      {/* 🔹 Main Navbar (Blue Background) */}
      <div className="bg-[#0e5782] ">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-center gap-8 h-14 md:h-16]">
            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {links.map((l) => {
                const isActive = pathname === l.href;
                return (
                  <Link
                    key={l.label}
                    href={l.href}
                    className={`
              relative text-sm text-white transition-colors
              hover:text-[#8bbedc]
              after:absolute after:-bottom-1 after:left-0 after:h-[2px] 
              after:bg-[#a5cee7] after:transition-all after:duration-300
              ${isActive ? "after:w-full" : "after:w-0"}
              hover:after:w-full
            `}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </nav>

            {/* Book a Service Button - Hidden on Tablets */}
            <div className="hidden lg:block">
              <a
                href="/contact"
                className="rounded-full bg-white px-5 py-2 text-[#167cb8] text-sm font-medium shadow-sm hover:bg-gray-100 transition-colors"
              >
                Book Now
              </a>
            </div>

            {/* SearchBar stays visible on tablet */}
            <div className="ml-2">
              <SearchBar />
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border text-white"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-6 w-9" /> : <Menu className="h-7 w-9" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t bg-[#0e5782]">
          <div className="px-6 py-4 flex flex-col gap-2">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-center text-sm text-white hover:bg-[#1e5f85]"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="/contact"
              className="mt-2 rounded-full bg-white px-4 py-2 text-center text-[#167cb8] text-sm font-medium hover:bg-gray-100 transition-colors"
            >
              Book Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
