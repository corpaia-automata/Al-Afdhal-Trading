"use client"

import { motion } from "framer-motion"

export function Footer() {
  return (
    <footer className="relative mt-8 bg-black text-white">
      {/* Skyline silhouette */}
      <div className="pointer-events-none absolute -top-8 inset-x-0 flex justify-center">
        {/* Decorative image: skyline silhouette */}
        <img src="/images/footer-skyline.png" alt="" aria-hidden="true" className="h-24 w-auto opacity-90" />
      </div>

      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          className="relative mx-auto grid place-items-center rounded-t-[36px] pt-16 md:pt-20"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          {/* Brand lockup */}
          <div className="flex flex-col items-center text-center">
            <img src="/al-afadhal-logo.png" alt="Al Afadhal Trading logo" className="h-10 w-auto" />
            <p className="mt-3 max-w-xl text-sm text-white/80">
              Not sure what&apos;s right for you? Let&apos;s clear it up—free consultation available.
            </p>

            {/* Primary CTA */}
            <a
              href="tel:+97450184440"
              className="mt-4 inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-sm font-medium text-black hover:bg-white/90"
            >
              Schedule a Call
            </a>

            {/* Socials */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/5 text-xs font-semibold"
              >
                IG
              </a>
              <a
                href="#"
                aria-label="X"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/5 text-xs font-semibold"
              >
                X
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/5 text-xs font-semibold"
              >
                in
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/5 text-xs font-semibold"
              >
                f
              </a>
            </div>

            {/* Footer nav */}
            <nav className="mt-6">
              <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/80">
                <li>
                  <a href="#" className="hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white">
                    About
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white">
                    Service
                  </a>
                </li>
                <li>
                  <a href="#terms" className="hover:text-white">
                    Terms &amp; Conditions
                  </a>
                </li>
                <li>
                  <a href="#help" className="hover:text-white">
                    Help
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white">
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* Copyright */}
          <div className="mt-8 w-full border-t border-white/10 py-6 text-center text-xs text-white/60">
            © {new Date().getFullYear()} Al Afadhal. All Rights Reserved.
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
