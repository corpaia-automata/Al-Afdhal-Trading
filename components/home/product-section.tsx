"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
export default function ProductSection() {
  const products = [
    {
      title: "Printer",
      desc: "Business-grade printers from top brands, supplied in bulk for offices and enterprises across Qatar.",
      img: "/images/printer.png",
      slug: "printer",
    },
    {
      title: "Photocopier",
      desc: "High-volume photocopiers for business use, available for bulk supply with full service support.",
      img: "/images/photocopier.png",
      slug: "photocopier",
    },
    {
      title: "Toners & Inks",
      desc: "Compatible toners and inks for all major brands, wholesale supply for companies and resellers.",
      img: "/images/toner.png",
      slug: "toners-inks",
    },
    {
      title: "Computers",
      desc: "Reliable desktop computers for corporate and IT setups, delivered in bulk orders.",
      img: "/images/computer.png",
      slug: "computer-accessories", // closest match
    },
    {
      title: "Laptops",
      desc: "Latest laptops for business and education, supplied in bulk with warranty support.",
      img: "/images/laptop.png",
      slug: "laptop",
    },
    {
      title: "Scanners",
      desc: "Professional document scanners for offices and institutions, available for wholesale orders.",
      img: "/images/scanner.png",
      slug: "scanners",
    },
    {
      title: "Money Counting Machine",
      desc: "Bulk supply money counting machines with counterfeit detection for businesses.",
      img: "/images/money-counter.png",
      slug: "scanners", // same slug as above since they are combined in your dataset
    },
    {
      title: "Routers & Switches",
      desc: "High-speed routers and switches for enterprise networking, available in bulk for IT setups.",
      img: "/images/router.png",
      slug: "routers-switches",
    },
  ];

  return (
    <section className="w-full bg-white py-12 px-6 md:px-16">
      {/* Section Heading */}
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center mb-4"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        Trusted IT Wholesale/Retail Supplier in Qatar
      </motion.h2>

      <motion.p
        className="text-base md:text-lg text-gray-600 mb-12 max-w-5xl mx-auto text-center leading-relaxed"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true, amount: 0.5 }}
      >
      With over 3 decades of industry experience, Al Afdhal delivers IT wholesale and retail products from leading global brands, backed by a strong commitment to reliability and value. We supply high-quality IT products in both wholesale and retail volumes. With doorstep delivery, free installation, transparent pricing, and dedicated after-sales support, we make it easy for businesses to get the right products without complications.
      </motion.p>

      <div className="flex flex-col lg:flex-row gap-6 items-stretch">
        {/* Left Featured Section */}
        <motion.div
          className="lg:w-1/3 border rounded-lg p-5 flex flex-col text-center shadow"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          {/* Heading first */}
          <h3 className="font-semibold text-2xl text-gray-800 mb-4 mt-3">
            Qatar's Leading IT Products Wholesaler
          </h3>

          {/* Image wrapper */}
          <div className="flex justify-center items-center h-[220px] overflow-hidden mb-6">
            <Image
              src="/images/all-products3.webp"
              alt="Qatar's Leading IT Products Wholesaler"
              width={350}
              height={200}
              className="object-contain"
            />
          </div>

          {/* Description */}
          <p className="text-gray-600 mb-6 mt-6">
            From desktops to servers, printers to UPS, we stock all top brands
            and models. We handle bulk orders, custom requirements, and provide
            full support to keep your business running. With quick delivery,
            reliable service, and expert guidance, we make technology supply
            simple and hassle-free.
          </p>

          {/* Buttons pinned at bottom */}
          <div className="flex gap-4 mt-auto justify-center">
            <Link href="/products">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                View All →
              </button>
            </Link>
            <Link href="/contact">
            <button className="border border-blue-600 text-blue-600 px-4 py-2 rounded-md hover:bg-blue-50">
              Contact →
            </button>
            </Link>
          </div>
        </motion.div>

        {/* Right Products Grid */}
        <div className="lg:w-2/3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {products.map((item, idx) => (
            <motion.div
              key={idx}
              className="border rounded-lg shadow hover:shadow-lg p-4 flex flex-col items-center text-center min-h-[280px]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="w-full h-24 flex items-center justify-center mb-3">
                <Image
                  src={item.img}
                  alt={item.title}
                  width={80}
                  height={80}
                  className="object-contain"
                />
              </div>
              <h4 className="font-semibold text-gray-800 mb-1">{item.title}</h4>
              <p className="text-gray-600 text-sm">{item.desc}</p>
              <Link href={`/products/${item.slug}`} className="mt-2">
                <button className="text-blue-600 hover:underline">
                  Detail →
                </button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
