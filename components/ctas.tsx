"use client"

import { motion } from "framer-motion"

export function FacilityCTA() {
  return (
    <section className="bg-blue-700 text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <p className="uppercase text-white/80 text-xs mb-2">why choose our facilities</p>
          <h3 className="text-pretty text-2xl md:text-3xl font-semibold">
            Technology Made Simple
            <br />
            Expert Service. Genuine
            <br />
            Parts, Trusted Delivery
          </h3>
          <a
            href="#contact"
            className="mt-6 inline-flex rounded-md bg-rose-500 px-4 py-2 text-sm font-medium hover:bg-rose-600"
          >
            Contact Us
          </a>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="space-y-3"
        >
          {["24x7 support service", "good performance", "repair process"].map((t, i) => (
            <li key={t} className="rounded-md bg-white text-gray-900 px-4 py-3">
              {t}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

export function BrochureDownload() {
  return (
    <section className="bg-black text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="flex items-center gap-4"
        >
          <img src="/al-afadhal-logo.png" alt="Al Afadhal logo" className="h-9 w-auto" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center md:text-left"
        >
          <p className="text-pretty text-white/90">
            All our products and services, simplified in one brochure. Download and keep it handy.
          </p>
          <a
            href="#download"
            className="mt-4 inline-flex rounded-md bg-white text-black px-4 py-2 text-sm font-medium hover:bg-gray-100"
          >
            Download
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export function QuestionBanner() {
  return (
    <section className="relative -mt-8">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="rounded-xl bg-blue-700 text-white px-6 py-6 grid md:grid-cols-[1fr_auto_1fr] gap-4 items-center shadow-lg"
        >
          <div className="text-sm">
            <span className="text-white/80">Have question:</span>
            <div className="text-lg font-semibold">+974 5016 4440</div>
          </div>
          <div className="text-sm text-center">If you're still confused, book your free consultation now.</div>
          <div className="flex justify-end gap-3">
            <a href="tel:+97450164440" className="rounded-md bg-white text-blue-700 px-3 py-2 text-sm font-medium">
              Call now
            </a>
            <a href="#explore" className="rounded-md bg-rose-500 px-3 py-2 text-sm font-medium">
              Explore more
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
