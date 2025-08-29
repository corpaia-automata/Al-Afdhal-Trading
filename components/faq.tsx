"use client"

import { motion } from "framer-motion"

const faqs = [
  "How does this service works?",
  "How long does a typical repair take?",
  "Do you offer pickup & delivery?",
  "Are parts genuine and under warranty?",
  "What payment methods do you accept?",
]

export default function FAQ() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-3">
        {faqs.map((q, i) => (
          <motion.details
            key={q}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className="group rounded-md bg-muted px-4 py-3"
          >
            <summary className="cursor-pointer list-none font-medium text-foreground/90 flex items-center justify-between">
              {q}
              <span className="text-foreground/50">▾</span>
            </summary>
            <div className="mt-2 text-sm text-foreground/70 leading-relaxed">
              We diagnose, quote transparently, repair with genuine parts, and return your device fully tested. You get
              updates at each step.
            </div>
          </motion.details>
        ))}
      </div>

      <motion.form
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        onSubmit={(e) => e.preventDefault()}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        <input className="rounded-md border px-3 py-2" placeholder="Your Name" aria-label="Your Name" />
        <input className="rounded-md border px-3 py-2" placeholder="Your email" type="email" aria-label="Your email" />
        <input className="rounded-md border px-3 py-2" placeholder="Phone" aria-label="Phone" />
        <input className="rounded-md border px-3 py-2" placeholder="Location" aria-label="Location" />
        <textarea
          className="rounded-md border px-3 py-2 sm:col-span-2"
          placeholder="Your message..."
          rows={4}
          aria-label="Your message"
        />
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="justify-self-start rounded-md bg-rose-500 px-5 py-2 text-white sm:col-span-2"
        >
          Submit
        </motion.button>
      </motion.form>
    </div>
  )
}
