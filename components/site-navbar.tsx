"use client"

import Link from "next/link"
import { useState } from "react"
import { motion } from "framer-motion"
import { Menu } from "lucide-react"

const navItems = [
  { href: "#", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#repair", label: "Repair Service" },
  { href: "#products", label: "Products" },
  { href: "#contact", label: "Contact" },
  { href: "#help", label: "Help Center" },
]

export function SiteNavbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between h-14">
          <Link href="#" className="flex items-center gap-2">
            <motion.img
              src="/generic-brand-logo.png"
              alt="Brand logo"
              className="h-6 w-auto"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            />
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                className="text-sm text-gray-700 hover:text-gray-900"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                {item.label}
              </motion.a>
            ))}
            <a
              href="#book"
              className="rounded-md bg-blue-600 px-3 py-2 text-white text-sm font-medium hover:bg-blue-700"
            >
              Book Now
            </a>
          </nav>

          <button
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {open && (
          <motion.nav
            className="md:hidden grid gap-2 pb-4"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block rounded-md px-2 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#book"
              className="mt-2 rounded-md bg-blue-600 px-3 py-2 text-white text-sm font-medium hover:bg-blue-700"
            >
              Book Now
            </a>
          </motion.nav>
        )}
      </div>

      <div className="hidden md:block border-t bg-blue-600/10">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between h-8 text-xs text-gray-700">
            <span className="bg-yellow-400/80 text-black px-3 py-0.5 rounded">Special OFFERS -</span>
            <div className="flex items-center gap-4">
              <span>+974 5018 4440</span>
              <span>sales@alfadhaiqatar.com</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
