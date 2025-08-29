"use client"

import Link from "next/link"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu } from "lucide-react"

const links = [
  { href: "#", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#repair", label: "Repair Service" },
  { href: "#products", label: "Products" },
  { href: "#help", label: "Help Center" },
  { href: "#contact", label: "Contact" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b">
      {/* Offer strip */}
      <div className="hidden md:block border-b bg-blue-600/10">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between h-8 text-xs">
            <div className="flex-1 flex justify-center">
              <span className="rounded bg-yellow-400/90 px-3 py-0.5 text-black font-medium">Special OFFERS -</span>
            </div>
            <div className="hidden md:flex items-center gap-4 text-gray-700">
              <span>+974 5018 4440</span>
              <span>sales@alfadhaiqatar.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between h-14">
          <Link href="#" className="flex items-center gap-2">
            <motion.img
              src="/al-afadhal-logo.png"
              alt="Al Afadhal Logo"
              className="h-7 w-auto"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            />
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {links.map((l, i) => (
              <motion.a
                key={l.label}
                href={l.href}
                className="text-sm text-gray-700 hover:text-gray-950"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
              >
                {l.label}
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
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            className="md:hidden border-t bg-white"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="mx-auto max-w-6xl px-4 py-3 grid gap-2">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-2 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#book"
                className="mt-2 rounded-md bg-blue-600 px-3 py-2 text-white text-sm font-medium hover:bg-blue-700"
              >
                Book Now
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
