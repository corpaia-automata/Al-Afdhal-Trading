"use client";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";

import ServiceBanner from "../product/product-service-cta";
import LogoSection from "../home/logo-section";
import ProductsHero from "../product/hero-product-general";
import FAQSectionAlAfdhal from "../service/photocopier-rental/faq-end-section-service";
import { seo } from "@/lib/seo";


export const metadata = seo({
  title:
    "Al Afdhal | Explore Our Wide Range of IT wholesale/Retail Product",
  description:
    "Reliable IT wholesale/Retail supply services for businesses in Doha, Qatar. Bulk and retail orders, doorstep delivery, and expert support backed by 3 decades of experience.",
  url: "https://www.alafdhal.qa/products",
  ogTitle:
    "IT wholesale/Retail for Businesses in Doha, Qatar – Bulk & Small Orders",
  ogDescription:
    "Buy IT wholesale/Retail products at wholesale prices in Qatar. Bulk and small orders supported with fast doorstep delivery and over 30 years of trusted supply experience.",
  image: "/images/all-products3.webp"
});



export default function ProductPage() {
  const categories = [
    "All Products",
    "Printers",
    "Scanners",
    "Toners & Ink",
    "Routers & Switches",
    // "Photocopiers",
    "laptops",
    "Computers",
    "IT Accessories",
    "Money Counting Machines",
    "Barcode Printers & Scanners",
  ];

  // Your products array here...
  const products = [
    // Toners & Ink
    // {
    //   id: 1,
    //   name: "HP 415A LASERJET TONER ORIGINAL",
    //   category: "Toners & Ink",
    //   subcategory: "HP",
    //   slug: "toners-inks",
    //   image: "/products/toner-1.png",
    // },
    {
      id: 1,
      name: "ASTA Toner Cartridge 85A 78A.. Compatible",
      category: "Toners & Ink",
      subcategory: "Asta",
      slug: "toners-inks",
      image: "/products/asta-toner.png",
    },
    {
      id: 2,
      name: "HP 222A LASERJET TONER ORIGINAL",
      category: "Toners & Ink",
      subcategory: "HP",
      slug: "toners-inks",
      image: "/products/toner-2.webp",
    },
    {
      id: 3,
      name: "HP 230A LASERJET TONER ORIGINAL",
      category: "Toners & Ink",
      subcategory: "HP",
      slug: "toners-inks",
      image: "/products/toner-3.webp",
    },
    {
      id: 4,
      name: "HP 207A LASERJET TONER ORIGINAL",
      category: "Toners & Ink",
      subcategory: "HP",
      slug: "toners-inks",
      image: "/products/toner-4.webp",
    },
    {
      id: 5,
      name: "HP 106A LASERJET TONER ORIGINAL",
      category: "Toners & Ink",
      subcategory: "HP",
      slug: "toners-inks",
      image: "/products/toner-5.webp",
    },
    {
      id: 6,
      name: "HP 55A LASERJET TONER ORIGINAL",
      category: "Toners & Ink",
      subcategory: "HP",
      slug: "toners-inks",
      image: "/products/toner-6.webp",
    },
    {
      id: 7,
      name: "CANON 067 LASERJET TONER",
      category: "Toners & Ink",
      subcategory: "Canon",
      slug: "toners-inks",
      image: "/products/toner-7.webp",
    },
    {
      id: 8,
      name: "CANON 069 LASERJET TONER",
      category: "Toners & Ink",
      subcategory: "Canon",
      slug: "toners-inks",
      image: "/products/toner-8.webp",
    },
    {
      id: 9,
      name: "CANON 054 LASERJET TONER",
      category: "Toners & Ink",
      subcategory: "Canon",
      slug: "toners-inks",
      image: "/products/toner-9.webp",
    },
    {
      id: 10,
      name: "BROTHER 2305 LASERJET TONER",
      category: "Toners & Ink",
      subcategory: "Brother",
      slug: "toners-inks",
      image: "/products/toner-10.webp",
    },
    {
      id: 11,
      name: "BROTHER TN273 LASERJET TONER",
      category: "Toners & Ink",
      subcategory: "Brother",
      slug: "toners-inks",
      image: "/products/toner-11.webp",
    },
    {
      id: 12,
      name: "BROTHER TN279 LASERJET TONER",
      category: "Toners & Ink",
      subcategory: "Brother",
      slug: "toners-inks",
      image: "/products/toner-12.webp",
    },
    {
      id: 13,
      name: "RICOH IMC4000 PHOTOCOPIER TONERS",
      category: "Toners & Ink",
      subcategory: "Ricoh",
      slug: "toners-inks",
      image: "/products/toner-13.webp",
    },
    {
      id: 14,
      name: "KONICA MINOLTA TN321 PHOTOCOPIER TONER",
      category: "Toners & Ink",
      subcategory: "Konica Minolta",
      slug: "toners-inks",
      image: "/products/toner-14.webp",
    },
    {
      id: 15,
      name: "TOSHIBA TFC415 PHOTOCOPIER TONER",
      category: "Toners & Ink",
      subcategory: "Toshiba",
      slug: "toners-inks",
      image: "/products/toner-15.webp",
    },
    {
      id: 16,
      name: "EPSON RIBBON LQ-590",
      category: "Toners & Ink",
      subcategory: "Epson",
      slug: "toners-inks",
      image: "/products/toner-16.webp",
    },
    {
      id: 17,
      name: "HP 963XL ORIGINAL INK",
      category: "Toners & Ink",
      subcategory: "HP",
      slug: "toners-inks",
      image: "/products/toner-17.webp",
    },

    // Printers
    {
      id: 18,
      name: "HP LASERJET B/W PRINTER 107W",
      category: "Printers",
      subcategory: "Laser Printer (Monochrome / Color)",
      slug: "printer",
      image: "/products/printer-1.webp",
    },
    {
      id: 19,
      name: "HP LASERJET B/W PRINTER LJ M111W",
      category: "Printers",
      subcategory: "Laser Printer (Monochrome / Color)",
      slug: "printer",
      image: "/products/printer-2.avif",
    },
    {
      id: 20,
      name: "HP LASERJET B/W PRINTER M4003DW",
      category: "Printers",
      subcategory: "Laser Printer (Monochrome / Color)",
      slug: "printer",
      image: "/products/printer-3.webp",
    },
    {
      id: 21,
      name: "HP LASERJET COLOR MFP 179FNW",
      category: "Printers",
      subcategory: "All-in-One Printer (Print / Scan / Copy / Fax)",
      slug: "printer",
      image: "/products/printer-4.webp",
    },
    {
      id: 22,
      name: "HP LASERJET COLOR MFP 4303FDW",
      category: "Printers",
      subcategory: "All-in-One Printer (Print / Scan / Copy / Fax)",
      slug: "printer",
      image: "/products/printer-5.avif",
    },
    {
      id: 23,
      name: "HP LASERJET COLOR MFP 3303FDW",
      category: "Printers",
      subcategory: "All-in-One Printer (Print / Scan / Copy / Fax)",
      slug: "printer",
      image: "/products/printer-6.webp",
    },
    {
      id: 24,
      name: "HP LASERJET COLOR MFP M182N",
      category: "Printers",
      subcategory: "All-in-One Printer (Print / Scan / Copy / Fax)",
      slug: "printer",
      image: "/products/printer-7.avif",
    },
    {
      id: 25,
      name: "HP LASERJET B/W PRINTER MFP 141W",
      category: "Printers",
      subcategory: "All-in-One Printer (Print / Scan / Copy / Fax)",
      slug: "printer",
      image: "/products/printer-8.avif",
    },
    {
      id: 26,
      name: "HP LASERJET B/W PRINTER MFP M236SDW",
      category: "Printers",
      subcategory: "All-in-One Printer (Print / Scan / Copy / Fax)",
      slug: "printer",
      image: "/products/printer-9.avif",
    },
    {
      id: 27,
      name: "HP LASERJET B/W PRINTER MFP 4103FDW",
      category: "Printers",
      subcategory: "All-in-One Printer (Print / Scan / Copy / Fax)",
      slug: "printer",
      image: "/products/printer-10.avif",
    },
    {
      id: 28,
      name: "HP LASERJET B/W PRINTER MFP137FNW",
      category: "Printers",
      subcategory: "All-in-One Printer (Print / Scan / Copy / Fax)",
      slug: "printer",
      image: "/products/printer-11.avif",
    },
    {
      id: 29,
      name: "HP DESKJET 2320 INK PRINTER",
      category: "Printers",
      subcategory: "Inkjet Printer",
      slug: "printer",
      image: "/products/printer-12.avif",
    },
    {
      id: 30,
      name: "HP DESKJET IA-2876 INK PRINTER",
      category: "Printers",
      subcategory: "Inkjet Printer",
      slug: "printer",
      image: "/products/printer-13.webp",
    },
    {
      id: 31,
      name: "HP OFFICEJET PRO 9720 A3 INK PRINTER",
      category: "Printers",
      subcategory: "Ink Tank Printer",
      slug: "printer",
      image: "/products/printer-14.avif",
    },
    {
      id: 32,
      name: "HP OFFICEJET PRO 9730 A3 INK PRINTER",
      category: "Printers",
      subcategory: "Ink Tank Printer",
      slug: "printer",
      image: "/products/printer-15.avif",
    },
    {
      id: 33,
      name: "EPSON DOT MATRIX PRINTER LX350",
      category: "Printers",
      subcategory: "Dot Matrix Printer",
      slug: "printer",
      image: "/products/printer-16.webp",
    },
    {
      id: 35,
      name: "EPSON DOT MATRIX PRINTER LQ-590-II",
      category: "Printers",
      subcategory: "Dot Matrix Printer",
      slug: "printer",
      image: "/products/printer-17.webp",
    },
    {
      id: 36,
      name: "EPSON DOT MATRIX PRINTER LQ-690",
      category: "Printers",
      subcategory: "Dot Matrix Printer",
      slug: "printer",
      image: "/products/printer-18.webp",
    },
    {
      id: 37,
      name: "EPSON DOT MATRIX PRINTER LQ-2190",
      category: "Printers",
      subcategory: "Dot Matrix Printer",
      slug: "printer",
      image: "/products/printer-19.webp",
    },
    {
      id: 38,
      name: "CANON I SENSYS B/W LBP6030B PRINTER",
      category: "Printers",
      subcategory: "Laser Printer (Monochrome / Color)",
      slug: "printer",
      image: "/products/printer-20.webp",
    },
    {
      id: 39,
      name: "CANON I SENSYS COLOR MF651CW PRINTER",
      category: "Printers",
      subcategory: "All-in-One Printer (Print / Scan / Copy / Fax)",
      slug: "printer",
      image: "/products/printer-21.webp",
    },

    // Scanners
    {
      id: 40,
      name: "Canon CanoScan LiDE 300",
      category: "Scanners",
      subcategory: "Flatbed Scanner",
      slug: "scanners",
      image: "/products/scanner-1.webp",
    },
    {
      id: 41,
      name: "Canon CanoScan LiDE 400",
      category: "Scanners",
      subcategory: "Flatbed Scanner",
      slug: "scanners",
      image: "/products/scanner-2.webp",
    },
    {
      id: 42,
      name: "Fujitsu Ricoh fi-800R Document Scanner",
      category: "Scanners",
      subcategory: "Document Scanner",
      slug: "scanners",
      image: "/products/scanner-3.webp",
    },
    {
      id: 43,
      name: "Epson DS-1630 Flatbed Color Document Scanner",
      category: "Scanners",
      subcategory: "Flatbed Scanner",
      slug: "scanners",
      image: "/products/scanner-4.webp",
    },
    {
      id: 44,
      name: "Ricoh fi-8170 Document Scanner",
      category: "Scanners",
      subcategory: "Document Scanner",
      slug: "scanners",
      image: "/products/scanner-5.webp",
    },
    {
      id: 45,
      name: "Fujitsu Ricoh SP-1130 Document Scanner",
      category: "Scanners",
      subcategory: "Document Scanner",
      slug: "scanners",
      image: "/products/scanner-6.webp",
    },
    {
      id: 46,
      name: "HP Scanjet Pro 2600 f1 Document Scanner",
      category: "Scanners",
      subcategory: "Document Scanner",
      slug: "scanners",
      image: "/products/scanner-7.webp",
    },
    {
      id: 47,
      name: "PlusTek Mobile Office D620 USB Powered ID & Card Scanner",
      category: "Scanners",
      subcategory: "Portable Scanner",
      slug: "scanners",
      image: "/products/scanner-8.webp",
    },
    {
      id: 48,
      name: "Kodak ScanMate i940 Scanner – 1960988",
      category: "Scanners",
      subcategory: "Portable Scanner",
      slug: "scanners",
      image: "/products/scanner-9.webp",
    },
    {
      id: 49,
      name: "Kodak Alaris S3100 A3 Network Scanner",
      category: "Scanners",
      subcategory: "Network Scanner",
      slug: "scanners",
      image: "/products/scanner-10.webp",
    },
    {
      id: 50,
      name: "Kodak S2085F Scanner",
      category: "Scanners",
      subcategory: "Document Scanner",
      slug: "scanners",
      image: "/products/scanner-11.webp",
    },
    {
      id: 51,
      name: "Kodak Alaris S2080W Scanner",
      category: "Scanners",
      subcategory: "Document Scanner",
      slug: "scanners",
      image: "/products/scanner-12.webp",
    },
    {
      id: 52,
      name: "CZUR M3000 PRO Professional Book Scanner",
      category: "Scanners",
      subcategory: "Flatbed Scanner",
      slug: "scanners",
      image: "/products/scanner-13.webp",
    },
    {
      id: 53,
      name: "CZUR Lens1200 Pro Portable Document Scanner",
      category: "Scanners",
      subcategory: "Portable Scanner",
      slug: "scanners",
      image: "/products/scanner-14.webp",
    },
    {
      id: 54,
      name: "CZUR ET18 Pro Professional Document Scanner",
      category: "Scanners",
      subcategory: "Document Scanner",
      slug: "scanners",
      image: "/products/scanner-15.webp",
    },
    {
      id: 55,
      name: "Kodak i940 Scan Mate Scanner",
      category: "Scanners",
      subcategory: "Portable Scanner",
      slug: "scanners",
      image: "/products/scanner-16.webp",
    },
    // Routers & Switches
    {
      id: 56,
      name: "TP-Link Wireless Dual Band Gigabit Router (4G+ Cat6, AC1200)",
      category: "Routers & Switches",
      slug: "routers-switches",
      image: "/products/router-1.webp",
    },
    {
      id: 57,
      name: "TP-Link AX1800 Dual-Band WiFi 6 Router",
      category: "Routers & Switches",
      slug: "routers-switches",
      image: "/products/router-2.webp",
    },
    {
      id: 58,
      name: "D-Link AC1200 WiFi Gigabit Router",
      category: "Routers & Switches",
      slug: "routers-switches",
      image: "/products/router-3.webp",
    },
    {
      id: 59,
      name: "Linksys Max-Stream AC2200 Tri-Band Router (EA8300)",
      category: "Routers & Switches",
      slug: "routers-switches",
      image: "/products/router-4.webp",
    },
    {
      id: 60,
      name: "Huawei B535-932 4G+ CPE Router",
      category: "Routers & Switches",
      slug: "routers-switches",
      image: "/products/router-5.webp",
    },
    {
      id: 61,
      name: "Huawei E5785-320A 4G Portable Router",
      category: "Routers & Switches",
      slug: "routers-switches",
      image: "/products/router-6.webp",
    },
    {
      id: 62,
      name: "D-Link DWR-2000M 5G AX3000 Dual-Band WiFi 6 CPE Router",
      category: "Routers & Switches",
      slug: "routers-switches",
      image: "/products/router-7.webp",
    },
    {
      id: 63,
      name: "TP-Link Archer BE220 / BE3600 Dual-Band WiFi 7 Router",
      category: "Routers & Switches",
      slug: "routers-switches",
      image: "/products/router-8.webp",
    },
    {
      id: 64,
      name: "TP-Link Archer AX53 AX3000 Dual-Band WiFi 6 Router",
      category: "Routers & Switches",
      slug: "routers-switches",
      image: "/products/router-9.jpg",
    },

    // IT Accessories
    {
      id: 65,
      name: "Logitech MK235 Wireless Combo",
      category: "IT Accessories",
      subcategory: "Keyboard",
      slug: "keyboard-mice",
      image: "/products/keyboard-1.webp",
    },
    {
      id: 66,
      name: "Logitech MK120 Keyboard & Mouse",
      category: "IT Accessories",
      subcategory: "Keyboard",
      slug: "keyboard-mice",
      image: "/products/keyboard-2.webp",
    },
    {
      id: 67,
      name: "Logitech K120 Wired Keyboard",
      category: "IT Accessories",
      subcategory: "Keyboard",
      slug: "keyboard-mice",
      image: "/products/keyboard-3.webp",
    },
    {
      id: 68,
      name: "Meetion Keyboard",
      category: "IT Accessories",
      subcategory: "Keyboard",
      slug: "keyboard",
      image: "/products/keyboard-4.webp",
    },

    // Money Counting Machines
    {
      id: 69,
      name: "Cassida Bill Counter",
      category: "Money Counting Machines",
      subcategory: "Note Counting Machine",
      slug: "money-counter",
      image: "/products/money-counter-1.webp",
    },
    {
      id: 70,
      name: "Nigachi NC-35 Money Counter",
      category: "Money Counting Machines",
      subcategory: "Note Counting Machine",
      slug: "money-counter",
      image: "/products/money-counter-2.webp",
    },
    {
      id: 71,
      name: "Hitachi Cash Counting Machine",
      category: "Money Counting Machines",
      subcategory: "Note Counting Machine",
      slug: "money-counter",
      image: "/products/money-counter-3.jpg",
    },

    // Monitors & Workstations
    {
      id: 72,
      name: "HP Series 5 524SW Monitor",
      category: "Computers",
      subcategory: "Desktop PC",
      slug: "computer",

      image: "/products/monitor-1.avif",
    },
    {
      id: 73,
      name: "Dell OptiPlex 7020 Tower",
      category: "Computers",
      subcategory: "Desktop PC",
      slug: "computer",

      image: "/products/desktop-1.avif",
    },
    {
      id: 74,
      name: "HP Z1 G9 Tower Desktop",
      category: "Computers",
      subcategory: "Workstation PC",
      slug: "computer",

      image: "/products/desktop-2.avif",
    },
    {
      id: 75,
      name: "Lenovo A100 All in one Intel® N100 23.8",
      category: "Computers",
      subcategory: "Desktop PC",
      slug: "computer",

      image: "/products/desktop-3.jpg",
    },
    {
      id: 76,
      name: "HP All-in-One 24-cr0032l Desktop Computer, 24 FHD",
      category: "Computers",
      subcategory: "All-in-One PC",
      slug: "computer",

      image: "/products/monitor-2.png",
    },
    // Computer Parts

    {
      id: 77,
      name: "Seagate Barracuda 2TB 7200RPM HDD",
      category: "IT Accessories",
      subcategory: "Hard Disk",
      slug: "hard-disk",
      image: "/products/harddisk-1.jpg",
    },
    {
      id: 78,
      name: "Seagate Barracuda 1TB 7200RPM HDD",
      category: "IT Accessories",
      subcategory: "Hard Disk",
      slug: "hard-disk",
      image: "/products/harddisk-2.jpg",
    },
    {
      id: 79,
      name: "Western Digital Blue 1TB HDD",
      category: "IT Accessories",
      subcategory: "Hard Disk",
      slug: "hard-disk",
      image: "/products/harddisk-3.webp",
    },
    {
      id: 80,
      name: "Samsung 8GB DDR4 3200MHz",
      category: "IT Accessories",
      subcategory: "RAM",
      slug: "hard-disk",
      image: "/products/harddisk-4.jpg",
    },
    {
      id: 81,
      name: "Samsung 16GB DDR4 3200MHz",
      category: "IT Accessories",
      subcategory: "RAM",
      slug: "hard-disk",
      image: "/products/harddisk-5.webp",
    },
    {
      id: 82,
      name: "Crucial 8GB DDR4 2666MHz",
      category: "IT Accessories",
      subcategory: "RAM",
      slug: "hard-disk",
      image: "/products/harddisk-6.png",
    },
    {
      id: 83,
      name: "Crucial 16GB DDR4 3200MHz",
      category: "IT Accessories",
      subcategory: "RAM",
      slug: "hard-disk",
      image: "/products/harddisk-7.webp",
    },
    {
      id: 84,
      name: "NVIDIA GeForce RTX 4060 Ti 8GB",
      category: "IT Accessories",
      subcategory: "Graphics Card",
      slug: "hard-disk",
      image: "/products/harddisk-8.webp",
    },
    {
      id: 85,
      name: "NVIDIA GeForce RTX 4070 Super 12GB",
      category: "IT Accessories",
      subcategory: "Graphics Card",
      slug: "hard-disk",
      image: "/products/harddisk-9.jpg",
    },
    {
      id: 86,
      name: "AMD Radeon RX 7700 XT 12GB",
      category: "IT Accessories",
      subcategory: "Graphics Card",
      slug: "hard-disk",
      image: "/products/harddisk-10.webp",
    },

    //additional router products
    {
      id: 87,
      name: "iVoltaa Ethernet Cable CAT7 Cable Dual Shielded SSTP",
      category: "Routers & Switches",
      slug: "routers-switches",
      image: "/products/cta7-1.webp",
    },
    {
      id: 88,
      name: "Fedus Cat6 Ethernet Cable 10 Meter",
      category: "Routers & Switches",
      slug: "routers-switches",
      image: "/products/cta6.webp",
    },
    {
      id: 89,
      name: "TP-Link TL-MR100 300Mbps Wireless N 4G LTE",
      category: "Routers & Switches",
      slug: "routers-switches",
      image: "/products/tpLink-1.webp",
    },
    {
      id: 90,
      name: "D-Link M30 Aquila Pro AI AX3000 Mesh Wi-Fi 6 Smart Router",
      category: "Routers & Switches",
      slug: "routers-switches",
      image: "/products/mesh-1.webp",
    },
    {
      id: 91,
      name: "TP-Link EAP115-Wall Access Point",
      category: "Routers & Switches",
      slug: "routers-switches",
      image: "/products/tpLink-2.jpg",
    },
    {
      id: 92,
      name: "D-Link Wireless PoE Outdoor Access point",
      category: "Routers & Switches",
      slug: "routers-switches",
      image: "/products/dLink-1.webp",
    },
    {
      id: 92,
      name: "MX patch panel 24-Port Cat 6 Without IO with Cable",
      category: "Routers & Switches",
      slug: "routers-switches",
      image: "/products/patch-1.webp",
    },
    //additional computer products
    {
      id: 93,
      name: "Dell 16 Plus Laptop",
      category: "laptops",
      subcategory: "Dell",
      slug: "laptop",
      image: "/products/dell-2.avif",
    },
    {
      id: 94,
      name: "New Dell 15 Laptop",
      category: "laptops",
      subcategory: "Dell",
      slug: "laptop",
      image: "/products/dell-3.jpg",
    },
    {
      id: 95,
      name: "HP Thin and Light Laptop | Core i3 1315U | 13th Gen",
      category: "laptops",
      subcategory: "HP",
      slug: "laptop",
      image: "/products/Hp-2.webp",
    },
    {
      id: 96,
      name: "HP 15, AMD Ryzen 3 7320U (8GB DDR4, 512GB SSD) FHD, Anti-Glare",
      category: "laptops",
      subcategory: "HP",
      slug: "laptop",
      image: "/products/Hp-3.webp",
    },
    {
      id: 97,
      name: "ASUS Vivobook 15, Smartchoice, AMD Ryzen 7 5825U",
      category: "laptops",
      subcategory: "Asus",
      slug: "laptop",
      image: "/products/asus-1.webp",
    },
    {
      id: 98,
      name: "ASUS TUF A15 (2025), AMD Ryzen 7 7445HS, Gaming Laptop",
      category: "laptops",
      subcategory: "Asus",
      slug: "laptop",
      image: "/products/asus-2.webp",
    },
    {
      id: 99,
      name: "ASUS ROG Strix G16, Smartchoice, AMD Ryzen 9 8940HX, Gaming Laptop",
      category: "laptops",
      subcategory: "Asus",
      slug: "laptop",
      image: "/products/asus-3.webp",
    },
    {
      id: 100,
      name: "Lenovo Smartchoice Ideapad Slim 3 13Th Gen Intel Core I7",
      category: "laptops",
      subcategory: "Lenovo",
      slug: "laptop",
      image: "/products/leno-1.webp",
    },
    {
      id: 101,
      name: "Lenovo V15 G4 AMD Ryzen 5",
      category: "laptops",
      subcategory: "Lenovo",
      slug: "laptop",
      image: "/products/leno-2.webp",
    },
    {
      id: 102,
      name: "Acer Nitro V 15, Intel core i7-13th Gen 13620H",
      category: "laptops",
      subcategory: "Acer",
      slug: "laptop",
      image: "/products/acer-1.webp",
    },
    //barcode printer products
    {
      id: 103,
      name: "Brother QL-800 Professional Label Printer ql800",
      category: "Barcode Printers & Scanners",
      subcategory: "label printer",
      slug: "laptop",
      image: "/products/label-printer.webp",
    },
    {
      id: 104,
      name: "iDPRT Thermal Printer 4x6",
      category: "Barcode Printers & Scanners",
      subcategory: "label printer",
      slug: "laptop",
      image: "/products/thermal-printer-1.webp",
    },
    {
      id: 105,
      name: "TSC TE244 Desktop Thermal Transfer Barcode Printer ",
      category: "Barcode Printers & Scanners",
      subcategory: "Desktop Barcode Printers",
      slug: "laptop",
      image: "/products/barcode-1.webp",
    },
    {
      id: 106,
      name: "Zebra ZQ300 Series Mobile Label Printer ",
      category: "Barcode Printers & Scanners",
      subcategory: "Portable Barcode Printers",
      slug: "laptop",
      image: "/products/barcode-2.webp",
    },
    {
      id: 107,
      name: "IB Basics 12.7 mm Handheld Inkjet Printer with Solvent Ink Cartridge",
      category: "Barcode Printers & Scanners",
      subcategory: "Portable Barcode Printers",
      slug: "laptop",
      image: "/products/barcode-3.webp",
    },
    {
      id: 108,
      name: "Zebra ZQ300 Series Mobile Label Printer ",
      category: "Barcode Printers & Scanners",
      subcategory: "Handheld Barcode Scanner",
      slug: "laptop",
      image: "/products/barcode-scanner-1.webp",
    },
    {
      id: 109,
      name: "Zebra DS2208 1D 2D Handheld Wired USB Barcode Scanner ",
      category: "Barcode Printers & Scanners",
      subcategory: "Handheld Barcode Scanner",
      slug: "laptop",
      image: "/products/barcode-scanner-2.webp",
    },
    {
      id: 110,
      name: "Zebra DS4600 Series 1D/2D Scanner for Scanning Items  ",
      category: "Barcode Printers & Scanners",
      subcategory: "Handheld Barcode Scanner",
      slug: "laptop",
      image: "/products/barcode-scanner-3.webp",
    },
    {
      id: 111,
      name: "Zebra Bluetooth Wireless LS-2208 Laser Scanner",
      category: "Barcode Printers & Scanners",
      subcategory: "Wireless Barcode Scanner",
      slug: "laptop",
      image: "/products/barcode-scanner-4.webp",
    },
    {
      id: 112,
      name: "Honeywell IHS-310X 1D Barcode Scanner",
      category: "Barcode Printers & Scanners",
      subcategory: "Wireless Barcode Scanner",
      slug: "laptop",
      image: "/products/barcode-scanner-5.webp",
    },
    {
      id: 113,
      name: "Tvs Electronics Wl Barcode Scanner ",
      category: "Barcode Printers & Scanners",
      subcategory: "Wireless Barcode Scanner",
      slug: "laptop",
      image: "/products/barcode-scanner-6.jpg",
    },

    {
      id: 114,
      name: "ASTA COMPATIBLE TONER CF217A 17A",
      category: "Toners & Ink",
      subcategory: "Asta",
      slug: "toners-inks",
      image: "/products/asta-toner-1.jpg",
    },

    {
      id: 115,
      name: "ASTA COMPATIBLE TONER CE285A 85A",
      category: "Toners & Ink",
      subcategory: "Asta",
      slug: "toners-inks",
      image: "/products/asta-toner-2.webp",
    },
    {
      id: 116,
      name: "ASTA COMPATIBLE TONER CF287A 87A",
      category: "Toners & Ink",
      subcategory: "Asta",
      slug: "toners-inks",
      image: "/products/asta-toner-2.webp",
    },
    {
      id: 117,
      name: "ASTA COMPATIBLE TONER W2070A-1-2-3 – 117A",
      category: "Toners & Ink",
      subcategory: "Asta",
      slug: "toners-inks",
      image: "/products/asta-toner-2.webp",
    },
    {
      id: 118,
      name: "ASTA COMPATIBLE TONER W1500A 150A",
      category: "Toners & Ink",
      subcategory: "Asta",
      slug: "toners-inks",
      image: "/products/asta-toner-2.webp",
    },
    {
      id: 119,
      name: "ASTA COMPATIBLE TONER CF230A 30A",
      category: "Toners & Ink",
      subcategory: "Asta",
      slug: "toners-inks",
      image: "/products/asta-toner-2.webp",
    },
    {
      id: 120,
      name: "ASTA COMPATIBLE TONER CF230A 30A",
      category: "Toners & Ink",
      subcategory: "Asta",
      slug: "toners-inks",
      image: "/products/asta-toner-2.webp",
    },
  ];

  const subcategories = {
    Printers: [
      "All",
      "Laser Printer (Monochrome / Color)",
      "Inkjet Printer",
      "Ink Tank Printer",
      "All-in-One Printer (Print / Scan / Copy / Fax)",
      "Dot Matrix Printer",
      "Label Printer",
      "Receipt Printer (POS Printer)",
    ],

    Scanners: [
      "All",
      "Flatbed Scanner",
      "Document Scanner",
      "Portable Scanner",
      "Network Scanner",
    ],

    "Toners & Ink": [
      "All",
      "HP",
      "Canon",
      "Brother",
      "Ricoh",
      "Konica Minolta",
      "Toshiba",
      "Epson",
    ],

    Computers: [
      "All",
      "Laptop",
      "Desktop PC",
      "Workstation PC",
      "All-in-One PC",
    ],

    laptops: ["All", "Dell", "HP", "Asus", "Lenovo", "Acer"],

    "Routers & Switches": ["All"],

    "IT Accessories": ["All", "Hard Disk", "RAM", "Graphics Card"],

    "Money Counting Machines": [
      "All",
      "Note Counting Machine",
      "Coin Counting Machine",
      "Currency Detector Machine",
      "Cash Sorting Machine",
      "Fake Note Detector",
    ],
  };

  const [showMobileSidebar, setShowMobileSidebar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const productsSection = document.getElementById("products");
      if (!productsSection) return;

      const rect = productsSection.getBoundingClientRect();
      // show sidebar when Products section top is in viewport
      setShowMobileSidebar(rect.top < window.innerHeight && rect.bottom > 10);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [selectedSubcategory, setSelectedSubcategory] =
    useState("All Subcategories");
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const ITEMS_PER_PAGE = 12;

  // Extract available subcategories dynamically based on selected category
  const availableSubcategories =
    selectedCategory === "All Products"
      ? []
      : [
          "All Subcategories",
          ...new Set(
            products
              .filter((p) => p.category === selectedCategory)
              .map((p) => p.subcategory)
          ),
        ];

  // Filter products based on selected category and subcategory
  const filteredProducts = products.filter((product) => {
    if (selectedCategory === "All Products") return true;
    if (selectedSubcategory === "All Subcategories")
      return product.category === selectedCategory;
    return (
      product.category === selectedCategory &&
      product.subcategory === selectedSubcategory
    );
  });

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  const visibleProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const categoryHeaderRef = useRef<HTMLDivElement>(null);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({
      top: document.getElementById("products")!.offsetTop,
      behavior: "smooth",
    });
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    setSelectedSubcategory("All Subcategories"); // reset subcategory
    setCurrentPage(1);
    setIsMobileSidebarOpen(false);
    const productsSection = document.getElementById("products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubcategoryClick = (subcategory: string) => {
    setSelectedSubcategory(subcategory);
    setCurrentPage(1);
    setIsMobileSidebarOpen(false);
    const productsSection = document.getElementById("products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-20">
      <ProductsHero />

      {/* Desktop Sidebar */}
      <div
        id="no-navbar-toggle"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-4 gap-8"
      >
        {/* Sidebar: Categories */}
        <aside className="lg:col-span-1 hidden lg:block">
          <div className="bg-white rounded-xl shadow-sm p-6 sticky top-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Categories</h2>
            <ul className="space-y-2">
              {categories.map((category, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <button
                    onClick={() => handleCategoryClick(category)}
                    className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium ${
                      selectedCategory === category
                        ? "bg-[#1774b3] text-white shadow-md"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {category}
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main Content */}
        <main id="products" className="lg:col-span-3 relative">
          {/* Mobile Sidebar */}
          {showMobileSidebar && (
            <motion.div
              className="fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-40 lg:hidden flex flex-col"
              initial={{ x: "-100%" }}
              animate={{ x: isMobileSidebarOpen ? 0 : "-248px" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              drag="x"
              dragConstraints={{ left: -300, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(event, info) => {
                if (info.offset.x < -50) setIsMobileSidebarOpen(false);
                if (info.offset.x > 50) setIsMobileSidebarOpen(true);
              }}
            >
              <button
                onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
                className="absolute top-2/5 right-[-20px] z-50 bg-[#317fb4] hover:bg-[#2b678f] text-white p-2 rounded-r-lg shadow-md"
              >
                {isMobileSidebarOpen ? "❮" : "❯"}
              </button>

              <div className="flex-1 flex flex-col p-4 border-r border-gray-200 overflow-y-auto">
                <h2 className="text-lg font-bold mb-4">Categories</h2>
                <ul className="space-y-2">
                  {categories.map((category, index) => (
                    <li key={index}>
                      <button
                        onClick={() => handleCategoryClick(category)}
                        className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium ${
                          selectedCategory === category
                            ? "bg-[#1774b3] text-white shadow-md"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}

          {/* Header + Subcategory Dropdown */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                {selectedCategory === "All Categories"
                  ? "All Products"
                  : selectedCategory}
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                {filteredProducts.length} products found
              </p>
            </div>

            {/* Subcategory Dropdown */}
            {availableSubcategories.length > 0 && (
              <div className="relative">
                <select
                  value={selectedSubcategory}
                  onChange={(e) => handleSubcategoryClick(e.target.value)}
                  className="block w-56 border border-gray-300 rounded-lg text-sm px-3 py-2 focus:ring-2 focus:ring-[#1774b3] focus:border-[#1774b3]"
                >
                  {availableSubcategories.map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12 text-gray-500 min-h-[600px] flex items-center justify-center">
              No products match your filter.
            </div>
          ) : (
            <>
              <AnimatePresence>
                <div
                  className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 ${
                    filteredProducts.length > 4
                      ? "min-h-[200px]"
                      : "min-h-[300px]"
                  }`}
                >
                  {visibleProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      whileHover={{ scale: 1.03, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="group bg-white rounded-xl shadow-sm hover:shadow-md overflow-hidden"
                    >
                      <Link href={`/products/${product.slug}`}>
                        <div>
                          <div className="w-full h-48 bg-gray-50 flex items-center justify-center p-4">
                            <Image
                              src={product.image}
                              alt={product.name}
                              width={160}
                              height={120}
                              className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                            />
                          </div>
                          <div className="p-4">
                            <h3 className="font-medium text-gray-800 text-sm leading-tight group-hover:text-blue-600">
                              {product.name}
                            </h3>
                            <p className="text-xs text-gray-500 mt-1">
                              {product.category}
                            </p>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </AnimatePresence>

              {/* Pagination */}
              <div className="flex justify-center mt-8 space-x-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`px-4 py-2 rounded-lg border ${
                        currentPage === page
                          ? "bg-[#1774b3] text-white border-[#1774b3]"
                          : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                      }`}
                    >
                      {page}
                    </button>
                  )
                )}
              </div>
            </>
          )}
        </main>
      </div>

      <ServiceBanner />
      <FAQSectionAlAfdhal />
      <LogoSection />
    </div>
  );
}
